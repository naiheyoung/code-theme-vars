import fs from 'node:fs'
import { resolve } from 'path'

function cssToJson(css: string): Record<string, string> {
  const match = css.match(/:root {([\s\S\n]*?)}/m)

  const object = Object.fromEntries(
    match![1].split('\n').map(i => i.trim().slice(0, -1).split(': '))
  )
  return object
}

const themes: Record<string, Record<string, string>> = {}

themes.Default = cssToJson(
  fs.readFileSync(resolve(import.meta.dirname, '../base.css'), 'utf-8')
)

fs.writeFileSync(
  resolve(import.meta.dirname, '../playground/src/stores/themes.json'),
  `${JSON.stringify(themes, null, 2)}\n`,
  'utf-8'
)
