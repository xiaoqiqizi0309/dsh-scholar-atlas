/* dsh-scholar-atlas client bundle — generated from src/*.js. Do not edit directly. */
window.__ModuleLoader__.load({
  id: 'dsh-scholar-atlas',
  factory(require) {
    const module = { exports: {} }
    const exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
    const React = require('react')

    /* ------------------------------------------------------------------ */
    /* Locale dictionaries (registered through the DSH locale service)     */
    /* ------------------------------------------------------------------ */

    const MESSAGES = {
      'app.name': ['学术画像', 'Scholar Atlas'],
      'app.tagline': ['可视化科研履历与影响力', 'Visual research profile & impact'],
      'app.localOnly': ['本机保存', 'Local only'],
      'nav.overview': ['总览', 'Overview'],
      'nav.profile': ['个人履历', 'Profile'],
      'nav.works': ['研究成果', 'Works'],
      'nav.achievements': ['荣誉与项目', 'Achievements'],
      'nav.connectors': ['数据接入', 'Data sources'],
      'nav.resume': ['简历工坊', 'CV Studio'],
      'common.save': ['保存', 'Save'],
      'common.cancel': ['取消', 'Cancel'],
      'common.add': ['添加', 'Add'],
      'common.edit': ['编辑', 'Edit'],
      'common.delete': ['删除', 'Delete'],
      'common.close': ['关闭', 'Close'],
      'common.required': ['请填写必填字段。', 'Please fill in the required fields.'],
      'common.search': ['搜索', 'Search'],
      'common.retry': ['重试', 'Retry'],
      'common.loading': ['正在加载画像…', 'Loading profile…'],
      'common.loadFailed': ['加载画像失败', 'Could not load profile'],
      'common.confirmDelete': ['确定删除这条记录吗？', 'Delete this item?'],
      'common.confirmReset': ['确定清空全部画像数据吗？此操作不可撤销。', 'Clear the entire profile? This cannot be undone.'],
      'common.noData': ['暂无数据', 'No data yet'],
      'common.open': ['打开', 'Open'],
      'common.more': ['更多', 'More'],
      'common.saving': ['保存中…', 'Saving…'],
      'common.saved': ['已保存', 'Saved'],
      'common.saveFailed': ['保存失败', 'Could not save'],
      'common.error': ['出错', 'Error'],
      'common.updatedAt': ['更新于 {time}', 'Updated {time}'],
      'common.never': ['尚未同步', 'Never'],
      'common.deleteSuccess': ['已删除', 'Deleted'],
      'common.addSuccess': ['已保存', 'Saved'],
      'common.confirmDiscard': ['放弃未保存的修改？', 'Discard unsaved changes?'],
      'metric.citations': ['总引用量', 'Citations'],
      'metric.works': ['发表成果', 'Publications'],
      'metric.hIndex': ['h 指数', 'h-index'],
      'metric.i10': ['i10 指数', 'i10-index'],
      'metric.recentCitations': ['近 5 年引用', 'Citations in last 5 years'],
      'metric.worksSub': ['画像收录 {n} 项', '{n} listed in profile'],
      'metric.none': ['尚未同步引用数据', 'Citation data not synced yet'],
      'metric.recent': ['近 5 年新增 {n}', '+{n} in last 5 years'],
      'metric.source.auto': ['指标来源：{source}', 'Metrics from {source}'],
      'metric.source.none': ['暂无指标来源', 'No metric source'],
      'metric.updated': ['指标更新 {time}', 'Metrics updated {time}'],
      'metric.hHelp': ['h 指数表示至少有 h 篇成果各被引 h 次', 'h-index: h works each cited at least h times'],
      'metric.i10Help': ['i10 指数表示至少 10 篇成果各被引 10 次', 'i10-index: works cited at least 10 times'],
      'dash.onboarding.eyebrow': ['你的学术主页，从一份可验证的履历开始', 'Your academic home, built from a verifiable record'],
      'dash.onboarding.title': ['把分散的学术成果，汇聚成一张清晰的画像', 'Turn scattered scholarly records into one clear profile'],
      'dash.onboarding.desc': ['连接 ORCID、Web of Science 与 ResearchGate 数据，整理教育经历、任职、成果与被引表现，并一键导出中文或英文简历。', 'Connect ORCID, Web of Science, and ResearchGate records to organize education, appointments, publications, and citations — then export a CV in Chinese or English.'],
      'dash.onboarding.f1': ['ORCID 公共记录 + OpenAlex 引用指标自动同步', 'Automatic sync from ORCID public records and OpenAlex citation metrics'],
      'dash.onboarding.f2': ['Web of Science API 检索与 BibTeX / RIS / CSV 导入', 'Web of Science API search plus BibTeX, RIS, and CSV import'],
      'dash.onboarding.f3': ['纯 SVG 可视化，中英文 DOCX 简历一键生成', 'Visual dashboard and one-click Chinese or English DOCX CV'],
      'dash.onboarding.connect': ['连接 ORCID', 'Connect ORCID'],
      'dash.onboarding.demo': ['加载示例画像', 'Load sample profile'],
      'dash.onboarding.manual': ['手动填写', 'Fill in manually'],
      'dash.onboarding.privacy': ['数据保存在本机 DSH profile 数据目录；外部同步只在点击时发起。', 'Data stays in your local DSH profile directory; external sync only runs when you click.'],
      'dash.empty.title': ['画像还是空的', 'Your profile is empty'],
      'dash.empty.desc': ['从 ORCID 同步、导入成果文件或手动添加第一条经历。', 'Sync from ORCID, import a publication file, or add your first entry.'],
      'dash.demoBanner': ['当前展示的是示例画像，数据均为虚构。', 'This is a sample profile with fictional data.'],
      'dash.demoClear': ['清空示例', 'Clear sample'],
      'dash.hero.edit': ['编辑资料', 'Edit profile'],
      'dash.hero.sync': ['同步 ORCID', 'Sync ORCID'],
      'dash.hero.makeCv': ['生成简历', 'Create CV'],
      'dash.completeness': ['资料完整度', 'Profile completeness'],
      'dash.completenessHint': ['完善更多信息，简历会更完整', 'Add more details for a stronger CV'],
      'dash.trend.title': ['引用趋势', 'Citation trend'],
      'dash.trend.sub': ['按年度被引次数', 'Citations received per year'],
      'dash.trend.empty': ['还没有年度引用数据', 'No yearly citation data yet'],
      'dash.bar.title': ['年度产出', 'Publications by year'],
      'dash.bar.sub': ['每年发表的成果数量', 'Works published per year'],
      'dash.bar.empty': ['还没有带年份的成果', 'No works with a publication year yet'],
      'dash.top.title': ['高被引成果', 'Most cited works'],
      'dash.top.sub': ['按累计被引排序', 'Ranked by total citations'],
      'dash.top.empty': ['还没有成果', 'No works yet'],
      'dash.top.all': ['查看全部成果', 'View all works'],
      'dash.top.citations': ['被引 {n} 次', 'Cited by {n}'],
      'dash.profile.title': ['研究画像', 'Research profile'],
      'dash.profile.interests': ['研究方向', 'Research interests'],
      'dash.profile.venues': ['主要发表阵地', 'Frequent venues'],
      'dash.profile.education': ['教育经历', 'Education'],
      'dash.profile.noInterests': ['还没有填写研究方向', 'No research interests yet'],
      'dash.profile.noVenues': ['还没有期刊/会议数据', 'No venue data yet'],
      'dash.recent.title': ['近期成果', 'Recent publications'],
      'dash.recent.sub': ['按发表年份排序', 'Sorted by publication year'],
      'dash.source.title': ['数据来源', 'Data provenance'],
      'dash.source.sub': ['各项成果的来源标注（可重叠）', 'Source badges across works (overlapping)'],
      'dash.source.workCount': ['共 {n} 项成果', '{n} works'],
      'dash.source.syncHint': ['在「数据接入」中同步或导入更多来源。', 'Sync or import more sources in Data sources.'],
      'dash.year.unknown': ['年份未知', 'Year unknown'],
      'dash.noName': ['未命名画像', 'Untitled profile'],
      'dash.toWorks': ['全部成果', 'All works'],
      'profile.title': ['个人履历', 'Profile'],
      'profile.subtitle': ['教育经历、任职与基本资料', 'Education, appointments, and personal details'],
      'profile.basics.title': ['基本资料', 'Basic information'],
      'profile.basics.empty': ['还没有填写基本资料', 'Basic information is empty'],
      'profile.basics.edit': ['编辑基本资料', 'Edit basic information'],
      'profile.basics.identity': ['身份信息', 'Identity'],
      'profile.basics.contact': ['联系方式', 'Contact'],
      'profile.basics.links': ['学术链接', 'Academic links'],
      'profile.basics.research': ['研究介绍', 'Research'],
      'profile.education.title': ['教育经历', 'Education'],
      'profile.education.subtitle': ['学位、学校、专业与时间', 'Degree, institution, field, and dates'],
      'profile.education.add': ['添加教育经历', 'Add education'],
      'profile.education.empty': ['还没有教育经历', 'No education entries yet'],
      'profile.appointments.title': ['学术任职', 'Academic appointments'],
      'profile.appointments.subtitle': ['教职、研究岗位与访问经历', 'Faculty, research, and visiting positions'],
      'profile.appointments.add': ['添加任职', 'Add appointment'],
      'profile.appointments.empty': ['还没有任职经历', 'No appointments yet'],
      'profile.basics.completeness': ['资料完整度 {n}%', '{n}% complete'],
      'profile.field.name': ['姓名（中文/默认）', 'Name (Chinese / default)'],
      'profile.field.nameEn': ['英文姓名', 'English name'],
      'profile.field.title': ['头衔（中文/默认）', 'Title (Chinese / default)'],
      'profile.field.titleEn': ['英文头衔', 'English title'],
      'profile.field.affiliation': ['单位（中文/默认）', 'Affiliation (Chinese / default)'],
      'profile.field.affiliationEn': ['单位（英文）', 'Affiliation (English)'],
      'profile.field.location': ['所在地（中文/默认）', 'Location (Chinese / default)'],
      'profile.field.locationEn': ['所在地（英文）', 'Location (English)'],
      'profile.field.email': ['邮箱', 'Email'],
      'profile.field.phone': ['电话', 'Phone'],
      'profile.field.homepage': ['个人主页', 'Homepage'],
      'profile.field.orcid': ['ORCID iD', 'ORCID iD'],
      'profile.field.wosId': ['Web of Science ResearcherID', 'Web of Science ResearcherID'],
      'profile.field.researchGate': ['ResearchGate 主页', 'ResearchGate profile'],
      'profile.field.googleScholar': ['Google Scholar 主页', 'Google Scholar profile'],
      'profile.field.linkedin': ['LinkedIn 主页', 'LinkedIn profile'],
      'profile.field.bio': ['个人简介（中文/默认）', 'Bio (Chinese / default)'],
      'profile.field.bioEn': ['个人简介（英文）', 'Bio (English)'],
      'profile.field.interests': ['研究方向（中文/默认，逗号分隔）', 'Research interests (Chinese / default, comma separated)'],
      'profile.field.interestsEn': ['研究方向（英文，逗号分隔）', 'Research interests (English, comma separated)'],
      'profile.field.degree': ['学位（中文/默认）', 'Degree (Chinese / default)'],
      'profile.field.degreeEn': ['学位（英文）', 'Degree (English)'],
      'profile.field.school': ['学校（中文/默认）', 'Institution (Chinese / default)'],
      'profile.field.schoolEn': ['学校（英文）', 'Institution (English)'],
      'profile.field.major': ['专业（中文/默认）', 'Field (Chinese / default)'],
      'profile.field.majorEn': ['专业（英文）', 'Field (English)'],
      'profile.field.locationShort': ['地点（中文/默认）', 'Location (Chinese / default)'],
      'profile.field.start': ['开始时间', 'Start'],
      'profile.field.end': ['结束时间', 'End'],
      'profile.field.gpa': ['GPA', 'GPA'],
      'profile.field.note': ['备注（中文/默认）', 'Notes (Chinese / default)'],
      'profile.field.noteEn': ['备注（英文）', 'Notes (English)'],
      'profile.field.position': ['职位（中文/默认）', 'Position (Chinese / default)'],
      'profile.field.positionEn': ['职位（英文）', 'Position (English)'],
      'profile.field.organization': ['单位（中文/默认）', 'Organization (Chinese / default)'],
      'profile.field.organizationEn': ['单位（英文）', 'Organization (English)'],
      'profile.field.issuer': ['颁发机构（中文/默认）', 'Issuer (Chinese / default)'],
      'profile.field.issuerEn': ['颁发机构（英文）', 'Issuer (English)'],
      'profile.field.year': ['年份', 'Year'],
      'profile.field.funder': ['资助机构（中文/默认）', 'Funder (Chinese / default)'],
      'profile.field.funderEn': ['资助机构（英文）', 'Funder (English)'],
      'profile.field.role': ['角色（中文/默认）', 'Role (Chinese / default)'],
      'profile.field.roleEn': ['角色（英文）', 'Role (English)'],
      'profile.field.amount': ['经费', 'Funding'],
      'profile.field.category': ['类别', 'Category'],
      'profile.field.titleShort': ['名称（中文/默认）', 'Title (Chinese / default)'],
      'profile.field.titleShortEn': ['名称（英文）', 'Title (English)'],
      'profile.placeholder.year': ['如 2024 或 2020 – 2025', 'e.g. 2024 or 2020 – 2025'],
      'profile.placeholder.startEnd': ['如 2020 或 2020.09', 'e.g. 2020 or 2020.09'],
      'profile.placeholder.tags': ['用逗号分隔', 'Separate with commas'],
      'profile.placeholder.note': ['可填写研究方向、导师、荣誉等', 'Research focus, advisor, honors, etc.'],
      'profile.placeholder.en': ['留空则回退到默认字段', 'Optional — falls back to the default field'],
      'profile.modal.addEducation': ['添加教育经历', 'Add education'],
      'profile.modal.editEducation': ['编辑教育经历', 'Edit education'],
      'profile.modal.addAppointment': ['添加任职', 'Add appointment'],
      'profile.modal.editAppointment': ['编辑任职', 'Edit appointment'],
      'profile.modal.editBasics': ['编辑基本资料', 'Edit basic information'],
      'works.title': ['研究成果', 'Works'],
      'works.subtitle': ['论文、专著、会议论文与预印本', 'Journal articles, books, conference papers, and preprints'],
      'works.add': ['添加成果', 'Add work'],
      'works.import': ['导入成果', 'Import works'],
      'works.searchPlaceholder': ['搜索标题、作者、期刊或 DOI', 'Search title, authors, venue, or DOI'],
      'works.sort.year': ['按年份', 'By year'],
      'works.sort.citations': ['按被引', 'By citations'],
      'works.sort.title': ['按标题', 'By title'],
      'works.count': ['共 {n} 项成果', '{n} works'],
      'works.empty': ['还没有成果', 'No works yet'],
      'works.emptyFilter': ['没有匹配的成果', 'No works match this search'],
      'works.emptyImport': ['从 ORCID 同步，或导入 BibTeX、RIS、CSV 文件。', 'Sync from ORCID or import a BibTeX, RIS, or CSV file.'],
      'works.citations': ['被引 {n}', '{n} citations'],
      'works.noAuthors': ['作者未知', 'Authors unknown'],
      'works.noVenue': ['期刊/会议未知', 'Venue unknown'],
      'works.source': ['来源', 'Sources'],
      'works.type.article': ['期刊论文', 'Journal article'],
      'works.type.conference': ['会议论文', 'Conference paper'],
      'works.type.book': ['专著', 'Book'],
      'works.type.chapter': ['章节', 'Book chapter'],
      'works.type.preprint': ['预印本', 'Preprint'],
      'works.type.thesis': ['学位论文', 'Thesis'],
      'works.type.patent': ['专利', 'Patent'],
      'works.type.report': ['报告', 'Report'],
      'works.type.other': ['其他', 'Other'],
      'works.field.title': ['标题', 'Title'],
      'works.field.authors': ['作者（分号分隔）', 'Authors (semicolon separated)'],
      'works.field.venue': ['期刊 / 会议', 'Venue'],
      'works.field.year': ['发表年份', 'Year'],
      'works.field.type': ['成果类型', 'Type'],
      'works.field.doi': ['DOI', 'DOI'],
      'works.field.url': ['链接', 'URL'],
      'works.field.citations': ['被引次数', 'Citations'],
      'works.field.note': ['卷期页码等', 'Volume, issue, pages'],
      'works.modal.add': ['添加成果', 'Add work'],
      'works.modal.edit': ['编辑成果', 'Edit work'],
      'works.source.manual': ['手动', 'Manual'],
      'works.source.openalex': ['OpenAlex', 'OpenAlex'],
      'works.source.orcid': ['ORCID', 'ORCID'],
      'works.source.wos': ['WoS', 'WoS'],
      'works.source.bibtex': ['BibTeX', 'BibTeX'],
      'works.source.ris': ['RIS', 'RIS'],
      'works.source.csv': ['CSV', 'CSV'],
      'works.source.demo': ['示例', 'Sample'],
      'ach.title': ['荣誉与项目', 'Achievements'],
      'ach.subtitle': ['奖励、科研项目与学术服务', 'Awards, grants, and academic service'],
      'ach.tab.awards': ['荣誉奖励', 'Honors & awards'],
      'ach.tab.projects': ['科研项目', 'Grants & projects'],
      'ach.tab.service': ['学术服务', 'Academic service'],
      'ach.awards.add': ['添加荣誉', 'Add honor'],
      'ach.awards.empty': ['还没有荣誉奖励', 'No honors yet'],
      'ach.projects.add': ['添加项目', 'Add project'],
      'ach.projects.empty': ['还没有科研项目', 'No projects yet'],
      'ach.service.add': ['添加学术服务', 'Add service'],
      'ach.service.empty': ['还没有学术服务', 'No service entries yet'],
      'ach.modal.addAward': ['添加荣誉', 'Add honor'],
      'ach.modal.editAward': ['编辑荣誉', 'Edit honor'],
      'ach.modal.addProject': ['添加项目', 'Add project'],
      'ach.modal.editProject': ['编辑项目', 'Edit project'],
      'ach.modal.addService': ['添加学术服务', 'Add service'],
      'ach.modal.editService': ['编辑学术服务', 'Edit service'],
      'ach.modal.addWork': ['添加成果', 'Add work'],
      'ach.modal.editWork': ['编辑成果', 'Edit work'],
      'ach.field.category': ['类别', 'Category'],
      'ach.field.issuer': ['颁发机构', 'Issuer'],
      'ach.field.year': ['年份', 'Year'],
      'ach.field.note': ['说明', 'Notes'],
      'ach.field.funder': ['资助机构', 'Funder'],
      'ach.field.role': ['角色', 'Role'],
      'ach.field.amount': ['经费', 'Funding'],
      'ach.category.award': ['奖励', 'Award'],
      'ach.category.honor': ['荣誉', 'Honor'],
      'ach.category.patent': ['专利', 'Patent'],
      'ach.category.editorial': ['编委 / 编辑', 'Editorial'],
      'ach.category.other': ['其他', 'Other'],
      'conn.title': ['数据接入', 'Data sources'],
      'conn.subtitle': ['连接学术平台，导入或备份你的画像数据', 'Connect scholarly platforms and import or back up profile data'],
      'conn.orcid.title': ['ORCID iD', 'ORCID iD'],
      'conn.orcid.desc': ['通过 ORCID 公共 API 同步教育、任职与成果，并用 OpenAlex 补全引用量、h 指数与年度趋势。无需 API Key。', 'Sync education, appointments, and works via the public ORCID API, and enrich citations, h-index, and yearly trends with OpenAlex. No API key required.'],
      'conn.orcid.placeholder': ['0000-0002-1825-0097', '0000-0002-1825-0097'],
      'conn.orcid.sync': ['同步 ORCID', 'Sync ORCID'],
      'conn.orcid.syncing': ['正在同步 ORCID…', 'Syncing ORCID…'],
      'conn.orcid.status': ['上次同步', 'Last synced'],
      'conn.orcid.note': ['公开数据；输入 ORCID iD 或主页链接。', 'Public data; enter an ORCID iD or profile URL.'],
      'conn.orcid.open': ['打开 ORCID 主页', 'Open ORCID profile'],
      'conn.orcid.success': ['已从 ORCID 合并 {works} 项成果、{education} 条教育经历、{appointments} 条任职。', 'Merged {works} works, {education} education entries, and {appointments} appointments from ORCID.'],
      'conn.orcid.noResults': ['ORCID 记录中没有可合并的新数据。', 'The ORCID record has no new data to merge.'],
      'conn.orcid.education': ['教育经历', 'Education'],
      'conn.orcid.appointments': ['任职', 'Appointments'],
      'conn.orcid.works': ['成果', 'Works'],
      'conn.wos.title': ['Web of Science', 'Web of Science'],
      'conn.wos.desc': ['使用 Clarivate Web of Science Starter API 检索成果，需要你的 API Key。', 'Search works with the Clarivate Web of Science Starter API using your API key.'],
      'conn.wos.query': ['检索式', 'Query'],
      'conn.wos.queryPlaceholder': ['例如 AU=(Zhang Wei) AND OG=(Tsinghua University)', 'e.g. AU=(Zhang Wei) AND OG=(Tsinghua University)'],
      'conn.wos.key': ['API Key', 'API key'],
      'conn.wos.keyPlaceholder': ['Clarivate API Key', 'Clarivate API key'],
      'conn.wos.limit': ['本次最多返回', 'Limit this run'],
      'conn.wos.sync': ['检索并合并', 'Search and merge'],
      'conn.wos.syncing': ['正在检索 Web of Science…', 'Searching Web of Science…'],
      'conn.wos.status': ['上次检索', 'Last search'],
      'conn.wos.note': ['API Key 仅用于本次请求，不写入画像。引用次数以 WoS 为准，缺失时尝试用 OpenAlex 按 DOI 补全。', 'The API key is used for this request only and is never stored. Citation counts come from WoS, with OpenAlex DOI enrichment when available.'],
      'conn.wos.success': ['检索到 {total} 条，返回 {returned} 条，已合并 {added} 项新成果、更新 {updated} 项。', 'Found {total} records, returned {returned}, merged {added} new works and updated {updated}.'],
      'conn.wos.open': ['打开 Web of Science', 'Open Web of Science'],
      'conn.rg.title': ['ResearchGate', 'ResearchGate'],
      'conn.rg.desc': ['ResearchGate 未提供公开 API。保存主页链接，并导入其导出的 BibTeX / RIS 或手动添加成果。', 'ResearchGate has no public API. Save your profile link and import a BibTeX / RIS export, or add works manually.'],
      'conn.rg.placeholder': ['https://www.researchgate.net/profile/...', 'https://www.researchgate.net/profile/...'],
      'conn.rg.save': ['保存链接', 'Save link'],
      'conn.rg.saved': ['链接已保存', 'Link saved'],
      'conn.rg.open': ['打开主页', 'Open profile'],
      'conn.rg.note': ['如需自动同步，请使用 ORCID 或 Web of Science 数据源；ResearchGate 数据通过文件导入合并。', 'For automated sync use ORCID or Web of Science; ResearchGate data is merged through file import.'],
      'conn.rg.import': ['导入成果文件', 'Import works file'],
      'conn.import.title': ['导入成果文件', 'Import works'],
      'conn.import.desc': ['支持 BibTeX、RIS、WoS 纯文本、CSV / TSV，自动识别格式并合并去重。', 'Supports BibTeX, RIS, WoS plain text, and CSV / TSV, with automatic format detection, merging, and de-duplication.'],
      'conn.import.button': ['选择文件或粘贴文本', 'Choose a file or paste text'],
      'conn.data.title': ['数据备份与示例', 'Backup and samples'],
      'conn.data.desc': ['导出画像 JSON 以便迁移；也可以加载示例画像快速体验。', 'Export profile JSON to move your data, or load the sample profile to explore the studio.'],
      'conn.data.export': ['导出 JSON', 'Export JSON'],
      'conn.data.import': ['导入 JSON', 'Import JSON'],
      'conn.data.importHint': ['导入 JSON 会替换当前画像', 'Importing JSON replaces the current profile'],
      'conn.data.demo': ['加载示例画像', 'Load sample profile'],
      'conn.data.clear': ['清空画像', 'Clear profile'],
      'conn.data.replaceWarn': ['加载示例或导入 JSON 会替换当前画像，继续吗？', 'This replaces the current profile. Continue?'],
      'conn.data.exported': ['已导出画像 JSON', 'Profile JSON exported'],
      'conn.data.imported': ['已导入画像 JSON', 'Profile JSON imported'],
      'conn.data.importError': ['JSON 文件不是有效的画像', 'The JSON file is not a valid profile'],
      'conn.data.cleared': ['画像已清空', 'Profile cleared'],
      'conn.data.demoLoaded': ['已加载示例画像', 'Sample profile loaded'],
      'conn.data.writeError': ['浏览器无法保存下载文件，请检查权限。', 'The browser could not save the file. Check permissions.'],
      'conn.store.note': ['画像保存在本机 DSH profile 数据目录，不会上传到第三方服务器。', 'The profile is stored in your local DSH profile data directory and never uploaded to a third-party server.'],
      'conn.error.generic': ['请求失败', 'Request failed'],
      'conn.error.network': ['无法连接到本地 Host API', 'Could not reach the local Host API'],
      'conn.error.ORCID_INVALID': ['ORCID iD 格式或校验位不正确', 'Invalid ORCID iD or checksum'],
      'conn.error.ORCID_NOT_FOUND': ['未找到该 ORCID 公开记录', 'No public ORCID record found'],
      'conn.error.ORCID_HTTP': ['ORCID 接口返回错误', 'ORCID API error'],
      'conn.error.ORCID_NETWORK': ['无法访问 ORCID 接口', 'Could not reach ORCID'],
      'conn.error.WOS_KEY_MISSING': ['请输入 Web of Science API Key', 'Enter a Web of Science API key'],
      'conn.error.WOS_QUERY_MISSING': ['请输入检索式', 'Enter a search query'],
      'conn.error.WOS_AUTH': ['Web of Science 拒绝了 API Key', 'Web of Science rejected the API key'],
      'conn.error.WOS_RATE_LIMIT': ['Web of Science 请求超过频率限制', 'Web of Science rate limit reached'],
      'conn.error.WOS_HTTP': ['Web of Science 接口返回错误', 'Web of Science API error'],
      'conn.error.WOS_NETWORK': ['无法访问 Web of Science 接口', 'Could not reach Web of Science'],
      'conn.error.WOS_PARSE': ['Web of Science 响应无法解析', 'Could not parse the Web of Science response'],
      'conn.error.BAD_JSON': ['请求格式错误', 'Invalid request body'],
      'conn.error.PROFILE_CORRUPT': ['本地画像文件无法解析', 'Stored profile is not valid JSON'],
      'conn.error.PROFILE_TOO_LARGE': ['画像数据过大', 'Profile data is too large'],
      'conn.error.INTERNAL': ['本地服务内部错误', 'Local service error'],
      'import.title': ['导入成果文件', 'Import works'],
      'import.subtitle': ['自动识别 BibTeX / RIS / WoS 纯文本 / CSV / TSV', 'Detect BibTeX, RIS, WoS plain text, CSV, or TSV automatically'],
      'import.format': ['格式', 'Format'],
      'import.format.auto': ['自动识别', 'Auto detect'],
      'import.format.bibtex': ['BibTeX', 'BibTeX'],
      'import.format.ris': ['RIS', 'RIS'],
      'import.format.wos': ['WoS 纯文本', 'WoS plain text'],
      'import.format.csv': ['CSV / TSV', 'CSV / TSV'],
      'import.textarea': ['粘贴文件内容', 'Paste file contents'],
      'import.textareaPlaceholder': ['在此粘贴 BibTeX、RIS、CSV 或 WoS 导出文本…', 'Paste BibTeX, RIS, CSV, or WoS export text here…'],
      'import.chooseFile': ['选择文件', 'Choose file'],
      'import.fileLoaded': ['已读取 {name}', 'Loaded {name}'],
      'import.preview': ['解析预览', 'Parse preview'],
      'import.parse': ['解析', 'Parse'],
      'import.parsed': ['识别为 {format}，共 {count} 项成果', 'Detected {format}, {count} works'],
      'import.merge': ['合并到画像', 'Merge into profile'],
      'import.merging': ['正在合并…', 'Merging…'],
      'import.success': ['已合并：新增 {added} 项，更新 {updated} 项', 'Merged: {added} new, {updated} updated'],
      'import.duplicates': ['重复项会按 DOI 或标题合并', 'Duplicates are merged by DOI or title'],
      'import.error.empty': ['请粘贴或选择要导入的内容', 'Paste or choose content to import'],
      'import.error.json': ['这是画像 JSON，请使用「导入 JSON」恢复', 'This is a profile JSON; use Import JSON instead'],
      'import.error.header': ['无法识别 CSV 表头，请确认包含 Title / Authors 列', 'Could not find a CSV header with Title / Authors columns'],
      'import.error.format': ['无法识别导入格式', 'Could not detect the import format'],
      'import.error.emptyResult': ['没有解析出任何成果', 'No works were found'],
      'import.fileHint': ['支持 .bib、.ris、.txt、.csv、.tsv', 'Supports .bib, .ris, .txt, .csv, .tsv'],
      'import.worksFound': ['找到 {count} 项', 'Found {count}'],
      'import.samplePreview': ['示例信息', 'Sample info'],
      'resume.title': ['简历工坊', 'CV Studio'],
      'resume.subtitle': ['一份画像，两种语言，随时导出', 'One profile, two languages, ready to export'],
      'resume.lang': ['简历语言', 'CV language'],
      'resume.lang.zh': ['中文', 'Chinese'],
      'resume.lang.en': ['English', 'English'],
      'resume.options': ['生成选项', 'Options'],
      'resume.option.metrics': ['包含引用指标', 'Include citation metrics'],
      'resume.option.maxWorks': ['代表性成果数量', 'Selected publications'],
      'resume.option.maxWorksHint': ['超出数量时按年份和引用排序选取', 'When there are more works, the most recent and most cited are selected'],
      'resume.option.allWorks': ['包含全部成果', 'Include all works'],
      'resume.preview': ['实时预览', 'Live preview'],
      'resume.download.docx': ['下载 {lang} DOCX', 'Download {lang} DOCX'],
      'resume.download.docxZh': ['生成中文简历 DOCX', 'Generate Chinese CV DOCX'],
      'resume.download.docxEn': ['Generate English CV DOCX', 'Generate English CV DOCX'],
      'resume.download.html': ['下载 HTML', 'Download HTML'],
      'resume.print': ['打印 / 另存为 PDF', 'Print / Save as PDF'],
      'resume.generated': ['已生成 {name}', 'Generated {name}'],
      'resume.missingName': ['请先填写姓名，再生成简历。', 'Add your name before exporting a CV.'],
      'resume.tip.docx': ['DOCX 可在 Word / WPS 中继续编辑；PDF 可通过打印生成。', 'DOCX opens in Word or WPS; use Print to save a PDF.'],
      'resume.tip.template': ['简历按当前画像实时生成，标题、日期与成果会自动重排。', 'The CV is generated from your profile, with headings, dates, and works laid out automatically.'],
      'resume.tip.language': ['中文与英文版本共用同一份画像；英文内容可在编辑表单的 English 字段中单独填写。', 'Both CVs use the same profile; enter English variants in the English fields of each edit form.'],
      'resume.emptyTitle': ['画像内容还不够生成简历', 'Not enough profile data yet'],
      'resume.emptyDesc': ['先填写姓名、教育经历与至少一项成果，再回到这里生成简历。', 'Add your name, education, and at least one work, then return here.'],
      'resume.emptyAction': ['去完善资料', 'Complete profile'],
      'resume.generatedAt': ['生成时间 {time}', 'Generated {time}'],
      'resume.page': ['A4 页面预览', 'A4 page preview'],
      'resume.previewNote': ['预览与导出的 DOCX 共用同一份数据模型，版式略有差异。', 'Preview and DOCX share the same data model; layout may differ slightly.'],
      'resume.worksCount': ['{n} 项成果', '{n} works'],
      'resume.showing': ['显示前 {n} 项', 'Showing {n}'],
      'print.blocked': ['浏览器阻止了打印窗口，请允许弹出窗口后重试。', 'The browser blocked the print window. Allow pop-ups and try again.'],
    }

    function localeDict(lang) {
      const dict = {}
      const index = lang === 'en' ? 1 : 0
      for (const key of Object.keys(MESSAGES)) dict[key] = MESSAGES[key][index]
      return dict
    }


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


    /* ------------------------------------------------------------------ */
    /* Styles                                                              */
    /* ------------------------------------------------------------------ */

    const CSS = `
.sa-root{height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:"Segoe UI","PingFang SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;font-size:13px;line-height:1.5;}
.sa-root *,.sa-root *::before,.sa-root *::after{box-sizing:border-box;}
.sa-root button,.sa-root input,.sa-root select,.sa-root textarea{font-family:inherit;}
.sa-root ::selection{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent);}
.sa-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
.sa-icon{display:block;flex:none;}
.sa-spinner{width:13px;height:13px;border-radius:50%;border:2px solid color-mix(in srgb,currentColor 25%,transparent);border-top-color:currentColor;animation:sa-spin .7s linear infinite;flex:none;}
@keyframes sa-spin{to{transform:rotate(360deg);}}
@keyframes sa-fade{from{opacity:0;}to{opacity:1;}}
@keyframes sa-rise{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
@keyframes sa-toast{from{opacity:0;transform:translate(-50%,8px);}to{opacity:1;transform:translate(-50%,0);}}

.sa-topbar{flex:none;height:58px;display:flex;align-items:center;gap:18px;padding:0 20px;background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1);position:relative;z-index:2;}
.sa-brand{display:flex;align-items:center;gap:10px;flex:none;min-width:0;}
.sa-brand-mark{width:31px;height:31px;border-radius:9px;overflow:hidden;flex:none;box-shadow:0 3px 10px color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);}
.sa-brand-text{display:flex;flex-direction:column;min-width:0;line-height:1.25;}
.sa-brand-name{font-size:13.5px;font-weight:700;letter-spacing:.01em;white-space:nowrap;}
.sa-brand-sub{font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap;letter-spacing:.02em;}
.sa-tabs{flex:1;min-width:0;display:flex;align-self:stretch;gap:1px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;}
.sa-tabs::-webkit-scrollbar{display:none;}
.sa-tab{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1;padding:0 11px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap;border-bottom:2px solid transparent;border-top:2px solid transparent;transition:color .15s ease,background .15s ease,border-color .15s ease;}
.sa-tab:hover{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,transparent);}
.sa-tab[aria-selected="true"]{color:var(--dsw-alias-brand-primary);border-bottom-color:var(--dsw-alias-brand-primary);font-weight:650;}
.sa-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-3px;border-radius:6px;}
.sa-top-status{display:flex;align-items:center;gap:7px;flex:none;color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;}
.sa-status-item{display:inline-flex;align-items:center;gap:5px;}
.sa-status-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-success-primary);flex:none;}
.sa-status-item[data-state="saving"] .sa-status-dot{background:var(--dsw-alias-state-warn-primary);animation:sa-pulse 1s ease infinite;}
.sa-status-item[data-state="failed"]{color:var(--dsw-alias-state-error-primary);}
.sa-status-item[data-state="failed"] .sa-status-dot{background:var(--dsw-alias-state-error-primary);}
@keyframes sa-pulse{50%{opacity:.3;}}
.sa-local-chip{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);color:var(--dsw-alias-state-success-primary);font-size:10.5px;font-weight:600;}

.sa-body{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:24px clamp(16px,3vw,34px) 54px;scroll-behavior:smooth;}
.sa-inner{width:100%;max-width:1180px;margin:0 auto;}
.sa-page{animation:sa-rise .22s ease;}
.sa-page-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:0 0 18px;}
.sa-page-title{margin:0;font-size:24px;line-height:1.25;font-weight:680;letter-spacing:-.01em;}
.sa-page-sub{margin-top:4px;color:var(--dsw-alias-label-secondary);font-size:13px;}
.sa-eyebrow{font-size:11.5px;line-height:1.3;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);}
.sa-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.sa-section-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px;}
.sa-section-title{margin:0;font-size:15px;font-weight:650;line-height:1.35;}
.sa-section-sub{margin-top:2px;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.4;}
.sa-section-actions{display:flex;align-items:center;gap:6px;flex:none;}

.sa-card{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:17px 18px;min-width:0;}
.sa-card-flat{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 55%,transparent);}
.sa-card-danger{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 28%,var(--dsw-alias-border-l1));}

.sa-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:32px;padding:0 12px;border-radius:8px;border:1px solid transparent;background:transparent;color:var(--dsw-alias-label-primary);font-size:12.5px;font-weight:600;line-height:1;cursor:pointer;white-space:nowrap;transition:background .15s ease,border-color .15s ease,color .15s ease,transform .1s ease;user-select:none;}
.sa-btn:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.sa-btn:active{transform:translateY(1px);}
.sa-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.sa-btn:disabled{opacity:.45;cursor:not-allowed;transform:none;background:transparent;}
.sa-btn-primary{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);}
.sa-btn-primary:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 88%,var(--dsw-alias-label-primary));}
.sa-btn-primary:disabled{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 50%,transparent);}
.sa-btn-secondary{border-color:var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);}
.sa-btn-secondary:hover{background:var(--dsw-alias-bg-layer-2);}
.sa-btn-ghost{color:var(--dsw-alias-label-secondary);}
.sa-btn-ghost:hover{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.sa-btn-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 28%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent);}
.sa-btn-danger:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 13%,transparent);}
.sa-btn-sm{min-height:27px;padding:0 9px;font-size:11.5px;border-radius:7px;}
.sa-btn-lg{min-height:38px;padding:0 16px;font-size:13px;border-radius:10px;}
.sa-btn-icon{width:30px;padding:0;flex:none;}
.sa-btn-icon.sa-btn-sm{width:27px;}
.sa-btn-link{appearance:none;background:none;border:0;padding:0;color:var(--dsw-alias-brand-primary);font-size:inherit;font-weight:600;cursor:pointer;text-decoration:none;}
.sa-btn-link:hover{text-decoration:underline;}
.sa-link{color:var(--dsw-alias-brand-primary);text-decoration:none;word-break:break-word;}
.sa-link:hover{text-decoration:underline;}
.sa-inline-error{display:flex;align-items:flex-start;gap:7px;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent);color:var(--dsw-alias-state-error-primary);font-size:11.5px;line-height:1.45;margin-top:10px;}
.sa-inline-note{display:flex;align-items:flex-start;gap:7px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.5;}
.sa-inline-note .sa-icon{margin-top:2px;color:var(--dsw-alias-label-secondary);}

.sa-input,.sa-select,.sa-textarea{width:100%;min-width:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;font-size:12.5px;line-height:1.4;outline:none;transition:border-color .15s ease,box-shadow .15s ease;}
.sa-input,.sa-select{min-height:34px;}
.sa-input::placeholder,.sa-textarea::placeholder{color:color-mix(in srgb,var(--dsw-alias-label-secondary) 72%,transparent);}
.sa-input:focus,.sa-select:focus,.sa-textarea:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);}
.sa-input:disabled,.sa-select:disabled,.sa-textarea:disabled{opacity:.55;cursor:not-allowed;}
.sa-textarea{resize:vertical;min-height:84px;line-height:1.55;}
.sa-select{padding-right:28px;}
.sa-input-sm{min-height:29px;padding:5px 8px;font-size:12px;}
.sa-search{position:relative;flex:1;min-width:160px;}
.sa-search .sa-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--dsw-alias-label-secondary);pointer-events:none;}
.sa-search .sa-input{padding-left:31px;}
.sa-field{display:flex;flex-direction:column;gap:5px;min-width:0;}
.sa-field-wide{grid-column:1/-1;}
.sa-field-label{font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary);line-height:1.35;}
.sa-field-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 16px;}
.sa-form-section{padding:0 0 16px;margin:0 0 16px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.sa-form-section:last-child{border-bottom:0;margin-bottom:0;padding-bottom:0;}
.sa-form-section-title{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 0 11px;}
.sa-check{display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:12.5px;line-height:1.45;}
.sa-check input{width:15px;height:15px;margin:2px 0 0;accent-color:var(--dsw-alias-brand-primary);flex:none;}
.sa-check-copy{display:flex;flex-direction:column;gap:1px;}
.sa-check-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.sa-seg{display:inline-flex;padding:3px;border-radius:9px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);gap:2px;max-width:100%;overflow-x:auto;scrollbar-width:none;}
.sa-seg::-webkit-scrollbar{display:none;}
.sa-seg-btn{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:600;padding:6px 10px;border-radius:6px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;}
.sa-seg-btn:hover{color:var(--dsw-alias-label-primary);}
.sa-seg-btn[aria-pressed="true"],.sa-seg-btn[aria-selected="true"]{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);}
.sa-seg-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px;}

.sa-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:1.2;text-decoration:none;}
.sa-chip:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2);}
a.sa-chip{cursor:pointer;}
.sa-chips{display:flex;flex-wrap:wrap;gap:6px;}
.sa-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:5px;font-size:9.5px;font-weight:650;line-height:1.3;letter-spacing:.02em;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);white-space:nowrap;}
.sa-badge[data-source="wos"]{color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent);}
.sa-badge[data-source="openalex"]{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent);}
.sa-badge[data-source="orcid"]{color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 12%,transparent);}
.sa-badge[data-source="demo"]{color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent);}
.sa-badge-dot{width:5px;height:5px;border-radius:50%;background:currentColor;flex:none;}
.sa-badges{display:flex;flex-wrap:wrap;gap:5px;align-items:center;}

.sa-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:26px 16px;gap:5px;color:var(--dsw-alias-label-secondary);}
.sa-empty-icon{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);color:var(--dsw-alias-label-secondary);margin-bottom:4px;}
.sa-empty-title{font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary);}
.sa-empty-desc{font-size:12.5px;line-height:1.5;max-width:360px;}

.sa-hero{position:relative;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px 26px;border-radius:18px;border:1px solid var(--dsw-alias-border-l1);overflow:hidden;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 58%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 6%,var(--dsw-alias-bg-layer-1)));}
.sa-hero::after{content:"";position:absolute;width:260px;height:260px;border-radius:50%;right:-110px;top:-130px;background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent),transparent 68%);pointer-events:none;}
.sa-hero-main{display:flex;align-items:center;gap:20px;min-width:0;position:relative;z-index:1;}
.sa-avatar{width:68px;height:68px;border-radius:21px;display:grid;place-items:center;flex:none;font-family:Georgia,"Times New Roman",serif;font-size:27px;font-weight:700;color:var(--dsw-alias-bg-base);background:linear-gradient(145deg,var(--dsw-alias-brand-primary),color-mix(in srgb,var(--dsw-alias-brand-primary) 58%,var(--dsw-alias-state-success-primary)));box-shadow:0 10px 24px color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent);letter-spacing:-.02em;}
.sa-hero-info{min-width:0;}
.sa-hero-name{margin:0;font-size:24px;line-height:1.2;font-weight:700;letter-spacing:-.01em;word-break:break-word;}
.sa-hero-title{margin-top:5px;font-size:14px;font-weight:600;color:var(--dsw-alias-brand-primary);line-height:1.4;}
.sa-hero-affil{margin-top:2px;font-size:13px;color:var(--dsw-alias-label-secondary);line-height:1.45;}
.sa-hero-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
.sa-hero-side{display:flex;align-items:center;gap:18px;flex:none;position:relative;z-index:1;}
.sa-progress{display:flex;align-items:center;gap:9px;}
.sa-progress-ring{position:relative;width:54px;height:54px;flex:none;}
.sa-progress-ring svg{display:block;width:54px;height:54px;transform:rotate(-90deg);}
.sa-progress-track{fill:none;stroke:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);stroke-width:5;}
.sa-progress-value{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:5;stroke-linecap:round;}
.sa-progress-num{position:absolute;inset:0;display:grid;place-items:center;font-size:12.5px;font-weight:700;font-variant-numeric:tabular-nums;}
.sa-progress-copy{display:flex;flex-direction:column;gap:1px;font-size:11px;color:var(--dsw-alias-label-secondary);max-width:110px;line-height:1.35;}
.sa-progress-copy b{font-size:12.5px;color:var(--dsw-alias-label-primary);font-weight:650;}
.sa-hero-actions{display:flex;flex-direction:column;gap:7px;align-items:stretch;}
.sa-hero-actions .sa-btn{justify-content:flex-start;}

.sa-demo-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px;padding:9px 13px;border-radius:10px;border:1px dashed color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,transparent);font-size:11.5px;color:var(--dsw-alias-label-secondary);}
.sa-demo-banner b{color:var(--dsw-alias-brand-primary);display:inline-flex;align-items:center;gap:5px;margin-right:6px;font-weight:650;}

.sa-metric-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px;}
.sa-metric-card{position:relative;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:15px 16px 13px;min-width:0;overflow:hidden;}
.sa-metric-card::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:0 3px 3px 0;background:var(--dsw-alias-brand-primary);opacity:.8;}
.sa-metric-card:nth-child(2)::before{background:var(--dsw-alias-state-success-primary);}
.sa-metric-card:nth-child(3)::before{background:var(--dsw-alias-state-warn-primary);}
.sa-metric-card:nth-child(4)::before{background:var(--dsw-alias-state-idle-primary);}
.sa-metric-top{display:flex;align-items:center;justify-content:space-between;gap:8px;}
.sa-metric-label{font-size:12.5px;font-weight:650;color:var(--dsw-alias-label-secondary);letter-spacing:.02em;}
.sa-metric-icon{width:25px;height:25px;border-radius:8px;display:grid;place-items:center;color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,transparent);flex:none;}
.sa-metric-card:nth-child(2) .sa-metric-icon{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);}
.sa-metric-card:nth-child(3) .sa-metric-icon{color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 11%,transparent);}
.sa-metric-card:nth-child(4) .sa-metric-icon{color:var(--dsw-alias-state-idle-primary);background:color-mix(in srgb,var(--dsw-alias-state-idle-primary) 11%,transparent);}
.sa-metric-value{margin-top:7px;font-size:28px;font-weight:700;line-height:1.1;letter-spacing:-.02em;font-variant-numeric:tabular-nums;}
.sa-metric-foot{margin-top:7px;font-size:11.5px;line-height:1.4;color:var(--dsw-alias-label-secondary);min-height:15px;}
.sa-metric-foot strong{color:var(--dsw-alias-label-primary);font-weight:600;}

.sa-grid{display:grid;gap:13px;margin-top:13px;}
.sa-grid-trend{grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);}
.sa-grid-production{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);}
.sa-grid-bottom{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);}
.sa-chart-wrap{width:100%;min-height:170px;display:flex;align-items:center;}
.sa-chart{width:100%;height:auto;display:block;overflow:visible;}
.sa-chart .sa-grid-line{stroke:var(--dsw-alias-border-l1);stroke-width:1;stroke-dasharray:3 4;}
.sa-chart .sa-axis{font-size:12px;font-weight:500;fill:var(--dsw-alias-label-secondary);}
.sa-chart .sa-trend-line{fill:none;stroke:var(--dsw-alias-brand-primary);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.sa-chart .sa-trend-area{fill:var(--dsw-alias-brand-primary);opacity:.1;}
.sa-chart .sa-trend-dot{fill:var(--dsw-alias-bg-layer-1);stroke:var(--dsw-alias-brand-primary);stroke-width:1.7;}
.sa-chart .sa-bar{fill:var(--dsw-alias-brand-primary);opacity:.82;}
.sa-chart .sa-bar:hover{opacity:1;}
.sa-chart .sa-bar-value{font-size:11.5px;fill:var(--dsw-alias-label-secondary);}
.sa-rank-list{display:flex;flex-direction:column;gap:0;margin:0 -2px;}
.sa-rank-item{display:flex;gap:11px;padding:10px 2px;border-top:1px solid var(--dsw-alias-border-l1);align-items:flex-start;}
.sa-rank-item:first-child{border-top:0;padding-top:2px;}
.sa-rank-num{width:20px;height:20px;border-radius:6px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,transparent);color:var(--dsw-alias-brand-primary);font-size:11px;font-weight:700;display:grid;place-items:center;flex:none;margin-top:1px;font-variant-numeric:tabular-nums;}
.sa-rank-main{flex:1;min-width:0;}
.sa-rank-title{font-size:13px;font-weight:600;line-height:1.45;color:var(--dsw-alias-label-primary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-decoration:none;}
a.sa-rank-title:hover{color:var(--dsw-alias-brand-primary);}
.sa-rank-meta{margin-top:2px;font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sa-cite-pill{display:inline-flex;align-items:center;justify-content:center;padding:3px 7px;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);color:var(--dsw-alias-state-success-primary);font-size:11.5px;font-weight:700;font-variant-numeric:tabular-nums;flex:none;white-space:nowrap;line-height:1.3;}
.sa-card-footer{margin-top:11px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);display:flex;justify-content:space-between;align-items:center;gap:10px;}
.sa-tag-cloud{display:flex;flex-wrap:wrap;gap:6px;}
.sa-tag{display:inline-flex;align-items:center;padding:4px 9px;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,transparent);color:var(--dsw-alias-label-primary);font-size:11.5px;line-height:1.35;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);}
.sa-subblock{margin-top:14px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1);}
.sa-subblock-title{font-size:11.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 0 8px;}
.sa-mini-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:5px 0;font-size:12.5px;}
.sa-mini-row span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary);}
.sa-mini-row span:last-child{color:var(--dsw-alias-label-secondary);font-size:11.5px;flex:none;}
.sa-mini-edu{display:flex;gap:8px;padding:6px 0;align-items:flex-start;}
.sa-mini-edu-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-brand-primary);margin-top:5px;flex:none;}
.sa-mini-edu-title{font-size:12.5px;font-weight:600;line-height:1.4;}
.sa-mini-edu-sub{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-source-row{display:grid;grid-template-columns:92px minmax(0,1fr) 34px;gap:9px;align-items:center;padding:4px 0;font-size:12px;}
.sa-source-name{display:flex;align-items:center;gap:6px;min-width:0;color:var(--dsw-alias-label-secondary);}
.sa-source-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-brand-primary);flex:none;}
.sa-source-dot[data-source="openalex"]{background:var(--dsw-alias-state-success-primary);}
.sa-source-dot[data-source="orcid"]{background:var(--dsw-alias-state-warn-primary);}
.sa-source-dot[data-source="wos"]{background:var(--dsw-alias-brand-primary);}
.sa-source-dot[data-source="manual"]{background:var(--dsw-alias-state-idle-primary);}
.sa-source-dot[data-source="bibtex"],.sa-source-dot[data-source="ris"],.sa-source-dot[data-source="csv"]{background:var(--dsw-alias-state-idle-primary);}
.sa-source-bar{height:5px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);overflow:hidden;}
.sa-source-bar i{display:block;height:100%;border-radius:99px;background:var(--dsw-alias-brand-primary);opacity:.72;}
.sa-source-count{text-align:right;font-size:11.5px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;}
.sa-inline-stats{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px;}
.sa-inline-stat{display:flex;align-items:baseline;gap:4px;}
.sa-inline-stat b{font-size:14px;font-weight:700;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;}
.sa-inline-stat span{font-size:10.5px;color:var(--dsw-alias-label-secondary);}

.sa-onboard{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:34px;align-items:center;min-height:min(600px,calc(100vh - 170px));padding:34px 38px;border-radius:22px;border:1px solid var(--dsw-alias-border-l1);background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 56%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 6%,var(--dsw-alias-bg-layer-1)));position:relative;overflow:hidden;}
.sa-onboard::before{content:"";position:absolute;width:420px;height:420px;border-radius:50%;left:-220px;bottom:-260px;background:radial-gradient(circle,color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent),transparent 68%);pointer-events:none;}
.sa-onboard-copy{position:relative;z-index:1;min-width:0;}
.sa-onboard-title{margin:12px 0 12px;font-size:clamp(25px,3.1vw,37px);line-height:1.2;font-weight:700;letter-spacing:-.02em;max-width:560px;}
.sa-onboard-desc{font-size:13px;line-height:1.7;color:var(--dsw-alias-label-secondary);max-width:560px;}
.sa-onboard-list{list-style:none;margin:20px 0 0;padding:0;display:flex;flex-direction:column;gap:10px;}
.sa-onboard-list li{display:flex;align-items:flex-start;gap:8px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-primary);}
.sa-onboard-list .sa-icon{color:var(--dsw-alias-state-success-primary);margin-top:2px;}
.sa-onboard-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:25px;}
.sa-onboard-privacy{display:flex;align-items:flex-start;gap:7px;margin-top:17px;font-size:10.5px;line-height:1.5;color:var(--dsw-alias-label-secondary);max-width:540px;}
.sa-onboard-privacy .sa-icon{margin-top:2px;}
.sa-onboard-visual{position:relative;z-index:1;min-width:0;}
.sa-flow-board{position:relative;border-radius:20px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 88%,transparent);box-shadow:0 24px 60px color-mix(in srgb,var(--dsw-alias-label-primary) 10%,transparent);padding:18px;transform:rotate(-1.2deg);}
.sa-flow-card-head{display:flex;align-items:center;gap:10px;padding:2px 2px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);}
.sa-flow-avatar{width:40px;height:40px;border-radius:13px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 13%,transparent);color:var(--dsw-alias-brand-primary);display:grid;place-items:center;font-weight:700;font-size:16px;flex:none;}
.sa-flow-name{font-size:12.5px;font-weight:650;line-height:1.4;}
.sa-flow-role{font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-flow-chain{display:flex;flex-direction:column;gap:8px;margin:14px 0;}
.sa-flow-row{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:10px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);font-size:11px;line-height:1.35;}
.sa-flow-row .sa-flow-source{font-weight:700;color:var(--dsw-alias-label-primary);flex:none;min-width:72px;}
.sa-flow-row .sa-flow-desc{color:var(--dsw-alias-label-secondary);min-width:0;flex:1;}
.sa-flow-row .sa-badge{flex:none;}
.sa-flow-chart{border-radius:12px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-base) 55%,transparent);padding:12px 12px 10px;}
.sa-flow-chart-top{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:var(--dsw-alias-label-secondary);margin-bottom:4px;}
.sa-flow-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:9px;}
.sa-flow-mini-card{border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:9px 10px;}
.sa-flow-mini-label{font-size:9px;text-transform:uppercase;letter-spacing:.08em;color:var(--dsw-alias-label-secondary);font-weight:650;}
.sa-flow-mini-bar{height:4px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);margin-top:7px;overflow:hidden;}
.sa-flow-mini-bar i{display:block;height:100%;border-radius:99px;background:var(--dsw-alias-brand-primary);opacity:.75;}
.sa-flow-stamp{position:absolute;right:14px;bottom:-14px;display:inline-flex;align-items:center;gap:5px;padding:7px 10px;border-radius:9px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);box-shadow:0 8px 22px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);font-size:10px;font-weight:650;color:var(--dsw-alias-brand-primary);transform:rotate(2.4deg);}

.sa-timeline{display:flex;flex-direction:column;}
.sa-timeline-item{display:flex;gap:13px;padding:15px 0;border-top:1px solid var(--dsw-alias-border-l1);}
.sa-timeline-item:first-child{border-top:0;padding-top:2px;}
.sa-timeline-date{width:102px;flex:none;font-size:11px;line-height:1.45;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;padding-top:2px;}
.sa-timeline-rail{width:11px;flex:none;position:relative;display:flex;justify-content:center;}
.sa-timeline-rail::before{content:"";position:absolute;top:5px;bottom:-17px;width:1px;background:var(--dsw-alias-border-l1);}
.sa-timeline-item:last-child .sa-timeline-rail::before{display:none;}
.sa-timeline-dot{width:8px;height:8px;border-radius:50%;border:2px solid var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-1);margin-top:4px;position:relative;z-index:1;box-sizing:border-box;}
.sa-timeline-main{flex:1;min-width:0;}
.sa-timeline-title-row{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;}
.sa-timeline-title{font-size:12.5px;font-weight:650;line-height:1.45;}
.sa-timeline-sub{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:1.5;margin-top:2px;}
.sa-timeline-note{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);margin-top:5px;white-space:pre-line;}
.sa-item-actions{display:flex;align-items:center;gap:2px;flex:none;}
.sa-meta-line{display:flex;flex-wrap:wrap;align-items:center;gap:5px 8px;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:1.45;}
.sa-meta-sep{opacity:.45;}
.sa-profile-summary{display:flex;flex-direction:column;gap:15px;}
.sa-profile-block-title{font-size:10.5px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 0 8px;}
.sa-profile-kv{display:grid;grid-template-columns:112px minmax(0,1fr);gap:6px 14px;font-size:11.5px;line-height:1.55;}
.sa-profile-kv dt{color:var(--dsw-alias-label-secondary);margin:0;}
.sa-profile-kv dd{margin:0;word-break:break-word;}
.sa-profile-bio{font-size:12px;line-height:1.65;color:var(--dsw-alias-label-primary);white-space:pre-line;margin:0;}
.sa-profile-empty{padding:6px 0;color:var(--dsw-alias-label-secondary);font-size:11.5px;}

.sa-works-toolbar{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:12px;}
.sa-select-compact{min-height:34px;width:auto;min-width:120px;}
.sa-work-list{display:flex;flex-direction:column;gap:9px;}
.sa-work{display:flex;gap:18px;align-items:flex-start;justify-content:space-between;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:14px 16px;transition:border-color .15s ease,box-shadow .15s ease;}
.sa-work:hover{border-color:var(--dsw-alias-border-l2);box-shadow:0 6px 20px color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);}
.sa-work-main{flex:1;min-width:0;}
.sa-work-title{margin:0;font-size:12.5px;font-weight:650;line-height:1.5;word-break:break-word;}
.sa-work-title a{color:inherit;text-decoration:none;}
.sa-work-title a:hover{color:var(--dsw-alias-brand-primary);text-decoration:underline;}
.sa-work-authors{margin-top:4px;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);}
.sa-work-meta{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin-top:5px;font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.4;}
.sa-work-meta em{font-style:italic;}
.sa-work-badges{margin-top:8px;}
.sa-work-side{display:flex;flex-direction:column;align-items:flex-end;gap:9px;flex:none;}
.sa-work-side .sa-cite-pill{font-size:11.5px;padding:4px 8px;}
.sa-pagination-note{font-size:10.5px;color:var(--dsw-alias-label-secondary);text-align:center;padding:12px 0 0;}

.sa-empty-panel{background:var(--dsw-alias-bg-layer-1);border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;padding:8px;}

.sa-connector-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;align-items:start;}
.sa-connector{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:17px 18px;min-width:0;}
.sa-connector-head{display:flex;align-items:flex-start;gap:10px;margin-bottom:9px;}
.sa-connector-mark{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);color:var(--dsw-alias-brand-primary);font-size:12px;font-weight:800;letter-spacing:.01em;}
.sa-connector:nth-child(2) .sa-connector-mark{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 11%,transparent);color:var(--dsw-alias-state-success-primary);}
.sa-connector:nth-child(3) .sa-connector-mark{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 12%,transparent);color:var(--dsw-alias-state-warn-primary);}
.sa-connector-title{margin:0;font-size:13px;font-weight:650;line-height:1.4;}
.sa-connector-desc{margin:2px 0 0;font-size:11.5px;line-height:1.55;color:var(--dsw-alias-label-secondary);}
.sa-connector-form{display:flex;flex-direction:column;gap:9px;margin-top:12px;}
.sa-input-row{display:flex;gap:8px;align-items:center;}
.sa-input-row .sa-input{flex:1;}
.sa-input-row .sa-select{width:100px;flex:none;}
.sa-field-row-label{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary);}
.sa-field-row-label .sa-field-hint{font-weight:400;}
.sa-connector-status{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:12px;padding-top:11px;border-top:1px solid var(--dsw-alias-border-l1);font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.sa-connector-status b{color:var(--dsw-alias-label-primary);font-weight:600;}
.sa-connector-note{margin-top:10px;}
.sa-connector-links{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px;}
.sa-connector-stack{display:flex;flex-direction:column;gap:13px;min-width:0;}
.sa-import-card{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}
.sa-import-copy{min-width:0;flex:1;}
.sa-data-card{display:flex;flex-direction:column;gap:12px;}
.sa-data-actions{display:flex;flex-wrap:wrap;gap:7px;}
.sa-file-input{display:none;}

.sa-seg-tabs{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:13px;}
.sa-seg-tabs .sa-seg-btn{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:8px 12px;font-size:12px;border-radius:9px;}
.sa-seg-tabs .sa-seg-btn[aria-selected="true"]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 45%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-brand-primary);box-shadow:none;}
.sa-count{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 5px;border-radius:99px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);font-size:9.5px;font-weight:650;color:var(--dsw-alias-label-secondary);}
.sa-seg-btn[aria-selected="true"] .sa-count{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent);color:var(--dsw-alias-brand-primary);}
.sa-achievement-list{display:flex;flex-direction:column;gap:8px;}
.sa-achievement{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:13px 15px;}
.sa-achievement-icon{width:31px;height:31px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 11%,transparent);color:var(--dsw-alias-state-warn-primary);flex:none;}
.sa-achievement-main{flex:1;min-width:0;}
.sa-achievement-title{font-size:12.5px;font-weight:650;line-height:1.45;}
.sa-achievement-sub{font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);margin-top:1px;}
.sa-achievement-note{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);margin-top:5px;white-space:pre-line;}
.sa-achievement-year{font-size:11px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:2px;}

.sa-modal-backdrop{position:fixed;inset:0;z-index:3000;display:flex;align-items:center;justify-content:center;padding:22px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 42%,transparent);animation:sa-fade .12s ease;}
.sa-modal{width:min(720px,100%);max-height:90vh;display:flex;flex-direction:column;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);border-radius:17px;box-shadow:0 28px 90px color-mix(in srgb,var(--dsw-alias-label-primary) 30%,transparent);overflow:hidden;animation:sa-rise .16s ease;}
.sa-modal-wide{width:min(820px,100%);}
.sa-modal-narrow{width:min(480px,100%);}
.sa-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:18px 22px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);}
.sa-modal-title{margin:0;font-size:15px;font-weight:680;line-height:1.35;}
.sa-modal-sub{margin-top:3px;font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-secondary);}
.sa-modal-body{padding:18px 22px 20px;overflow-y:auto;min-height:0;}
.sa-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 22px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);}
.sa-modal-foot-note{margin-right:auto;font-size:10.5px;color:var(--dsw-alias-label-secondary);}

.sa-import-area{display:flex;flex-direction:column;gap:10px;}
.sa-import-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}
.sa-import-toolbar .sa-select{width:auto;min-width:145px;}
.sa-import-status{margin-top:12px;padding:12px 13px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 55%,transparent);}
.sa-import-status-title{font-size:11.5px;font-weight:650;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.sa-import-preview{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:5px;}
.sa-import-preview li{font-size:11px;line-height:1.45;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

.sa-resume-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(270px,.72fr);gap:14px;align-items:start;}
.sa-resume-preview{min-width:0;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:13px;overflow:hidden;}
.sa-preview-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:11px;padding:0 2px;}
.sa-preview-title{font-size:12px;font-weight:650;display:flex;align-items:center;gap:6px;}
.sa-preview-hint{font-size:10.5px;color:var(--dsw-alias-label-secondary);}
.sa-paper-doc{border-radius:9px;border:1px solid var(--dsw-alias-border-l1);overflow:hidden;max-height:990px;overflow-y:auto;}
.sa-paper-doc .rs-doc{padding:14px;}
.sa-paper-doc .rs-page{max-width:none;padding:42px 46px 48px;box-shadow:none;}
.sa-paper-frame{background:var(--dsw-alias-bg-base);padding:0;}
.sa-basics-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:28px;}
.sa-profile-columns{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:13px;margin-top:13px;align-items:start;}
.sa-resume-controls{display:flex;flex-direction:column;gap:12px;position:sticky;top:0;}
.sa-control-card{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:16px 17px;}
.sa-control-title{margin:0 0 10px;font-size:12.5px;font-weight:650;}
.sa-control-block{display:flex;flex-direction:column;gap:9px;margin-bottom:14px;}
.sa-control-block:last-child{margin-bottom:0;}
.sa-control-label{font-size:11px;font-weight:650;color:var(--dsw-alias-label-secondary);display:flex;align-items:center;justify-content:space-between;gap:8px;}
.sa-control-label span{font-weight:400;}
.sa-generate-btns{display:flex;flex-direction:column;gap:7px;}
.sa-generate-btns .sa-btn{width:100%;justify-content:center;}
.sa-secondary-actions{display:flex;gap:7px;flex-wrap:wrap;}
.sa-secondary-actions .sa-btn{flex:1;min-width:120px;}
.sa-resume-tips{display:flex;flex-direction:column;gap:8px;margin-top:2px;}
.sa-resume-tips .sa-inline-note{margin:0;}
.sa-resume-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:460px;padding:40px;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1);gap:6px;}
.sa-resume-empty-title{font-size:14px;font-weight:650;}
.sa-resume-empty-desc{font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.6;max-width:380px;margin-bottom:8px;}

.sa-toast{position:fixed;left:50%;bottom:28px;z-index:5000;transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:min(560px,calc(100vw - 36px));padding:10px 14px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 14px 40px color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent);font-size:12px;line-height:1.45;animation:sa-toast .18s ease;}
.sa-toast[data-tone="success"]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,var(--dsw-alias-border-l1));}
.sa-toast[data-tone="success"] .sa-icon{color:var(--dsw-alias-state-success-primary);}
.sa-toast[data-tone="error"]{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 38%,var(--dsw-alias-border-l1));}
.sa-toast[data-tone="error"] .sa-icon{color:var(--dsw-alias-state-error-primary);}
.sa-toast[data-tone="info"] .sa-icon{color:var(--dsw-alias-brand-primary);}
.sa-center-state{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;gap:10px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12px;}
.sa-center-state-title{font-size:14px;font-weight:650;color:var(--dsw-alias-label-primary);}
.sa-center-state-desc{max-width:460px;line-height:1.6;}

@media (max-width:1040px){
  .sa-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .sa-hero{flex-direction:column;align-items:stretch;}
  .sa-hero-side{justify-content:space-between;}
  .sa-hero-actions{flex-direction:row;flex-wrap:wrap;}
  .sa-resume-layout{grid-template-columns:minmax(0,1fr);}
  .sa-resume-controls{position:static;order:-1;}
}
@media (max-width:900px){
  .sa-grid-trend,.sa-grid-production,.sa-grid-bottom,.sa-connector-grid,.sa-profile-columns,.sa-basics-grid{grid-template-columns:minmax(0,1fr);}
  .sa-onboard{grid-template-columns:minmax(0,1fr);gap:26px;padding:28px;min-height:0;}
  .sa-onboard-visual{max-width:580px;}
  .sa-flow-board{transform:none;}
  .sa-topbar{gap:12px;padding:0 14px;}
  .sa-brand-sub{display:none;}
  .sa-body{padding:20px 16px 44px;}
}
@media (max-width:720px){
  .sa-brand-text{display:none;}
  .sa-tabs{justify-content:flex-start;}
  .sa-top-status .sa-status-text,.sa-local-chip{display:none;}
  .sa-hero{padding:19px;}
  .sa-hero-main{align-items:flex-start;gap:14px;}
  .sa-avatar{width:54px;height:54px;border-radius:17px;font-size:22px;}
  .sa-hero-name{font-size:21px;}
  .sa-hero-side{flex-wrap:wrap;}
  .sa-work{flex-direction:column;gap:9px;}
  .sa-work-side{flex-direction:row;align-items:center;justify-content:space-between;width:100%;}
  .sa-timeline-date{width:78px;font-size:10.5px;}
  .sa-timeline-item{gap:9px;}
  .sa-form-grid{grid-template-columns:minmax(0,1fr);}
  .sa-modal-backdrop{padding:12px;align-items:flex-end;}
  .sa-modal{max-height:94vh;border-radius:16px 16px 12px 12px;}
  .sa-modal-head,.sa-modal-body,.sa-modal-foot{padding-left:17px;padding-right:17px;}
  .sa-paper-doc .rs-page{padding:28px 22px 34px;}
  .sa-page-title{font-size:21px;}
  .sa-profile-kv{grid-template-columns:88px minmax(0,1fr);}
}
@media (max-width:520px){
  .sa-metric-grid{grid-template-columns:minmax(0,1fr);}
  .sa-hero-actions{flex-direction:column;align-items:stretch;}
  .sa-progress-copy{display:none;}
  .sa-onboard{padding:22px 18px;}
  .sa-onboard-title{font-size:25px;}
  .sa-flow-mini{grid-template-columns:minmax(0,1fr);}
  .sa-source-row{grid-template-columns:80px minmax(0,1fr) 28px;}
  .sa-data-actions .sa-btn{flex:1;}
}
`

    /* ------------------------------------------------------------------ */
    /* Icons and primitives                                                */
    /* ------------------------------------------------------------------ */

    const { useState, useEffect, useMemo, useRef, useCallback } = React
    const h = React.createElement

    const ICONS = {
      grid: [['path', { d: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' }]],
      user: [['path', { d: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' }], ['circle', { cx: 12, cy: 7, r: 4 }]],
      book: [['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }], ['path', { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' }]],
      award: [['circle', { cx: 12, cy: 8, r: 6 }], ['path', { d: 'M8.21 13.89 7 23l5-3 5 3-1.21-9.12' }]],
      plug: [['path', { d: 'M12 22v-5' }], ['path', { d: 'M9 8V2M15 8V2' }], ['path', { d: 'M18 8v5a6 6 0 0 1-12 0V8z' }]],
      file: [['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }], ['path', { d: 'M14 2v6h6M16 13H8M16 17H8M10 9H8' }]],
      plus: [['path', { d: 'M12 5v14M5 12h14' }]],
      upload: [['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }], ['path', { d: 'M17 8l-5-5-5 5M12 3v12' }]],
      download: [['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }], ['path', { d: 'M7 10l5 5 5-5M12 15V3' }]],
      refresh: [['path', { d: 'M23 4v6h-6M1 20v-6h6' }], ['path', { d: 'M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15' }]],
      trash: [['path', { d: 'M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }]],
      edit: [['path', { d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' }], ['path', { d: 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' }]],
      search: [['circle', { cx: 11, cy: 11, r: 8 }], ['path', { d: 'M21 21l-4.35-4.35' }]],
      external: [['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }], ['path', { d: 'M15 3h6v6M10 14 21 3' }]],
      check: [['path', { d: 'M20 6 9 17l-5-5' }]],
      x: [['path', { d: 'M18 6 6 18M6 6l12 12' }]],
      arrowRight: [['path', { d: 'M5 12h14M12 5l7 7-7 7' }]],
      printer: [['path', { d: 'M6 9V2h12v7' }], ['path', { d: 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }], ['path', { d: 'M6 14h12v8H6z' }]],
      alert: [['path', { d: 'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z' }], ['path', { d: 'M12 9v4M12 17h.01' }]],
      info: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 16v-4M12 8h.01' }]],
      chart: [['path', { d: 'M3 3v18h18' }], ['path', { d: 'M18 17V9M13 17V5M8 17v-3' }]],
      clock: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M12 6v6l4 2' }]],
      link: [['path', { d: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' }], ['path', { d: 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' }]],
      key: [['path', { d: 'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4' }]],
      sparkles: [['path', { d: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z' }], ['path', { d: 'M19 16v4M17 18h4' }]],
      graduation: [['path', { d: 'M22 10 12 5 2 10l10 5 10-5z' }], ['path', { d: 'M6 12v5c3 2 9 2 12 0v-5' }]],
      briefcase: [['path', { d: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z' }], ['path', { d: 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' }]],
      folder: [['path', { d: 'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' }]],
      users: [['path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }], ['circle', { cx: 9, cy: 7, r: 4 }], ['path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' }]],
      shield: [['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }], ['path', { d: 'M9 12l2 2 4-4' }]],
      trends: [['path', { d: 'M23 6l-9.5 9.5-5-5L1 18' }], ['path', { d: 'M17 6h6v6' }]],
      globe: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' }]],
      save: [['path', { d: 'M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z' }], ['path', { d: 'M17 21v-8H7v8M7 3v5h8' }]],
    }

    function Icon(props) {
      const data = ICONS[props.name] || ICONS.info
      return h('svg', {
        className: cls('sa-icon', props.className),
        width: props.size || 16,
        height: props.size || 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: props.strokeWidth || 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      }, data.map((item, index) => h(item[0], { key: index, ...item[1] })))
    }

    function BrandMark(props) {
      const size = props.size || 31
      return h('svg', { width: size, height: size, viewBox: '0 0 64 64', role: 'img', 'aria-label': 'Scholar Atlas' },
        h('defs', null,
          h('linearGradient', { id: 'sa-brand-bg', x1: 8, y1: 4, x2: 56, y2: 60, gradientUnits: 'userSpaceOnUse' },
            h('stop', { stopColor: '#18344f' }), h('stop', { offset: 1, stopColor: '#0d6a68' })),
        ),
        h('rect', { width: 64, height: 64, rx: 15, fill: 'url(#sa-brand-bg)' }),
        h('path', { d: 'M14 42.5c7-1.7 12.7-.4 18 3.8 5.3-4.2 11-5.5 18-3.8V20c-7-1.5-12.8-.2-18 4-5.2-4.2-11-5.5-18-4v22.5Z', fill: 'none', stroke: '#f3faf8', strokeWidth: 2.1, strokeLinejoin: 'round' }),
        h('path', { d: 'M32 24v22.2', stroke: '#f3faf8', strokeWidth: 2.1 }),
        h('path', { d: 'M20 37.5v-4.2M24.5 37.5v-6.8M29 37.5v-3.1', stroke: '#7fe0d4', strokeWidth: 2.3, strokeLinecap: 'round' }),
        h('path', { d: 'M37.5 37.5v-5M42 37.5v-8.3M46.5 37.5v-3.7', stroke: '#f4c76b', strokeWidth: 2.3, strokeLinecap: 'round' }),
        h('circle', { cx: 48, cy: 12, r: 3.2, fill: '#f4c76b' }),
      )
    }

    function SidebarIcon(props) {
      const size = (props && props.size) || 18
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      },
        h('path', { d: 'M3 5.5c3.4-.8 6.3-.2 9 2 2.7-2.2 5.6-2.8 9-2v12.8c-3.4-.8-6.3-.2-9 2-2.7-2.2-5.6-2.8-9-2z' }),
        h('path', { d: 'M12 7.5v12.8' }),
        h('path', { d: 'M6.5 14.5v-2M9.5 14.5v-3.7M14.5 14.5v-2.6M17.5 14.5v-4.4' }),
      )
    }

    function cls() {
      return Array.prototype.slice.call(arguments).filter(Boolean).join(' ')
    }
    function Btn(props) {
      const { children, icon, variant, size, busy, className, ...rest } = props
      const iconSize = size === 'sm' ? 13 : 15
      return h('button', {
        type: rest.type || 'button',
        ...rest,
        className: cls('sa-btn', variant && `sa-btn-${variant}`, size && `sa-btn-${size}`, !children && 'sa-btn-icon', className),
        disabled: rest.disabled || busy,
        'aria-busy': busy ? 'true' : undefined,
      }, busy ? h('span', { className: 'sa-spinner' }) : (icon ? h(Icon, { name: icon, size: iconSize }) : null), children ? h('span', null, children) : null)
    }
    function SourceBadge({ source, t, demo }) {
      const key = `works.source.${source}`
      const label = t(key)
      return h('span', { className: 'sa-badge', 'data-source': source }, h('span', { className: 'sa-badge-dot' }), label === key ? source : label)
    }
    function Badge({ children, source }) {
      return h('span', { className: 'sa-badge', 'data-source': source }, source ? h('span', { className: 'sa-badge-dot' }) : null, children)
    }
    function EmptyState({ icon, title, desc, children }) {
      return h('div', { className: 'sa-empty' },
        icon ? h('span', { className: 'sa-empty-icon' }, h(Icon, { name: icon, size: 18 })) : null,
        h('div', { className: 'sa-empty-title' }, title),
        desc ? h('div', { className: 'sa-empty-desc' }, desc) : null,
        children || null,
      )
    }
    function PageHead({ title, subtitle, children }) {
      return h('div', { className: 'sa-page-head' },
        h('div', null, h('h1', { className: 'sa-page-title' }, title), subtitle ? h('div', { className: 'sa-page-sub' }, subtitle) : null),
        children ? h('div', { className: 'sa-actions' }, children) : null,
      )
    }
    function SectionHead({ title, subtitle, children }) {
      return h('div', { className: 'sa-section-head' },
        h('div', null, h('h2', { className: 'sa-section-title' }, title), subtitle ? h('div', { className: 'sa-section-sub' }, subtitle) : null),
        children ? h('div', { className: 'sa-section-actions' }, children) : null,
      )
    }
    function Toast({ toast }) {
      if (!toast) return null
      return h('div', { className: 'sa-toast', 'data-tone': toast.tone || 'info', role: 'status', 'aria-live': 'polite' },
        h(Icon, { name: toast.tone === 'error' ? 'alert' : toast.tone === 'success' ? 'check' : 'info', size: 15 }),
        h('span', null, toast.message),
      )
    }
    function Modal({ title, subtitle, onClose, children, footer, wide, narrow, footerNote, t }) {
      const panelRef = useRef(null)
      const closeRef = useRef(onClose)
      closeRef.current = onClose
      useEffect(() => {
        function onKey(event) {
          if (event.key === 'Escape') { event.preventDefault(); closeRef.current() }
        }
        document.addEventListener('keydown', onKey)
        const focusable = panelRef.current && panelRef.current.querySelector('input:not([type=hidden]),select,textarea,button')
        if (focusable) {
          try { focusable.focus({ preventScroll: true }) } catch (err) { /* ignore */ }
        }
        return () => document.removeEventListener('keydown', onKey)
      }, [])
      return h('div', {
        className: 'sa-modal-backdrop',
        onMouseDown(event) { if (event.target === event.currentTarget) onClose() },
      },
        h('div', { className: cls('sa-modal', wide && 'sa-modal-wide', narrow && 'sa-modal-narrow'), role: 'dialog', 'aria-modal': 'true', 'aria-label': title, ref: panelRef },
          h('div', { className: 'sa-modal-head' },
            h('div', null, h('h2', { className: 'sa-modal-title' }, title), subtitle ? h('div', { className: 'sa-modal-sub' }, subtitle) : null),
            h(Btn, { variant: 'ghost', size: 'sm', icon: 'x', onClick: onClose, 'aria-label': t('common.close'), title: t('common.close'), className: 'sa-btn-icon' }),
          ),
          h('div', { className: 'sa-modal-body' }, children),
          footer ? h('div', { className: 'sa-modal-foot' }, footerNote ? h('span', { className: 'sa-modal-foot-note' }, footerNote) : null, footer) : null,
        ),
      )
    }

    function safeHttpUrl(value) {
      const v = txt(value)
      if (!/^https?:\/\//i.test(v)) return ''
      return v
    }
    function safeOrcidUrl(value) {
      const v = normalizeOrcidLocal(value)
      return /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(v) ? `https://orcid.org/${v}` : ''
    }
    function compactNumber(value) {
      const n = Number(value) || 0
      if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, '')}M`
      if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`
      return String(Math.round(n))
    }
    function metricSourceLabel(source, t) {
      const value = txt(source)
      if (!value) return ''
      if (value === 'OpenAlex' || value === 'openalex') return 'OpenAlex'
      if (value === '示例数据' || value === 'Sample data') return t('works.source.demo')
      if (value === 'works') return t('works.title')
      return value
    }
    function errorMessage(error, t) {
      const code = error && error.code
      if (code === 'NETWORK') return t('conn.error.network')
      if (code) {
        const key = `conn.error.${code}`
        const translated = t(key)
        if (translated !== key) return translated
      }
      return (error && error.message) || t('conn.error.generic')
    }

    function Sparkline(props) {
      const values = (props.values || []).map((v) => Number(v) || 0)
      if (values.length < 2) return null
      const width = props.width || 96
      const height = props.height || 30
      const max = Math.max.apply(null, values)
      const min = Math.min.apply(null, values)
      const span = max - min || 1
      const points = values.map((value, index) => {
        const x = 2 + (index / (values.length - 1)) * (width - 4)
        const y = height - 3 - ((value - min) / span) * (height - 6)
        return `${x.toFixed(1)},${y.toFixed(1)}`
      }).join(' ')
      return h('svg', { className: 'sa-chart', width, height, viewBox: `0 0 ${width} ${height}`, 'aria-hidden': true, style: { width, height, flex: 'none' } },
        h('polyline', { points, fill: 'none', stroke: 'var(--dsw-alias-brand-primary)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: .8 }),
      )
    }

    /* ------------------------------------------------------------------ */
    /* Charts                                                              */
    /* ------------------------------------------------------------------ */

    function expandYearRows(rows) {
      const clean = (rows || []).filter((row) => Number(row && row.year) > 1900).slice().sort((a, b) => a.year - b.year)
      if (!clean.length) return []
      const map = new Map(clean.map((row) => [Number(row.year), row]))
      const min = clean[0].year
      const max = clean[clean.length - 1].year
      const out = []
      for (let year = min; year <= max; year += 1) {
        const row = map.get(year)
        out.push({ year, works: row ? Number(row.works) || 0 : 0, citations: row ? Number(row.citations) || 0 : 0 })
      }
      return out.slice(-10)
    }
    function CitationChart({ rows, t }) {
      const data = useMemo(() => expandYearRows(rows), [rows])
      if (!data.length || data.every((row) => !row.citations)) {
        return h('div', { className: 'sa-empty', style: { padding: '34px 12px' } }, h(Icon, { name: 'trends', size: 22 }), h('div', { className: 'sa-empty-title' }, t('dash.trend.empty')))
      }
      const W = 640, H = 244, left = 48, right = 18, top = 20, bottom = 36
      const plotW = W - left - right, plotH = H - top - bottom
      const max = Math.max.apply(null, data.map((row) => row.citations)) || 1
      const stepX = data.length > 1 ? plotW / (data.length - 1) : 0
      const points = data.map((row, index) => ({
        x: data.length > 1 ? left + index * stepX : left + plotW / 2,
        y: top + plotH - (row.citations / max) * plotH,
        row,
      }))
      const line = points.map((p, index) => `${index ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
      const area = `${line} L${points[points.length - 1].x.toFixed(1)} ${(top + plotH).toFixed(1)} L${points[0].x.toFixed(1)} ${(top + plotH).toFixed(1)} Z`
      const ticks = [0, max / 2, max]
      const labelEvery = Math.max(1, Math.ceil(data.length / 5))
      const aria = data.map((row) => `${row.year}: ${row.citations}`).join(', ')
      return h('svg', { className: 'sa-chart', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${t('dash.trend.title')}: ${aria}` },
        ticks.map((tick, index) => {
          const y = top + plotH - (tick / max) * plotH
          return h('g', { key: index },
            h('line', { className: 'sa-grid-line', x1: left, x2: W - right, y1: y, y2: y }),
            h('text', { className: 'sa-axis', x: left - 9, y: y + 4, textAnchor: 'end' }, compactNumber(tick)),
          )
        }),
        h('path', { className: 'sa-trend-area', d: area }),
        h('path', { className: 'sa-trend-line', d: line }),
        points.map((point, index) => h('g', { key: point.row.year },
          h('circle', { className: 'sa-trend-dot', cx: point.x, cy: point.y, r: 3.1 },
            h('title', null, `${point.row.year} · ${point.row.citations}`)),
          (index % labelEvery === 0 || index === points.length - 1) && (index === points.length - 1 || (points.length - 1 - index) >= Math.ceil(labelEvery / 2))
            ? h('text', { className: 'sa-axis', x: point.x, y: H - 10, textAnchor: 'middle' }, String(point.row.year))
            : null,
        )),
      )
    }
    function BarsChart({ rows, t }) {
      const data = useMemo(() => expandYearRows(rows).slice(-8), [rows])
      if (!data.length || data.every((row) => !row.works)) {
        return h('div', { className: 'sa-empty', style: { padding: '34px 12px' } }, h(Icon, { name: 'chart', size: 22 }), h('div', { className: 'sa-empty-title' }, t('dash.bar.empty')))
      }
      const W = 640, H = 236, left = 38, right = 14, top = 24, bottom = 34
      const plotW = W - left - right, plotH = H - top - bottom
      const max = Math.max.apply(null, data.map((row) => row.works)) || 1
      const slot = plotW / data.length
      const barW = Math.min(38, slot * .55)
      const aria = data.map((row) => `${row.year}: ${row.works}`).join(', ')
      return h('svg', { className: 'sa-chart', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${t('dash.bar.title')}: ${aria}` },
        [0, max].map((tick, index) => {
          const y = top + plotH - (tick / max) * plotH
          return h('g', { key: index },
            h('line', { className: 'sa-grid-line', x1: left, x2: W - right, y1: y, y2: y }),
            h('text', { className: 'sa-axis', x: left - 9, y: y + 4, textAnchor: 'end' }, String(tick)),
          )
        }),
        data.map((row, index) => {
          const value = row.works
          const hgt = (value / max) * plotH
          const x = left + index * slot + (slot - barW) / 2
          const y = top + plotH - hgt
          return h('g', { key: row.year },
            h('rect', { className: 'sa-bar', x, y, width: barW, height: Math.max(2, hgt), rx: 3 },
              h('title', null, `${row.year} · ${value}`)),
            value > 0 && data.length <= 8 ? h('text', { className: 'sa-axis', x: x + barW / 2, y: Math.max(14, y - 6), textAnchor: 'middle' }, String(value)) : null,
            h('text', { className: 'sa-axis', x: x + barW / 2, y: H - 10, textAnchor: 'middle' }, String(row.year)),
          )
        }),
      )
    }

    /* ------------------------------------------------------------------ */
    /* Forms and modals                                                    */
    /* ------------------------------------------------------------------ */

    function fieldSpecs(kind) {
      if (kind === 'education') return [
        { key: 'degree', label: 'profile.field.degree' }, { key: 'degreeEn', label: 'profile.field.degreeEn', placeholder: 'profile.placeholder.en' },
        { key: 'school', label: 'profile.field.school' }, { key: 'schoolEn', label: 'profile.field.schoolEn', placeholder: 'profile.placeholder.en' },
        { key: 'major', label: 'profile.field.major' }, { key: 'majorEn', label: 'profile.field.majorEn', placeholder: 'profile.placeholder.en' },
        { key: 'location', label: 'profile.field.locationShort' }, { key: 'gpa', label: 'profile.field.gpa' },
        { key: 'start', label: 'profile.field.start', placeholder: 'profile.placeholder.startEnd' }, { key: 'end', label: 'profile.field.end', placeholder: 'profile.placeholder.startEnd' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'appointment') return [
        { key: 'position', label: 'profile.field.position' }, { key: 'positionEn', label: 'profile.field.positionEn', placeholder: 'profile.placeholder.en' },
        { key: 'organization', label: 'profile.field.organization' }, { key: 'organizationEn', label: 'profile.field.organizationEn', placeholder: 'profile.placeholder.en' },
        { key: 'location', label: 'profile.field.locationShort' },
        { key: 'start', label: 'profile.field.start', placeholder: 'profile.placeholder.startEnd' }, { key: 'end', label: 'profile.field.end', placeholder: 'profile.placeholder.startEnd' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'achievement') return [
        { key: 'category', label: 'profile.field.category', type: 'select', options: ['award', 'honor', 'patent', 'editorial', 'other'], optionPrefix: 'ach.category.' },
        { key: 'year', label: 'profile.field.year', placeholder: 'profile.placeholder.year' },
        { key: 'title', label: 'profile.field.titleShort' }, { key: 'titleEn', label: 'profile.field.titleShortEn', placeholder: 'profile.placeholder.en' },
        { key: 'issuer', label: 'profile.field.issuer' }, { key: 'issuerEn', label: 'profile.field.issuerEn', placeholder: 'profile.placeholder.en' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'project') return [
        { key: 'title', label: 'profile.field.titleShort' }, { key: 'titleEn', label: 'profile.field.titleShortEn', placeholder: 'profile.placeholder.en' },
        { key: 'funder', label: 'profile.field.funder' }, { key: 'funderEn', label: 'profile.field.funderEn', placeholder: 'profile.placeholder.en' },
        { key: 'role', label: 'profile.field.role' }, { key: 'roleEn', label: 'profile.field.roleEn', placeholder: 'profile.placeholder.en' },
        { key: 'start', label: 'profile.field.start', placeholder: 'profile.placeholder.startEnd' }, { key: 'end', label: 'profile.field.end', placeholder: 'profile.placeholder.startEnd' },
        { key: 'amount', label: 'profile.field.amount' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'service') return [
        { key: 'title', label: 'profile.field.titleShort' }, { key: 'titleEn', label: 'profile.field.titleShortEn', placeholder: 'profile.placeholder.en' },
        { key: 'organization', label: 'profile.field.organization' }, { key: 'organizationEn', label: 'profile.field.organizationEn', placeholder: 'profile.placeholder.en' },
        { key: 'year', label: 'profile.field.year', placeholder: 'profile.placeholder.year' },
        { key: 'note', label: 'profile.field.note', type: 'textarea', wide: true, placeholder: 'profile.placeholder.note' },
        { key: 'noteEn', label: 'profile.field.noteEn', type: 'textarea', wide: true, placeholder: 'profile.placeholder.en' },
      ]
      if (kind === 'work') return [
        { key: 'title', label: 'works.field.title', wide: true, required: true },
        { key: 'authors', label: 'works.field.authors', type: 'tags', wide: true, placeholder: 'profile.placeholder.tags' },
        { key: 'venue', label: 'works.field.venue' },
        { key: 'year', label: 'works.field.year', type: 'number' },
        { key: 'type', label: 'works.field.type', type: 'select', options: WORK_TYPES, optionPrefix: 'works.type.' },
        { key: 'citations', label: 'works.field.citations', type: 'number' },
        { key: 'doi', label: 'works.field.doi' }, { key: 'url', label: 'works.field.url' },
        { key: 'note', label: 'works.field.note', wide: true },
      ]
      return []
    }
    function formTitle(kind, isNew, t) {
      const map = {
        education: isNew ? 'profile.modal.addEducation' : 'profile.modal.editEducation',
        appointment: isNew ? 'profile.modal.addAppointment' : 'profile.modal.editAppointment',
        achievement: isNew ? 'ach.modal.addAward' : 'ach.modal.editAward',
        project: isNew ? 'ach.modal.addProject' : 'ach.modal.editProject',
        service: isNew ? 'ach.modal.addService' : 'ach.modal.editService',
        work: isNew ? 'works.modal.add' : 'works.modal.edit',
      }
      return t(map[kind])
    }
    function defaultsFor(kind) {
      if (kind === 'work') return { type: 'article', citations: 0, sources: ['manual'], authors: [], sourceIds: {}, url: '', doi: '', venue: '', year: '', title: '', note: '', id: newId('work') }
      if (kind === 'achievement') return { id: newId('award'), category: 'award', title: '', titleEn: '', issuer: '', issuerEn: '', year: '', note: '', noteEn: '' }
      if (kind === 'project') return { id: newId('proj'), title: '', titleEn: '', funder: '', funderEn: '', role: '', roleEn: '', start: '', end: '', amount: '', note: '', noteEn: '' }
      if (kind === 'service') return { id: newId('svc'), title: '', titleEn: '', organization: '', organizationEn: '', year: '', note: '', noteEn: '' }
      if (kind === 'appointment') return { id: newId('appt'), position: '', positionEn: '', organization: '', organizationEn: '', location: '', start: '', end: '', note: '', noteEn: '', source: '' }
      return { id: newId('edu'), degree: '', degreeEn: '', school: '', schoolEn: '', major: '', majorEn: '', location: '', start: '', end: '', gpa: '', note: '', noteEn: '', source: '' }
    }
    function toFormValues(specs, item) {
      const out = {}
      for (const spec of specs) {
        const value = item ? item[spec.key] : ''
        out[spec.key] = Array.isArray(value) ? value.join('; ') : (value === null || value === undefined ? '' : String(value))
      }
      return out
    }
    function FormField({ spec, value, onChange, t, autoFocus }) {
      const label = t(spec.label)
      const placeholder = spec.placeholder ? t(spec.placeholder) : ''
      const common = {
        id: `sa-field-${spec.key}`,
        className: spec.type === 'textarea' ? 'sa-textarea' : spec.type === 'select' ? 'sa-select' : 'sa-input',
        value: value === undefined || value === null ? '' : value,
        placeholder,
        autoFocus: !!autoFocus,
        'aria-label': label,
      }
      if (spec.type === 'number') {
        common.type = 'number'
        common.min = '0'
        common.step = '1'
      }
      let control
      if (spec.type === 'textarea') {
        control = h('textarea', { ...common, rows: 3, onChange(event) { onChange(spec.key, event.target.value) } })
      } else if (spec.type === 'select') {
        control = h('select', { ...common, onChange(event) { onChange(spec.key, event.target.value) } },
          spec.options.map((option) => h('option', { key: option, value: option }, spec.optionPrefix ? t(`${spec.optionPrefix}${option}`) : option)))
      } else {
        control = h('input', { ...common, type: 'text', onChange(event) { onChange(spec.key, event.target.value) } })
      }
      return h('label', { className: cls('sa-field', spec.wide && 'sa-field-wide'), htmlFor: common.id },
        h('span', { className: 'sa-field-label' }, label),
        control,
        spec.hint ? h('span', { className: 'sa-field-hint' }, spec.hint) : null,
      )
    }
    function ItemFormModal({ kind, item, isNew, onClose, onSave, t, titleKey }) {
      const specs = useMemo(() => fieldSpecs(kind), [kind])
      const [values, setValues] = useState(() => toFormValues(specs, item || defaultsFor(kind)))
      const [error, setError] = useState('')
      const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }))
      function submit(event) {
        event.preventDefault()
        for (const spec of specs) {
          if (spec.required && !txt(values[spec.key])) {
            setError(t('common.required'))
            return
          }
        }
        const next = { ...(item || defaultsFor(kind)) }
        for (const spec of specs) {
          if (spec.type === 'tags') next[spec.key] = splitTags(values[spec.key])
          else if (spec.type === 'number') next[spec.key] = values[spec.key] === '' ? 0 : Math.max(0, Math.round(num(values[spec.key], 0)))
          else next[spec.key] = values[spec.key]
        }
        if (kind === 'work') {
          if (!next.id) next.id = newId('work')
          if (!Array.isArray(next.sources) || !next.sources.length) next.sources = ['manual']
          if (!isNew && item && item.sources && !next.sources.length) next.sources = item.sources
        }
        onSave(next)
      }
      const title = titleKey ? t(titleKey) : formTitle(kind, isNew, t)
      return h(Modal, {
        title, t,
        onClose,
        footer: [
          h(Btn, { key: 'cancel', onClick: onClose }, t('common.cancel')),
          h(Btn, { key: 'save', type: 'submit', variant: 'primary', icon: 'check', form: 'sa-item-form' }, t('common.save')),
        ],
      },
        h('form', { id: 'sa-item-form', onSubmit: submit, noValidate: true },
          h('div', { className: 'sa-form-grid' }, specs.map((spec, index) => h(FormField, {
            key: spec.key, spec, value: values[spec.key], onChange: setField, t, autoFocus: index === 0,
          }))),
          error ? h('div', { className: 'sa-inline-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), error) : null,
        ),
      )
    }

    const BASIC_FORM_SECTIONS = [
      {
        titleKey: 'profile.basics.identity',
        fields: [
          { key: 'name', label: 'profile.field.name' }, { key: 'nameEn', label: 'profile.field.nameEn' },
          { key: 'title', label: 'profile.field.title' }, { key: 'titleEn', label: 'profile.field.titleEn' },
          { key: 'affiliation', label: 'profile.field.affiliation' }, { key: 'affiliationEn', label: 'profile.field.affiliationEn' },
          { key: 'location', label: 'profile.field.location' }, { key: 'locationEn', label: 'profile.field.locationEn' },
        ],
      },
      {
        titleKey: 'profile.basics.contact',
        fields: [
          { key: 'email', label: 'profile.field.email' }, { key: 'phone', label: 'profile.field.phone' },
          { key: 'homepage', label: 'profile.field.homepage' }, { key: 'orcid', label: 'profile.field.orcid', placeholder: 'conn.orcid.placeholder' },
          { key: 'wosId', label: 'profile.field.wosId' }, { key: 'researchGate', label: 'profile.field.researchGate' },
          { key: 'googleScholar', label: 'profile.field.googleScholar' }, { key: 'linkedin', label: 'profile.field.linkedin' },
        ],
      },
      {
        titleKey: 'profile.basics.research',
        fields: [
          { key: 'interests', label: 'profile.field.interests', type: 'tags', wide: true, placeholder: 'profile.placeholder.tags' },
          { key: 'interestsEn', label: 'profile.field.interestsEn', type: 'tags', wide: true, placeholder: 'profile.placeholder.tags' },
          { key: 'bio', label: 'profile.field.bio', type: 'textarea', wide: true },
          { key: 'bioEn', label: 'profile.field.bioEn', type: 'textarea', wide: true },
        ],
      },
    ]
    function BasicsFormModal({ basics, onClose, onSave, t }) {
      const allSpecs = useMemo(() => BASIC_FORM_SECTIONS.reduce((list, section) => list.concat(section.fields), []), [])
      const [values, setValues] = useState(() => {
        const initial = toFormValues(allSpecs, basics || {})
        // In this form, interests use tags; toFormValues already joined the arrays.
        return initial
      })
      const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }))
      function submit(event) {
        event.preventDefault()
        const next = {}
        for (const spec of allSpecs) {
          if (spec.type === 'tags') next[spec.key] = splitTags(values[spec.key])
          else next[spec.key] = values[spec.key]
        }
        onSave(next)
      }
      return h(Modal, {
        title: t('profile.modal.editBasics'), wide: true, onClose, t,
        footer: [
          h(Btn, { key: 'cancel', onClick: onClose }, t('common.cancel')),
          h(Btn, { key: 'save', type: 'submit', variant: 'primary', icon: 'check', form: 'sa-basics-form' }, t('common.save')),
        ],
      },
        h('form', { id: 'sa-basics-form', onSubmit: submit },
          BASIC_FORM_SECTIONS.map((section, sectionIndex) => h('div', { className: 'sa-form-section', key: section.titleKey },
            h('div', { className: 'sa-form-section-title' }, t(section.titleKey)),
            h('div', { className: 'sa-form-grid' }, section.fields.map((spec, index) => h(FormField, {
              key: spec.key, spec, value: values[spec.key], onChange: setField, t, autoFocus: sectionIndex === 0 && index === 0,
            }))),
          )),
        ),
      )
    }

    function Onboarding({ t, onConnect, onDemo, onManual }) {
      return h('div', { className: 'sa-onboard' },
        h('div', { className: 'sa-onboard-copy' },
          h('div', { className: 'sa-eyebrow' }, t('dash.onboarding.eyebrow')),
          h('h1', { className: 'sa-onboard-title' }, t('dash.onboarding.title')),
          h('p', { className: 'sa-onboard-desc' }, t('dash.onboarding.desc')),
          h('ul', { className: 'sa-onboard-list' },
            ['dash.onboarding.f1', 'dash.onboarding.f2', 'dash.onboarding.f3'].map((key) => h('li', { key },
              h(Icon, { name: 'check', size: 15 }), h('span', null, t(key)),
            )),
          ),
          h('div', { className: 'sa-onboard-actions' },
            h(Btn, { variant: 'primary', size: 'lg', icon: 'plug', onClick: onConnect }, t('dash.onboarding.connect')),
            h(Btn, { variant: 'secondary', size: 'lg', icon: 'sparkles', onClick: onDemo }, t('dash.onboarding.demo')),
            h(Btn, { variant: 'ghost', size: 'lg', icon: 'edit', onClick: onManual }, t('dash.onboarding.manual')),
          ),
          h('div', { className: 'sa-onboard-privacy' }, h(Icon, { name: 'shield', size: 14 }), h('span', null, t('dash.onboarding.privacy'))),
        ),
        h('div', { className: 'sa-onboard-visual' },
          h('div', { className: 'sa-flow-board' },
            h('div', { className: 'sa-flow-card-head' },
              h('div', { className: 'sa-flow-avatar' }, h(Icon, { name: 'graduation', size: 20 })),
              h('div', null,
                h('div', { className: 'sa-flow-name' }, t('app.name')),
                h('div', { className: 'sa-flow-role' }, t('app.tagline')),
              ),
              h('span', { className: 'sa-badge', style: { marginLeft: 'auto' }, 'data-source': 'demo' }, h('span', { className: 'sa-badge-dot' }), 'ORCID + OpenAlex'),
            ),
            h('div', { className: 'sa-flow-chain' },
              [['ORCID', 'connector-desc-orcid'], ['Web of Science', 'connector-desc-wos'], ['ResearchGate', 'connector-desc-rg']].map(([name]) => h('div', { className: 'sa-flow-row', key: name },
                h('span', { className: 'sa-flow-source' }, name),
                h('span', { className: 'sa-flow-desc' }, name === 'ORCID' ? 'Works · Education · Citations' : name === 'Web of Science' ? 'Search · BibTeX / RIS / CSV' : 'Profile link · Import'),
                h('span', { className: 'sa-badge' }, h(Icon, { name: 'check', size: 10 })),
              )),
            ),
            h('div', { className: 'sa-flow-chart' },
              h('div', { className: 'sa-flow-chart-top' }, h('span', null, t('dash.trend.title')), h('span', null, t('dash.trend.sub'))),
              h('svg', { className: 'sa-chart', viewBox: '0 0 480 108', role: 'img', 'aria-label': t('dash.trend.title') },
                h('line', { className: 'sa-grid-line', x1: 8, x2: 472, y1: 24, y2: 24 }),
                h('line', { className: 'sa-grid-line', x1: 8, x2: 472, y1: 62, y2: 62 }),
                h('path', { className: 'sa-trend-area', d: 'M12 88 C60 84 82 70 118 72 C158 74 170 52 210 54 C252 56 270 34 310 38 C348 42 372 20 414 22 C440 23 452 16 468 10 L468 98 L12 98 Z' }),
                h('path', { className: 'sa-trend-line', d: 'M12 88 C60 84 82 70 118 72 C158 74 170 52 210 54 C252 56 270 34 310 38 C348 42 372 20 414 22 C440 23 452 16 468 10' }),
                h('circle', { className: 'sa-trend-dot', cx: 468, cy: 10, r: 3.2 }),
              ),
            ),
            h('div', { className: 'sa-flow-mini' },
              [['Citations', 78], ['Publications', 62], ['h-index', 48]].map(([label, width]) => h('div', { className: 'sa-flow-mini-card', key: label },
                h('div', { className: 'sa-flow-mini-label' }, label),
                h('div', { className: 'sa-flow-mini-bar' }, h('i', { style: { width: `${width}%` } })),
              )),
            ),
          ),
          h('div', { className: 'sa-flow-stamp' }, h(Icon, { name: 'file', size: 12 }), '中文 CV / English CV · DOCX'),
        ),
      )
    }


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

    return module.exports
  },
})
