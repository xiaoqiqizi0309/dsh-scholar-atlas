/**
 * Scholar Atlas — provider adapters used by the Host half.
 *
 * ORCID public API and OpenAlex are read without credentials. Web of Science
 * uses the Clarivate Starter API with a caller-supplied API key. ResearchGate
 * has no public API, so its records arrive through the file importer instead.
 */

export class ProviderError extends Error {
  constructor(code, message, details = undefined) {
    super(message)
    this.name = 'ProviderError'
    this.code = code
    this.details = details
  }
}

const UA = 'ScholarAtlas/1.0 (DeepSeek Harness plugin)'
const nowIso = () => new Date().toISOString()

export function normalizeOrcid(value) {
  if (typeof value !== 'string') return ''
  let v = value.trim()
  if (!v) return ''
  v = v.replace(/^https?:\/\/(?:www\.)?orcid\.org\//i, '').replace(/\/+$/, '')
  v = v.replace(/\s+/g, '').toUpperCase()
  if (/^\d{16}$/.test(v)) v = `${v.slice(0, 4)}-${v.slice(4, 8)}-${v.slice(8, 12)}-${v.slice(12)}`
  if (!/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(v)) return ''
  return v
}

export function orcidChecksumValid(orcid) {
  const id = normalizeOrcid(orcid)
  if (!id) return false
  const compact = id.replace(/-/g, '')
  let total = 0
  for (let i = 0; i < 15; i += 1) {
    total = (total + Number(compact[i])) * 2
  }
  const remainder = total % 11
  const result = (12 - remainder) % 11
  const check = result === 10 ? 'X' : String(result)
  return check === compact[15]
}

function asNumber(value, fallback = 0) {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const n = Number(value.replace(/[^0-9.-]/g, ''))
    if (Number.isFinite(n)) return n
  }
  return fallback
}

function asString(value) {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number') return String(value)
  return ''
}

function cleanText(value) {
  return asString(value)
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

export function stripDoi(value) {
  let v = asString(value).toLowerCase()
  v = v.replace(/^https?:\/\/(?:dx\.)?doi\.org\//, '').replace(/^doi:\s*/, '').trim()
  return v.replace(/[.,;\s]+$/, '')
}

function dateYear(part) {
  const year = part?.year?.value ?? part?.year ?? part?.year?.value
  const n = Number(year)
  return Number.isFinite(n) && n > 0 ? String(n) : ''
}

const ORCID_WORK_TYPE = {
  'journal-article': 'article',
  'book-chapter': 'chapter',
  'book-section': 'chapter',
  'proceedings-article': 'conference',
  'conference-paper': 'conference',
  'conference-poster': 'conference',
  book: 'book',
  monograph: 'book',
  'edited-book': 'book',
  dissertation: 'thesis',
  thesis: 'thesis',
  'research-tool': 'other',
  preprint: 'preprint',
  'online-resource': 'other',
  report: 'report',
  patent: 'patent',
}

const OPENALEX_WORK_TYPE = {
  article: 'article',
  book: 'book',
  'book-chapter': 'chapter',
  'proceedings-article': 'conference',
  conference: 'conference',
  dissertation: 'thesis',
  preprint: 'preprint',
  report: 'report',
  patent: 'patent',
}

const WOS_TYPE = {
  article: 'article',
  review: 'article',
  editorial: 'other',
  letter: 'other',
  'book chapter': 'chapter',
  'proceedings paper': 'conference',
  'meeting abstract': 'conference',
  book: 'book',
  patent: 'patent',
  thesis: 'thesis',
  'early access': 'article',
}

function mapWosType(type) {
  const key = asString(type).toLowerCase()
  if (!key) return 'other'
  return WOS_TYPE[key] || (key.includes('article') || key.includes('review') ? 'article' : key.includes('proceed') || key.includes('conference') ? 'conference' : 'other')
}

/* -------------------------------------------------------------------------- */
/* ORCID                                                                      */
/* -------------------------------------------------------------------------- */

export function normalizeOrcidRecord(record, orcid, timestamp = nowIso()) {
  const id = normalizeOrcid(orcid)
  const basics = { orcid: id }
  const person = record?.person || {}
  const name = person.name || {}
  const given = cleanText(name['given-names']?.value)
  const family = cleanText(name['family-name']?.value)
  const credit = cleanText(name['credit-name']?.value)
  const displayName = credit || [given, family].filter(Boolean).join(' ').trim()
  if (displayName) {
    basics.name = displayName
    basics.nameEn = displayName
  }
  const bio = cleanText(person.biography?.content)
  if (bio) {
    basics.bio = bio
    basics.bioEn = bio
  }
  const keywords = (person.keywords?.keyword || []).map((item) => cleanText(item?.content)).filter(Boolean)
  if (keywords.length) {
    basics.interests = keywords
    basics.interestsEn = keywords
  }
  const urls = (person['researcher-urls']?.['researcher-url'] || [])
    .map((item) => asString(item?.url?.value))
    .filter((url) => /^https?:\/\//i.test(url))
  if (urls.length) basics.homepage = urls[0]

  const education = []
  const appointments = []
  const eduGroups = record?.['activities-summary']?.educations?.['affiliation-group'] || []
  for (const group of eduGroups) {
    for (const summary of group?.summaries || []) {
      const e = summary?.['education-summary']
      if (!e) continue
      const address = e.organization?.address || {}
      education.push({
        id: `orcid-edu-${e['put-code'] ?? `${education.length}`}`,
        degree: cleanText(e['role-title']),
        school: cleanText(e.organization?.name),
        major: cleanText(e['department-name']),
        location: [address.city, address.region, address.country].map(asString).filter(Boolean).join(', '),
        start: dateYear(e['start-date']),
        end: dateYear(e['end-date']),
        note: '',
        source: 'orcid',
      })
    }
  }
  const empGroups = record?.['activities-summary']?.employments?.['affiliation-group'] || []
  for (const group of empGroups) {
    for (const summary of group?.summaries || []) {
      const e = summary?.['employment-summary']
      if (!e) continue
      const address = e.organization?.address || {}
      appointments.push({
        id: `orcid-emp-${e['put-code'] ?? `${appointments.length}`}`,
        position: cleanText(e['role-title']),
        organization: cleanText(e.organization?.name),
        location: [address.city, address.region, address.country].map(asString).filter(Boolean).join(', '),
        start: dateYear(e['start-date']),
        end: dateYear(e['end-date']),
        note: cleanText(e['department-name']),
        source: 'orcid',
      })
    }
  }

  const works = []
  const seen = new Set()
  const groups = record?.['activities-summary']?.works?.group || []
  for (const group of groups) {
    for (const summary of group?.['work-summary'] || []) {
      const code = summary?.['put-code']
      if (code !== undefined && seen.has(`orcid:${code}`)) continue
      if (code !== undefined) seen.add(`orcid:${code}`)
      const externalIds = group?.['external-ids']?.['external-id'] || summary?.['external-ids']?.['external-id'] || []
      const doiEntry = externalIds.find((item) => asString(item?.['external-id-type']).toLowerCase() === 'doi')
      const doi = stripDoi(doiEntry?.['external-id-value'] || '')
      const linkedUrl = asString(summary?.url?.value)
      const title = cleanText(summary?.title?.title?.value)
      if (!title) continue
      works.push({
        id: `orcid-work-${code ?? `${works.length}`}`,
        title,
        authors: [],
        venue: cleanText(summary?.['journal-title']?.value),
        year: asNumber(summary?.['publication-date']?.year?.value, 0) || null,
        type: ORCID_WORK_TYPE[asString(summary?.type).toLowerCase()] || 'other',
        doi,
        url: linkedUrl || (doi ? `https://doi.org/${doi}` : ''),
        citations: 0,
        sources: ['orcid'],
        sourceIds: code !== undefined ? { orcid: String(code) } : {},
      })
    }
  }

  return { basics, education, appointments, works, timestamp }
}

export function normalizeOpenAlexAuthor(author, timestamp = nowIso()) {
  if (!author || typeof author !== 'object') return null
  const institutions = []
  for (const item of author.last_known_institutions || []) {
    const name = cleanText(item?.display_name)
    if (name && !institutions.includes(name)) institutions.push(name)
  }
  for (const item of author.affiliations || []) {
    const name = cleanText(item?.institution?.display_name)
    if (name && !institutions.includes(name)) institutions.push(name)
  }
  const baseline = {}
  if (institutions[0]) {
    baseline.affiliation = institutions[0]
    baseline.affiliationEn = institutions[0]
  }
  const metrics = {
    citedBy: Math.max(0, asNumber(author.cited_by_count, 0)),
    worksCount: Math.max(0, asNumber(author.works_count, 0)),
    hIndex: Math.max(0, asNumber(author.summary_stats?.h_index, 0)),
    i10Index: Math.max(0, asNumber(author.summary_stats?.i10_index, 0)),
    countsByYear: (author.counts_by_year || [])
      .map((row) => ({
        year: asNumber(row?.year, 0),
        works: Math.max(0, asNumber(row?.works_count, 0)),
        citations: Math.max(0, asNumber(row?.cited_by_count, 0)),
      }))
      .filter((row) => row.year > 1900)
      .sort((a, b) => a.year - b.year),
    source: 'OpenAlex',
    updatedAt: timestamp,
  }
  return { basics: baseline, metrics }
}

export function normalizeOpenAlexWorks(results = []) {
  const works = []
  for (const item of results) {
    const title = cleanText(item?.title || item?.display_name)
    if (!title) continue
    const openAlexId = asString(item?.id).split('/').pop()
    const authors = (item?.authorships || [])
      .map((authorship) => cleanText(authorship?.author?.display_name))
      .filter(Boolean)
    const doi = stripDoi(item?.doi || item?.ids?.doi)
    const location = item?.primary_location || {}
    const venue = cleanText(location?.source?.display_name || location?.source?.displayName)
    const id = openAlexId ? `openalex-${openAlexId}` : undefined
    works.push({
      ...(id ? { id } : {}),
      title,
      authors,
      venue,
      year: asNumber(item?.publication_year, 0) || null,
      type: OPENALEX_WORK_TYPE[asString(item?.type).toLowerCase()] || 'other',
      doi,
      url: doi ? `https://doi.org/${doi}` : asString(item?.id),
      citations: Math.max(0, asNumber(item?.cited_by_count, 0)),
      sources: ['openalex'],
      sourceIds: openAlexId ? { openalex: openAlexId } : {},
    })
  }
  return works
}

async function fetchWithTimeout(fetchImpl, url, options = {}, timeoutMs = 25000) {
  return fetchImpl(url, { ...options, signal: AbortSignal.timeout(timeoutMs) })
}

async function readErrorBody(response) {
  try {
    const text = await response.text()
    try {
      const parsed = JSON.parse(text)
      return cleanText(parsed?.message || parsed?.error_description || parsed?.error || parsed?.detail || text).slice(0, 300)
    } catch {
      return cleanText(text).slice(0, 300)
    }
  } catch {
    return ''
  }
}

async function fetchOrcidRecord(orcid, fetchImpl = fetch) {
  const url = `https://pub.orcid.org/v3.0/${encodeURIComponent(orcid)}/record`
  let response
  try {
    response = await fetchWithTimeout(fetchImpl, url, { headers: { Accept: 'application/json', 'User-Agent': UA } })
  } catch (error) {
    throw new ProviderError('ORCID_NETWORK', `Could not reach the ORCID public API: ${error?.message || 'network error'}`)
  }
  if (response.status === 404) throw new ProviderError('ORCID_NOT_FOUND', `No public ORCID record was found for ${orcid}.`)
  if (!response.ok) {
    const detail = await readErrorBody(response)
    throw new ProviderError('ORCID_HTTP', `ORCID API returned HTTP ${response.status}${detail ? `: ${detail}` : ''}`, { status: response.status })
  }
  return response.json()
}

async function fetchOpenAlexAuthor(orcid, fetchImpl = fetch) {
  const url = `https://api.openalex.org/authors/${encodeURIComponent(`https://orcid.org/${orcid}`)}`
  try {
    const response = await fetchWithTimeout(fetchImpl, url, { headers: { Accept: 'application/json', 'User-Agent': UA } })
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  }
}

async function fetchOpenAlexWorksForOrcid(orcid, fetchImpl = fetch, limit = 100) {
  const filter = `author.orcid:https://orcid.org/${orcid}`
  const params = new URLSearchParams({
    filter,
    'per-page': String(limit),
    sort: 'cited_by_count:desc',
    select: 'id,doi,title,publication_year,cited_by_count,authorships,primary_location,type',
  })
  const url = `https://api.openalex.org/works?${params.toString()}`
  try {
    const response = await fetchWithTimeout(fetchImpl, url, { headers: { Accept: 'application/json', 'User-Agent': UA } })
    if (!response.ok) return { works: [], error: `HTTP ${response.status}` }
    const json = await response.json()
    return { works: normalizeOpenAlexWorks(json.results || []), total: asNumber(json.meta?.count, 0) }
  } catch (error) {
    return { works: [], error: error?.message || 'network error' }
  }
}

/**
 * Fetch and normalize everything available for an ORCID iD.
 * OpenAlex is treated as optional enrichment: an ORCID record must exist, but
 * a failed or empty OpenAlex lookup does not fail the whole sync.
 */
export async function fetchOrcidSync(input, { fetchImpl = fetch, timestamp = nowIso() } = {}) {
  const orcid = normalizeOrcid(input)
  if (!orcid || !orcidChecksumValid(orcid)) {
    throw new ProviderError('ORCID_INVALID', 'Enter a valid ORCID iD, for example 0000-0002-1825-0097.')
  }
  const record = await fetchOrcidRecord(orcid, fetchImpl)
  const normalized = normalizeOrcidRecord(record, orcid, timestamp)
  const [authorResult, worksResult] = await Promise.all([
    fetchOpenAlexAuthor(orcid, fetchImpl),
    fetchOpenAlexWorksForOrcid(orcid, fetchImpl, 100),
  ])
  const openAlexAuthor = authorResult ? normalizeOpenAlexAuthor(authorResult, timestamp) : null
  const diagnostics = {
    orcidFound: true,
    openAlexFound: Boolean(openAlexAuthor),
    openAlexWorksFound: worksResult.works.length,
    openAlexError: worksResult.error || null,
  }
  return {
    source: 'orcid',
    basics: { ...normalized.basics, ...(openAlexAuthor?.basics || {}) },
    education: normalized.education,
    appointments: normalized.appointments,
    works: [...normalized.works, ...worksResult.works],
    metrics: openAlexAuthor?.metrics || null,
    diagnostics,
    fetchedAt: timestamp,
  }
}

/* -------------------------------------------------------------------------- */
/* Web of Science (Clarivate Starter API)                                     */
/* -------------------------------------------------------------------------- */

function wosCitations(doc) {
  const rows = Array.isArray(doc?.citations) ? doc.citations : []
  if (!rows.length) return 0
  const core = rows.find((row) => asString(row?.db).toLowerCase() === 'wos')
  const chosen = core || rows[0]
  return Math.max(0, asNumber(chosen?.count, 0))
}

export function normalizeWosDocument(doc) {
  const title = cleanText(doc?.title?.value ?? doc?.title)
  if (!title) return null
  const source = doc?.source || {}
  const authors = (doc?.names?.authors || [])
    .map((author) => cleanText(author?.displayName ?? author?.display_name ?? [author?.lastName, author?.firstName].filter(Boolean).join(', ')))
    .filter(Boolean)
  const rawDoi = doc?.identifiers?.doi ?? doc?.identifiers?.DOI ?? doc?.doi
  const doi = stripDoi(rawDoi)
  const uid = asString(doc?.uid)
  const types = Array.isArray(doc?.types) ? doc.types : Array.isArray(doc?.sourceTypes) ? doc.sourceTypes : []
  const year = asNumber(source.publishYear ?? source.publish_year ?? source.publish_year, 0) || null
  const volume = asString(source.volume ?? source.volume)
  const issue = asString(source.issue)
  const pages = source.pages || {}
  const pageRange = [asString(pages.begin ?? pages.start), asString(pages.end ?? pages.end)].filter(Boolean).join('-')
  const venue = cleanText(source.sourceTitle ?? source.source_title ?? source.title)
  const work = {
    title,
    authors,
    venue,
    year,
    type: mapWosType(types[0]),
    doi,
    url: asString(doc?.links?.record) || (uid ? `https://www.webofscience.com/wos/woscc/full-record/${uid}` : doi ? `https://doi.org/${doi}` : ''),
    citations: wosCitations(doc),
    sources: ['wos'],
    sourceIds: uid ? { wos: uid } : {},
  }
  const extra = [volume && `Vol. ${volume}`, issue && `No. ${issue}`, pageRange && `pp. ${pageRange}`].filter(Boolean).join(', ')
  if (extra) work.note = extra
  return work
}

export function normalizeWosResponse(json) {
  const hits = Array.isArray(json?.hits)
    ? json.hits
    : Array.isArray(json?.documents)
      ? json.documents
      : Array.isArray(json?.Documents)
        ? json.Documents
        : []
  const works = hits.map(normalizeWosDocument).filter(Boolean)
  const meta = json?.metadata || json?.meta || {}
  const total = asNumber(meta.total ?? json?.total, works.length)
  return { works, total, returned: works.length }
}

/**
 * Fill missing citation counts from OpenAlex by DOI. This is best-effort and
 * never makes a WoS import fail when OpenAlex is unavailable.
 */
export async function enrichCitationCounts(works, fetchImpl = fetch) {
  const byDoi = new Map()
  for (const work of works) {
    if (work.doi) byDoi.set(work.doi, work)
  }
  const dois = [...byDoi.keys()]
  if (!dois.length) return { works, enriched: 0, error: null }
  let enriched = 0
  let error = null
  for (let start = 0; start < dois.length; start += 25) {
    const batch = dois.slice(start, start + 25)
    const params = new URLSearchParams({
      filter: `doi:${batch.join('|')}`,
      'per-page': '50',
      select: 'doi,cited_by_count',
    })
    try {
      const response = await fetchWithTimeout(fetchImpl, `https://api.openalex.org/works?${params.toString()}`, {
        headers: { Accept: 'application/json', 'User-Agent': UA },
      })
      if (!response.ok) {
        error = `HTTP ${response.status}`
        continue
      }
      const json = await response.json()
      for (const row of json.results || []) {
        const doi = stripDoi(row?.doi)
        const work = byDoi.get(doi)
        if (!work) continue
        const oa = Math.max(0, asNumber(row?.cited_by_count, 0))
        if (oa > (work.citations || 0)) {
          work.citations = oa
          if (!work.sources.includes('openalex')) work.sources.push('openalex')
          enriched += 1
        }
      }
    } catch (err) {
      error = err?.message || 'network error'
    }
  }
  return { works, enriched, error }
}

export async function fetchWosSync(input, { fetchImpl = fetch, timestamp = nowIso(), enrich = true } = {}) {
  const apiKey = asString(input?.apiKey)
  const query = asString(input?.query)
  const limitRaw = asNumber(input?.limit, 25)
  const limit = Math.min(50, Math.max(1, Math.trunc(limitRaw) || 25))
  if (!apiKey) throw new ProviderError('WOS_KEY_MISSING', 'Enter your Clarivate Web of Science API key.')
  if (!query) throw new ProviderError('WOS_QUERY_MISSING', 'Enter a Web of Science query, for example AU=(Zhang Wei).')

  const params = new URLSearchParams({
    q: query,
    db: 'WOS',
    limit: String(limit),
    page: '1',
  })
  let response
  try {
    response = await fetchWithTimeout(fetchImpl, `https://api.clarivate.com/apis/wos-starter/v1/documents?${params.toString()}`, {
      headers: { Accept: 'application/json', 'X-ApiKey': apiKey, 'User-Agent': UA },
    }, 30000)
  } catch (error) {
    throw new ProviderError('WOS_NETWORK', `Could not reach the Web of Science API: ${error?.message || 'network error'}`)
  }
  if (response.status === 401 || response.status === 403) {
    throw new ProviderError('WOS_AUTH', 'Web of Science rejected the API key. Check that the key is active and entitled to the Starter API.', { status: response.status })
  }
  if (response.status === 429) {
    throw new ProviderError('WOS_RATE_LIMIT', 'The Web of Science API rate limit was reached. Try again later.', { status: 429 })
  }
  if (!response.ok) {
    const detail = await readErrorBody(response)
    throw new ProviderError('WOS_HTTP', `Web of Science API returned HTTP ${response.status}${detail ? `: ${detail}` : ''}`, { status: response.status })
  }
  let json
  try {
    json = await response.json()
  } catch {
    throw new ProviderError('WOS_PARSE', 'The Web of Science API returned an unreadable response.')
  }
  const normalized = normalizeWosResponse(json)
  let enriched = 0
  let enrichError = null
  if (enrich && normalized.works.length) {
    const result = await enrichCitationCounts(normalized.works, fetchImpl)
    enriched = result.enriched
    enrichError = result.error
  }
  return {
    source: 'wos',
    works: normalized.works,
    total: normalized.total,
    returned: normalized.returned,
    query,
    diagnostics: { enriched, openAlexError: enrichError },
    fetchedAt: timestamp,
  }
}
