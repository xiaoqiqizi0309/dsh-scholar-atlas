/*
 * Optional non-destructive smoke test against a running Scholar Atlas Host.
 * It never writes the profile. Start with:
 *   DSH_URL=http://127.0.0.1:<port> node tests/live-api.mjs
 */
const base = (process.env.DSH_URL || 'http://127.0.0.1:60566') + '/scholar-atlas/api'
async function call(path, options = {}) {
  const response = await fetch(base + path, {
    method: options.method || 'GET',
    headers: options.body !== undefined ? { 'content-type': 'application/json' } : undefined,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: AbortSignal.timeout(60000),
  })
  const payload = await response.json()
  return { status: response.status, payload }
}
const health = await call('/health')
console.log('health', health.status, health.payload.ok)
if (health.status !== 200 || !health.payload.ok) process.exit(1)

const emptyKey = await call('/wos', { method: 'POST', body: { apiKey: '', query: 'AU=(Smith)' } })
console.log('wos missing key', emptyKey.status, emptyKey.payload.error && emptyKey.payload.error.code)
if (emptyKey.status !== 400 || emptyKey.payload.error.code !== 'WOS_KEY_MISSING') process.exit(1)

const invalid = await call('/orcid', { method: 'POST', body: { orcid: '0000-0002-1825-0098' } })
console.log('orcid invalid', invalid.status, invalid.payload.error && invalid.payload.error.code)
if (invalid.status !== 400 || invalid.payload.error.code !== 'ORCID_INVALID') process.exit(1)

if (process.env.SCHOLAR_ATLAS_LIVE_ORCID) {
  const sync = await call('/orcid', { method: 'POST', body: { orcid: process.env.SCHOLAR_ATLAS_LIVE_ORCID } })
  console.log('orcid sync', sync.status, sync.payload.ok)
  if (sync.status !== 200 || !sync.payload.ok) process.exit(1)
  console.log(JSON.stringify({
    name: sync.payload.data.basics.name,
    education: sync.payload.data.education.length,
    appointments: sync.payload.data.appointments.length,
    works: sync.payload.data.works.length,
    metrics: sync.payload.data.metrics && {
      citedBy: sync.payload.data.metrics.citedBy,
      hIndex: sync.payload.data.metrics.hIndex,
    },
  }))
}
console.log('live API smoke tests passed')
