    /* ------------------------------------------------------------------ */
    /* App shell                                                           */
    /* ------------------------------------------------------------------ */

    const API_BASE = '/scholar-atlas/api'

    function useLocaleSnapshot(locale) {
      const [snapshot, setSnapshot] = useState(() => locale.getSnapshot())
      useEffect(() => {
        let alive = true
        const unsubscribe = locale.subscribe(() => { if (alive) setSnapshot(locale.getSnapshot()) })
        return () => { alive = false; if (typeof unsubscribe === 'function') unsubscribe() }
      }, [locale])
      return snapshot
    }
    function makeTranslate(locale, lang) {
      let bound = null
      try { bound = locale.bind(NS) } catch (err) { bound = null }
      return function translate(key, params) {
        let value = ''
        if (bound) {
          try { value = bound(key) } catch (err) { value = '' }
        }
        if (!value || value === key) {
          const row = MESSAGES[key]
          value = row ? row[lang === 'en' ? 1 : 0] : key
        }
        if (params) {
          for (const name of Object.keys(params)) {
            value = value.split(`{${name}}`).join(String(params[name]))
          }
        }
        return value
      }
    }
    async function hostApi(path, options) {
      const opts = options || {}
      let response
      try {
        response = await fetch(`${API_BASE}${path}`, {
          method: opts.method || 'GET',
          cache: 'no-store',
          headers: opts.body !== undefined ? { 'content-type': 'application/json' } : undefined,
          body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
        })
      } catch (err) {
        const error = new Error('network')
        error.code = 'NETWORK'
        throw error
      }
      const raw = await response.text()
      let payload = null
      try { payload = raw ? JSON.parse(raw) : null } catch (err) { payload = null }
      if (!response.ok || (payload && payload.ok === false)) {
        const error = new Error((payload && payload.error && payload.error.message) || `HTTP ${response.status}`)
        error.code = (payload && payload.error && payload.error.code) || `HTTP_${response.status}`
        error.status = response.status
        throw error
      }
      return payload && Object.prototype.hasOwnProperty.call(payload, 'data') ? payload.data : payload
    }
    function downloadBlob(blob, filename) {
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = filename
      anchor.rel = 'noopener'
      anchor.style.display = 'none'
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      setTimeout(() => { try { URL.revokeObjectURL(url) } catch (err) { /* ignore */ } }, 1600)
    }

    const NAV_TABS = [
      { id: 'overview', icon: 'grid', label: 'nav.overview' },
      { id: 'profile', icon: 'user', label: 'nav.profile' },
      { id: 'works', icon: 'book', label: 'nav.works' },
      { id: 'achievements', icon: 'award', label: 'nav.achievements' },
      { id: 'connectors', icon: 'plug', label: 'nav.connectors' },
      { id: 'resume', icon: 'file', label: 'nav.resume' },
    ]

    function ScholarApp({ locale }) {
      const snapshot = useLocaleSnapshot(locale)
      const activeLocale = String((snapshot && snapshot.active) || '').toLowerCase()
      const lang = activeLocale.startsWith('zh') ? 'zh' : 'en'
      const t = makeTranslate(locale, lang)

      const [profile, setProfile] = useState(null)
      const profileRef = useRef(null)
      const [loading, setLoading] = useState(true)
      const [loadError, setLoadError] = useState(null)
      const [saveState, setSaveState] = useState('saved')
      const [tab, setTab] = useState('overview')
      const [toast, setToast] = useState(null)
      const [importOpen, setImportOpen] = useState(false)
      const [basicsEditing, setBasicsEditing] = useState(false)
      const bodyRef = useRef(null)
      const saveTimer = useRef(null)
      const saveSeq = useRef(0)
      const dirtyRef = useRef(false)

      function notify(message, tone) {
        setToast({ id: `${Date.now()}-${Math.random()}`, message, tone: tone || 'info' })
      }
      useEffect(() => {
        if (!toast) return undefined
        const timer = setTimeout(() => setToast(null), 4400)
        return () => clearTimeout(timer)
      }, [toast])
      useEffect(() => {
        if (bodyRef.current) bodyRef.current.scrollTop = 0
      }, [tab])

      async function loadProfile() {
        setLoading(true)
        setLoadError(null)
        try {
          const data = await hostApi('/profile')
          const next = data && data.profile ? normalizeProfile(data.profile) : createEmptyProfile()
          profileRef.current = next
          setProfile(next)
          setSaveState('saved')
          dirtyRef.current = false
        } catch (error) {
          setLoadError(error)
        } finally {
          setLoading(false)
        }
      }
      useEffect(() => { void loadProfile() }, [])
      useEffect(() => () => {
        if (saveTimer.current) clearTimeout(saveTimer.current)
        if (dirtyRef.current && profileRef.current) {
          hostApi('/profile', { method: 'PUT', body: { profile: profileRef.current } }).catch(() => {})
        }
      }, [])

      function scheduleSave(next) {
        dirtyRef.current = true
        const seq = ++saveSeq.current
        if (saveTimer.current) clearTimeout(saveTimer.current)
        setSaveState('saving')
        saveTimer.current = setTimeout(async () => {
          try {
            await hostApi('/profile', { method: 'PUT', body: { profile: next } })
            if (seq === saveSeq.current) {
              setSaveState('saved')
              dirtyRef.current = false
            }
          } catch (error) {
            if (seq === saveSeq.current) {
              setSaveState('failed')
              notify(`${t('common.saveFailed')} · ${errorMessage(error, t)}`, 'error')
            }
          }
        }, 420)
      }
      function commit(updater) {
        const previous = profileRef.current || createEmptyProfile()
        const computed = typeof updater === 'function' ? updater(previous) : updater
        const next = { ...computed, meta: { ...(computed.meta || {}), updatedAt: nowIso() } }
        profileRef.current = next
        setProfile(next)
        scheduleSave(next)
      }
      function saveBasics(next) {
        commit((previous) => ({ ...previous, basics: normalizeBasics(next) }))
        notify(t('common.addSuccess'), 'success')
      }
      function upsertItem(collection, item) {
        if (!collection) return
        commit((previous) => {
          const list = Array.isArray(previous[collection]) ? previous[collection] : []
          const exists = list.some((entry) => entry.id === item.id)
          return { ...previous, [collection]: exists ? list.map((entry) => (entry.id === item.id ? item : entry)) : [...list, item] }
        })
        notify(t('common.addSuccess'), 'success')
      }
      function removeItem(collection, id) {
        commit((previous) => ({ ...previous, [collection]: (previous[collection] || []).filter((entry) => entry.id !== id) }))
        notify(t('common.deleteSuccess'), 'success')
      }
      function saveResearchGate(url) {
        commit((previous) => ({
          ...previous,
          basics: { ...previous.basics, researchGate: url },
          connectors: { ...previous.connectors, researchGate: { url, lastSync: url ? nowIso() : null } },
        }))
        notify(t('conn.rg.saved'), 'success')
      }

      function confirmReplaceDemo() {
        const current = profileRef.current
        if (current && current.demo && !window.confirm(t('conn.data.replaceWarn'))) {
          const cancelled = new Error('cancelled')
          cancelled.code = 'CANCELLED'
          throw cancelled
        }
      }
      async function runOrcid(input) {
        confirmReplaceDemo()
        const data = await hostApi('/orcid', { method: 'POST', body: { orcid: input } })
        const result = mergeProviderData(profileRef.current, data, 'orcid')
        profileRef.current = result.profile
        setProfile(result.profile)
        scheduleSave(result.profile)
        const total = result.counts.worksAdded + result.counts.educationAdded + result.counts.appointmentsAdded
        if (total > 0) {
          notify(t('conn.orcid.success', { works: result.counts.worksAdded, education: result.counts.educationAdded, appointments: result.counts.appointmentsAdded }), 'success')
        } else {
          notify(t('conn.orcid.noResults'), 'info')
        }
        return result
      }
      async function runWos(input) {
        confirmReplaceDemo()
        const data = await hostApi('/wos', { method: 'POST', body: { apiKey: input.apiKey, query: input.query, limit: input.limit } })
        const result = mergeProviderData(profileRef.current, data, 'wos')
        profileRef.current = result.profile
        setProfile(result.profile)
        scheduleSave(result.profile)
        notify(t('conn.wos.success', { total: data.total || 0, returned: data.returned || 0, added: result.counts.worksAdded, updated: result.counts.worksUpdated }), 'success')
        return result
      }
      async function quickSyncOrcid() {
        const current = profileRef.current
        const id = current && (current.basics.orcid || current.connectors.orcid.id)
        if (!id) { setTab('connectors'); return }
        try {
          await runOrcid(id)
        } catch (error) {
          if (!error || error.code !== 'CANCELLED') notify(errorMessage(error, t), 'error')
        }
      }
      async function importWorks(works) {
        confirmReplaceDemo()
        const result = mergeImportedWorks(profileRef.current, works)
        profileRef.current = result.profile
        setProfile(result.profile)
        scheduleSave(result.profile)
        notify(t('import.success', { added: result.counts.worksAdded, updated: result.counts.worksUpdated }), 'success')
        return result
      }
      function loadDemo() {
        const current = profileRef.current
        if (current && hasAnyProfileData(current) && !current.demo && !window.confirm(t('conn.data.replaceWarn'))) return false
        commit(() => createDemoProfile())
        notify(t('conn.data.demoLoaded'), 'success')
        setTab('overview')
        return true
      }
      async function clearProfile() {
        if (!window.confirm(t('common.confirmReset'))) return false
        if (saveTimer.current) clearTimeout(saveTimer.current)
        saveSeq.current += 1
        dirtyRef.current = false
        try {
          await hostApi('/profile', { method: 'DELETE' })
          const empty = createEmptyProfile()
          profileRef.current = empty
          setProfile(empty)
          setSaveState('saved')
          setTab('overview')
          notify(t('conn.data.cleared'), 'success')
          return true
        } catch (error) {
          notify(errorMessage(error, t), 'error')
          return false
        }
      }
      function exportJson() {
        const current = profileRef.current || createEmptyProfile()
        const chosen = pickName(current, 'en') || pickName(current, 'zh') || 'scholar-atlas'
        downloadBlob(new Blob([JSON.stringify(current, null, 2)], { type: 'application/json;charset=utf-8' }), `${cleanFilename(chosen)}_scholar-atlas.json`)
        notify(t('conn.data.exported'), 'success')
      }
      async function importJson(text) {
        let parsed
        try { parsed = JSON.parse(text) } catch (error) { notify(t('conn.data.importError'), 'error'); return false }
        if (!looksLikeProfile(parsed)) { notify(t('conn.data.importError'), 'error'); return false }
        const current = profileRef.current
        if (current && hasAnyProfileData(current) && !window.confirm(t('conn.data.replaceWarn'))) return false
        commit(() => normalizeProfile(parsed))
        notify(t('conn.data.imported'), 'success')
        return true
      }

      function renderContent() {
        if (loading) {
          return h('div', { className: 'sa-center-state' },
            h('span', { className: 'sa-spinner' }),
            h('div', { className: 'sa-center-state-title' }, t('common.loading')),
          )
        }
        if (loadError) {
          return h('div', { className: 'sa-center-state' },
            h('span', { className: 'sa-empty-icon' }, h(Icon, { name: 'alert', size: 19 })),
            h('div', { className: 'sa-center-state-title' }, t('common.loadFailed')),
            h('div', { className: 'sa-center-state-desc' }, errorMessage(loadError, t)),
            h(Btn, { icon: 'refresh', onClick: () => { void loadProfile() } }, t('common.retry')),
          )
        }
        if (!profile) return null
        const common = { t, lang, profile }
        if (tab === 'overview') {
          return h(Overview, {
            ...common,
            onEditBasics: () => setBasicsEditing(true),
            onQuickSyncOrcid: quickSyncOrcid,
            onOpenConnectors: () => setTab('connectors'),
            onGoWorks: () => setTab('works'),
            onGoResume: () => setTab('resume'),
            onClearDemo: clearProfile,
            onLoadDemo: loadDemo,
          })
        }
        if (tab === 'profile') {
          return h(ProfilePage, {
            ...common,
            onEditBasics: () => setBasicsEditing(true),
            onUpsert: upsertItem,
            onRemove: removeItem,
          })
        }
        if (tab === 'works') {
          return h(WorksPage, {
            ...common,
            onUpsert: upsertItem,
            onRemove: removeItem,
            onOpenImport: () => setImportOpen(true),
          })
        }
        if (tab === 'achievements') {
          return h(AchievementsPage, { ...common, onUpsert: upsertItem, onRemove: removeItem })
        }
        if (tab === 'connectors') {
          return h(ConnectorsPage, {
            ...common,
            onRunOrcid: runOrcid,
            onRunWos: runWos,
            onSaveResearchGate: saveResearchGate,
            onOpenImport: () => setImportOpen(true),
            onExportJson: exportJson,
            onImportJson: importJson,
            onLoadDemo: loadDemo,
            onClearProfile: clearProfile,
          })
        }
        return h(ResumePage, {
          ...common,
          notify,
          onGoProfile: () => setTab('profile'),
        })
      }

      const saveLabel = saveState === 'saving' ? t('common.saving') : saveState === 'failed' ? t('common.saveFailed') : t('common.saved')

      return h('div', { className: 'sa-root' },
        h('style', null, `${CSS}\n${RESUME_CSS}`),
        h('header', { className: 'sa-topbar' },
          h('div', { className: 'sa-brand' },
            h('div', { className: 'sa-brand-mark' }, h(BrandMark, { size: 31 })),
            h('div', { className: 'sa-brand-text' },
              h('span', { className: 'sa-brand-name' }, t('app.name')),
              h('span', { className: 'sa-brand-sub' }, t('app.tagline')),
            ),
          ),
          h('nav', { className: 'sa-tabs', role: 'tablist', 'aria-label': t('app.name') },
            NAV_TABS.map((item) => h('button', {
              key: item.id, type: 'button', role: 'tab', className: 'sa-tab',
              'aria-selected': tab === item.id ? 'true' : 'false',
              onClick: () => setTab(item.id),
            }, h(Icon, { name: item.icon, size: 14 }), h('span', null, t(item.label)))),
          ),
          h('div', { className: 'sa-top-status' },
            (!loading && profile) ? h('span', { className: 'sa-status-item', 'data-state': saveState, title: saveLabel },
              saveState === 'saving' ? h('span', { className: 'sa-spinner' }) : h('span', { className: 'sa-status-dot' }),
              h('span', { className: 'sa-status-text' }, saveLabel),
            ) : null,
            h('span', { className: 'sa-local-chip' }, h(Icon, { name: 'shield', size: 12 }), t('app.localOnly')),
          ),
        ),
        h('main', { className: 'sa-body', ref: bodyRef },
          h('div', { className: 'sa-inner' }, renderContent()),
        ),
        basicsEditing && profile ? h(BasicsFormModal, {
          t, basics: profile.basics,
          onClose: () => setBasicsEditing(false),
          onSave: (next) => { saveBasics(next); setBasicsEditing(false) },
        }) : null,
        importOpen ? h(ImportModal, { t, onClose: () => setImportOpen(false), onMerge: importWorks }) : null,
        h(Toast, { toast }),
      )
    }
