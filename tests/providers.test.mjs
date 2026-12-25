import assert from 'node:assert/strict'
import {
  ProviderError,
  normalizeOrcid,
  orcidChecksumValid,
  normalizeOrcidRecord,
  normalizeOpenAlexAuthor,
  normalizeOpenAlexWorks,
  normalizeWosResponse,
  fetchOrcidSync,
  fetchWosSync,
} from '../lib/providers.js'

assert.equal(normalizeOrcid('https://orcid.org/0000-0002-1825-0097/'), '0000-0002-1825-0097')
assert.equal(normalizeOrcid('0000000218250097'), '0000-0002-1825-0097')
assert.equal(orcidChecksumValid('0000-0002-1825-0097'), true)
assert.equal(orcidChecksumValid('0000-0002-1825-0098'), false)
assert.equal(normalizeOrcid('not-an-orcid'), '')

const orcidRecord = {
  person: {
    name: { 'given-names': { value: 'Thomas B.' }, 'family-name': { value: 'Hickey' }, 'credit-name': null },
    biography: { content: 'A researcher in library and information science.' },
    keywords: { keyword: [{ content: 'information retrieval' }, { content: 'digital libraries' }] },
    'researcher-urls': { 'researcher-url': [{ url: { value: 'https://example.org/hickey' } }] },
  },
  'activities-summary': {
    educations: {
      'affiliation-group': [{ summaries: [{ 'education-summary': {
        'put-code': 1, 'role-title': 'Ph.D.', 'department-name': 'Library and Information Science',
        'start-date': null, 'end-date': { year: { value: '1977' } },
        organization: { name: 'University of Illinois', address: { city: 'Urbana', region: 'IL', country: 'US' } },
      } }] }],
    },
    employments: {
      'affiliation-group': [{ summaries: [{ 'employment-summary': {
        'put-code': 2, 'role-title': 'Chief Scientist', 'department-name': 'Research',
        'start-date': { year: { value: '1977' } }, 'end-date': { year: { value: '2016' } },
        organization: { name: 'OCLC', address: { city: 'Dublin', region: 'OH', country: 'US' } },
      } }] }],
    },
    works: {
      group: [{
        'external-ids': { 'external-id': [{ 'external-id-type': 'doi', 'external-id-value': '10.5555/12345680' }] },
        'work-summary': [{
          'put-code': 3, title: { title: { value: 'A Methodology' } }, type: 'journal-article',
          'journal-title': { value: 'Journal of Psychoceramics' }, 'publication-date': { year: { value: '2012' } },
          url: null,
        }],
      }],
    },
  },
}
const normalized = normalizeOrcidRecord(orcidRecord, '0000-0002-1694-233X', '2026-01-01T00:00:00.000Z')
assert.equal(normalized.basics.orcid, '0000-0002-1694-233X')
assert.equal(normalized.basics.name, 'Thomas B. Hickey')
assert.equal(normalized.basics.bio, 'A researcher in library and information science.')
assert.equal(normalized.basics.interests.length, 2)
assert.equal(normalized.education.length, 1)
assert.equal(normalized.education[0].school, 'University of Illinois')
assert.equal(normalized.appointments.length, 1)
assert.equal(normalized.appointments[0].position, 'Chief Scientist')
assert.equal(normalized.works.length, 1)
assert.equal(normalized.works[0].doi, '10.5555/12345680')
assert.equal(normalized.works[0].type, 'article')

const openAlexAuthor = normalizeOpenAlexAuthor({
  display_name: 'Marina Martínez', works_count: 231, cited_by_count: 670,
  summary_stats: { h_index: 13, i10_index: 15, '2yr_mean_citedness': 1.7 },
  counts_by_year: [{ year: 2025, works_count: 28, cited_by_count: 102 }, { year: 2026, works_count: 157, cited_by_count: 109 }],
  last_known_institutions: [{ display_name: 'Wesleyan University' }],
})
assert.equal(openAlexAuthor.metrics.citedBy, 670)
assert.equal(openAlexAuthor.metrics.hIndex, 13)
assert.equal(openAlexAuthor.metrics.i10Index, 15)
assert.equal(openAlexAuthor.metrics.countsByYear.length, 2)
assert.equal(openAlexAuthor.basics.affiliation, 'Wesleyan University')
const openAlexWorks = normalizeOpenAlexWorks([{
  id: 'https://openalex.org/W2508646516', doi: 'https://doi.org/10.1177/0269216316665562',
  title: 'Dignity therapy', publication_year: 2016, cited_by_count: 263,
  authorships: [{ author: { display_name: 'Marina Martínez' } }, { author: { display_name: 'María Arantzamendi' } }],
  primary_location: { source: { display_name: 'Palliative Medicine' } }, type: 'article',
}])
assert.equal(openAlexWorks[0].doi, '10.1177/0269216316665562')
assert.equal(openAlexWorks[0].authors.length, 2)
assert.equal(openAlexWorks[0].venue, 'Palliative Medicine')
assert.equal(openAlexWorks[0].year, 2016)
assert.equal(openAlexWorks[0].citations, 263)

const wosResponse = normalizeWosResponse({
  metadata: { total: 12, page: 1, limit: 2 },
  hits: [{
    uid: 'WOS:000000000000001', title: 'Graph-Aware Citations', types: ['Article'],
    source: { sourceTitle: 'Journal of Informetrics', publishYear: 2024, volume: '18', issue: '2', pages: { begin: '1', end: '20' } },
    names: { authors: [{ displayName: 'Lin, Zhiyuan' }, { displayName: 'Chen, Mei' }] },
    citations: [{ db: 'WOS', count: 42 }, { db: 'BCI', count: 2 }],
    identifiers: { doi: '10.5555/wos.1' },
    links: { record: 'https://www.webofscience.com/wos/woscc/full-record/WOS:000000000000001' },
  }],
})
assert.equal(wosResponse.total, 12)
assert.equal(wosResponse.works.length, 1)
assert.equal(wosResponse.works[0].title, 'Graph-Aware Citations')
assert.equal(wosResponse.works[0].citations, 42)
assert.equal(wosResponse.works[0].authors.length, 2)
assert.equal(wosResponse.works[0].venue, 'Journal of Informetrics')
assert.equal(wosResponse.works[0].note, 'Vol. 18, No. 2, pp. 1-20')
assert.equal(wosResponse.works[0].sources[0], 'wos')

function responseJson(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
}
const fakeFetch = async (url) => {
  const value = String(url)
  if (value.includes('pub.orcid.org')) return responseJson(200, orcidRecord)
  if (value.includes('/authors/')) return responseJson(200, { display_name: 'Thomas B. Hickey', works_count: 1, cited_by_count: 5, summary_stats: { h_index: 1, i10_index: 0 }, counts_by_year: [], last_known_institutions: [] })
  if (value.includes('/works?')) return responseJson(200, { results: [{ id: 'https://openalex.org/W1', title: 'OpenAlex Work', publication_year: 2020, cited_by_count: 8, authorships: [], primary_location: { source: { display_name: 'Journal' } }, type: 'article', doi: 'https://doi.org/10.5555/12345680' }], meta: { count: 1 } })
  if (value.includes('api.clarivate.com')) return responseJson(200, { metadata: { total: 1 }, hits: [{ uid: 'WOS:1', title: 'WoS Work', types: ['Article'], source: { sourceTitle: 'Journal', publishYear: 2021 }, names: { authors: [{ displayName: 'Hickey, T.' }] }, citations: [{ db: 'WOS', count: 2 }], identifiers: { doi: '10.5555/wos' } }] })
  throw new Error(`unexpected URL ${value}`)
}
const synced = await fetchOrcidSync('0000-0002-1694-233X', { fetchImpl: fakeFetch, timestamp: '2026-01-01T00:00:00.000Z' })
assert.equal(synced.source, 'orcid')
assert.equal(synced.diagnostics.orcidFound, true)
assert.equal(synced.diagnostics.openAlexFound, true)
assert.equal(synced.works.length, 2)
assert.equal(synced.metrics.citedBy, 5)
assert.equal(synced.basics.name, 'Thomas B. Hickey')
assert.equal(synced.fetchedAt, '2026-01-01T00:00:00.000Z')
await assert.rejects(() => fetchOrcidSync('0000-0002-1694-233', { fetchImpl: fakeFetch }), (error) => error instanceof ProviderError && error.code === 'ORCID_INVALID')
const fakeNotFound = async () => new Response('{"message":"not found"}', { status: 404 })
await assert.rejects(() => fetchOrcidSync('0000-0002-1825-0097', { fetchImpl: fakeNotFound }), (error) => error.code === 'ORCID_NOT_FOUND')

const wosFetch = async (url) => {
  const value = String(url)
  if (value.includes('api.clarivate.com')) return responseJson(200, { metadata: { total: 1 }, hits: [{ uid: 'WOS:1', title: 'WoS Work', types: ['Article'], source: { sourceTitle: 'Journal', publishYear: 2021 }, names: { authors: [{ displayName: 'Hickey, T.' }] }, citations: [{ db: 'WOS', count: 2 }], identifiers: { doi: '10.5555/wos' } }] })
  if (value.includes('api.openalex.org/works')) return responseJson(200, { results: [{ doi: 'https://doi.org/10.5555/wos', cited_by_count: 9 }] })
  throw new Error(`unexpected URL ${value}`)
}
const wosSync = await fetchWosSync({ apiKey: 'secret-key', query: 'AU=(Hickey)', limit: 5 }, { fetchImpl: wosFetch, timestamp: '2026-01-02T00:00:00.000Z' })
assert.equal(wosSync.source, 'wos')
assert.equal(wosSync.total, 1)
assert.equal(wosSync.returned, 1)
assert.equal(wosSync.works[0].citations, 9)
assert.equal(wosSync.works[0].sources.includes('openalex'), true)
assert.equal(wosSync.diagnostics.enriched, 1)
assert.equal(wosSync.fetchedAt, '2026-01-02T00:00:00.000Z')
const wosAuth = async () => new Response('{"message":"Invalid API key"}', { status: 401 })
await assert.rejects(() => fetchWosSync({ apiKey: 'bad', query: 'AU=(x)' }, { fetchImpl: wosAuth }), (error) => error.code === 'WOS_AUTH')
await assert.rejects(() => fetchWosSync({ apiKey: '', query: 'AU=(x)' }), (error) => error.code === 'WOS_KEY_MISSING')
await assert.rejects(() => fetchWosSync({ apiKey: 'x', query: '' }), (error) => error.code === 'WOS_QUERY_MISSING')

console.log('provider tests passed')
