/**
 * Scholar Atlas — Host half.
 *
 * Owns local profile persistence and same-origin provider endpoints so the
 * browser half never needs cross-origin access or a bundled secret:
 *   GET  /scholar-atlas/api/health
 *   GET  /scholar-atlas/api/profile
 *   PUT  /scholar-atlas/api/profile
 *   DELETE /scholar-atlas/api/profile
 *   POST /scholar-atlas/api/orcid   { orcid }
 *   POST /scholar-atlas/api/wos     { apiKey, query, limit }
 *
 * Web of Science API keys are used for one request and never written to disk.
 */
import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  fetchOrcidSync,
  fetchWosSync,
  ProviderError,
} from './lib/providers.js'

export const name = 'scholar-atlas'
export const inject = ['webServer']

const PREFIX = '/scholar-atlas'
const MAX_BODY_BYTES = 8 * 1024 * 1024
const PROFILE_FILE = 'profile.json'

class RequestError extends Error {
  constructor(code, message, status = 400) {
    super(message)
    this.name = 'RequestError'
    this.code = code
    this.status = status
  }
}

function dataDirectory() {
  const base = process.env.DSH_PROFILE_DIR || path.join(os.homedir(), '.dsh', 'profiles', 'default')
  return path.join(base, 'data', 'scholar-atlas')
}

function profilePath() {
  return path.join(dataDirectory(), PROFILE_FILE)
}

function sendJson(res, status, body, extraHeaders = {}) {
  if (res.headersSent) {
    res.end()
    return
  }
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'content-length': Buffer.byteLength(payload),
    ...extraHeaders,
  })
  res.end(payload)
}

function fail(res, error) {
  const status = error instanceof RequestError
    ? error.status
    : error instanceof ProviderError
      ? providerStatus(error.code)
      : 500
  const code = error?.code || 'INTERNAL'
  const message = status === 500 ? 'Unexpected Scholar Atlas server error.' : (error?.message || 'Request failed.')
  if (status >= 500) console.error('[scholar-atlas]', code, error?.message || error)
  sendJson(res, status, { ok: false, error: { code, message } })
}

function providerStatus(code) {
  if (code === 'ORCID_INVALID' || code === 'WOS_KEY_MISSING' || code === 'WOS_QUERY_MISSING') return 400
  if (code === 'ORCID_NOT_FOUND') return 404
  if (code === 'WOS_AUTH') return 401
  if (code === 'WOS_RATE_LIMIT') return 429
  if (code === 'ORCID_NETWORK' || code === 'ORCID_HTTP' || code === 'WOS_NETWORK' || code === 'WOS_HTTP' || code === 'WOS_PARSE') return 502
  return 500
}

async function readJsonBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) {
      throw new RequestError('BODY_TOO_LARGE', 'Request body is too large.', 413)
    }
    chunks.push(chunk)
  }
  if (!chunks.length) return {}
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('not an object')
    }
    return parsed
  } catch {
    throw new RequestError('BAD_JSON', 'Request body must be a JSON object.', 400)
  }
}

async function readStoredProfile() {
  try {
    const text = await fs.readFile(profilePath(), 'utf8')
    const parsed = JSON.parse(text)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null
  } catch (error) {
    if (error?.code === 'ENOENT') return null
    if (error instanceof SyntaxError) {
      throw new RequestError('PROFILE_CORRUPT', 'The stored Scholar Atlas profile is not valid JSON.', 500)
    }
    throw error
  }
}

async function writeStoredProfile(profile) {
  if (!profile || typeof profile !== 'object' || Array.isArray(profile)) {
    throw new RequestError('INVALID_PROFILE', 'Profile must be a JSON object.', 400)
  }
  const payload = JSON.stringify(profile)
  if (Buffer.byteLength(payload) > MAX_BODY_BYTES) {
    throw new RequestError('PROFILE_TOO_LARGE', 'Profile data is too large to save.', 413)
  }
  const directory = dataDirectory()
  await fs.mkdir(directory, { recursive: true })
  const target = profilePath()
  const temporary = `${target}.${process.pid}.${Date.now()}.tmp`
  await fs.writeFile(temporary, payload, 'utf8')
  try {
    await fs.rename(temporary, target)
  } catch (error) {
    await fs.rm(temporary, { force: true }).catch(() => {})
    throw error
  }
}

async function deleteStoredProfile() {
  await fs.rm(profilePath(), { force: true })
}

async function handleProfile(req, res) {
  if (req.method === 'GET') {
    sendJson(res, 200, { ok: true, data: { profile: await readStoredProfile(), storage: 'local' } })
    return
  }
  if (req.method === 'PUT') {
    const body = await readJsonBody(req)
    const profile = body.profile
    await writeStoredProfile(profile)
    sendJson(res, 200, { ok: true, data: { saved: true, updatedAt: new Date().toISOString() } })
    return
  }
  if (req.method === 'DELETE') {
    await deleteStoredProfile()
    sendJson(res, 200, { ok: true, data: { cleared: true } })
    return
  }
  sendJson(res, 405, { ok: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' } }, { allow: 'GET, PUT, DELETE' })
}

async function handleOrcid(req, res) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' } }, { allow: 'POST' })
    return
  }
  const body = await readJsonBody(req)
  const data = await fetchOrcidSync(body.orcid)
  sendJson(res, 200, { ok: true, data })
}

async function handleWos(req, res) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' } }, { allow: 'POST' })
    return
  }
  const body = await readJsonBody(req)
  const data = await fetchWosSync({
    apiKey: body.apiKey,
    query: body.query,
    limit: body.limit,
  })
  sendJson(res, 200, { ok: true, data })
}

async function route(req, res) {
  const url = new URL(req.url || '/', 'http://localhost')
  const pathname = url.pathname
  if (pathname === `${PREFIX}/api/health`) {
    if (req.method !== 'GET') {
      sendJson(res, 405, { ok: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' } }, { allow: 'GET' })
      return
    }
    sendJson(res, 200, { ok: true, data: { name: 'scholar-atlas', ready: true } })
    return
  }
  if (pathname === `${PREFIX}/api/profile`) {
    await handleProfile(req, res)
    return
  }
  if (pathname === `${PREFIX}/api/orcid`) {
    await handleOrcid(req, res)
    return
  }
  if (pathname === `${PREFIX}/api/wos`) {
    await handleWos(req, res)
    return
  }
  sendJson(res, 404, { ok: false, error: { code: 'NOT_FOUND', message: 'Not found.' } })
}

export function apply(ctx) {
  ctx.effect(() =>
    ctx.webServer.register({
      kind: 'prefix',
      path: PREFIX,
      async handler(req, res) {
        try {
          await route(req, res)
        } catch (error) {
          fail(res, error)
        }
      },
    }),
  )
}
