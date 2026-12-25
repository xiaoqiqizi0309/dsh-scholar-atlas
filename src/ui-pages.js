    /* ------------------------------------------------------------------ */
    /* Overview                                                            */
    /* ------------------------------------------------------------------ */

    function avatarInitials(name) {
      const parts = txt(name).split(/\s+/).filter(Boolean)
      if (!parts.length) return 'S'
      if (parts.length === 1) return Array.from(parts[0]).slice(0, 1).join('').toUpperCase()
      return (Array.from(parts[0])[0] + Array.from(parts[parts.length - 1])[0]).toUpperCase()
    }
    function workHref(work) {
      if (work && work.doi) return `https://doi.org/${work.doi}`
      return safeHttpUrl(work && work.url)
    }
    function MetricCard({ label, value, foot, icon, help }) {
      return h('div', { className: 'sa-metric-card', title: help || undefined },
        h('div', { className: 'sa-metric-top' },
          h('span', { className: 'sa-metric-label' }, label),
          h('span', { className: 'sa-metric-icon' }, h(Icon, { name: icon, size: 14 })),
        ),
        h('div', { className: 'sa-metric-value' }, value),
        h('div', { className: 'sa-metric-foot' }, foot),
      )
    }
    function WorkRankRow({ work, index, t, lang }) {
      const href = workHref(work)
      const venue = txt(work.venue)
      const year = work.year ? String(work.year) : t('dash.year.unknown')
      return h('div', { className: 'sa-rank-item' },
        h('span', { className: 'sa-rank-num' }, String(index + 1)),
        h('div', { className: 'sa-rank-main' },
          href ? h('a', { className: 'sa-rank-title', href, target: '_blank', rel: 'noreferrer' }, work.title)
            : h('div', { className: 'sa-rank-title' }, work.title),
          h('div', { className: 'sa-rank-meta' }, [venue || t('works.noVenue'), year].join(' · ')),
        ),
        h('span', { className: 'sa-cite-pill', title: t('works.citations', { n: fmtNum(work.citations) }) }, fmtNum(work.citations)),
      )
    }

    function Overview(props) {
      const { t, lang, profile, onEditBasics, onQuickSyncOrcid, onOpenConnectors, onGoWorks, onGoResume, onClearDemo, onLoadDemo } = props
      const p = profile
      const b = p.basics
      const d = computeDerivedMetrics(p)
      const completeness = profileCompleteness(p)
      const name = pickName(p, lang) || t('dash.noName')
      const title = pickText(b, 'title', lang)
      const affiliation = pickText(b, 'affiliation', lang)
      const location = pickText(b, 'location', lang)
      const interests = pickInterests(p, lang)
      const metricSource = metricSourceLabel(d.metricSource, t)
      const recent = recentCitations(p, 5)
      const hasMetrics = d.citedBy > 0 || d.worksListed > 0 || Boolean(p.metrics.updatedAt)
      const sourceRows = Object.entries(sourceCounts(p.works)).sort((a, b) => b[1] - a[1])
      const sourceMax = sourceRows.reduce((max, item) => Math.max(max, item[1]), 1)
      const topWorks = p.works.slice().sort((a, b) => (b.citations || 0) - (a.citations || 0)).slice(0, 5)
      const recentWorks = p.works.slice().sort((a, b) => (b.year || 0) - (a.year || 0) || (b.citations || 0) - (a.citations || 0)).slice(0, 4)
      const venues = topVenues(p.works, 3)
      const education = p.education.slice().sort((a, b) => (yearOf(b.end) || yearOf(b.start) || 0) - (yearOf(a.end) || yearOf(a.start) || 0)).slice(0, 2)
      const sourceFoot = metricSource ? t('metric.source.auto', { source: metricSource }) : t('metric.none')

      if (!hasAnyProfileData(p)) {
        return h('div', { className: 'sa-page' },
          h(Onboarding, {
            t,
            onConnect: onOpenConnectors,
            onDemo: onLoadDemo,
            onManual: onEditBasics,
          }),
        )
      }

      const chips = []
      if (b.email) chips.push(h('a', { className: 'sa-chip', href: `mailto:${b.email}`, key: 'email' }, h(Icon, { name: 'link', size: 11 }), b.email))
      if (location) chips.push(h('span', { className: 'sa-chip', key: 'location' }, h(Icon, { name: 'globe', size: 11 }), location))
      const homepage = safeHttpUrl(b.homepage)
      if (homepage) chips.push(h('a', { className: 'sa-chip', href: homepage, target: '_blank', rel: 'noreferrer', key: 'home' }, h(Icon, { name: 'link', size: 11 }), t('profile.field.homepage')))
      const orcidUrl = safeOrcidUrl(b.orcid)
      if (orcidUrl) chips.push(h('a', { className: 'sa-chip', href: orcidUrl, target: '_blank', rel: 'noreferrer', key: 'orcid' }, h(Icon, { name: 'link', size: 11 }), `ORCID ${b.orcid}`))
      const scholar = safeHttpUrl(b.googleScholar)
      if (scholar && chips.length < 5) chips.push(h('a', { className: 'sa-chip', href: scholar, target: '_blank', rel: 'noreferrer', key: 'scholar' }, h(Icon, { name: 'link', size: 11 }), 'Google Scholar'))

      const recalcStatus = d.citedBy > 0 || d.worksListed > 0
      const ringRadius = 23
      const ringLength = 2 * Math.PI * ringRadius

      const sourcePanel = h('section', { className: 'sa-card' },
        h(SectionHead, { title: t('dash.source.title'), subtitle: t('dash.source.sub') }),
        sourceRows.length
          ? h('div', null, sourceRows.map(([src, count]) => h('div', { className: 'sa-source-row', key: src },
            h('span', { className: 'sa-source-name' }, h('i', { className: 'sa-source-dot', 'data-source': src }), (() => { const key = `works.source.${src}`; const value = t(key); return value === key ? src : value })()),
            h('span', { className: 'sa-source-bar' }, h('i', { style: { width: `${Math.max(4, Math.round((count / sourceMax) * 100))}%` } })),
            h('span', { className: 'sa-source-count' }, String(count)),
          )))
          : h(EmptyState, { icon: 'link', title: t('works.empty'), desc: t('works.emptyImport') }),
        h('div', { className: 'sa-card-footer' },
          h('span', { className: 'sa-inline-note' }, h(Icon, { name: 'info', size: 13 }), h('span', null, t('dash.source.syncHint'))),
          h(Btn, { size: 'sm', variant: 'secondary', icon: 'plug', onClick: onOpenConnectors }, t('nav.connectors')),
        ),
      )

      return h('div', { className: 'sa-page' },
        p.demo ? h('div', { className: 'sa-demo-banner' },
          h('span', null, h('b', null, h(Icon, { name: 'sparkles', size: 13 }), t('works.source.demo')), t('dash.demoBanner')),
          h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: onClearDemo }, t('dash.demoClear')),
        ) : null,
        h('section', { className: 'sa-hero' },
          h('div', { className: 'sa-hero-main' },
            h('div', { className: 'sa-avatar' }, avatarInitials(name)),
            h('div', { className: 'sa-hero-info' },
              h('h1', { className: 'sa-hero-name' }, name),
              title ? h('div', { className: 'sa-hero-title' }, title) : null,
              affiliation ? h('div', { className: 'sa-hero-affil' }, affiliation) : null,
              chips.length ? h('div', { className: 'sa-hero-chips' }, chips) : null,
            ),
          ),
          h('div', { className: 'sa-hero-side' },
            h('div', { className: 'sa-progress' },
              h('div', { className: 'sa-progress-ring' },
                h('svg', { viewBox: '0 0 54 54', role: 'img', 'aria-label': t('profile.basics.completeness', { n: completeness.score }) },
                  h('circle', { className: 'sa-progress-track', cx: 27, cy: 27, r: ringRadius }),
                  h('circle', { className: 'sa-progress-value', cx: 27, cy: 27, r: ringRadius, strokeDasharray: ringLength, strokeDashoffset: ringLength * (1 - completeness.score / 100) }),
                ),
                h('span', { className: 'sa-progress-num' }, `${completeness.score}%`),
              ),
              h('div', { className: 'sa-progress-copy' },
                h('b', null, t('dash.completeness')),
                h('span', null, t('dash.completenessHint')),
              ),
            ),
            h('div', { className: 'sa-hero-actions' },
              h(Btn, { icon: 'edit', onClick: onEditBasics }, t('dash.hero.edit')),
              h(Btn, { icon: b.orcid ? 'refresh' : 'plug', onClick: b.orcid ? onQuickSyncOrcid : onOpenConnectors }, t('dash.hero.sync')),
              h(Btn, { variant: 'primary', icon: 'file', onClick: onGoResume }, t('dash.hero.makeCv')),
            ),
          ),
        ),
        h('div', { className: 'sa-metric-grid' },
          h(MetricCard, {
            label: t('metric.citations'), icon: 'trends',
            value: hasMetrics ? fmtNum(d.citedBy) : '—',
            foot: h('span', null, sourceFoot, recent > 0 ? ` · ${t('metric.recent', { n: fmtNum(recent) })}` : ''),
            help: t('metric.recentCitations'),
          }),
          h(MetricCard, {
            label: t('metric.works'), icon: 'book',
            value: d.worksCount > 0 || p.works.length > 0 ? fmtNum(d.worksCount) : '—',
            foot: t('metric.worksSub', { n: p.works.length }),
          }),
          h(MetricCard, {
            label: t('metric.hIndex'), icon: 'chart',
            value: d.hIndex > 0 ? fmtNum(d.hIndex) : '—',
            foot: recalcStatus ? sourceFoot : t('metric.hHelp'),
            help: t('metric.hHelp'),
          }),
          h(MetricCard, {
            label: t('metric.i10'), icon: 'award',
            value: d.i10Index > 0 ? fmtNum(d.i10Index) : '—',
            foot: recalcStatus ? sourceFoot : t('metric.i10Help'),
            help: t('metric.i10Help'),
          }),
        ),
        h('div', { className: 'sa-grid sa-grid-trend' },
          h('section', { className: 'sa-card' },
            h(SectionHead, { title: t('dash.trend.title'), subtitle: t('dash.trend.sub') }),
            h('div', { className: 'sa-chart-wrap' }, h(CitationChart, { rows: d.countsByYear, t })),
          ),
          h('section', { className: 'sa-card' },
            h(SectionHead, { title: t('dash.top.title'), subtitle: t('dash.top.sub') }),
            topWorks.length
              ? h('div', { className: 'sa-rank-list' }, topWorks.map((work, index) => h(WorkRankRow, { key: work.id, work, index, t, lang })))
              : h(EmptyState, { icon: 'book', title: t('dash.top.empty') }),
            h('div', { className: 'sa-card-footer' },
              h('span', { className: 'sa-meta-line' }, t('works.count', { n: p.works.length })),
              h(Btn, { size: 'sm', variant: 'ghost', icon: 'arrowRight', onClick: onGoWorks }, t('dash.toWorks')),
            ),
          ),
        ),
        h('div', { className: 'sa-grid sa-grid-production' },
          h('section', { className: 'sa-card' },
            h(SectionHead, { title: t('dash.bar.title'), subtitle: t('dash.bar.sub') }),
            h('div', { className: 'sa-chart-wrap' }, h(BarsChart, { rows: d.countsByYear, t })),
          ),
          h('section', { className: 'sa-card' },
            h(SectionHead, { title: t('dash.profile.title'), subtitle: pickText(b, 'affiliation', lang) || t('app.tagline') }),
            h('div', { className: 'sa-subblock', style: { marginTop: 0, paddingTop: 0, borderTop: 'none' } },
              h('div', { className: 'sa-subblock-title' }, t('dash.profile.interests')),
              interests.length
                ? h('div', { className: 'sa-tag-cloud' }, interests.map((item) => h('span', { className: 'sa-tag', key: item }, item)))
                : h('div', { className: 'sa-profile-empty' }, t('dash.profile.noInterests')),
            ),
            h('div', { className: 'sa-subblock' },
              h('div', { className: 'sa-subblock-title' }, t('dash.profile.venues')),
              venues.length
                ? venues.map((item) => h('div', { className: 'sa-mini-row', key: item.venue }, h('span', { title: item.venue }, item.venue), h('span', null, `${item.count}`)))
                : h('div', { className: 'sa-profile-empty' }, t('dash.profile.noVenues')),
            ),
            h('div', { className: 'sa-subblock' },
              h('div', { className: 'sa-subblock-title' }, t('dash.profile.education')),
              education.length
                ? education.map((item) => h('div', { className: 'sa-mini-edu', key: item.id },
                  h('span', { className: 'sa-mini-edu-dot' }),
                  h('div', null,
                    h('div', { className: 'sa-mini-edu-title' }, [pickText(item, 'degree', lang), pickText(item, 'school', lang)].filter(Boolean).join(' · ')),
                    h('div', { className: 'sa-mini-edu-sub' }, [fmtRange(item.start, item.end, lang), pickText(item, 'major', lang)].filter(Boolean).join(' · ')),
                  ),
                ))
                : h('div', { className: 'sa-profile-empty' }, t('profile.education.empty')),
            ),
          ),
        ),
        h('div', { className: 'sa-grid sa-grid-bottom' },
          h('section', { className: 'sa-card' },
            h(SectionHead, { title: t('dash.recent.title'), subtitle: t('dash.recent.sub') }),
            recentWorks.length
              ? h('div', { className: 'sa-rank-list' }, recentWorks.map((work, index) => h(WorkRankRow, { key: work.id, work, index, t, lang })))
              : h(EmptyState, { icon: 'book', title: t('works.empty'), desc: t('works.emptyImport') }),
          ),
          sourcePanel,
        ),
      )
    }
