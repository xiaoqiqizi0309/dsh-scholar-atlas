/*
 * Build market/index.json (DSH plugin market index format 1).
 *
 * Usage:
 *   node scripts/market-index.mjs
 *   GIT_COMMIT=<40-hex sha> PUBLISH_TIMESTAMP=<unix seconds> node scripts/market-index.mjs
 *
 * The Git source is pinned to a full commit SHA for reproducible installs.
 * Commit the code first, then run this script and commit market/index.json.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

function repositoryUrl() {
  const raw = pkg.repository && (pkg.repository.url || pkg.repository)
  if (!raw || typeof raw !== 'string' || /REPLACE|example\.com/i.test(raw)) {
    throw new Error('package.json repository.url must point at the public GitHub repository')
  }
  let url = raw.replace(/^git\+/, '').replace(/\.git$/, '')
  const ssh = /^git@([^:]+):(.+)$/.exec(url)
  if (ssh) url = `https://${ssh[1]}/${ssh[2]}`
  if (!/^https:\/\/github\.com\/[^/]+\/[^/]+$/i.test(url)) {
    throw new Error(`repository.url must look like https://github.com/<owner>/<repo>, got ${raw}`)
  }
  return url
}

function currentCommit() {
  if (process.env.GIT_COMMIT) return process.env.GIT_COMMIT.trim()
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim()
  } catch {
    throw new Error('No Git commit found. Commit the code first, or set GIT_COMMIT to a 40-hex commit SHA.')
  }
}

const repoUrl = repositoryUrl()
const commit = currentCommit()
if (!/^[0-9a-f]{40}$/.test(commit)) {
  throw new Error(`GIT_COMMIT must be a full 40-character lowercase commit SHA, got ${commit}`)
}
const publishTimestamp = Number(process.env.PUBLISH_TIMESTAMP || Math.floor(Date.now() / 1000))
if (!Number.isInteger(publishTimestamp) || publishTimestamp < 0) {
  throw new Error('PUBLISH_TIMESTAMP must be a Unix timestamp in seconds')
}
const dshRange = (pkg.engines && pkg.engines.dsh) || '>=0.2.2-rc.1 <0.3.0'

const index = {
  format: 1,
  title: {
    en: 'Scholar Atlas — academic profile & bilingual CV studio',
    zh: '学术画像 — 可视化学术档案与中英文简历工坊',
  },
  description: {
    en: 'Build a visual academic profile from ORCID, OpenAlex, Web of Science, and imported records, then export a Chinese or English CV as DOCX.',
    zh: '连接 ORCID、OpenAlex、Web of Science 与导入数据，生成可视化学术画像，并一键导出中文或英文 DOCX 简历。',
  },
  metadata: {
    categories: {
      academic: {
        title: { en: 'Academic profiles', zh: '学术画像' },
      },
    },
    labels: {},
  },
  plugins: [
    {
      name: pkg.name,
      title: { en: 'Scholar Atlas', zh: '学术画像' },
      description: {
        en: 'A visual academic profile platform with education, appointments, publications, citation metrics, ORCID / Web of Science connectors, and one-click Chinese or English CV export.',
        zh: '学术画像平台：教育经历、任职、研究成果、引用指标、ORCID / Web of Science 数据接入，以及一键生成中文或英文简历。',
      },
      icon: 'icon.svg',
      author: typeof pkg.author === 'string' ? pkg.author : (pkg.author && pkg.author.name) || undefined,
      homepage: repoUrl,
      repository: { url: repoUrl },
      metadata: {
        category: 'academic',
        keywords: [
          'academic-profile', 'orcid', 'openalex', 'web-of-science', 'researchgate',
          'citations', 'h-index', 'cv', 'resume', 'docx', '学术画像', '简历',
        ],
        labels: [],
      },
      versions: [
        {
          version: pkg.version,
          publishTimestamp,
          source: { type: 'git', url: repoUrl, commit },
          engines: { dsh: dshRange },
        },
      ],
    },
  ],
}

const marketDir = path.join(root, 'market')
fs.mkdirSync(marketDir, { recursive: true })
fs.copyFileSync(path.join(root, 'icon.svg'), path.join(marketDir, 'icon.svg'))
fs.writeFileSync(path.join(marketDir, 'index.json'), JSON.stringify(index, null, 2) + '\n', 'utf8')
console.log(`wrote market/index.json for ${pkg.name}@${pkg.version}`)
console.log('commit', commit)
console.log('index URL (raw): ' + repoUrl.replace('https://github.com/', 'https://raw.githubusercontent.com/') + '/main/market/index.json')
console.log('index URL (jsDelivr): ' + repoUrl.replace('https://github.com/', 'https://cdn.jsdelivr.net/gh/') + '@main/market/index.json')
