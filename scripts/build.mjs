import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const read = (name) => fs.readFileSync(path.join(root, 'src', name), 'utf8')
const parts = ['locale.js', 'core.js', 'ui-base.js', 'ui-pages.js', 'ui-pages-2.js', 'ui-pages-3.js', 'ui-app.js', 'entry.js']

const head = `/* dsh-scholar-atlas client bundle — generated from src/*.js. Do not edit directly. */
window.__ModuleLoader__.load({
  id: 'dsh-scholar-atlas',
  factory(require) {
    const module = { exports: {} }
    const exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })
    const React = require('react')
`

const tail = `    return module.exports
  },
})
`

const output = head + '\n' + parts.map(read).join('\n\n') + '\n' + tail
fs.writeFileSync(path.join(root, 'client.js'), output, 'utf8')
console.log('built client.js', output.length, 'chars')
