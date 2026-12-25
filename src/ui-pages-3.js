    /* ------------------------------------------------------------------ */
    /* Data sources                                                        */
    /* ------------------------------------------------------------------ */

    function ConnectorsPage(props) {
      const { t, lang, profile, onRunOrcid, onRunWos, onSaveResearchGate, onOpenImport, onExportJson, onImportJson, onLoadDemo, onClearProfile } = props
      const p = profile
      const [orcid, setOrcid] = useState(p.basics.orcid || p.connectors.orcid.id || '')
      const [wosKey, setWosKey] = useState('')
      const [wosQuery, setWosQuery] = useState(p.connectors.wos.query || '')
      const [wosLimit, setWosLimit] = useState('25')
      const [rgUrl, setRgUrl] = useState(p.connectors.researchGate.url || p.basics.researchGate || '')
      const [busy, setBusy] = useState(null)
      const [errors, setErrors] = useState({})
      const jsonInputRef = useRef(null)

      useEffect(() => { setOrcid(p.basics.orcid || p.connectors.orcid.id || '') }, [p.basics.orcid, p.connectors.orcid.id])
      useEffect(() => { setWosQuery(p.connectors.wos.query || '') }, [p.connectors.wos.query])
      useEffect(() => { setRgUrl(p.connectors.researchGate.url || p.basics.researchGate || '') }, [p.connectors.researchGate.url, p.basics.researchGate])

      const orcidLast = p.connectors.orcid
      const wosLast = p.connectors.wos
      const rgLast = p.connectors.researchGate
      const orcidLink = safeOrcidUrl(orcid)
      const wosLink = 'https://www.webofscience.com/'
      const rgLink = safeHttpUrl(rgUrl)
      const orcidResult = orcidLast.lastResult

      async function submitOrcid(event) {
        event.preventDefault()
        if (busy) return
        const value = txt(orcid)
        if (!value) {
          setErrors((prev) => ({ ...prev, orcid: t('conn.error.ORCID_INVALID') }))
          return
        }
        setBusy('orcid')
        setErrors((prev) => ({ ...prev, orcid: '' }))
        try {
          await onRunOrcid(value)
        } catch (error) {
          if (!error || error.code !== 'CANCELLED') setErrors((prev) => ({ ...prev, orcid: errorMessage(error, t) }))
        } finally {
          setBusy(null)
        }
      }
      async function submitWos(event) {
        event.preventDefault()
        if (busy) return
        if (!txt(wosQuery)) {
          setErrors((prev) => ({ ...prev, wos: t('conn.error.WOS_QUERY_MISSING') }))
          return
        }
        if (!txt(wosKey)) {
          setErrors((prev) => ({ ...prev, wos: t('conn.error.WOS_KEY_MISSING') }))
          return
        }
        setBusy('wos')
        setErrors((prev) => ({ ...prev, wos: '' }))
        try {
          await onRunWos({ apiKey: txt(wosKey), query: txt(wosQuery), limit: Number(wosLimit) || 25 })
          setWosKey('')
        } catch (error) {
          if (!error || error.code !== 'CANCELLED') setErrors((prev) => ({ ...prev, wos: errorMessage(error, t) }))
        } finally {
          setBusy(null)
        }
      }
      function saveRg() {
        setBusy('rg')
        setErrors((prev) => ({ ...prev, rg: '' }))
        try {
          onSaveResearchGate(txt(rgUrl))
        } catch (error) {
          setErrors((prev) => ({ ...prev, rg: errorMessage(error, t) }))
        } finally {
          setBusy(null)
        }
      }
      async function importJsonFile(event) {
        const file = event.target.files && event.target.files[0]
        if (!file) return
        event.target.value = ''
        try {
          const text = await file.text()
          await onImportJson(text)
        } catch (error) {
          setErrors((prev) => ({ ...prev, data: errorMessage(error, t) }))
        }
      }

      return h('div', { className: 'sa-page' },
        h(PageHead, { title: t('conn.title'), subtitle: t('conn.subtitle') }),
        h('div', { className: 'sa-connector-grid' },
          h('section', { className: 'sa-connector' },
            h('div', { className: 'sa-connector-head' },
              h('div', { className: 'sa-connector-mark' }, 'iD'),
              h('div', null,
                h('h2', { className: 'sa-connector-title' }, t('conn.orcid.title')),
                h('p', { className: 'sa-connector-desc' }, t('conn.orcid.desc')),
              ),
            ),
            h('form', { className: 'sa-connector-form', onSubmit: submitOrcid },
              h('label', { className: 'sa-field' },
                h('span', { className: 'sa-field-label' }, t('conn.orcid.placeholder')),
                h('input', { className: 'sa-input', type: 'text', value: orcid, placeholder: t('conn.orcid.placeholder'), onChange: (event) => setOrcid(event.target.value), spellCheck: false, autoComplete: 'off' }),
              ),
              errors.orcid ? h('div', { className: 'sa-inline-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), errors.orcid) : null,
              h('div', { className: 'sa-actions' },
                h(Btn, { type: 'submit', variant: 'primary', icon: 'refresh', busy: busy === 'orcid', disabled: Boolean(busy) }, busy === 'orcid' ? t('conn.orcid.syncing') : t('conn.orcid.sync')),
                orcidLink ? h('a', { className: 'sa-btn sa-btn-secondary sa-btn-sm', href: orcidLink, target: '_blank', rel: 'noreferrer', style: { textDecoration: 'none' } }, h(Icon, { name: 'external', size: 13 }), t('conn.orcid.open')) : null,
              ),
            ),
            h('div', { className: 'sa-connector-status' },
              h('span', null, t('conn.orcid.status'), ': ', h('b', null, orcidLast.lastSync ? fmtDate(orcidLast.lastSync, lang) : t('common.never'))),
              orcidResult ? h('span', null, `· ${t('conn.orcid.works')} +${orcidResult.worksAdded} · ${t('conn.orcid.education')} +${orcidResult.educationAdded} · ${t('conn.orcid.appointments')} +${orcidResult.appointmentsAdded}${orcidResult.metrics ? ' · OpenAlex' : ''}`) : null,
            ),
            h('div', { className: 'sa-connector-note sa-inline-note' }, h(Icon, { name: 'info', size: 13 }), h('span', null, t('conn.orcid.note'))),
          ),
          h('section', { className: 'sa-connector' },
            h('div', { className: 'sa-connector-head' },
              h('div', { className: 'sa-connector-mark' }, 'WoS'),
              h('div', null,
                h('h2', { className: 'sa-connector-title' }, t('conn.wos.title')),
                h('p', { className: 'sa-connector-desc' }, t('conn.wos.desc')),
              ),
            ),
            h('form', { className: 'sa-connector-form', onSubmit: submitWos },
              h('label', { className: 'sa-field' },
                h('span', { className: 'sa-field-label' }, t('conn.wos.query')),
                h('input', { className: 'sa-input', type: 'text', value: wosQuery, placeholder: t('conn.wos.queryPlaceholder'), onChange: (event) => setWosQuery(event.target.value), spellCheck: false, autoComplete: 'off' }),
              ),
              h('div', { className: 'sa-form-grid', style: { gap: '9px 10px' } },
                h('label', { className: 'sa-field' },
                  h('span', { className: 'sa-field-label' }, t('conn.wos.key')),
                  h('input', { className: 'sa-input', type: 'password', value: wosKey, placeholder: t('conn.wos.keyPlaceholder'), onChange: (event) => setWosKey(event.target.value), autoComplete: 'off', spellCheck: false }),
                ),
                h('label', { className: 'sa-field' },
                  h('span', { className: 'sa-field-label' }, t('conn.wos.limit')),
                  h('select', { className: 'sa-select', value: wosLimit, onChange: (event) => setWosLimit(event.target.value) },
                    ['10', '25', '50'].map((value) => h('option', { key: value, value }, value)),
                  ),
                ),
              ),
              errors.wos ? h('div', { className: 'sa-inline-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), errors.wos) : null,
              h('div', { className: 'sa-actions' },
                h(Btn, { type: 'submit', variant: 'primary', icon: 'search', busy: busy === 'wos', disabled: Boolean(busy) }, busy === 'wos' ? t('conn.wos.syncing') : t('conn.wos.sync')),
                h('a', { className: 'sa-btn sa-btn-secondary sa-btn-sm', href: wosLink, target: '_blank', rel: 'noreferrer', style: { textDecoration: 'none' } }, h(Icon, { name: 'external', size: 13 }), t('conn.wos.open')),
              ),
            ),
            h('div', { className: 'sa-connector-status' },
              h('span', null, t('conn.wos.status'), ': ', h('b', null, wosLast.lastSync ? fmtDate(wosLast.lastSync, lang) : t('common.never'))),
              wosLast.lastSync ? h('span', null, `· ${wosLast.returned || 0}/${wosLast.total || 0}`) : null,
            ),
            h('div', { className: 'sa-connector-note sa-inline-note' }, h(Icon, { name: 'key', size: 13 }), h('span', null, t('conn.wos.note'))),
          ),
          h('section', { className: 'sa-connector' },
            h('div', { className: 'sa-connector-head' },
              h('div', { className: 'sa-connector-mark' }, 'RG'),
              h('div', null,
                h('h2', { className: 'sa-connector-title' }, t('conn.rg.title')),
                h('p', { className: 'sa-connector-desc' }, t('conn.rg.desc')),
              ),
            ),
            h('div', { className: 'sa-connector-form' },
              h('label', { className: 'sa-field' },
                h('span', { className: 'sa-field-label' }, t('profile.field.researchGate')),
                h('input', { className: 'sa-input', type: 'url', value: rgUrl, placeholder: t('conn.rg.placeholder'), onChange: (event) => setRgUrl(event.target.value), spellCheck: false, autoComplete: 'off' }),
              ),
              errors.rg ? h('div', { className: 'sa-inline-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), errors.rg) : null,
              h('div', { className: 'sa-actions' },
                h(Btn, { variant: 'primary', icon: 'save', onClick: saveRg, busy: busy === 'rg' }, t('conn.rg.save')),
                h(Btn, { icon: 'upload', onClick: onOpenImport }, t('conn.rg.import')),
                rgLink ? h('a', { className: 'sa-btn sa-btn-secondary sa-btn-sm', href: rgLink, target: '_blank', rel: 'noreferrer', style: { textDecoration: 'none' } }, h(Icon, { name: 'external', size: 13 }), t('conn.rg.open')) : null,
              ),
            ),
            h('div', { className: 'sa-connector-status' },
              h('span', null, t('conn.rg.title'), ': ', h('b', null, rgLast.url || t('common.noData'))),
            ),
            h('div', { className: 'sa-connector-note sa-inline-note' }, h(Icon, { name: 'info', size: 13 }), h('span', null, t('conn.rg.note'))),
          ),
          h('section', { className: 'sa-connector' },
            h('div', { className: 'sa-connector-head' },
              h('div', { className: 'sa-connector-mark' }, h(Icon, { name: 'shield', size: 16 })),
              h('div', null,
                h('h2', { className: 'sa-connector-title' }, t('app.localOnly')),
                h('p', { className: 'sa-connector-desc' }, t('conn.store.note')),
              ),
            ),
            h('div', { className: 'sa-connector-form' },
              h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'shield', size: 14 }), h('span', null, t('conn.rg.note'))),
              h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'key', size: 14 }), h('span', null, t('conn.wos.note'))),
              h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'globe', size: 14 }), h('span', null, t('dash.onboarding.privacy'))),
            ),
          ),
        ),
        h('div', { className: 'sa-grid sa-grid-production' },
          h('section', { className: 'sa-card sa-import-card' },
            h('div', { className: 'sa-import-copy' },
              h('h2', { className: 'sa-section-title' }, t('conn.import.title')),
              h('div', { className: 'sa-section-sub' }, t('conn.import.desc')),
            ),
            h(Btn, { variant: 'primary', icon: 'upload', onClick: onOpenImport }, t('conn.import.button')),
          ),
          h('section', { className: 'sa-card sa-data-card' },
            h(SectionHead, { title: t('conn.data.title'), subtitle: t('conn.data.desc') }),
            h('div', { className: 'sa-data-actions' },
              h(Btn, { icon: 'download', onClick: onExportJson }, t('conn.data.export')),
              h(Btn, { icon: 'upload', onClick: () => { if (jsonInputRef.current) jsonInputRef.current.click() } }, t('conn.data.import')),
              h(Btn, { icon: 'sparkles', onClick: onLoadDemo }, t('conn.data.demo')),
              h(Btn, { variant: 'danger', icon: 'trash', onClick: onClearProfile }, t('conn.data.clear')),
            ),
            h('input', { ref: jsonInputRef, className: 'sa-file-input', type: 'file', accept: '.json,application/json', onChange: importJsonFile }),
            errors.data ? h('div', { className: 'sa-inline-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), errors.data) : null,
            h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'info', size: 13 }), h('span', null, t('conn.data.importHint'))),
          ),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* Import dialog                                                       */
    /* ------------------------------------------------------------------ */

    function importFormatLabel(format, t) {
      const key = `import.format.${format}`
      const value = t(key)
      return value === key ? format : value
    }
    const IMPORT_ERROR_KEYS = {
      IMPORT_EMPTY: 'import.error.empty',
      IMPORT_JSON: 'import.error.json',
      IMPORT_HEADER: 'import.error.header',
      IMPORT_FORMAT: 'import.error.format',
      IMPORT_EMPTY_RESULT: 'import.error.emptyResult',
    }
    function ImportModal({ t, onClose, onMerge }) {
      const [text, setText] = useState('')
      const [format, setFormat] = useState('auto')
      const [fileName, setFileName] = useState('')
      const [parsed, setParsed] = useState(null)
      const [error, setError] = useState('')
      const [busy, setBusy] = useState(false)
      const fileRef = useRef(null)

      function resetParse() { setParsed(null); setError('') }
      function parseNow() {
        resetParse()
        if (!txt(text)) { setError(t('import.error.empty')); return }
        try {
          const result = parseImport(text, format)
          if (!result.works.length) { setError(t('import.error.emptyResult')); return }
          setParsed(result)
        } catch (err) {
          const key = IMPORT_ERROR_KEYS[err && err.message]
          setError(key ? t(key) : errorMessage(err, t))
        }
      }
      async function loadFile(event) {
        const file = event.target.files && event.target.files[0]
        event.target.value = ''
        if (!file) return
        if (file.size > MAX_IMPORT_BYTES) { setError(t('conn.error.PROFILE_TOO_LARGE')); return }
        try {
          const content = await file.text()
          setText(content)
          setFileName(file.name)
          setFormat('auto')
          resetParse()
        } catch (err) {
          setError(errorMessage(err, t))
        }
      }
      async function merge() {
        if (!parsed || busy) return
        setBusy(true)
        setError('')
        try {
          const result = await onMerge(parsed.works)
          if (result) onClose()
        } catch (err) {
          if (!err || err.code !== 'CANCELLED') setError(errorMessage(err, t))
        } finally {
          setBusy(false)
        }
      }
      return h(Modal, {
        t, wide: true, onClose, title: t('import.title'), subtitle: t('import.subtitle'),
        footerNote: t('import.duplicates'),
        footer: [
          h(Btn, { key: 'cancel', onClick: onClose }, t('common.cancel')),
          h(Btn, { key: 'parse', icon: 'search', onClick: parseNow, disabled: busy }, t('import.parse')),
          h(Btn, { key: 'merge', variant: 'primary', icon: 'upload', onClick: merge, disabled: !parsed || busy, busy }, busy ? t('import.merging') : t('import.merge')),
        ],
      },
        h('div', { className: 'sa-import-area' },
          h('div', { className: 'sa-import-toolbar' },
            h('label', { className: 'sa-field', style: { flexDirection: 'row', alignItems: 'center', gap: '8px', width: 'auto' } },
              h('span', { className: 'sa-field-label', style: { whiteSpace: 'nowrap' } }, t('import.format')),
              h('select', { className: 'sa-select', value: format, onChange: (event) => { setFormat(event.target.value); resetParse() } },
                ['auto', 'bibtex', 'ris', 'wos', 'csv'].map((value) => h('option', { key: value, value }, importFormatLabel(value, t))),
              ),
            ),
            h(Btn, { icon: 'upload', onClick: () => { if (fileRef.current) fileRef.current.click() } }, t('import.chooseFile')),
            fileName ? h('span', { className: 'sa-badge' }, h(Icon, { name: 'file', size: 11 }), fileName) : null,
            h('input', { ref: fileRef, className: 'sa-file-input', type: 'file', accept: '.bib,.ris,.txt,.csv,.tsv,text/plain,text/csv', onChange: loadFile }),
          ),
          h('label', { className: 'sa-field' },
            h('span', { className: 'sa-field-label' }, t('import.textarea')),
            h('textarea', {
              className: 'sa-textarea', rows: 10, value: text,
              placeholder: t('import.textareaPlaceholder'),
              onChange: (event) => { setText(event.target.value); resetParse() },
              spellCheck: false,
            }),
          ),
          h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'info', size: 13 }), h('span', null, t('import.fileHint'))),
          error ? h('div', { className: 'sa-inline-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), error) : null,
          parsed ? h('div', { className: 'sa-import-status' },
            h('div', { className: 'sa-import-status-title' },
              h(Icon, { name: 'check', size: 14 }),
              t('import.parsed', { format: importFormatLabel(parsed.format, t), count: parsed.works.length }),
            ),
            h('ul', { className: 'sa-import-preview' }, parsed.works.slice(0, 4).map((item, index) => h('li', { key: index }, `${index + 1}. ${item.title}${item.year ? ` (${item.year})` : ''}`))),
          ) : null,
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* CV Studio                                                           */
    /* ------------------------------------------------------------------ */

    function ResumePage({ t, lang, profile, notify, onGoProfile }) {
      const [cvLang, setCvLang] = useState(lang === 'en' ? 'en' : 'zh')
      const [includeMetrics, setIncludeMetrics] = useState(true)
      const [allWorks, setAllWorks] = useState(false)
      const [maxWorks, setMaxWorks] = useState(10)
      const hasContent = hasAnyProfileData(profile)
      const hasName = Boolean(txt(profile.basics.name) || txt(profile.basics.nameEn))
      const options = { includeMetrics, allWorks, maxWorks }
      const resumeData = useMemo(() => buildResume(profile, cvLang, options), [profile, cvLang, includeMetrics, allWorks, maxWorks])
      const bodyHtml = useMemo(() => resumeBodyHtml(resumeData), [resumeData])

      function generateDocx(targetLang) {
        if (!hasName) { notify(t('resume.missingName'), 'error'); return }
        setCvLang(targetLang)
        const bytes = buildDocxBytes(profile, targetLang, options)
        const filename = buildDocxFilename(profile, targetLang)
        downloadBlob(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }), filename)
        notify(t('resume.generated', { name: filename }), 'success')
      }
      function downloadHtml() {
        if (!hasName) { notify(t('resume.missingName'), 'error'); return }
        const doc = buildResumeHtmlDocument(buildResume(profile, cvLang, options))
        downloadBlob(new Blob([doc], { type: 'text/html;charset=utf-8' }), buildResumeHtmlFilename(profile, cvLang))
      }
      function printResume() {
        if (!hasName) { notify(t('resume.missingName'), 'error'); return }
        const doc = buildResumeHtmlDocument(buildResume(profile, cvLang, options))
        const win = window.open('', '_blank')
        if (!win) { notify(t('print.blocked'), 'error'); return }
        win.document.open()
        win.document.write(doc)
        win.document.close()
        win.focus()
        setTimeout(() => { try { win.print() } catch (err) { /* the user can still print from the opened window */ } }, 260)
      }

      if (!hasContent) {
        return h('div', { className: 'sa-page' },
          h(PageHead, { title: t('resume.title'), subtitle: t('resume.subtitle') }),
          h('div', { className: 'sa-resume-empty' },
            h('span', { className: 'sa-empty-icon' }, h(Icon, { name: 'file', size: 18 })),
            h('div', { className: 'sa-resume-empty-title' }, t('resume.emptyTitle')),
            h('div', { className: 'sa-resume-empty-desc' }, t('resume.emptyDesc')),
            h(Btn, { variant: 'primary', icon: 'edit', onClick: onGoProfile }, t('resume.emptyAction')),
          ),
        )
      }

      return h('div', { className: 'sa-page' },
        h(PageHead, { title: t('resume.title'), subtitle: t('resume.subtitle') },
          h(Btn, { icon: 'printer', onClick: printResume, disabled: !hasName }, t('resume.print')),
        ),
        h('div', { className: 'sa-resume-layout' },
          h('section', { className: 'sa-resume-preview' },
            h('div', { className: 'sa-preview-head' },
              h('div', { className: 'sa-preview-title' }, h(Icon, { name: 'file', size: 14 }), t('resume.preview')),
              h('span', { className: 'sa-preview-hint' }, `${t('resume.page')} · ${t('resume.generatedAt', { time: fmtDate(resumeData.generatedAt, lang) })}`),
            ),
            h('div', { className: 'sa-paper-doc' },
              h('div', { className: 'rs-doc', dangerouslySetInnerHTML: { __html: bodyHtml } }),
            ),
            h('div', { className: 'sa-inline-note', style: { marginTop: '10px' } }, h(Icon, { name: 'info', size: 13 }), h('span', null, t('resume.previewNote'))),
          ),
          h('aside', { className: 'sa-resume-controls' },
            h('div', { className: 'sa-control-card' },
              h('h2', { className: 'sa-control-title' }, t('resume.options')),
              h('div', { className: 'sa-control-block' },
                h('div', { className: 'sa-control-label' }, t('resume.lang')),
                h('div', { className: 'sa-seg', role: 'group', 'aria-label': t('resume.lang') },
                  h('button', { type: 'button', className: 'sa-seg-btn', 'aria-pressed': cvLang === 'zh' ? 'true' : 'false', onClick: () => setCvLang('zh') }, t('resume.lang.zh')),
                  h('button', { type: 'button', className: 'sa-seg-btn', 'aria-pressed': cvLang === 'en' ? 'true' : 'false', onClick: () => setCvLang('en') }, t('resume.lang.en')),
                ),
              ),
              h('div', { className: 'sa-control-block' },
                h('label', { className: 'sa-check' },
                  h('input', { type: 'checkbox', checked: includeMetrics, onChange: (event) => setIncludeMetrics(event.target.checked) }),
                  h('span', { className: 'sa-check-copy' }, h('span', null, t('resume.option.metrics'))),
                ),
                h('label', { className: 'sa-check' },
                  h('input', { type: 'checkbox', checked: allWorks, onChange: (event) => setAllWorks(event.target.checked) }),
                  h('span', { className: 'sa-check-copy' }, h('span', null, t('resume.option.allWorks'))),
                ),
                h('label', { className: 'sa-field' },
                  h('span', { className: 'sa-control-label' }, t('resume.option.maxWorks'), h('span', null, allWorks ? '—' : t('resume.showing', { n: Math.min(maxWorks, profile.works.length) }))),
                  h('input', {
                    className: 'sa-input', type: 'number', min: 1, max: 60, value: maxWorks, disabled: allWorks,
                    onChange: (event) => setMaxWorks(Math.max(1, Math.min(60, Number(event.target.value) || 1))),
                  }),
                  h('span', { className: 'sa-field-hint' }, t('resume.option.maxWorksHint')),
                ),
              ),
              !hasName ? h('div', { className: 'sa-inline-error', role: 'alert', style: { marginBottom: '12px' } }, h(Icon, { name: 'alert', size: 14 }), t('resume.missingName')) : null,
              h('div', { className: 'sa-generate-btns' },
                h(Btn, { variant: 'primary', icon: 'download', onClick: () => generateDocx('zh'), disabled: !hasName }, t('resume.download.docxZh')),
                h(Btn, { variant: 'secondary', icon: 'download', onClick: () => generateDocx('en'), disabled: !hasName }, t('resume.download.docxEn')),
              ),
              h('div', { className: 'sa-secondary-actions', style: { marginTop: '9px' } },
                h(Btn, { icon: 'printer', onClick: printResume, disabled: !hasName }, t('resume.print')),
                h(Btn, { icon: 'download', onClick: downloadHtml, disabled: !hasName }, t('resume.download.html')),
              ),
            ),
            h('div', { className: 'sa-control-card' },
              h('div', { className: 'sa-resume-tips' },
                h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'info', size: 13 }), h('span', null, t('resume.tip.docx'))),
                h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'file', size: 13 }), h('span', null, t('resume.tip.template'))),
                h('div', { className: 'sa-inline-note' }, h(Icon, { name: 'sparkles', size: 13 }), h('span', null, t('resume.tip.language'))),
              ),
            ),
          ),
        ),
      )
    }
