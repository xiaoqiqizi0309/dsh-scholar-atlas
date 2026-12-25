    /* ------------------------------------------------------------------ */
    /* Plugin entry                                                        */
    /* ------------------------------------------------------------------ */

    const PANEL_ID = 'scholar-atlas'

    function apply(ctx) {
      const locale = ctx.locale

      ctx.effect(() => {
        const disposers = []
        try {
          disposers.push(locale.register(NS, 'zh', localeDict('zh')))
          disposers.push(locale.register(NS, 'zh-CN', localeDict('zh')))
          disposers.push(locale.register(NS, 'en', localeDict('en')))
        } catch (error) {
          try { console.error('[scholar-atlas] locale registration failed', error) } catch (err) { /* ignore */ }
        }
        return () => {
          for (const dispose of disposers) {
            try { if (typeof dispose === 'function') dispose() } catch (error) { /* ignore */ }
          }
        }
      })

      function panelLabel() {
        const snapshot = locale.getSnapshot()
        const active = String((snapshot && snapshot.active) || '').toLowerCase()
        const lang = active.startsWith('zh') ? 'zh' : 'en'
        let value = ''
        try { value = locale.bind(NS)('app.name') } catch (error) { value = '' }
        if (!value || value === 'app.name') value = MESSAGES['app.name'][lang === 'en' ? 1 : 0]
        return value
      }

      function ScholarPanel() {
        return h(ScholarApp, { locale })
      }

      ctx.effect(() => ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register({ name: 'sidebar.panellist', id: PANEL_ID, order: 8, label: panelLabel }, SidebarIcon),
      ))
      ctx.effect(() => ctx.slots.inject('main', () =>
        ctx.slots.register({ name: 'main', key: PANEL_ID }, ScholarPanel),
      ))
    }

    exports.isPlugin = true
    exports.inject = ['slots', 'locale']
    exports.apply = apply
    exports.__test = {
      MESSAGES,
      localeDict,
      parseImport,
      parseBibTeX,
      parseRIS,
      parseWosTagged,
      parseCSV,
      detectImportFormat,
      mergeWorks,
      normalizeProfile,
      createEmptyProfile,
      createDemoProfile,
      computeDerivedMetrics,
      profileCompleteness,
      mergeProviderData,
      mergeImportedWorks,
      looksLikeProfile,
      buildResume,
      buildResumeHtmlDocument,
      resumeBodyHtml,
      buildDocxBytes,
      buildDocxParts,
      buildDocxFilename,
      zipStore,
      cleanFilename,
      pickName,
      fmtRange,
      hIndexFrom,
    }
