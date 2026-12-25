    /* ------------------------------------------------------------------ */
    /* Core data, importers, resume model and DOCX writer                  */
    /* ------------------------------------------------------------------ */

    const NS = 'scholarAtlas'
    const PROFILE_VERSION = 1
    const MAX_IMPORT_BYTES = 8 * 1024 * 1024

    function nowIso() { return new Date().toISOString() }
    function newId(prefix) {
      try {
        if (typeof crypto !== 'undefined' && crypto.randomUUID) return `${prefix || 'item'}-${crypto.randomUUID().slice(0, 8)}`
      } catch (err) { /* fall through */ }
      return `${prefix || 'item'}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
    }
    function txt(value) {
      if (value === null || value === undefined) return ''
      return String(value).replace(/\s+/g, ' ').trim()
    }
    function textArea(value) {
      if (value === null || value === undefined) return ''
      return String(value).replace(/\r\n/g, '\n').trim()
    }
    function num(value, fallback) {
      const n = Number(value)
      return Number.isFinite(n) ? n : (fallback === undefined ? 0 : fallback)
    }
    function intOrNull(value) {
      if (value === null || value === undefined || value === '') return null
      const n = Number(value)
      return Number.isFinite(n) ? Math.max(0, Math.round(n)) : null
    }
    function splitTags(value) {
      if (Array.isArray(value)) return value.map(txt).filter(Boolean)
      return String(value || '').split(/[,，;；\n]/).map(txt).filter(Boolean)
    }
    function pickText(obj, key, lang) {
      const entry = obj || {}
      if (lang === 'en') return txt(entry[`${key}En`]) || txt(entry[key])
      return txt(entry[key]) || txt(entry[`${key}En`])
    }
    function pickName(profile, lang) {
      const b = profile.basics || {}
      return lang === 'en' ? (txt(b.nameEn) || txt(b.name)) : (txt(b.name) || txt(b.nameEn))
    }
    function pickInterests(profile, lang) {
      const b = profile.basics || {}
      const primary = lang === 'en' ? b.interestsEn : b.interests
      const backup = lang === 'en' ? b.interests : b.interestsEn
      return (primary && primary.length ? primary : backup) || []
    }
    function fmtNum(value) {
      const n = Number(value)
      if (!Number.isFinite(n)) return '—'
      return n.toLocaleString('en-US')
    }
    function fmtDate(value, lang) {
      if (!value) return ''
      const d = new Date(value)
      if (Number.isNaN(d.getTime())) return ''
      try {
        return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'zh-CN', { year: 'numeric', month: 'short', day: 'numeric' }).format(d)
      } catch (err) { return d.toISOString().slice(0, 10) }
    }
    function fmtRange(start, end, lang) {
      const a = txt(start)
      const b = txt(end)
      if (!a && !b) return ''
      if (!b) return `${a} – ${lang === 'en' ? 'Present' : '至今'}`
      if (!a) return b
      return `${a} – ${b}`
    }
    function stripDoi(value) {
      let v = txt(value).toLowerCase()
      v = v.replace(/^https?:\/\/(?:dx\.)?doi\.org\//, '').replace(/^doi:\s*/, '').trim()
      return v.replace(/[.,;\s]+$/, '')
    }
    function yearOf(value) {
      const m = String(value || '').match(/(19|20)\d{2}/)
      return m ? Number(m[0]) : null
    }

    /* ---------------------------- schema ------------------------------- */

    const BASIC_FIELDS = [
      'name', 'nameEn', 'title', 'titleEn', 'affiliation', 'affiliationEn',
      'location', 'locationEn', 'email', 'phone', 'homepage', 'orcid', 'wosId',
      'researchGate', 'googleScholar', 'linkedin', 'bio', 'bioEn',
    ]

    function normalizeBasics(raw) {
      const source = raw && typeof raw === 'object' ? raw : {}
      const out = {}
      for (const key of BASIC_FIELDS) out[key] = txt(source[key])
      out.interests = splitTags(source.interests)
      out.interestsEn = splitTags(source.interestsEn)
      out.orcid = normalizeOrcidLocal(out.orcid)
      return out
    }

    function normalizeOrcidLocal(value) {
      let v = txt(value).replace(/^https?:\/\/(?:www\.)?orcid\.org\//i, '').replace(/\/+$/, '').toUpperCase()
      if (/^\d{16}$/.test(v)) v = `${v.slice(0, 4)}-${v.slice(4, 8)}-${v.slice(8, 12)}-${v.slice(12)}`
      return /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(v) ? v : txt(value)
    }

    function makeLocalized(raw, fields) {
      const out = {}
      for (const field of fields) out[field] = textArea(raw && raw[field])
      return out
    }

    function normalizeEducation(raw) {
      const e = makeLocalized(raw, ['degree', 'degreeEn', 'school', 'schoolEn', 'major', 'majorEn', 'location', 'start', 'end', 'gpa', 'note', 'noteEn'])
      return { id: txt(raw && raw.id) || newId('edu'), ...e, source: txt(raw && raw.source) }
    }
    function normalizeAppointment(raw) {
      const e = makeLocalized(raw, ['position', 'positionEn', 'organization', 'organizationEn', 'location', 'start', 'end', 'note', 'noteEn'])
      return { id: txt(raw && raw.id) || newId('appt'), ...e, source: txt(raw && raw.source) }
    }
    function normalizeAchievement(raw) {
      const e = makeLocalized(raw, ['title', 'titleEn', 'issuer', 'issuerEn', 'year', 'note', 'noteEn'])
      const category = ['award', 'honor', 'patent', 'editorial', 'other'].includes(raw && raw.category) ? raw.category : 'award'
      return { id: txt(raw && raw.id) || newId('award'), ...e, category }
    }
    function normalizeProject(raw) {
      const e = makeLocalized(raw, ['title', 'titleEn', 'funder', 'funderEn', 'role', 'roleEn', 'start', 'end', 'amount', 'note', 'noteEn'])
      return { id: txt(raw && raw.id) || newId('proj'), ...e }
    }
    function normalizeService(raw) {
      const e = makeLocalized(raw, ['title', 'titleEn', 'organization', 'organizationEn', 'year', 'note', 'noteEn'])
      return { id: txt(raw && raw.id) || newId('svc'), ...e }
    }
    const WORK_TYPES = ['article', 'conference', 'book', 'chapter', 'preprint', 'thesis', 'patent', 'report', 'other']
    function normalizeWork(raw) {
      const w = raw && typeof raw === 'object' ? raw : {}
      const type = WORK_TYPES.includes(w.type) ? w.type : 'article'
      let authors = []
      if (Array.isArray(w.authors)) authors = w.authors.map(txt).filter(Boolean)
      else authors = splitTags(w.authors)
      const sources = Array.isArray(w.sources)
        ? w.sources.map(txt).filter(Boolean)
        : (w.source ? [txt(w.source)] : ['manual'])
      return {
        id: txt(w.id) || newId('work'),
        title: txt(w.title),
        authors,
        venue: txt(w.venue),
        year: yearOf(w.year),
        type,
        doi: stripDoi(w.doi),
        url: txt(w.url),
        citations: Math.max(0, Math.round(num(w.citations, 0))),
        sources: [...new Set(sources.length ? sources : ['manual'])],
        sourceIds: w.sourceIds && typeof w.sourceIds === 'object' ? { ...w.sourceIds } : {},
        note: txt(w.note),
      }
    }
    function normalizeMetrics(raw) {
      const m = raw && typeof raw === 'object' ? raw : {}
      const countsByYear = Array.isArray(m.countsByYear)
        ? m.countsByYear.map((row) => ({
          year: num(row && row.year, 0),
          works: Math.max(0, Math.round(num(row && row.works, 0))),
          citations: Math.max(0, Math.round(num(row && row.citations, 0))),
        })).filter((row) => row.year > 1900).sort((a, b) => a.year - b.year)
        : []
      return {
        citedBy: intOrNull(m.citedBy),
        worksCount: intOrNull(m.worksCount),
        hIndex: intOrNull(m.hIndex),
        i10Index: intOrNull(m.i10Index),
        countsByYear,
        source: txt(m.source),
        updatedAt: txt(m.updatedAt) || null,
      }
    }
    function createEmptyProfile() {
      const stamp = nowIso()
      return {
        version: PROFILE_VERSION,
        demo: false,
        basics: normalizeBasics({}),
        education: [],
        appointments: [],
        works: [],
        achievements: [],
        projects: [],
        service: [],
        metrics: normalizeMetrics({}),
        connectors: {
          orcid: { id: '', lastSync: null, lastResult: null },
          wos: { lastSync: null, query: '', total: null, returned: null },
          researchGate: { url: '', lastSync: null },
        },
        meta: { createdAt: stamp, updatedAt: stamp },
      }
    }
    function normalizeProfile(raw) {
      const p = raw && typeof raw === 'object' ? raw : {}
      const empty = createEmptyProfile()
      const connectors = p.connectors && typeof p.connectors === 'object' ? p.connectors : {}
      return {
        version: PROFILE_VERSION,
        demo: p.demo === true,
        basics: normalizeBasics(p.basics),
        education: (Array.isArray(p.education) ? p.education : []).map(normalizeEducation),
        appointments: (Array.isArray(p.appointments) ? p.appointments : []).map(normalizeAppointment),
        works: (Array.isArray(p.works) ? p.works : []).map(normalizeWork).filter((w) => w.title),
        achievements: (Array.isArray(p.achievements) ? p.achievements : []).map(normalizeAchievement),
        projects: (Array.isArray(p.projects) ? p.projects : []).map(normalizeProject),
        service: (Array.isArray(p.service) ? p.service : []).map(normalizeService),
        metrics: normalizeMetrics(p.metrics),
        connectors: {
          orcid: {
            id: txt(connectors.orcid && connectors.orcid.id),
            lastSync: txt(connectors.orcid && connectors.orcid.lastSync) || null,
            lastResult: connectors.orcid && connectors.orcid.lastResult && typeof connectors.orcid.lastResult === 'object' ? { ...connectors.orcid.lastResult } : null,
          },
          wos: {
            lastSync: txt(connectors.wos && connectors.wos.lastSync) || null,
            query: txt(connectors.wos && connectors.wos.query),
            total: connectors.wos && Number.isFinite(Number(connectors.wos.total)) ? Number(connectors.wos.total) : null,
            returned: connectors.wos && Number.isFinite(Number(connectors.wos.returned)) ? Number(connectors.wos.returned) : null,
          },
          researchGate: {
            url: txt(connectors.researchGate && connectors.researchGate.url),
            lastSync: txt(connectors.researchGate && connectors.researchGate.lastSync) || null,
          },
        },
        meta: {
          createdAt: txt(p.meta && p.meta.createdAt) || empty.meta.createdAt,
          updatedAt: txt(p.meta && p.meta.updatedAt) || empty.meta.updatedAt,
        },
      }
    }

    /* -------------------------- works & metrics ------------------------ */

    function workKey(work) {
      if (work.doi) return `doi:${stripDoi(work.doi)}`
      const title = txt(work.title).toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ').trim()
      return `title:${title}|${work.year || ''}`
    }
    function mergeWorks(existing, incoming) {
      const map = new Map()
      for (const raw of existing || []) {
        const work = normalizeWork(raw)
        if (work.title) map.set(workKey(work), work)
      }
      let added = 0
      let updated = 0
      for (const raw of incoming || []) {
        const work = normalizeWork(raw)
        if (!work.title) continue
        const key = workKey(work)
        const prev = map.get(key)
        if (!prev) {
          map.set(key, work)
          added += 1
          continue
        }
        const before = JSON.stringify(prev)
        const next = { ...prev }
        next.title = work.title || prev.title
        next.authors = work.authors.length ? work.authors : prev.authors
        next.venue = work.venue || prev.venue
        next.year = work.year || prev.year
        next.type = work.type !== 'other' ? work.type : prev.type
        next.doi = work.doi || prev.doi
        next.url = work.url || prev.url
        next.note = work.note || prev.note
        next.citations = Math.max(prev.citations, work.citations)
        next.sources = [...new Set([...(prev.sources || []), ...(work.sources || [])])]
        next.sourceIds = { ...(prev.sourceIds || {}), ...(work.sourceIds || {}) }
        map.set(key, next)
        if (JSON.stringify(next) !== before) updated += 1
      }
      return { works: [...map.values()], added, updated }
    }
    function aggregateWorkYears(works) {
      const map = new Map()
      for (const work of works || []) {
        if (!work.year) continue
        const row = map.get(work.year) || { year: work.year, works: 0, citations: 0 }
        row.works += 1
        row.citations += work.citations || 0
        map.set(work.year, row)
      }
      return [...map.values()].sort((a, b) => a.year - b.year)
    }
    function hIndexFrom(works) {
      const sorted = (works || []).map((w) => w.citations || 0).sort((a, b) => b - a)
      let h = 0
      while (h < sorted.length && sorted[h] >= h + 1) h += 1
      return h
    }
    function computeDerivedMetrics(profile) {
      const p = profile || {}
      const works = p.works || []
      const auto = p.metrics || {}
      const citationsFromWorks = works.reduce((sum, w) => sum + (w.citations || 0), 0)
      const hComputed = hIndexFrom(works)
      const i10Computed = works.filter((w) => (w.citations || 0) >= 10).length
      const counts = Array.isArray(auto.countsByYear) && auto.countsByYear.length
        ? auto.countsByYear
        : aggregateWorkYears(works)
      return {
        citedBy: Math.max(num(auto.citedBy, 0), citationsFromWorks),
        worksCount: Math.max(num(auto.worksCount, 0), works.length),
        hIndex: Math.max(num(auto.hIndex, 0), hComputed),
        i10Index: Math.max(num(auto.i10Index, 0), i10Computed),
        countsByYear: counts,
        metricSource: txt(auto.source) || (works.length ? 'works' : ''),
        metricUpdatedAt: auto.updatedAt || null,
        citationsFromWorks,
        worksListed: works.length,
      }
    }
    function recentCitations(profile, years) {
      const rows = computeDerivedMetrics(profile).countsByYear || []
      if (!rows.length) return 0
      const maxYear = rows.reduce((m, row) => Math.max(m, row.year || 0), 0)
      const cutoff = maxYear - (years || 5) + 1
      return rows.filter((row) => row.year >= cutoff).reduce((sum, row) => sum + (row.citations || 0), 0)
    }
    function sourceCounts(works) {
      const counts = {}
      for (const work of works || []) {
        for (const src of work.sources || ['manual']) counts[src] = (counts[src] || 0) + 1
      }
      return counts
    }
    function topVenues(works, limit) {
      const map = new Map()
      for (const work of works || []) {
        const venue = txt(work.venue)
        if (!venue) continue
        map.set(venue, (map.get(venue) || 0) + 1)
      }
      return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit || 3).map(([venue, count]) => ({ venue, count }))
    }
    function profileCompleteness(profile) {
      const p = profile || createEmptyProfile()
      const basic = p.basics || {}
      const d = computeDerivedMetrics(p)
      const items = [
        { key: 'name', weight: 10, done: Boolean(basic.name || basic.nameEn) },
        { key: 'title', weight: 7, done: Boolean(basic.title || basic.titleEn) },
        { key: 'affiliation', weight: 8, done: Boolean(basic.affiliation || basic.affiliationEn) },
        { key: 'contact', weight: 5, done: Boolean(basic.email || basic.phone) },
        { key: 'links', weight: 5, done: Boolean(basic.orcid || basic.homepage || basic.googleScholar) },
        { key: 'bio', weight: 10, done: Boolean(basic.bio || basic.bioEn) },
        { key: 'interests', weight: 5, done: Boolean((basic.interests && basic.interests.length) || (basic.interestsEn && basic.interestsEn.length)) },
        { key: 'education', weight: 15, done: p.education.length > 0 },
        { key: 'appointments', weight: 5, done: p.appointments.length > 0 },
        { key: 'works', weight: 20, done: p.works.length > 0 },
        { key: 'achievements', weight: 5, done: (p.achievements.length + p.projects.length + p.service.length) > 0 },
        { key: 'metrics', weight: 5, done: d.citedBy > 0 || Boolean(p.metrics && p.metrics.updatedAt) },
      ]
      const score = items.reduce((sum, item) => sum + (item.done ? item.weight : 0), 0)
      return { score, items }
    }
    function hasAnyProfileData(profile) {
      const p = profile || {}
      const b = p.basics || {}
      return Boolean(
        b.name || b.nameEn || b.email || b.affiliation || b.affiliationEn ||
        (p.education && p.education.length) ||
        (p.works && p.works.length) ||
        (p.appointments && p.appointments.length) ||
        (p.achievements && p.achievements.length) ||
        (p.projects && p.projects.length) ||
        (p.service && p.service.length),
      )
    }

    /* -------------------------- demo profile --------------------------- */

    function createDemoProfile() {
      const stamp = nowIso()
      const id = newId
      const profile = createEmptyProfile()
      profile.demo = true
      profile.basics = normalizeBasics({
        name: '林知远',
        nameEn: 'Zhiyuan Lin',
        title: '副教授 · 计算社会科学',
        titleEn: 'Associate Professor, Computational Social Science',
        affiliation: '东海大学 数据科学学院',
        affiliationEn: 'School of Data Science, Donghai University',
        location: '上海, 中国',
        locationEn: 'Shanghai, China',
        email: 'zhiyuan.lin@example.edu',
        phone: '+86 21 5555 0128',
        homepage: 'https://example.edu/~zlin',
        researchGate: 'https://www.researchgate.net/',
        googleScholar: 'https://scholar.google.com/',
        bio: '林知远，东海大学数据科学学院副教授，研究方向为计算社会科学、科学计量学与复杂网络。关注学术影响力形成机制、跨学科合作与可解释的学术评价方法。',
        bioEn: 'Zhiyuan Lin is an associate professor at the School of Data Science, Donghai University. His research sits at the intersection of computational social science, scientometrics, and complex networks, with a focus on how scholarly impact forms, how interdisciplinary collaboration works, and how research evaluation can be made more interpretable.',
        interests: ['计算社会科学', '科学计量学', '复杂网络', '可解释机器学习'],
        interestsEn: ['Computational Social Science', 'Scientometrics', 'Complex Networks', 'Explainable Machine Learning'],
      })
      profile.education = [
        { id: 'demo-edu-1', degree: '博士', degreeEn: 'Ph.D.', school: '东海大学', schoolEn: 'Donghai University', major: '计算机科学', majorEn: 'Computer Science', location: '上海, 中国', start: '2014', end: '2019', gpa: '', note: '研究方向：学术网络与知识发现', noteEn: 'Dissertation: Scholarly networks and knowledge discovery', source: 'demo' },
        { id: 'demo-edu-2', degree: '硕士', degreeEn: 'M.Sc.', school: '江海大学', schoolEn: 'Jianghai University', major: '统计学', majorEn: 'Statistics', location: '南京, 中国', start: '2011', end: '2014', gpa: '', note: '', noteEn: '', source: 'demo' },
        { id: 'demo-edu-3', degree: '学士', degreeEn: 'B.Sc.', school: '江海大学', schoolEn: 'Jianghai University', major: '信息管理与信息系统', majorEn: 'Information Management', location: '南京, 中国', start: '2007', end: '2011', gpa: '', note: '', noteEn: '', source: 'demo' },
      ]
      profile.appointments = [
        { id: 'demo-appt-1', position: '副教授', positionEn: 'Associate Professor', organization: '东海大学 数据科学学院', organizationEn: 'School of Data Science, Donghai University', location: '上海, 中国', start: '2023', end: '', note: '计算社会科学实验室', noteEn: 'Computational Social Science Lab', source: 'demo' },
        { id: 'demo-appt-2', position: '助理教授', positionEn: 'Assistant Professor', organization: '东海大学 数据科学学院', organizationEn: 'School of Data Science, Donghai University', location: '上海, 中国', start: '2019', end: '2023', note: '', noteEn: '', source: 'demo' },
        { id: 'demo-appt-3', position: '访问学者', positionEn: 'Visiting Scholar', organization: '北欧理工大学', organizationEn: 'Nordic University of Technology', location: '赫尔辛基, 芬兰', start: '2021', end: '2022', note: '科学计量学联合研究', noteEn: 'Joint research on scientometrics', source: 'demo' },
      ]
      const work = (id, title, authors, venue, year, type, doi, citations, sources) => ({
        id, title, authors, venue, year, type, doi, url: `https://doi.org/${doi}`, citations, sources, sourceIds: {}, note: '',
      })
      profile.works = [
        work('demo-work-1', 'Explainable research impact prediction with heterogeneous scholarly graphs', ['Zhiyuan Lin', 'Mei Chen', 'Oskar Lindholm'], 'Scientometrics', 2022, 'article', '10.5555/demo.2022.003', 205, ['wos', 'openalex']),
        work('demo-work-2', 'A benchmark for scholarly entity linking across multilingual literature', ['Zhiyuan Lin', 'Hao Wu', 'Jing Li'], 'Information Processing & Management', 2021, 'article', '10.5555/demo.2021.004', 176, ['openalex', 'orcid']),
        work('demo-work-3', 'Graph-aware citation recommendation with interpretable contrastive learning', ['Mei Chen', 'Zhiyuan Lin', 'Hao Wu'], 'Journal of Informetrics', 2024, 'article', '10.5555/demo.2024.001', 142, ['wos', 'openalex']),
        work('demo-work-4', 'Implicit collaboration networks and early-career visibility', ['Zhiyuan Lin', 'Oskar Lindholm'], 'EPJ Data Science', 2020, 'article', '10.5555/demo.2020.005', 131, ['openalex']),
        work('demo-work-5', 'Measuring interdisciplinarity under institutional constraints: A network approach', ['Zhiyuan Lin', 'Jing Li'], 'Quantitative Science Studies', 2023, 'article', '10.5555/demo.2023.002', 118, ['wos', 'openalex', 'manual']),
        work('demo-work-6', 'Beyond h-index: causal ranking of scholarly careers', ['Zhiyuan Lin'], 'Journal of Data and Information Science', 2019, 'article', '10.5555/demo.2019.008', 96, ['openalex']),
        work('demo-work-7', 'Open science practices and citation trajectories', ['Mei Chen', 'Zhiyuan Lin'], 'Research Evaluation', 2022, 'article', '10.5555/demo.2022.007', 89, ['openalex']),
        work('demo-work-8', 'Topic drift in AI research: a diachronic embedding study', ['Zhiyuan Lin', 'Hao Wu'], 'Proceedings of the Asia-Pacific Conference on Information Science', 2023, 'conference', '10.5555/demo.2023.006', 73, ['wos', 'manual']),
        work('demo-work-9', 'Robust bibliometric indicators under citation inflation', ['Zhiyuan Lin', 'Jing Li', 'Mei Chen'], 'Scientometrics', 2018, 'article', '10.5555/demo.2018.009', 67, ['openalex']),
        work('demo-work-10', 'The geometry of interdisciplinary collaboration', ['Zhiyuan Lin', 'Oskar Lindholm', 'Mei Chen'], 'Scientific Reports', 2024, 'article', '10.5555/demo.2024.010', 54, ['wos', 'openalex']),
      ]
      profile.metrics = normalizeMetrics({
        citedBy: 1151,
        worksCount: 10,
        hIndex: 10,
        i10Index: 10,
        countsByYear: [
          { year: 2018, works: 1, citations: 20 },
          { year: 2019, works: 1, citations: 42 },
          { year: 2020, works: 1, citations: 67 },
          { year: 2021, works: 1, citations: 105 },
          { year: 2022, works: 2, citations: 178 },
          { year: 2023, works: 2, citations: 281 },
          { year: 2024, works: 2, citations: 295 },
          { year: 2025, works: 0, citations: 163 },
        ],
        source: '示例数据',
        updatedAt: stamp,
      })
      profile.achievements = [
        { id: 'demo-award-1', title: '青年科研卓越奖', titleEn: 'Early Career Research Excellence Award', issuer: '东海大学', issuerEn: 'Donghai University', year: '2024', note: '年度科研贡献奖', noteEn: 'Annual research contribution award', category: 'award' },
        { id: 'demo-award-2', title: '最佳论文奖', titleEn: 'Best Paper Award', issuer: '亚太信息科学学会', issuerEn: 'Asia-Pacific Association for Information Science', year: '2023', note: '', noteEn: '', category: 'award' },
        { id: 'demo-award-3', title: '青年科技英才', titleEn: 'Young Science and Technology Talent', issuer: '东海市科学技术委员会', issuerEn: 'Donghai Municipal Science and Technology Commission', year: '2021', note: '', noteEn: '', category: 'honor' },
      ]
      profile.projects = [
        { id: 'demo-proj-1', title: '学术影响力形成的因果机制与可解释预测研究', titleEn: 'Causal Mechanisms of Scholarly Impact Formation and Interpretable Prediction', funder: '国家自然科学基金委员会', funderEn: 'National Natural Science Foundation of China', role: '主持', roleEn: 'Principal Investigator', start: '2021', end: '2023', amount: '¥ 240,000', note: '青年科学基金项目', noteEn: 'Young Scientists Fund', source: 'demo' },
        { id: 'demo-proj-2', title: '跨学科合作网络中的知识扩散机制', titleEn: 'Knowledge Diffusion in Interdisciplinary Collaboration Networks', funder: '教育部', funderEn: 'Ministry of Education', role: '主持', roleEn: 'Principal Investigator', start: '2022', end: '2024', amount: '¥ 80,000', note: '人文社会科学青年项目', noteEn: 'Youth Project in Humanities and Social Sciences', source: 'demo' },
        { id: 'demo-proj-3', title: '面向学术评价的多源数据融合方法', titleEn: 'Multi-source Data Fusion for Research Evaluation', funder: '东海大学', funderEn: 'Donghai University', role: '主持', roleEn: 'Principal Investigator', start: '2024', end: '2025', amount: '¥ 150,000', note: '交叉学科种子基金', noteEn: 'Interdisciplinary Seed Fund', source: 'demo' },
      ]
      profile.service = [
        { id: 'demo-svc-1', title: '审稿人', titleEn: 'Reviewer', organization: 'Journal of Informetrics; Scientometrics', organizationEn: 'Journal of Informetrics; Scientometrics', year: '2021 – 2025', note: '', noteEn: '' },
        { id: 'demo-svc-2', title: '程序委员会委员', titleEn: 'Program Committee Member', organization: '亚太信息科学会议', organizationEn: 'Asia-Pacific Conference on Information Science', year: '2023 – 2025', note: '', noteEn: '' },
        { id: 'demo-svc-3', title: '客座编辑', titleEn: 'Guest Editor', organization: 'Research Metrics & Analytics', organizationEn: 'Research Metrics & Analytics', year: '2024', note: '专辑：可解释的学术评价', noteEn: 'Special issue: Interpretable research evaluation' },
      ]
      profile.connectors.orcid = { id: '', lastSync: null, lastResult: null }
      profile.connectors.wos = { lastSync: null, query: '', total: null, returned: null }
      profile.connectors.researchGate = { url: '', lastSync: null }
      profile.meta.createdAt = stamp
      profile.meta.updatedAt = stamp
      return profile
    }

    /* -------------------------- importers ------------------------------ */

    function decodeEntities(value) {
      return String(value || '')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    }
    function stripOuterBraces(value) {
      let v = String(value || '').trim()
      if ((v.startsWith('{') && v.endsWith('}')) || (v.startsWith('"') && v.endsWith('"'))) v = v.slice(1, -1)
      return v
    }
    function splitBibAuthors(value) {
      return String(value || '').split(/\s+and\s+/i).map((part) => {
        let name = part.replace(/[{}]/g, '').replace(/\s+/g, ' ').trim()
        const pieces = name.split(',')
        if (pieces.length === 2) name = `${pieces[1].trim()} ${pieces[0].trim()}`.trim()
        return name
      }).filter(Boolean)
    }
    function splitDelimitedAuthors(value) {
      return String(value || '').split(/\s*(?:;|\||\n)\s*/).map((part) => part.replace(/\s+/g, ' ').trim()).filter(Boolean)
    }
    function bibTypeToWork(type) {
      const t = String(type || '').toLowerCase()
      if (t === 'article') return 'article'
      if (t === 'inproceedings' || t === 'conference') return 'conference'
      if (t === 'incollection' || t === 'inbook') return 'chapter'
      if (t === 'book' || t === 'manual') return 'book'
      if (t === 'phdthesis' || t === 'mastersthesis' || t === 'thesis') return 'thesis'
      if (t === 'techreport' || t === 'report') return 'report'
      if (t === 'misc' || t === 'unpublished') return 'preprint'
      if (t === 'patent') return 'patent'
      return 'other'
    }
    function parseBibFields(body) {
      const fields = {}
      let i = 0
      while (i < body.length) {
        while (i < body.length && /[\s,]/.test(body[i])) i += 1
        if (i >= body.length) break
        let key = ''
        while (i < body.length && /[A-Za-z0-9_:-]/.test(body[i])) { key += body[i]; i += 1 }
        while (i < body.length && /\s/.test(body[i])) i += 1
        if (body[i] !== '=') {
          while (i < body.length && body[i] !== ',') i += 1
          continue
        }
        i += 1
        let depth = 0
        let quote = false
        let raw = ''
        while (i < body.length) {
          const ch = body[i]
          if (quote) {
            if (ch === '"' && body[i - 1] !== '\\') quote = false
            raw += ch; i += 1; continue
          }
          if (ch === '"') { quote = true; raw += ch; i += 1; continue }
          if (ch === '{') { depth += 1; raw += ch; i += 1; continue }
          if (ch === '}') { depth = Math.max(0, depth - 1); raw += ch; i += 1; continue }
          if (ch === ',' && depth === 0) { i += 1; break }
          raw += ch; i += 1
        }
        fields[key.toLowerCase()] = raw.trim()
      }
      return fields
    }
    function parseBibTeX(source) {
      const text = String(source || '')
      const works = []
      let entries = 0
      let skipped = 0
      const re = /@([A-Za-z]+)\s*([{(])/g
      let match
      while ((match = re.exec(text))) {
        const type = match[1].toLowerCase()
        const open = match[2]
        let i = re.lastIndex
        let depth = 1
        let braceDepth = 0
        let inQuote = false
        let end = text.length
        for (; i < text.length; i += 1) {
          const ch = text[i]
          if (open === '{') {
            if (ch === '{') depth += 1
            else if (ch === '}') { depth -= 1; if (depth === 0) { end = i; break } }
          } else {
            if (ch === '{') braceDepth += 1
            else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1)
            else if (ch === '"' && braceDepth === 0) inQuote = !inQuote
            else if (ch === ')' && braceDepth === 0 && !inQuote) { end = i; break }
          }
        }
        re.lastIndex = end + 1
        if (['comment', 'preamble', 'string'].includes(type)) continue
        const rawBody = text.slice(match.index + match[0].length, end)
        const firstComma = rawBody.indexOf(',')
        if (firstComma < 0) { skipped += 1; continue }
        const fields = parseBibFields(rawBody.slice(firstComma + 1))
        entries += 1
        const get = (key) => decodeEntities(stripOuterBraces(fields[key] || '').replace(/[{}]/g, '').replace(/\\&/g, '&').replace(/\\_/g, '_').replace(/\\%/g, '%'))
        const title = get('title')
        if (!title) { skipped += 1; continue }
        const url = get('url')
        let doi = get('doi')
        if (!doi && /doi\.org\//i.test(url)) doi = url.replace(/^.*doi\.org\//i, '')
        const yearSource = fields.year || fields.date || fields.published
        works.push(normalizeWork({
          title,
          authors: splitBibAuthors(fields.author || fields.editor || ''),
          venue: get('journal') || get('booktitle') || get('publisher') || get('school') || get('institution') || get('howpublished'),
          year: yearOf(get('year') || get('date') || fields.year || yearSource),
          type: bibTypeToWork(type),
          doi,
          url,
          citations: Math.max(0, Math.round(num(get('citations') || get('cited_by') || get('times-cited'), 0))),
          sources: ['bibtex'],
          sourceIds: fields.key ? { bibtex: fields.key } : {},
        }))
      }
      return { format: 'bibtex', works, warnings: skipped ? [skipped] : [] }
    }
    function parseRIS(source) {
      const lines = String(source || '').split(/\r?\n/)
      const works = []
      let rec = null
      let lastTag = null
      let skipped = 0
      const finalize = () => {
        if (!rec) return
        const get = (tag) => (rec.tags[tag] || []).map((v) => v.trim()).filter(Boolean)
        const getOne = (tag) => get(tag)[0] || ''
        const title = getOne('TI') || getOne('T1') || getOne('CT')
        if (title) {
          const doi = getOne('DO') || (getOne('UR').match(/doi\.org\/(.+)$/i) || [])[1] || ''
          const type = String(rec.type || getOne('TY') || '').toUpperCase()
          const typeMap = { JOUR: 'article', CONF: 'conference', CHAP: 'chapter', BOOK: 'book', THES: 'thesis', UNPB: 'preprint', PAT: 'patent', RPRT: 'report', ELEC: 'preprint' }
          works.push(normalizeWork({
            title,
            authors: get('AU').concat(get('A1')).concat(get('A2')),
            venue: getOne('JO') || getOne('JF') || getOne('T2') || getOne('BT'),
            year: yearOf(getOne('PY') || getOne('Y1') || getOne('DA')),
            type: typeMap[type] || 'other',
            doi,
            url: getOne('UR') || getOne('L2'),
            citations: Math.max(0, Math.round(num(getOne('TC'), 0))),
            sources: ['ris'],
            sourceIds: {},
          }))
        } else skipped += 1
      }
      for (const line of lines) {
        const start = /^TY\s{1,2}- ?(.*)$/.exec(line)
        if (start) {
          if (rec) finalize()
          rec = { type: start[1], tags: {} }
          lastTag = null
          continue
        }
        if (!rec) continue
        if (/^ER\s{1,2}-/.test(line)) { finalize(); rec = null; lastTag = null; continue }
        const m = /^([A-Z][A-Z0-9])\s{1,2}- ?(.*)$/.exec(line)
        if (m) {
          const tag = m[1]
          const value = m[2]
          if (tag === 'TY') rec.type = value
          else {
            if (!rec.tags[tag]) rec.tags[tag] = []
            rec.tags[tag].push(value)
            lastTag = tag
          }
        } else if (lastTag && /^\s+/.test(line) && line.trim()) {
          const values = rec.tags[lastTag]
          values[values.length - 1] = `${values[values.length - 1]} ${line.trim()}`
        }
      }
      if (rec) finalize()
      return { format: 'ris', works, warnings: skipped ? [skipped] : [] }
    }
    function parseWosTagged(source) {
      const lines = String(source || '').split(/\r?\n/)
      const works = []
      let rec = null
      let lastTag = null
      let skipped = 0
      const finalize = () => {
        if (!rec) return
        const vals = (tag) => rec.tags[tag] || []
        const first = (tag) => vals(tag)[0] || ''
        const title = first('TI') || first('T1')
        if (title) {
          const pt = first('PT').toUpperCase()
          const typeMap = { J: 'article', C: 'conference', B: 'book', S: 'book', D: 'thesis', P: 'patent', R: 'report' }
          const authors = vals('AU').map((v) => v.trim()).filter(Boolean)
          const pages = [first('BP'), first('EP')].filter(Boolean).join('-')
          const extra = [first('VL') ? `Vol. ${first('VL')}` : '', first('IS') ? `No. ${first('IS')}` : '', pages ? `pp. ${pages}` : ''].filter(Boolean).join(', ')
          works.push(normalizeWork({
            title,
            authors,
            venue: first('SO'),
            year: yearOf(first('PY')),
            type: typeMap[pt] || 'article',
            doi: first('DI'),
            url: first('UT') ? `https://www.webofscience.com/wos/woscc/full-record/${first('UT')}` : '',
            citations: Math.max(0, Math.round(num(first('TC'), 0))),
            sources: ['wos'],
            sourceIds: first('UT') ? { wos: first('UT') } : {},
            note: extra,
          }))
        } else skipped += 1
      }
      for (const line of lines) {
        if (/^ER\s*$/.test(line)) { finalize(); rec = null; lastTag = null; continue }
        const m = /^([A-Z][A-Z0-9]) (.*)$/.exec(line)
        if (m) {
          const tag = m[1]
          const value = m[2]
          if (['FN', 'VR', 'EF'].includes(tag)) { if (rec) finalize(); rec = null; lastTag = null; continue }
          if (tag === 'PT') {
            if (rec) finalize()
            rec = { tags: {} }
          }
          if (!rec) continue
          if (!rec.tags[tag]) rec.tags[tag] = []
          rec.tags[tag].push(value)
          lastTag = tag
        } else if (rec && /^\s+/.test(line) && line.trim() && lastTag) {
          const values = rec.tags[lastTag]
          if (values.length) values[values.length - 1] = `${values[values.length - 1]} ${line.trim()}`
        }
      }
      if (rec) finalize()
      return { format: 'wos', works, warnings: skipped ? [skipped] : [] }
    }
    function parseDelimitedTable(text, delimiter) {
      const rows = []
      let row = []
      let cell = ''
      let quoted = false
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i]
        if (quoted) {
          if (ch === '"' && text[i + 1] === '"') { cell += '"'; i += 1 }
          else if (ch === '"') quoted = false
          else cell += ch
        } else if (ch === '"') quoted = true
        else if (ch === delimiter) { row.push(cell); cell = '' }
        else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = '' }
        else if (ch !== '\r') cell += ch
      }
      row.push(cell)
      if (row.some((item) => item.trim() !== '')) rows.push(row)
      return rows
    }
    function detectDelimiter(text) {
      const firstLine = String(text || '').split(/\r?\n/).find((line) => line.trim()) || ''
      const tabs = (firstLine.match(/\t/g) || []).length
      const commas = (firstLine.match(/,/g) || []).length
      const semis = (firstLine.match(/;/g) || []).length
      if (tabs >= commas && tabs >= semis) return '\t'
      if (semis > commas) return ';'
      return ','
    }
    function parseCSV(source) {
      const text = String(source || '').replace(/^\uFEFF/, '')
      const delimiter = detectDelimiter(text)
      const rows = parseDelimitedTable(text, delimiter)
      let headerIndex = -1
      let mapping = null
      for (let i = 0; i < Math.min(rows.length, 12); i += 1) {
        const found = mapCsvHeader(rows[i])
        if (found.title >= 0 || (found.authors >= 0 && found.venue >= 0)) { headerIndex = i; mapping = found; break }
      }
      if (headerIndex < 0 || !mapping || mapping.title < 0) throw new Error('IMPORT_HEADER')
      const works = []
      let skipped = 0
      for (let r = headerIndex + 1; r < rows.length; r += 1) {
        const row = rows[r]
        if (!row || !row.some((cell) => cell.trim())) continue
        if (/^\s*(ER|EF)\b/.test(row[0] || '')) continue
        const cell = (idx) => idx >= 0 && idx < row.length ? row[idx] : ''
        const title = txt(cell(mapping.title))
        if (!title) { skipped += 1; continue }
        const authorsRaw = cell(mapping.authors)
        const typeMap = { 'journal article': 'article', article: 'article', review: 'article', 'proceedings paper': 'conference', 'conference paper': 'conference', 'book chapter': 'chapter', book: 'book', patent: 'patent', thesis: 'thesis', preprint: 'preprint' }
        works.push(normalizeWork({
          title,
          authors: splitDelimitedAuthors(authorsRaw),
          venue: cell(mapping.venue),
          year: yearOf(cell(mapping.year)),
          type: typeMap[txt(cell(mapping.type)).toLowerCase()] || 'article',
          doi: cell(mapping.doi),
          url: cell(mapping.url),
          citations: Math.max(0, Math.round(num(cell(mapping.citations), 0))),
          sources: ['csv'],
          sourceIds: {},
        }))
      }
      return { format: 'csv', works, warnings: skipped ? [skipped] : [] }
    }
    function mapCsvHeader(cells) {
      const headers = (cells || []).map((cell) => txt(cell).toLowerCase())
      const find = (patterns) => headers.findIndex((header) => patterns.some((pattern) => pattern.test(header)))
      return {
        title: find([/^(article title|title|document title|ti)$/]),
        authors: find([/^(authors|author|author full names|authors full names|au)$/]),
        venue: find([/^(source title|journal|journal title|venue|publication|source|so)$/]),
        year: find([/^(publication year|year|pub year|py)$/]),
        doi: find([/^(doi|digital object identifier|di)$/]),
        citations: find([/^(times cited|total times cited|times cited, all databases|times cited, wos core|citations|cited by|cited-by|tc)$/]),
        type: find([/^(document type|type|dt|pt)$/]),
        url: find([/^(url|link|wos url)$/]),
      }
    }
    function detectImportFormat(source) {
      const text = String(source || '').trim()
      if (!text) return 'empty'
      if (text.startsWith('{') || text.startsWith('[')) {
        try { JSON.parse(text); return 'json' } catch (err) { /* fall through */ }
      }
      if (/^@\s*[A-Za-z]+\s*[{(]/m.test(text)) return 'bibtex'
      if (/^TY\s{1,2}-/m.test(text)) return 'ris'
      if (/^PT\s+\S/m.test(text) && /^ER\s*$/m.test(text)) return 'wos'
      return 'csv'
    }
    function parseImport(source, format) {
      const text = String(source || '')
      const chosen = !format || format === 'auto' ? detectImportFormat(text) : format
      if (chosen === 'empty') throw new Error('IMPORT_EMPTY')
      if (chosen === 'json') throw new Error('IMPORT_JSON')
      if (chosen === 'bibtex') return parseBibTeX(text)
      if (chosen === 'ris') return parseRIS(text)
      if (chosen === 'wos') return parseWosTagged(text)
      if (chosen === 'csv') return parseCSV(text)
      throw new Error('IMPORT_FORMAT')
    }

    /* ------------------------ provider merges -------------------------- */

    function looksLikeProfile(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return false
      return Boolean(
        (value.basics && typeof value.basics === 'object' && !Array.isArray(value.basics)) ||
        Array.isArray(value.works) || Array.isArray(value.education) ||
        Array.isArray(value.appointments) || Array.isArray(value.achievements) ||
        Array.isArray(value.projects) || Array.isArray(value.service),
      )
    }
    function educationKey(e) {
      return [txt(e.degree).toLowerCase(), txt(e.school).toLowerCase(), txt(e.start)].join('|')
    }
    function appointmentKey(e) {
      return [txt(e.position).toLowerCase(), txt(e.organization).toLowerCase(), txt(e.start)].join('|')
    }
    function mergeProviderData(previous, data, kind) {
      const base = previous && previous.demo ? createEmptyProfile() : normalizeProfile(previous)
      const stamp = data.fetchedAt || nowIso()
      const incomingBasics = data.basics && typeof data.basics === 'object' ? data.basics : {}
      const basics = { ...base.basics }
      if (kind === 'orcid' && incomingBasics.orcid) basics.orcid = normalizeOrcidLocal(incomingBasics.orcid)
      for (const key of BASIC_FIELDS) {
        if (key === 'orcid') continue
        if (!basics[key] && txt(incomingBasics[key])) basics[key] = txt(incomingBasics[key])
      }
      for (const key of ['interests', 'interestsEn']) {
        const incoming = splitTags(incomingBasics[key])
        if ((!basics[key] || !basics[key].length) && incoming.length) basics[key] = incoming
      }

      const education = base.education.slice()
      const educationKeys = new Set(education.map(educationKey))
      let educationAdded = 0
      for (const raw of data.education || []) {
        const e = normalizeEducation(raw)
        const key = educationKey(e)
        if (!educationKeys.has(key)) {
          educationKeys.add(key)
          education.push(e)
          educationAdded += 1
        }
      }
      const appointments = base.appointments.slice()
      const appointmentKeys = new Set(appointments.map(appointmentKey))
      let appointmentsAdded = 0
      for (const raw of data.appointments || []) {
        const a = normalizeAppointment(raw)
        const key = appointmentKey(a)
        if (!appointmentKeys.has(key)) {
          appointmentKeys.add(key)
          appointments.push(a)
          appointmentsAdded += 1
        }
      }
      const merged = mergeWorks(base.works, data.works || [])
      let metrics = base.metrics
      if (data.metrics) metrics = normalizeMetrics({ ...base.metrics, ...data.metrics })
      const connectors = { ...base.connectors }
      if (kind === 'orcid') {
        connectors.orcid = {
          id: basics.orcid,
          lastSync: stamp,
          lastResult: {
            worksAdded: merged.added,
            worksUpdated: merged.updated,
            educationAdded,
            appointmentsAdded,
            educationTotal: (data.education || []).length,
            appointmentsTotal: (data.appointments || []).length,
            worksTotal: (data.works || []).length,
            metrics: Boolean(data.metrics),
          },
        }
      } else if (kind === 'wos') {
        connectors.wos = {
          lastSync: stamp,
          query: txt(data.query) || base.connectors.wos.query,
          total: Number.isFinite(Number(data.total)) ? Number(data.total) : base.connectors.wos.total,
          returned: Number.isFinite(Number(data.returned)) ? Number(data.returned) : base.connectors.wos.returned,
        }
      }
      const profile = normalizeProfile({
        ...base,
        demo: false,
        basics,
        education,
        appointments,
        works: merged.works,
        metrics,
        connectors,
        meta: { ...base.meta, updatedAt: nowIso() },
      })
      return {
        profile,
        counts: {
          worksAdded: merged.added,
          worksUpdated: merged.updated,
          educationAdded,
          appointmentsAdded,
          metrics: Boolean(data.metrics),
        },
      }
    }
    function mergeImportedWorks(previous, works) {
      const base = previous && previous.demo ? createEmptyProfile() : normalizeProfile(previous)
      const merged = mergeWorks(base.works, works || [])
      return {
        profile: normalizeProfile({ ...base, demo: false, works: merged.works, meta: { ...base.meta, updatedAt: nowIso() } }),
        counts: { worksAdded: merged.added, worksUpdated: merged.updated },
      }
    }

    /* ----------------------------- resume ------------------------------ */

    function cleanFilename(value) {
      return txt(value).replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '_').slice(0, 60) || 'resume'
    }
    function buildResume(profileInput, lang, options) {
      const p = normalizeProfile(profileInput)
      const en = lang === 'en'
      const opts = options || {}
      const includeMetrics = opts.includeMetrics !== false
      const allWorks = opts.allWorks === true
      const maxWorksRaw = Math.trunc(num(opts.maxWorks, 10))
      const maxWorks = Math.min(60, Math.max(1, maxWorksRaw || 10))
      const b = p.basics
      const metrics = computeDerivedMetrics(p)
      const name = pickName(p, lang) || (en ? 'Your Name' : '未命名')
      const title = pickText(b, 'title', lang)
      const affiliation = pickText(b, 'affiliation', lang)
      const location = pickText(b, 'location', lang)
      const interests = pickInterests(p, lang)
      const bio = pickText(b, 'bio', lang)
      const contact = [b.email, b.phone, location, b.homepage, b.orcid ? `ORCID: ${b.orcid}` : '', b.googleScholar].filter(Boolean)
      const contactLine = contact.join(en ? '  ·  ' : '  ·  ')
      const metricItems = includeMetrics ? [
        en ? { label: 'Citations', value: fmtNum(metrics.citedBy) } : { label: '总引用', value: fmtNum(metrics.citedBy) },
        en ? { label: 'Publications', value: fmtNum(metrics.worksCount) } : { label: '发表成果', value: fmtNum(metrics.worksCount) },
        en ? { label: 'h-index', value: fmtNum(metrics.hIndex) } : { label: 'h 指数', value: fmtNum(metrics.hIndex) },
        en ? { label: 'i10-index', value: fmtNum(metrics.i10Index) } : { label: 'i10 指数', value: fmtNum(metrics.i10Index) },
      ] : []
      let summary = bio
      if (!summary) {
        const parts = []
        const role = title && affiliation ? (en ? `${title} at ${affiliation}.` : `${affiliation}${title}。`) : (title || affiliation ? `${title || affiliation}${en ? '.' : '。'}` : '')
        if (role) parts.push(role)
        if (interests.length) parts.push(en ? `Research interests: ${interests.join(', ')}.` : `研究兴趣包括${interests.join('、')}。`)
        if (includeMetrics && (metrics.worksCount || metrics.citedBy)) {
          parts.push(en
            ? `Publications: ${fmtNum(metrics.worksCount)}; citations: ${fmtNum(metrics.citedBy)}; h-index: ${fmtNum(metrics.hIndex)}.`
            : `已发表成果 ${fmtNum(metrics.worksCount)} 项，累计被引 ${fmtNum(metrics.citedBy)} 次，h 指数 ${fmtNum(metrics.hIndex)}。`)
        }
        summary = parts.join(' ')
      }
      const sections = []
      const bySortOrder = (getStart, getEnd) => (a, b) => {
        const aScore = yearOf(getEnd(a)) || yearOf(getStart(a)) || 0
        const bScore = yearOf(getEnd(b)) || yearOf(getStart(b)) || 0
        return bScore - aScore
      }
      const edu = p.education.slice().sort(bySortOrder((e) => e.start, (e) => e.end))
      if (edu.length) {
        sections.push({
          id: 'education',
          heading: en ? 'Education' : '教育经历',
          entries: edu.map((e) => {
            const degree = pickText(e, 'degree', lang)
            const major = pickText(e, 'major', lang)
            const school = pickText(e, 'school', lang)
            const note = pickText(e, 'note', lang)
            const bullets = []
            if (e.gpa) bullets.push(en ? `GPA: ${e.gpa}` : `GPA：${e.gpa}`)
            if (note) bullets.push(...note.split(/\n+/).map((line) => line.trim()).filter(Boolean))
            return {
              title: [degree, major].filter(Boolean).join(' · ') || school,
              right: fmtRange(e.start, e.end, lang),
              sub: [school, pickText(e, 'location', lang)].filter(Boolean).join(' · '),
              meta: '',
              bullets,
            }
          }),
        })
      }
      const appts = p.appointments.slice().sort(bySortOrder((e) => e.start, (e) => e.end))
      if (appts.length) {
        sections.push({
          id: 'appointments',
          heading: en ? 'Academic Appointments' : '学术任职',
          entries: appts.map((e) => {
            const note = pickText(e, 'note', lang)
            return {
              title: pickText(e, 'position', lang) || pickText(e, 'organization', lang),
              right: fmtRange(e.start, e.end, lang),
              sub: [pickText(e, 'organization', lang), pickText(e, 'location', lang)].filter(Boolean).join(' · '),
              meta: '',
              bullets: note ? note.split(/\n+/).map((line) => line.trim()).filter(Boolean) : [],
            }
          }),
        })
      }
      if (interests.length) {
        sections.push({
          id: 'interests',
          heading: en ? 'Research Interests' : '研究方向',
          entries: [{ title: '', right: '', sub: '', meta: '', bullets: [], paragraph: interests.join(en ? ', ' : '、') }],
        })
      }
      const sortedWorks = p.works.slice().sort((a, b) => (b.year || 0) - (a.year || 0) || (b.citations || 0) - (a.citations || 0))
      const selectedWorks = allWorks ? sortedWorks : sortedWorks.slice(0, maxWorks)
      if (selectedWorks.length) {
        const isSelected = selectedWorks.length < sortedWorks.length
        sections.push({
          id: 'works',
          heading: en ? (isSelected ? 'Selected Publications' : 'Publications') : (isSelected ? '代表性成果' : '研究成果'),
          entries: selectedWorks.map((w) => {
            const meta = [w.venue, includeMetrics && w.citations ? (en ? `Cited by ${fmtNum(w.citations)}` : `被引 ${fmtNum(w.citations)} 次`) : '', w.doi ? `DOI: ${w.doi}` : ''].filter(Boolean).join(' · ')
            return {
              title: w.title,
              right: w.year ? String(w.year) : '',
              sub: w.authors.join(', '),
              meta,
              bullets: w.note ? [w.note] : [],
            }
          }),
        })
      }
      const awards = p.achievements.slice().sort(bySortOrder((e) => e.year, (e) => e.year))
      if (awards.length) {
        sections.push({
          id: 'achievements',
          heading: en ? 'Honors & Awards' : '荣誉与奖励',
          entries: awards.map((a) => {
            const note = pickText(a, 'note', lang)
            return {
              title: pickText(a, 'title', lang),
              right: txt(a.year),
              sub: pickText(a, 'issuer', lang),
              meta: '',
              bullets: note ? [note] : [],
            }
          }),
        })
      }
      if (p.projects.length) {
        const projs = p.projects.slice().sort(bySortOrder((e) => e.start, (e) => e.end))
        sections.push({
          id: 'projects',
          heading: en ? 'Research Grants' : '科研项目',
          entries: projs.map((g) => {
            const note = pickText(g, 'note', lang)
            const role = pickText(g, 'role', lang)
            const sub = [pickText(g, 'funder', lang), role].filter(Boolean).join(' · ')
            const bullets = []
            if (g.amount) bullets.push(en ? `Funding: ${g.amount}` : `经费：${g.amount}`)
            if (note) bullets.push(note)
            return { title: pickText(g, 'title', lang), right: fmtRange(g.start, g.end, lang), sub, meta: '', bullets }
          }),
        })
      }
      if (p.service.length) {
        const svcs = p.service.slice().sort((a, b) => String(b.year || '').localeCompare(String(a.year || '')))
        sections.push({
          id: 'service',
          heading: en ? 'Academic Service' : '学术服务',
          entries: svcs.map((s) => ({
            title: pickText(s, 'title', lang) || pickText(s, 'organization', lang),
            right: txt(s.year),
            sub: pickText(s, 'organization', lang),
            meta: '',
            bullets: pickText(s, 'note', lang) ? [pickText(s, 'note', lang)] : [],
          })),
        })
      }
      return {
        lang,
        name,
        title,
        affiliation,
        contact,
        contactLine,
        summary,
        metrics: metricItems,
        sections,
        generatedAt: nowIso(),
      }
    }

    function escapeHtml(value) {
      return String(value === null || value === undefined ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
    }
    const RESUME_CSS = `
.rs-doc{background:#e8edf2;padding:28px 16px;}
.rs-page{box-sizing:border-box;max-width:820px;margin:0 auto;background:#ffffff;color:#1f2937;padding:56px 64px 62px;box-shadow:0 12px 36px rgba(15,23,42,.16);font-family:"Segoe UI","Helvetica Neue",Arial,"Microsoft YaHei","PingFang SC",sans-serif;font-size:10.5pt;line-height:1.5;}
.rs-header{text-align:center;padding-bottom:14px;border-bottom:1.6px solid #1f3a5f;}
.rs-name{font-family:Georgia,"Times New Roman","Songti SC",serif;font-size:30px;line-height:1.15;letter-spacing:.02em;color:#14283c;margin:0;font-weight:700;}
.rs-title{font-size:12.5px;color:#1f3a5f;margin-top:8px;font-weight:600;}
.rs-affil{font-size:10.5px;color:#475569;margin-top:3px;}
.rs-contact{font-size:9px;color:#64748b;margin-top:9px;line-height:1.6;}
.rs-metrics{display:flex;justify-content:center;flex-wrap:wrap;gap:9px 26px;margin:15px 0 0;padding:10px 12px;background:#f5f8fb;border:1px solid #e0e7ef;border-radius:8px;}
.rs-metric{display:flex;align-items:baseline;gap:6px;}
.rs-metric b{font-size:14px;color:#0f6b67;font-weight:700;}
.rs-metric span{font-size:8.5px;color:#64748b;text-transform:uppercase;letter-spacing:.06em;}
.rs-summary{margin:17px 0 0;color:#334155;font-size:10.5px;line-height:1.65;text-align:justify;}
.rs-section{margin-top:21px;}
.rs-section h2{font-family:Georgia,"Times New Roman","Songti SC",serif;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#1f3a5f;margin:0 0 9px;padding-bottom:5px;border-bottom:1px solid #cbd5e1;font-weight:700;}
.rs-entry{margin:0 0 11px;break-inside:avoid;page-break-inside:avoid;}
.rs-entry:last-child{margin-bottom:0;}
.rs-entry-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;}
.rs-entry-title{font-weight:700;font-size:10.5pt;color:#14283c;line-height:1.45;}
.rs-entry-date{font-size:9pt;color:#64748b;white-space:nowrap;flex-shrink:0;}
.rs-entry-sub{font-size:9.7pt;color:#334155;margin-top:1px;}
.rs-entry-meta{font-size:8.8pt;color:#64748b;margin-top:2px;line-height:1.5;}
.rs-bullets{margin:4px 0 0 17px;padding:0;font-size:9.7pt;color:#334155;}
.rs-bullets li{margin:1px 0;padding-left:2px;}
.rs-para{margin:0;font-size:10.2pt;color:#334155;line-height:1.65;}
.rs-empty{color:#64748b;font-size:10pt;}
@page{size:A4;margin:14mm 15mm 13mm;}
@media print{
  html,body{margin:0;padding:0;background:#ffffff;}
  .rs-doc{background:#ffffff;padding:0;}
  .rs-page{max-width:none;margin:0;padding:0;box-shadow:none;}
  .rs-section h2{break-after:avoid;}
}
@media (max-width:640px){
  .rs-page{padding:30px 24px;}
  .rs-name{font-size:25px;}
  .rs-entry-head{gap:8px;}
}
`
    function resumeBodyHtml(data) {
      const parts = []
      parts.push('<div class="rs-page">')
      parts.push('<header class="rs-header">')
      parts.push(`<h1 class="rs-name">${escapeHtml(data.name)}</h1>`)
      if (data.title) parts.push(`<div class="rs-title">${escapeHtml(data.title)}</div>`)
      if (data.affiliation) parts.push(`<div class="rs-affil">${escapeHtml(data.affiliation)}</div>`)
      if (data.contactLine) parts.push(`<div class="rs-contact">${escapeHtml(data.contactLine)}</div>`)
      parts.push('</header>')
      if (data.metrics && data.metrics.length) {
        parts.push('<div class="rs-metrics">')
        for (const item of data.metrics) parts.push(`<div class="rs-metric"><b>${escapeHtml(item.value)}</b><span>${escapeHtml(item.label)}</span></div>`)
        parts.push('</div>')
      }
      if (data.summary) parts.push(`<p class="rs-summary">${escapeHtml(data.summary)}</p>`)
      for (const section of data.sections) {
        parts.push('<section class="rs-section">')
        parts.push(`<h2>${escapeHtml(section.heading)}</h2>`)
        for (const entry of section.entries) {
          parts.push('<div class="rs-entry">')
          if (entry.paragraph) {
            parts.push(`<p class="rs-para">${escapeHtml(entry.paragraph)}</p>`)
          } else {
            const title = entry.title ? `<span class="rs-entry-title">${escapeHtml(entry.title)}</span>` : '<span></span>'
            const date = entry.right ? `<span class="rs-entry-date">${escapeHtml(entry.right)}</span>` : ''
            if (entry.title || entry.right) parts.push(`<div class="rs-entry-head">${title}${date}</div>`)
            if (entry.sub) parts.push(`<div class="rs-entry-sub">${escapeHtml(entry.sub)}</div>`)
            if (entry.meta) parts.push(`<div class="rs-entry-meta">${escapeHtml(entry.meta)}</div>`)
            if (entry.bullets && entry.bullets.length) {
              parts.push('<ul class="rs-bullets">')
              for (const bullet of entry.bullets) parts.push(`<li>${escapeHtml(bullet)}</li>`)
              parts.push('</ul>')
            }
          }
          parts.push('</div>')
        }
        parts.push('</section>')
      }
      parts.push('</div>')
      return parts.join('')
    }
    function buildResumeHtmlDocument(data) {
      const title = escapeHtml(`${data.name} — CV`)
      return `<!doctype html>
<html lang="${data.lang === 'en' ? 'en' : 'zh-CN'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>html,body{margin:0;padding:0;background:#e8edf2;}${RESUME_CSS}</style></head>
<body><div class="rs-doc">${resumeBodyHtml(data)}</div></body>
</html>`
    }

    /* ------------------------------ DOCX ------------------------------- */

    function xmlEsc(value) {
      return String(value === null || value === undefined ? '' : value)
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&apos;')
    }
    const DOCX_FONT = { latin: 'Calibri', eastAsia: 'Microsoft YaHei', display: 'Georgia' }
    const DOCX_COLOR = { ink: '1F2937', navy: '1F3A5F', deep: '14283C', slate: '475569', gray: '64748B', teal: '0F6B67', rule: 'CBD5E1' }
    function docxRun(text, opts) {
      const o = opts || {}
      const font = o.display ? DOCX_FONT.display : DOCX_FONT.latin
      const size = o.size || 20
      const rPr = [
        `<w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:eastAsia="${DOCX_FONT.eastAsia}" w:cs="${font}"/>`,
        o.bold ? '<w:b/>' : '',
        o.italic ? '<w:i/>' : '',
        `<w:color w:val="${o.color || DOCX_COLOR.ink}"/>`,
        `<w:sz w:val="${size}"/><w:szCs w:val="${size}"/>`,
        o.spacing ? `<w:spacing w:val="${o.spacing}"/>` : '',
        o.allCaps ? '<w:allCaps/>' : '',
      ].join('')
      return `<w:r><w:rPr>${rPr}</w:rPr><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r>`
    }
    function docxParagraph(runs, opts) {
      const o = opts || {}
      const parts = []
      if (o.align) parts.push(`<w:jc w:val="${o.align}"/>`)
      const spacingAttrs = []
      if (o.before !== undefined) spacingAttrs.push(`w:before="${o.before}"`)
      if (o.after !== undefined) spacingAttrs.push(`w:after="${o.after}"`)
      if (o.line !== undefined) spacingAttrs.push(`w:line="${o.line}" w:lineRule="auto"`)
      if (spacingAttrs.length) parts.push(`<w:spacing ${spacingAttrs.join(' ')}/>`)
      if (o.keepNext) parts.push('<w:keepNext/>')
      if (o.keepLines) parts.push('<w:keepLines/>')
      if (o.tabsRight) parts.push(`<w:tabs><w:tab w:val="right" w:pos="${o.tabsRight}"/></w:tabs>`)
      if (o.borderBottom) parts.push(`<w:pBdr><w:bottom w:val="single" w:sz="${o.borderSize || 6}" w:space="3" w:color="${o.borderColor || DOCX_COLOR.rule}"/></w:pBdr>`)
      if (o.indentLeft !== undefined || o.hanging !== undefined) {
        parts.push(`<w:ind${o.indentLeft !== undefined ? ` w:left="${o.indentLeft}"` : ''}${o.hanging !== undefined ? ` w:hanging="${o.hanging}"` : ''}/>`)
      }
      const pPr = parts.length ? `<w:pPr>${parts.join('')}</w:pPr>` : ''
      return `<w:p>${pPr}${runs.join('')}</w:p>`
    }
    function docxTab() {
      return '<w:r><w:tab/></w:r>'
    }
    function buildDocxBody(data) {
      const paragraphs = []
      // Header block
      paragraphs.push(docxParagraph([docxRun(data.name, { size: 38, bold: true, color: DOCX_COLOR.deep, display: true })], { align: 'center', after: 30 }))
      if (data.title) paragraphs.push(docxParagraph([docxRun(data.title, { size: 22, bold: true, color: DOCX_COLOR.navy })], { align: 'center', after: 20 }))
      if (data.affiliation) paragraphs.push(docxParagraph([docxRun(data.affiliation, { size: 20, color: DOCX_COLOR.slate })], { align: 'center', after: 20 }))
      if (data.contactLine) paragraphs.push(docxParagraph([docxRun(data.contactLine, { size: 17, color: DOCX_COLOR.gray })], { align: 'center', after: 80 }))
      if (data.metrics && data.metrics.length) {
        const runs = []
        data.metrics.forEach((item, index) => {
          if (index) runs.push(docxRun('   ·   ', { size: 18, color: DOCX_COLOR.rule }))
          runs.push(docxRun(`${item.value} `, { size: 19, bold: true, color: DOCX_COLOR.teal }))
          runs.push(docxRun(item.label, { size: 17, color: DOCX_COLOR.gray }))
        })
        paragraphs.push(docxParagraph(runs, { align: 'center', before: 40, after: 80, borderBottom: true, borderSize: 4, borderColor: 'DCE4EC' }))
      }
      if (data.summary) {
        paragraphs.push(docxParagraph([docxRun(data.summary, { size: 20, color: DOCX_COLOR.ink })], { align: 'both', before: 90, after: 40, line: 300 }))
      }
      for (const section of data.sections) {
        paragraphs.push(docxParagraph([docxRun(section.heading, { size: 23, bold: true, color: DOCX_COLOR.navy, display: true, allCaps: data.lang === 'en', spacing: data.lang === 'en' ? 16 : 0 })], {
          before: 300, after: 100, keepNext: true, borderBottom: true, borderSize: 5, borderColor: '9FB3C8',
        }))
        for (const entry of section.entries) {
          if (entry.paragraph) {
            paragraphs.push(docxParagraph([docxRun(entry.paragraph, { size: 20, color: DOCX_COLOR.ink })], { after: 60, line: 300 }))
            continue
          }
          const headRuns = [docxRun(entry.title || '', { size: 21, bold: true, color: DOCX_COLOR.deep })]
          if (entry.right) {
            headRuns.push(docxTab())
            headRuns.push(docxRun(entry.right, { size: 18, color: DOCX_COLOR.gray }))
          }
          paragraphs.push(docxParagraph(headRuns, { before: 100, after: 15, keepNext: true, tabsRight: 9638 }))
          if (entry.sub) paragraphs.push(docxParagraph([docxRun(entry.sub, { size: 19, color: DOCX_COLOR.slate, italic: section.id === 'works' })], { after: entry.meta || (entry.bullets && entry.bullets.length) ? 10 : 55, keepNext: true }))
          if (entry.meta) paragraphs.push(docxParagraph([docxRun(entry.meta, { size: 17, color: DOCX_COLOR.gray })], { after: entry.bullets && entry.bullets.length ? 10 : 55, keepNext: !!entry.bullets && entry.bullets.length > 0 }))
          if (entry.bullets && entry.bullets.length) {
            for (const bullet of entry.bullets) {
              paragraphs.push(docxParagraph([
                docxRun('• ', { size: 19, color: DOCX_COLOR.teal, bold: true }),
                docxRun(bullet, { size: 19, color: DOCX_COLOR.slate }),
              ], { after: 20, indentLeft: 300, hanging: 200, line: 280 }))
            }
          }
        }
      }
      const sect = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>'
      return paragraphs.join('') + sect
    }
    function buildDocumentXml(data) {
      return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${buildDocxBody(data)}</w:body></w:document>`
    }
    function buildDocxParts(data) {
      const stamp = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z')
      const title = `${data.name} — CV`
      const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`
      const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`
      const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>
</Relationships>`
      const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Microsoft YaHei" w:cs="Calibri"/><w:color w:val="1F2937"/><w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="en-US" w:eastAsia="zh-CN"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="260" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style></w:styles>`
      const settings = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:zoom w:percent="100"/><w:defaultTabStop w:val="720"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>`
      const core = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xmlEsc(title)}</dc:title><dc:creator>${xmlEsc(data.name)}</dc:creator><cp:lastModifiedBy>Scholar Atlas</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">${stamp}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${stamp}</dcterms:modified></cp:coreProperties>`
      const app = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>Scholar Atlas</Application></Properties>`
      return [
        { name: '[Content_Types].xml', data: contentTypes },
        { name: '_rels/.rels', data: rootRels },
        { name: 'docProps/core.xml', data: core },
        { name: 'docProps/app.xml', data: app },
        { name: 'word/document.xml', data: buildDocumentXml(data) },
        { name: 'word/styles.xml', data: styles },
        { name: 'word/settings.xml', data: settings },
        { name: 'word/_rels/document.xml.rels', data: docRels },
      ]
    }
    let crcTable = null
    function crc32(bytes) {
      if (!crcTable) {
        crcTable = new Uint32Array(256)
        for (let n = 0; n < 256; n += 1) {
          let c = n
          for (let k = 0; k < 8; k += 1) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1)
          crcTable[n] = c >>> 0
        }
      }
      let crc = 0xFFFFFFFF
      for (let i = 0; i < bytes.length; i += 1) crc = crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8)
      return (crc ^ 0xFFFFFFFF) >>> 0
    }
    function zipStore(files) {
      const encoder = new TextEncoder()
      const localParts = []
      const centralParts = []
      let offset = 0
      const now = new Date()
      const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2)
      const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()
      for (const file of files) {
        const nameBytes = encoder.encode(file.name)
        const dataBytes = typeof file.data === 'string' ? encoder.encode(file.data) : file.data
        const crc = crc32(dataBytes)
        const localHeader = new Uint8Array(30 + nameBytes.length)
        const lv = new DataView(localHeader.buffer)
        lv.setUint32(0, 0x04034b50, true)
        lv.setUint16(4, 20, true)
        lv.setUint16(6, 0x0800, true)
        lv.setUint16(8, 0, true)
        lv.setUint16(10, dosTime, true)
        lv.setUint16(12, dosDate, true)
        lv.setUint32(14, crc, true)
        lv.setUint32(18, dataBytes.length, true)
        lv.setUint32(22, dataBytes.length, true)
        lv.setUint16(26, nameBytes.length, true)
        lv.setUint16(28, 0, true)
        localHeader.set(nameBytes, 30)
        localParts.push(localHeader, dataBytes)
        const centralHeader = new Uint8Array(46 + nameBytes.length)
        const cv = new DataView(centralHeader.buffer)
        cv.setUint32(0, 0x02014b50, true)
        cv.setUint16(4, 20, true)
        cv.setUint16(6, 20, true)
        cv.setUint16(8, 0x0800, true)
        cv.setUint16(10, 0, true)
        cv.setUint16(12, dosTime, true)
        cv.setUint16(14, dosDate, true)
        cv.setUint32(16, crc, true)
        cv.setUint32(20, dataBytes.length, true)
        cv.setUint32(24, dataBytes.length, true)
        cv.setUint16(28, nameBytes.length, true)
        cv.setUint16(30, 0, true)
        cv.setUint16(32, 0, true)
        cv.setUint16(34, 0, true)
        cv.setUint16(36, 0, true)
        cv.setUint32(38, 0, true)
        cv.setUint32(42, offset, true)
        centralHeader.set(nameBytes, 46)
        centralParts.push(centralHeader)
        offset += localHeader.length + dataBytes.length
      }
      let centralSize = 0
      for (const part of centralParts) centralSize += part.length
      const eocd = new Uint8Array(22)
      const ev = new DataView(eocd.buffer)
      ev.setUint32(0, 0x06054b50, true)
      ev.setUint16(4, 0, true)
      ev.setUint16(6, 0, true)
      ev.setUint16(8, files.length, true)
      ev.setUint16(10, files.length, true)
      ev.setUint32(12, centralSize, true)
      ev.setUint32(16, offset, true)
      ev.setUint16(20, 0, true)
      const total = offset + centralSize + eocd.length
      const out = new Uint8Array(total)
      let pos = 0
      for (const part of localParts) { out.set(part, pos); pos += part.length }
      for (const part of centralParts) { out.set(part, pos); pos += part.length }
      out.set(eocd, pos)
      return out
    }
    function buildDocxBytes(profileInput, lang, options) {
      const data = buildResume(profileInput, lang, options)
      return zipStore(buildDocxParts(data))
    }
    function buildDocxFilename(profileInput, lang) {
      const p = normalizeProfile(profileInput)
      return `${cleanFilename(pickName(p, lang) || 'resume')}_CV_${lang === 'en' ? 'EN' : 'CN'}.docx`
    }
    function buildResumeHtmlFilename(profileInput, lang) {
      const p = normalizeProfile(profileInput)
      return `${cleanFilename(pickName(p, lang) || 'resume')}_CV_${lang === 'en' ? 'EN' : 'CN'}.html`
    }
