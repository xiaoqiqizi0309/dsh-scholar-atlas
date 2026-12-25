import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const out = path.join(root, 'tests', 'out')
fs.mkdirSync(out, { recursive: true })

let captured = null
globalThis.window = {
  __ModuleLoader__: {
    load(definition) { captured = definition },
  },
}
await import(pathToFileURL(path.join(root, 'client.js')).href)
assert.ok(captured, 'client bundle registered itself')
assert.equal(captured.id, 'dsh-scholar-atlas')
const stubReact = {
  createElement() { return null },
  useState() { return [null, () => {}] },
  useEffect() {},
  useMemo() { return null },
  useRef() { return { current: null } },
  useCallback() { return () => {} },
}
const mod = captured.factory((name) => {
  if (name === 'react') return stubReact
  throw new Error(`unexpected module: ${name}`)
})
assert.equal(mod.isPlugin, true)
assert.deepEqual(mod.inject, ['slots', 'locale'])
assert.equal(typeof mod.apply, 'function')
const T = mod.__test
assert.ok(T, 'test hooks exposed')

// Locale dictionaries ---------------------------------------------------------
for (const [key, pair] of Object.entries(T.MESSAGES)) {
  assert.equal(pair.length, 2, `locale pair for ${key}`)
  assert.ok(pair[0] && pair[1], `non-empty translations for ${key}`)
}
for (const lang of ['zh', 'en']) {
  const dict = T.localeDict(lang)
  assert.equal(Object.keys(dict).length, Object.keys(T.MESSAGES).length)
}

// Profile + demo -------------------------------------------------------------
const demo = T.createDemoProfile()
assert.equal(demo.demo, true)
assert.equal(demo.works.length, 10)
assert.equal(demo.education.length, 3)
const metrics = T.computeDerivedMetrics(demo)
assert.equal(metrics.citedBy, 1151)
assert.equal(metrics.worksCount, 10)
assert.equal(metrics.hIndex, 10)
assert.equal(metrics.i10Index, 10)
const completeness = T.profileCompleteness(demo)
assert.ok(completeness.score >= 85 && completeness.score <= 100, `demo completeness ${completeness.score}`)
assert.ok(T.looksLikeProfile(demo))
assert.equal(T.looksLikeProfile({ hello: 'world' }), false)
const normalized = T.normalizeProfile({ basics: { name: 'Ada', interests: 'A, B' }, works: [{ title: 'T', authors: 'A; B', year: '2020' }] })
assert.equal(normalized.basics.interests.length, 2)
assert.equal(normalized.works[0].authors.length, 2)
assert.equal(normalized.works[0].year, 2020)

// Importers ------------------------------------------------------------------
const bib = `@article{smith2020,
  title = {A {Graph} Study of Citations},
  author = {Smith, John and Doe, Jane},
  journal = {Journal of Tests},
  year = {2020},
  doi = {10.1000/abc.1},
  citations = {42}
}
@inproceedings{lee2022,
  title = "Another Paper",
  author = "Lee, Min and Park, Soo",
  booktitle = {Proceedings of Testing},
  year = 2022
}`
const bibParsed = T.parseBibTeX(bib)
assert.equal(bibParsed.format, 'bibtex')
assert.equal(bibParsed.works.length, 2)
assert.equal(bibParsed.works[0].title, 'A Graph Study of Citations')
assert.deepEqual(bibParsed.works[0].authors, ['John Smith', 'Jane Doe'])
assert.equal(bibParsed.works[0].citations, 42)
assert.equal(bibParsed.works[1].type, 'conference')
assert.equal(T.detectImportFormat(bib), 'bibtex')

const ris = `TY  - JOUR
TI  - A RIS Paper
AU  - Alpha, Ann
AU  - Beta, Bob
JO  - Journal of RIS
PY  - 2021
DO  - 10.1000/ris
UR  - https://doi.org/10.1000/ris
ER  -
TY  - CONF
TI  - A RIS Conference Paper
AU  - Gamma, Gia
T2  - Proceedings of RIS
PY  - 2022/05/01
ER  -`
const risParsed = T.parseRIS(ris)
assert.equal(risParsed.works.length, 2)
assert.equal(risParsed.works[0].authors.length, 2)
assert.equal(risParsed.works[0].venue, 'Journal of RIS')
assert.equal(risParsed.works[1].type, 'conference')
assert.equal(risParsed.works[1].year, 2022)
assert.equal(T.detectImportFormat(ris), 'ris')

const wos = `FN Clarivate Analytics Web of Science
VR 1.0
PT J
AU Smith, John
AU Doe, Jane
TI A WoS Tagged Paper
SO JOURNAL OF TAGGED TESTS
PY 2023
DI 10.1000/wos.1
TC 12
UT WOS:000000000000001
ER
EF`
const wosParsed = T.parseWosTagged(wos)
assert.equal(wosParsed.works.length, 1)
assert.equal(wosParsed.works[0].title, 'A WoS Tagged Paper')
assert.equal(wosParsed.works[0].citations, 12)
assert.equal(wosParsed.works[0].sources[0], 'wos')
assert.equal(wosParsed.works[0].authors.length, 2)
assert.equal(T.detectImportFormat(wos), 'wos')

const csv = `Article Title,Authors,Source Title,Publication Year,DOI,Times Cited,Document Type
"Title, With Comma",Alpha A; Beta B,Journal of CSV,2024,10.1000/csv,7,Article
"Second Paper",Gamma G,Proceedings of CSV,2023,,3,Proceedings Paper`
const csvParsed = T.parseCSV(csv)
assert.equal(csvParsed.works.length, 2)
assert.equal(csvParsed.works[0].title, 'Title, With Comma')
assert.deepEqual(csvParsed.works[0].authors, ['Alpha A', 'Beta B'])
assert.equal(csvParsed.works[0].citations, 7)
assert.equal(csvParsed.works[1].type, 'conference')
assert.equal(T.detectImportFormat(csv), 'csv')
assert.throws(() => T.parseCSV('foo,bar\n1,2'), /IMPORT_HEADER/)
assert.throws(() => T.parseImport('', 'auto'), /IMPORT_EMPTY/)
assert.throws(() => T.parseImport('{"basics":{}}', 'auto'), /IMPORT_JSON/)
assert.equal(T.parseImport(csv, 'auto').format, 'csv')

// Merge/dedupe ---------------------------------------------------------------
const merged = T.mergeWorks([
  { id: 'a', title: 'Existing', doi: '10.1/x', citations: 3, sources: ['orcid'], authors: ['A'] },
  { id: 'b', title: 'Old title', year: 2020, citations: 10, sources: ['manual'] },
], [
  { id: 'c', title: 'Existing', doi: '10.1/x', citations: 8, sources: ['openalex'], venue: 'V', authors: ['A', 'B'] },
  { id: 'd', title: 'Old Title', year: 2020, citations: 5, sources: ['wos'] },
  { id: 'e', title: 'Brand New', year: 2024, citations: 0, sources: ['manual'] },
])
assert.equal(merged.works.length, 3)
assert.equal(merged.added, 1)
assert.equal(merged.works[0].citations, 8)
assert.deepEqual(merged.works[0].sources.sort(), ['openalex', 'orcid'])
assert.equal(merged.works[0].venue, 'V')

// Provider merge -------------------------------------------------------------
const providerData = {
  source: 'orcid',
  fetchedAt: '2026-01-02T03:04:05.000Z',
  basics: { orcid: '0000-0002-1825-0097', name: 'Josiah Carberry', nameEn: 'Josiah Carberry', interests: ['Psychoceramics'] },
  education: [{ degree: 'Ph.D.', school: 'Brown University', start: '2000', end: '2005' }],
  appointments: [{ position: 'Professor', organization: 'Brown University', start: '2005', end: '' }],
  works: [{ title: 'A Methodology', doi: '10.5555/12345680', year: 2012, citations: 0, sources: ['orcid'], venue: 'Journal' }],
  metrics: { citedBy: 10, worksCount: 1, hIndex: 1, i10Index: 0, countsByYear: [{ year: 2012, works: 1, citations: 10 }], source: 'OpenAlex', updatedAt: '2026-01-02T03:04:05.000Z' },
}
const empty = T.createEmptyProfile()
const synced = T.mergeProviderData(empty, providerData, 'orcid').profile
assert.equal(synced.basics.name, 'Josiah Carberry')
assert.equal(synced.basics.orcid, '0000-0002-1825-0097')
assert.equal(synced.education.length, 1)
assert.equal(synced.appointments.length, 1)
assert.equal(synced.works.length, 1)
assert.equal(synced.works[0].sources.includes('orcid'), true)
assert.equal(synced.metrics.citedBy, 10)
assert.equal(synced.connectors.orcid.lastResult.worksAdded, 1)
const syncedAgain = T.mergeProviderData(synced, providerData, 'orcid').profile
assert.equal(syncedAgain.education.length, 1)
assert.equal(syncedAgain.works.length, 1)
assert.equal(syncedAgain.works[0].citations, 0)
const fromDemo = T.mergeProviderData(demo, providerData, 'orcid').profile
assert.equal(fromDemo.demo, false)
assert.equal(fromDemo.works.length, 1, 'demo data replaced, not merged')
assert.equal(fromDemo.metrics.citedBy, 10)

const wosData = {
  source: 'wos', fetchedAt: '2026-02-01T00:00:00.000Z', query: 'AU=(Lin)', total: 2, returned: 2,
  works: [
    { title: 'WoS One', year: 2025, citations: 5, sources: ['wos'], authors: ['Lin, Z'], doi: '10.1000/w1' },
    { title: 'WoS Two', year: 2024, citations: 1, sources: ['wos'], authors: ['Lin, Z'] },
  ],
}
const withWos = T.mergeProviderData(synced, wosData, 'wos').profile
assert.equal(withWos.works.length, 3)
assert.equal(withWos.connectors.wos.total, 2)
assert.equal(withWos.works.find((w) => w.title === 'WoS One').citations, 5)

// Resume model ---------------------------------------------------------------
const resumeZh = T.buildResume(demo, 'zh', { maxWorks: 4, includeMetrics: true })
assert.equal(resumeZh.name, '林知远')
assert.equal(resumeZh.sections.some((s) => s.id === 'education'), true)
const worksZh = resumeZh.sections.find((s) => s.id === 'works')
assert.equal(worksZh.heading, '代表性成果')
assert.equal(worksZh.entries.length, 4)
assert.equal(worksZh.entries[0].title, 'Graph-aware citation recommendation with interpretable contrastive learning')
const resumeEn = T.buildResume(demo, 'en', { maxWorks: 50, includeMetrics: true })
assert.equal(resumeEn.name, 'Zhiyuan Lin')
assert.equal(resumeEn.sections.find((s) => s.id === 'works').entries.length, 10)
assert.equal(resumeEn.sections.find((s) => s.id === 'works').heading, 'Publications')
const resumeAll = T.buildResume(demo, 'en', { allWorks: true, maxWorks: 1, includeMetrics: true })
assert.equal(resumeAll.sections.find((s) => s.id === 'works').entries.length, 10)
const hostile = T.normalizeProfile({ basics: { name: '<img src=x onerror=1>', bio: '<script>alert(1)</script>' }, works: [{ title: '<b>x</b>', authors: [] }] })
const hostileHtml = T.buildResumeHtmlDocument(T.buildResume(hostile, 'en', {}))
assert.equal(hostileHtml.includes('<script>alert(1)</script>'), false)
assert.equal(hostileHtml.includes('<img src=x'), false)
assert.ok(hostileHtml.includes('&lt;img src=x'))
assert.equal(T.buildDocxFilename(demo, 'en'), 'Zhiyuan_Lin_CV_EN.docx')
assert.equal(T.buildDocxFilename({ ...demo, basics: { name: '王/小明' } }, 'zh').includes('/'), false)

// DOCX package ---------------------------------------------------------------
const bytesEn = T.buildDocxBytes(demo, 'en', { maxWorks: 5, includeMetrics: true })
const bytesZh = T.buildDocxBytes(demo, 'zh', { maxWorks: 5, includeMetrics: true })
assert.ok(bytesEn instanceof Uint8Array)
assert.equal(bytesEn[0], 0x50)
assert.equal(bytesEn[1], 0x4b)
fs.writeFileSync(path.join(out, 'sample-en.docx'), bytesEn)
fs.writeFileSync(path.join(out, 'sample-zh.docx'), bytesZh)
const parts = T.buildDocxParts(T.buildResume(demo, 'en', {}))
assert.equal(parts.length, 8)
assert.ok(parts.find((p) => p.name === 'word/document.xml').data.includes('w:body'))
assert.ok(parts.find((p) => p.name === 'word/document.xml').data.includes('Zhiyuan Lin'))
assert.ok(parts.find((p) => p.name === 'word/document.xml').data.includes('w:sectPr'))
const malformed = parts.find((p) => p.name === 'word/document.xml').data
assert.equal((malformed.match(/<w:p>/g) || []).length, (malformed.match(/<\/w:p>/g) || []).length)

console.log('client tests passed')
