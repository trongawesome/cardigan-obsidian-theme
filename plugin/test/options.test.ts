import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { OPTIONS } from '../../scripts/options'
import { look, next, start } from '../src/look'

const css = readFileSync(join(import.meta.dirname, '../../theme.css'), 'utf8')

test('nothing chosen puts nothing on the page', () => {
  assert.deepEqual(look({}), { classes: [], css: '' })
  assert.deepEqual(look(Object.fromEntries(OPTIONS.map((it) => [it.id, start(it)]))), { classes: [], css: '' })
})

test('each kind of option', () => {
  const { classes, css } = look({ 'row-hover': true, 'td-light': 'td-light-white', 'h1-size': 2, 'h1-font': 'Georgia', 'h1-variant': 'small-caps', 'h1-color@dark': '#ff8800' })
  assert.deepEqual(classes, ['row-hover', 'td-light-white'])
  assert.equal(css, 'body.td-options{--h1-size:2em;--h1-font:Georgia;--h1-variant:small-caps}body.theme-dark.td-options{--h1-color:#ff8800}')
})

test('what is unknown or not valid is left out', () => {
  assert.deepEqual(look({ gone: true, 'td-light': 'td-light-gone', 'h1-color@light': 'red;}', 'h1-color': '#ffffff', 'h1-size': Number.NaN }), { classes: [], css: '' })
  assert.equal(look({ 'h1-font': 'A; } body { display: none' }).css, 'body.td-options{--h1-font:A  body  display: none}')
})

test('going through the values comes back to the first', () => {
  const saved: Record<string, string> = {}; const seen: string[] = []
  do { saved['table-width'] = next('table-width', saved); seen.push(saved['table-width']) } while (seen.length < 9 && saved['table-width'] !== 'table-default-width')
  assert.deepEqual(seen, ['table-wide', 'table-max', 'table-100', 'table-default-width'])
})

test('every id is there once', () => {
  const ids = [...css.match(/@settings([\s\S]*?)\*\//)![1]!.matchAll(/^\s*(?:- )?id: (\S+)$/gm)].map((it) => it[1]!)
  assert.ok(ids.length > 300)
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [])
})

test('the colors of Minimal Theme Settings stay with Minimal', () => {
  assert.deepEqual(css.match(/\.minimal-(?:light|dark|[a-z-]+-(?:light|dark))[\w-]*/g) ?? [], [])
})

test('every option of a class is in the theme', () => {
  for (const option of OPTIONS) {
    if (option.kind === 'toggle') assert.ok(css.includes(`.${option.id}`), option.id)
    if (option.kind === 'select') for (const [value] of option.options.slice(1)) assert.ok(css.includes(`.${value}`), value)
  }
})

/** The finished plugin, with something in the place of Obsidian. */
async function run(stored: unknown = null) {
  const body = new Set(['theme-light']); const sheets: { id: string; textContent: string; remove(): void }[] = []; const config: Record<string, unknown> = { baseFontSize: 16 }
  const commands = new Map<string, () => void>(); const log: string[] = []; const names: string[] = []; let data = stored; let failed: unknown
  const setting = (): any => new Proxy({}, { get: (_, key: string) => (arg: any) => {
    if (key === 'setName') names.push(arg)
    if (typeof arg === 'function' && key.startsWith('add')) { const part: any = new Proxy({}, { get: (_, key: string) => (value: any) => { if (key === 'setValue' && value === undefined) failed = 'no value'; return part } }); arg(part) }
    return setting()
  } })
  class Setting { constructor() { return setting() } }
  class Plugin { constructor(public app: any) {} loadData = async () => data; saveData = async (it: unknown) => { data = structuredClone(it) }
    addSettingTab = (it: any) => { (this as any).tab = it }; addCommand = (it: any) => { assert.ok(!commands.has(it.id), it.id); commands.set(it.id, it.callback) } }
  class PluginSettingTab { containerEl: any = element(); constructor(public app: any) {} }
  function element(): any { return { querySelectorAll: () => [], empty() {}, createEl: () => element() } }
  const app = { workspace: { trigger: (it: string) => log.push(it) }, updateFontSize: () => log.push('font'), changeTheme: (it: string) => { body.delete('theme-light'); body.delete('theme-dark'); body.add(it === 'obsidian' ? 'theme-dark' : 'theme-light') },
    vault: { getConfig: (key: string) => config[key], setConfig: (key: string, value: unknown) => { config[key] = value } } }
  const document = { body: { classList: { add: (...it: string[]) => it.forEach((x) => body.add(x)), remove: (...it: string[]) => it.forEach((x) => body.delete(x)), contains: (x: string) => body.has(x) } },
    head: { append: (it: any) => sheets.push(it) }, createElement: () => { const it = { id: '', textContent: '', remove() { sheets.splice(sheets.indexOf(it), 1) } }; return it } }
  const module = { exports: {} as any }
  new Function('module', 'exports', 'require', 'document', readFileSync(join(import.meta.dirname, '../main.js'), 'utf8'))(module, module.exports, (it: string) => { assert.equal(it, 'obsidian'); return { Plugin, PluginSettingTab, Setting, Notice: class { constructor(it: string) { log.push(`notice ${it}`) } } } }, document)
  const plugin = new module.exports.default(app); await plugin.onload()
  const press = async (id: string) => { assert.ok(commands.has(id), id); commands.get(id)!(); await new Promise((r) => setTimeout(r, 0)) }
  return { plugin, body, sheets, commands, press, config, log, names, saved: () => data, failed: () => failed }
}

test('the plugin puts back what was saved, and takes all of it away again', async () => {
  const it = await run({ 'td-dark': 'td-dark-black', 'h1-size': 3 })
  assert.deepEqual([...it.body], ['theme-light', 'td-options', 'td-dark-black'])
  assert.match(it.sheets[0]!.textContent, /--h1-size:3em/)
  it.plugin.onunload()
  assert.deepEqual([...it.body], ['theme-light']); assert.equal(it.sheets.length, 0)
})

test('its commands', async () => {
  const it = await run()
  await it.press('use-td-dark-scheme-nord'); assert.ok(it.body.has('td-dark-scheme-nord') && it.body.has('theme-dark'))
  await it.press('use-td-dark-scheme-flexoki'); assert.ok(it.body.has('td-dark-scheme-flexoki') && !it.body.has('td-dark-scheme-nord'))
  await it.press('use-td-dark-scheme-own'); assert.deepEqual(it.saved(), {})
  await it.press('switch-theme'); assert.ok(it.body.has('theme-light'))
  await it.press('next-table-width'); assert.ok(it.body.has('table-wide')); assert.ok(it.log.includes('notice Wide'))
  await it.press('toggle-td-frame-lines'); assert.ok(it.body.has('td-frame-lines')); await it.press('toggle-td-frame-lines'); assert.ok(!it.body.has('td-frame-lines'))
  await it.press('toggle-img-grid'); assert.deepEqual(it.saved(), { 'table-width': 'table-wide', 'img-grid': true })
  await it.press('text-larger'); assert.equal(it.config.baseFontSize, 17); assert.ok(it.log.includes('font'))
})

test('its settings have a row for every option', async () => {
  const it = await run(); it.plugin.tab.display()
  for (const option of OPTIONS) if (!(option.kind === 'heading' && option.level === 1)) assert.ok(it.names.includes(option.title), option.title)
  assert.equal(it.failed(), undefined)
})
