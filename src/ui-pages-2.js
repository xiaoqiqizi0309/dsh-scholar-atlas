    /* ------------------------------------------------------------------ */
    /* Profile                                                             */
    /* ------------------------------------------------------------------ */

    function ProfilePage({ t, lang, profile, onEditBasics, onUpsert, onRemove }) {
      const [modal, setModal] = useState(null)
      const p = profile
      const b = p.basics
      const openNew = (kind) => setModal({ kind, item: null, isNew: true })
      const openEdit = (kind, item) => setModal({ kind, item, isNew: false })
      function saveItem(item) {
        if (!modal) return
        const collection = modal.kind === 'education' ? 'education' : modal.kind === 'appointment' ? 'appointments' : modal.kind === 'achievement' ? 'achievements' : modal.kind === 'project' ? 'projects' : modal.kind === 'service' ? 'service' : 'works'
        onUpsert(collection, item)
        setModal(null)
      }
      function confirmRemove(collection, id) {
        if (window.confirm(t('common.confirmDelete'))) onRemove(collection, id)
      }

      const home = safeHttpUrl(b.homepage)
      const scholar = safeHttpUrl(b.googleScholar)
      const rg = safeHttpUrl(b.researchGate)
      const linkedin = safeHttpUrl(b.linkedin)
      const orcidUrl = safeOrcidUrl(b.orcid)
      const interests = pickInterests(p, lang)

      function kvRow(label, value, key) {
        return h('div', { key, style: { display: 'contents' } },
          h('dt', null, label),
          h('dd', null, value),
        )
      }
      const identityRows = [
        (b.name || b.nameEn) ? kvRow(t('profile.field.name'), pickName(p, lang), 'name') : null,
        (b.title || b.titleEn) ? kvRow(t('profile.field.title'), pickText(b, 'title', lang), 'title') : null,
        (b.affiliation || b.affiliationEn) ? kvRow(t('profile.field.affiliation'), pickText(b, 'affiliation', lang), 'affiliation') : null,
        (b.location || b.locationEn) ? kvRow(t('profile.field.location'), pickText(b, 'location', lang), 'location') : null,
      ].filter(Boolean)
      const contactRows = [
        b.email ? kvRow(t('profile.field.email'), h('a', { className: 'sa-link', href: `mailto:${b.email}` }, b.email), 'email') : null,
        b.phone ? kvRow(t('profile.field.phone'), b.phone, 'phone') : null,
        home ? kvRow(t('profile.field.homepage'), h('a', { className: 'sa-link', href: home, target: '_blank', rel: 'noreferrer' }, home), 'homepage') : null,
      ].filter(Boolean)
      const linkRows = [
        orcidUrl ? kvRow(t('profile.field.orcid'), h('a', { className: 'sa-link', href: orcidUrl, target: '_blank', rel: 'noreferrer' }, b.orcid), 'orcid') : null,
        b.wosId ? kvRow(t('profile.field.wosId'), b.wosId, 'wosId') : null,
        rg ? kvRow(t('profile.field.researchGate'), h('a', { className: 'sa-link', href: rg, target: '_blank', rel: 'noreferrer' }, rg), 'rg') : null,
        scholar ? kvRow(t('profile.field.googleScholar'), h('a', { className: 'sa-link', href: scholar, target: '_blank', rel: 'noreferrer' }, scholar), 'scholar') : null,
        linkedin ? kvRow(t('profile.field.linkedin'), h('a', { className: 'sa-link', href: linkedin, target: '_blank', rel: 'noreferrer' }, linkedin), 'linkedin') : null,
      ].filter(Boolean)
      const hasAnyBasic = identityRows.length || contactRows.length || linkRows.length || interests.length || b.bio || b.bioEn

      const education = p.education.slice().sort((a, b) => (yearOf(b.end) || yearOf(b.start) || 0) - (yearOf(a.end) || yearOf(a.start) || 0))
      const appointments = p.appointments.slice().sort((a, b) => (yearOf(b.end) || yearOf(b.start) || 0) - (yearOf(a.end) || yearOf(a.start) || 0))

      const modalNode = modal
        ? h(ItemFormModal, { t, kind: modal.kind, item: modal.item, isNew: modal.isNew, onClose: () => setModal(null), onSave: saveItem })
        : null

      return h('div', { className: 'sa-page' },
        h(PageHead, { title: t('profile.title'), subtitle: t('profile.subtitle') },
          h(Btn, { variant: 'primary', icon: 'edit', onClick: onEditBasics }, t('profile.basics.edit')),
        ),
        h('section', { className: 'sa-card' },
          h(SectionHead, { title: t('profile.basics.title'), subtitle: t('profile.basics.completeness', { n: profileCompleteness(p).score }) },
            h(Btn, { size: 'sm', variant: 'secondary', icon: 'edit', onClick: onEditBasics }, t('profile.basics.edit')),
          ),
          hasAnyBasic
            ? h('div', { className: 'sa-basics-grid' },
              h('div', null,
                identityRows.length ? h('div', { className: 'sa-profile-block' },
                  h('div', { className: 'sa-profile-block-title' }, t('profile.basics.identity')),
                  h('dl', { className: 'sa-profile-kv' }, identityRows),
                ) : null,
                contactRows.length ? h('div', { className: 'sa-profile-block', style: { marginTop: '16px' } },
                  h('div', { className: 'sa-profile-block-title' }, t('profile.basics.contact')),
                  h('dl', { className: 'sa-profile-kv' }, contactRows),
                ) : null,
              ),
              h('div', null,
                linkRows.length ? h('div', { className: 'sa-profile-block' },
                  h('div', { className: 'sa-profile-block-title' }, t('profile.basics.links')),
                  h('dl', { className: 'sa-profile-kv' }, linkRows),
                ) : null,
                (interests.length || b.bio || b.bioEn) ? h('div', { className: 'sa-profile-block', style: { marginTop: linkRows.length ? '16px' : 0 } },
                  h('div', { className: 'sa-profile-block-title' }, t('profile.basics.research')),
                  interests.length ? h('div', { className: 'sa-tag-cloud', style: { marginBottom: (b.bio || b.bioEn) ? '11px' : 0 } }, interests.map((item) => h('span', { className: 'sa-tag', key: item }, item))) : null,
                  (b.bio || b.bioEn) ? h('p', { className: 'sa-profile-bio' }, pickText(b, 'bio', lang)) : null,
                ) : null,
              ),
            )
            : h(EmptyState, { icon: 'user', title: t('profile.basics.empty') }),
        ),
        h('div', { className: 'sa-profile-columns' },
          h('section', { className: 'sa-card' },
            h(SectionHead, { title: t('profile.education.title'), subtitle: t('profile.education.subtitle') },
              h(Btn, { size: 'sm', variant: 'secondary', icon: 'plus', onClick: () => openNew('education') }, t('profile.education.add')),
            ),
            education.length
              ? h('div', { className: 'sa-timeline' }, education.map((e) => {
                const degree = pickText(e, 'degree', lang)
                const major = pickText(e, 'major', lang)
                const school = pickText(e, 'school', lang)
                const note = pickText(e, 'note', lang)
                const title = [degree, major].filter(Boolean).join(' · ') || school || t('common.noData')
                const sub = [school, pickText(e, 'location', lang)].filter(Boolean).join(' · ')
                return h('div', { className: 'sa-timeline-item', key: e.id },
                  h('div', { className: 'sa-timeline-date' }, fmtRange(e.start, e.end, lang)),
                  h('div', { className: 'sa-timeline-rail' }, h('span', { className: 'sa-timeline-dot' })),
                  h('div', { className: 'sa-timeline-main' },
                    h('div', { className: 'sa-timeline-title-row' },
                      h('div', null,
                        h('div', { className: 'sa-timeline-title' }, title),
                        sub ? h('div', { className: 'sa-timeline-sub' }, sub) : null,
                      ),
                      h('div', { className: 'sa-item-actions' },
                        h(Btn, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: () => openEdit('education', e), 'aria-label': t('common.edit'), title: t('common.edit') }),
                        h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: () => confirmRemove('education', e.id), 'aria-label': t('common.delete'), title: t('common.delete') }),
                      ),
                    ),
                    (e.gpa || note) ? h('div', { className: 'sa-timeline-note' }, [e.gpa ? `GPA: ${e.gpa}` : '', note].filter(Boolean).join('\n')) : null,
                  ),
                )
              }))
              : h('div', { className: 'sa-empty-panel' }, h(EmptyState, { icon: 'graduation', title: t('profile.education.empty') }, h(Btn, { size: 'sm', variant: 'secondary', icon: 'plus', onClick: () => openNew('education') }, t('profile.education.add')))),
          ),
          h('section', { className: 'sa-card' },
            h(SectionHead, { title: t('profile.appointments.title'), subtitle: t('profile.appointments.subtitle') },
              h(Btn, { size: 'sm', variant: 'secondary', icon: 'plus', onClick: () => openNew('appointment') }, t('profile.appointments.add')),
            ),
            appointments.length
              ? h('div', { className: 'sa-timeline' }, appointments.map((e) => {
                const position = pickText(e, 'position', lang)
                const organization = pickText(e, 'organization', lang)
                const note = pickText(e, 'note', lang)
                const sub = [organization, pickText(e, 'location', lang)].filter(Boolean).join(' · ')
                return h('div', { className: 'sa-timeline-item', key: e.id },
                  h('div', { className: 'sa-timeline-date' }, fmtRange(e.start, e.end, lang)),
                  h('div', { className: 'sa-timeline-rail' }, h('span', { className: 'sa-timeline-dot' })),
                  h('div', { className: 'sa-timeline-main' },
                    h('div', { className: 'sa-timeline-title-row' },
                      h('div', null,
                        h('div', { className: 'sa-timeline-title' }, position || organization || t('common.noData')),
                        sub ? h('div', { className: 'sa-timeline-sub' }, sub) : null,
                      ),
                      h('div', { className: 'sa-item-actions' },
                        h(Btn, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: () => openEdit('appointment', e), 'aria-label': t('common.edit'), title: t('common.edit') }),
                        h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: () => confirmRemove('appointments', e.id), 'aria-label': t('common.delete'), title: t('common.delete') }),
                      ),
                    ),
                    note ? h('div', { className: 'sa-timeline-note' }, note) : null,
                  ),
                )
              }))
              : h('div', { className: 'sa-empty-panel' }, h(EmptyState, { icon: 'briefcase', title: t('profile.appointments.empty') }, h(Btn, { size: 'sm', variant: 'secondary', icon: 'plus', onClick: () => openNew('appointment') }, t('profile.appointments.add')))),
          ),
        ),
        modalNode,
      )
    }

    /* ------------------------------------------------------------------ */
    /* Works                                                               */
    /* ------------------------------------------------------------------ */

    function WorksPage({ t, lang, profile, onUpsert, onRemove, onOpenImport }) {
      const [query, setQuery] = useState('')
      const [sort, setSort] = useState('year')
      const [editing, setEditing] = useState(null)
      const works = profile.works

      const filtered = useMemo(() => {
        const needle = query.trim().toLowerCase()
        const list = needle
          ? works.filter((w) => [w.title, w.authors.join(' '), w.venue, w.doi, String(w.year || '')].join(' ').toLowerCase().includes(needle))
          : works.slice()
        if (sort === 'citations') return list.sort((a, b) => (b.citations || 0) - (a.citations || 0) || (b.year || 0) - (a.year || 0))
        if (sort === 'title') return list.sort((a, b) => a.title.localeCompare(b.title))
        return list.sort((a, b) => (b.year || 0) - (a.year || 0) || (b.citations || 0) - (a.citations || 0))
      }, [works, query, sort])

      function saveWork(work) {
        onUpsert('works', work)
        setEditing(null)
      }

      return h('div', { className: 'sa-page' },
        h(PageHead, { title: t('works.title'), subtitle: t('works.subtitle') },
          h(Btn, { icon: 'upload', onClick: onOpenImport }, t('works.import')),
          h(Btn, { variant: 'primary', icon: 'plus', onClick: () => setEditing({ item: null, isNew: true }) }, t('works.add')),
        ),
        h('div', { className: 'sa-works-toolbar' },
          h('label', { className: 'sa-search' },
            h(Icon, { name: 'search', size: 14 }),
            h('input', { className: 'sa-input', type: 'search', value: query, onChange: (event) => setQuery(event.target.value), placeholder: t('works.searchPlaceholder'), 'aria-label': t('common.search') }),
          ),
          h('select', { className: 'sa-select sa-select-compact', value: sort, onChange: (event) => setSort(event.target.value), 'aria-label': t('works.sort.year') },
            h('option', { value: 'year' }, t('works.sort.year')),
            h('option', { value: 'citations' }, t('works.sort.citations')),
            h('option', { value: 'title' }, t('works.sort.title')),
          ),
          h('span', { className: 'sa-meta-line', style: { marginLeft: 'auto' } }, t('works.count', { n: filtered.length })),
        ),
        works.length === 0
          ? h('div', { className: 'sa-empty-panel' },
            h(EmptyState, { icon: 'book', title: t('works.empty'), desc: t('works.emptyImport') },
              h('div', { className: 'sa-actions', style: { marginTop: '10px' } },
                h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => setEditing({ item: null, isNew: true }) }, t('works.add')),
                h(Btn, { size: 'sm', variant: 'secondary', icon: 'upload', onClick: onOpenImport }, t('works.import')),
              ),
            ),
          )
          : filtered.length === 0
            ? h('div', { className: 'sa-empty-panel' }, h(EmptyState, { icon: 'search', title: t('works.emptyFilter'), desc: t('works.searchPlaceholder') }))
            : h('div', { className: 'sa-work-list' }, filtered.map((work) => {
              const href = workHref(work)
              const typeKey = `works.type.${work.type}`
              const typeLabel = t(typeKey)
              return h('article', { className: 'sa-work', key: work.id },
                h('div', { className: 'sa-work-main' },
                  h('h3', { className: 'sa-work-title' },
                    href ? h('a', { href, target: '_blank', rel: 'noreferrer' }, work.title) : work.title,
                  ),
                  h('div', { className: 'sa-work-authors' }, work.authors.length ? work.authors.join(', ') : t('works.noAuthors')),
                  h('div', { className: 'sa-work-meta' },
                    h('span', null, work.venue || t('works.noVenue')),
                    h('span', { className: 'sa-meta-sep' }, '·'),
                    h('span', null, work.year ? String(work.year) : t('dash.year.unknown')),
                    h('span', { className: 'sa-meta-sep' }, '·'),
                    h('span', null, typeLabel === typeKey ? work.type : typeLabel),
                    work.note ? h('span', { className: 'sa-meta-sep' }, '·') : null,
                    work.note ? h('span', null, work.note) : null,
                  ),
                  h('div', { className: 'sa-work-badges sa-badges' },
                    (work.sources || []).map((src) => h(SourceBadge, { key: src, source: src, t })),
                    work.doi ? h('a', { className: 'sa-link', style: { fontSize: '10.5px' }, href: `https://doi.org/${work.doi}`, target: '_blank', rel: 'noreferrer' }, `DOI: ${work.doi}`) : null,
                  ),
                ),
                h('div', { className: 'sa-work-side' },
                  h('span', { className: 'sa-cite-pill', title: t('works.field.citations') }, t('works.citations', { n: fmtNum(work.citations) })),
                  h('div', { className: 'sa-item-actions' },
                    h(Btn, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: () => setEditing({ item: work, isNew: false }), 'aria-label': t('common.edit'), title: t('common.edit') }),
                    h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: () => { if (window.confirm(t('common.confirmDelete'))) onRemove('works', work.id) }, 'aria-label': t('common.delete'), title: t('common.delete') }),
                  ),
                ),
              )
            })),
        editing ? h(ItemFormModal, { t, kind: 'work', item: editing.item, isNew: editing.isNew, onClose: () => setEditing(null), onSave: saveWork })
          : null,
      )
    }

    /* ------------------------------------------------------------------ */
    /* Achievements                                                        */
    /* ------------------------------------------------------------------ */

    const ACHIEVEMENT_TABS = [
      { id: 'awards', collection: 'achievements', kind: 'achievement', icon: 'award', label: 'ach.tab.awards', add: 'ach.awards.add', empty: 'ach.awards.empty' },
      { id: 'projects', collection: 'projects', kind: 'project', icon: 'folder', label: 'ach.tab.projects', add: 'ach.projects.add', empty: 'ach.projects.empty' },
      { id: 'service', collection: 'service', kind: 'service', icon: 'users', label: 'ach.tab.service', add: 'ach.service.add', empty: 'ach.service.empty' },
    ]
    function AchievementsPage({ t, lang, profile, onUpsert, onRemove }) {
      const [sub, setSub] = useState('awards')
      const [editing, setEditing] = useState(null)
      const current = ACHIEVEMENT_TABS.find((tab) => tab.id === sub) || ACHIEVEMENT_TABS[0]
      const list = profile[current.collection] || []

      function saveItem(item) {
        if (!editing) return
        onUpsert(current.collection, item)
        setEditing(null)
      }
      function switchTab(id) { setSub(id); setEditing(null) }

      let content
      if (!list.length) {
        content = h('div', { className: 'sa-empty-panel' },
          h(EmptyState, { icon: current.icon, title: t(current.empty) },
            h(Btn, { size: 'sm', variant: 'secondary', icon: 'plus', onClick: () => setEditing({ item: null, isNew: true }) }, t(current.add)),
          ),
        )
      } else if (sub === 'awards') {
        const sorted = list.slice().sort((a, b) => String(b.year || '').localeCompare(String(a.year || '')))
        content = h('div', { className: 'sa-achievement-list' }, sorted.map((item) => {
          const categoryKey = `ach.category.${item.category}`
          const categoryLabel = t(categoryKey)
          return h('article', { className: 'sa-achievement', key: item.id },
            h('span', { className: 'sa-achievement-icon' }, h(Icon, { name: item.category === 'patent' ? 'key' : 'award', size: 16 })),
            h('div', { className: 'sa-achievement-main' },
              h('div', { className: 'sa-achievement-title' }, pickText(item, 'title', lang) || t('common.noData')),
              (item.issuer || item.issuerEn) ? h('div', { className: 'sa-achievement-sub' }, pickText(item, 'issuer', lang)) : null,
              h('div', { className: 'sa-timeline-note', style: { marginTop: '5px' } }, h('span', { className: 'sa-badge' }, categoryLabel === categoryKey ? item.category : categoryLabel)),
              (item.note || item.noteEn) ? h('div', { className: 'sa-achievement-note' }, pickText(item, 'note', lang)) : null,
            ),
            h('div', { className: 'sa-item-actions' },
              h('span', { className: 'sa-achievement-year' }, txt(item.year)),
              h(Btn, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: () => setEditing({ item, isNew: false }), 'aria-label': t('common.edit'), title: t('common.edit') }),
              h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: () => { if (window.confirm(t('common.confirmDelete'))) onRemove(current.collection, item.id) }, 'aria-label': t('common.delete'), title: t('common.delete') }),
            ),
          )
        }))
      } else if (sub === 'projects') {
        const sorted = list.slice().sort((a, b) => (yearOf(b.end) || yearOf(b.start) || 0) - (yearOf(a.end) || yearOf(a.start) || 0))
        content = h('div', { className: 'sa-achievement-list' }, sorted.map((item) => {
          const subline = [pickText(item, 'funder', lang), pickText(item, 'role', lang)].filter(Boolean).join(' · ')
          const meta = [fmtRange(item.start, item.end, lang), item.amount].filter(Boolean).join(' · ')
          return h('article', { className: 'sa-achievement', key: item.id },
            h('span', { className: 'sa-achievement-icon' }, h(Icon, { name: 'folder', size: 16 })),
            h('div', { className: 'sa-achievement-main' },
              h('div', { className: 'sa-achievement-title' }, pickText(item, 'title', lang) || t('common.noData')),
              subline ? h('div', { className: 'sa-achievement-sub' }, subline) : null,
              meta ? h('div', { className: 'sa-meta-line', style: { marginTop: '4px' } }, meta) : null,
              (item.note || item.noteEn) ? h('div', { className: 'sa-achievement-note' }, pickText(item, 'note', lang)) : null,
            ),
            h('div', { className: 'sa-item-actions' },
              h(Btn, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: () => setEditing({ item, isNew: false }), 'aria-label': t('common.edit'), title: t('common.edit') }),
              h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: () => { if (window.confirm(t('common.confirmDelete'))) onRemove(current.collection, item.id) }, 'aria-label': t('common.delete'), title: t('common.delete') }),
            ),
          )
        }))
      } else {
        const sorted = list.slice().sort((a, b) => String(b.year || '').localeCompare(String(a.year || '')))
        content = h('div', { className: 'sa-achievement-list' }, sorted.map((item) => h('article', { className: 'sa-achievement', key: item.id },
          h('span', { className: 'sa-achievement-icon' }, h(Icon, { name: 'users', size: 16 })),
          h('div', { className: 'sa-achievement-main' },
            h('div', { className: 'sa-achievement-title' }, pickText(item, 'title', lang) || t('common.noData')),
            (item.organization || item.organizationEn) ? h('div', { className: 'sa-achievement-sub' }, pickText(item, 'organization', lang)) : null,
            (item.note || item.noteEn) ? h('div', { className: 'sa-achievement-note' }, pickText(item, 'note', lang)) : null,
          ),
          h('div', { className: 'sa-item-actions' },
            h('span', { className: 'sa-achievement-year' }, txt(item.year)),
            h(Btn, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: () => setEditing({ item, isNew: false }), 'aria-label': t('common.edit'), title: t('common.edit') }),
            h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: () => { if (window.confirm(t('common.confirmDelete'))) onRemove(current.collection, item.id) }, 'aria-label': t('common.delete'), title: t('common.delete') }),
          ),
        )))
      }

      return h('div', { className: 'sa-page' },
        h(PageHead, { title: t('ach.title'), subtitle: t('ach.subtitle') },
          h(Btn, { variant: 'primary', icon: 'plus', onClick: () => setEditing({ item: null, isNew: true }) }, t(current.add)),
        ),
        h('div', { className: 'sa-seg-tabs', role: 'tablist', 'aria-label': t('ach.title') },
          ACHIEVEMENT_TABS.map((tab) => h('button', {
            key: tab.id, type: 'button', role: 'tab', className: 'sa-seg-btn',
            'aria-selected': tab.id === sub ? 'true' : 'false',
            onClick: () => switchTab(tab.id),
          }, h(Icon, { name: tab.icon, size: 14 }), t(tab.label), h('span', { className: 'sa-count' }, String((profile[tab.collection] || []).length)))),
        ),
        content,
        editing ? h(ItemFormModal, { t, kind: current.kind, item: editing.item, isNew: editing.isNew, onClose: () => setEditing(null), onSave: saveItem }) : null,
      )
    }
