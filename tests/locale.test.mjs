import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
let captured = null
globalThis.window = { __ModuleLoader__: { load(def) { captured = def } } }
await import(pathToFileURL(path.join(root, 'client.js')).href)
const stubReact = { createElement() {}, useState() {}, useEffect() {}, useMemo() {}, useRef() {}, useCallback() {} }
const mod = captured.factory((name) => stubReact)
const messages = mod.__test.MESSAGES
const source = ['locale.js', 'core.js', 'ui-base.js', 'ui-pages.js', 'ui-pages-2.js', 'ui-pages-3.js', 'ui-app.js', 'entry.js']
  .map((name) => fs.readFileSync(path.join(root, 'src', name), 'utf8')).join('\n')

const candidates = new Set()
const prefix = '(?:app|nav|common|dash|metric|profile|works|ach|conn|import|resume|print)'
const re = new RegExp(`'(${prefix}\\.[A-Za-z0-9_.-]+)'`, 'g')
for (const match of source.matchAll(re)) {
  const key = match[1]
  if (key.endsWith('.')) continue
  candidates.add(key)
}
const missing = [...candidates].filter((key) => !Object.prototype.hasOwnProperty.call(messages, key)).sort()
const unused = Object.keys(messages).filter((key) => !source.includes(`'${key}'`)).sort()
console.log('candidate locale keys:', candidates.size)
if (missing.length) console.log('MISSING:', missing)
if (unused.length) console.log('UNUSED:', unused)
assert.deepEqual(missing, [], 'all referenced locale keys exist')

const emptyValues = Object.entries(messages).filter(([key, pair]) => !pair[0] || !pair[1])
assert.deepEqual(emptyValues, [], 'no empty translations')
const placeholders = new Set()
for (const [, pair] of Object.entries(messages)) {
  for (const value of pair) for (const match of String(value).matchAll(/\{([a-zA-Z0-9_]+)\}/g)) placeholders.add(match[1])
}
const sourceMissingPlaceholders = [...placeholders].filter((name) => !source.includes(name))
assert.deepEqual(sourceMissingPlaceholders, [], 'all placeholder names are used')
console.log('locale tests passed')
