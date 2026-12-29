/**
 * Puts theme.css together: `pnpm build [folder…]`.
 *
 * The colors, the sizes and the shapes of the dividers are those of the app it began with, kept in scripts/app: after a change there,
 * `pnpm sync` brings them here. A folder that is named gets a copy of theme.css and manifest.json, for a vault to
 * try it in.
 */
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { LINE_WIDTH, SHAPES, START } from './app/shapes'
import { mix, over, ratio, toHex, toLch } from './app/oklch'
import { palette } from './app/palette'
import { COLORS } from './app/presets'
import tokens from './app/tokens.json' with { type: 'json' }
import { ICONS } from './icons'
import { OPTIONS, yaml } from './options'
import { SCHEMES } from './schemes'

type Theme = 'light' | 'dark'
type Colors = Record<string, string>

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (path: string) => readFileSync(join(HERE, path), 'utf8')
const manifest = JSON.parse(read('manifest.json')) as { name: string; version: string }

/** In this order: a rule of a later file wins over one of the same weight. */
const FILES = readdirSync(join(HERE, 'src')).filter((it) => it.endsWith('.css')).sort()
const source = FILES.map((file) => read(`src/${file}`)).join('\n')

// Pictures

const svg = (box: string, inside: string, more = '') => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}'${more}>${inside}</svg>`
const url = (markup: string) =>
  `url("data:image/svg+xml,${markup.replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/\s+/g, ' ')}")`

/** Two decimals are enough: a hundredth of a 24th of the icon. A number that touches the one before it gets a space. */
const short = (d: string) =>
  d.replace(/-?\d*\.\d+/g, (number, at: number) => `${/[\d.]/.test(d[at - 1] ?? '') ? ' ' : ''}${Math.round(Number(number) * 100) / 100}`)

/** An icon of the Solar set as a mask: only its shape matters, so everything is black. `linear/star`, `linear/star@1.5`, or mirrored `linear/star~`. */
async function icon(name: string): Promise<string> {
  const [path, stroke = '2'] = name.replace('~', '').split('@')
  const glyph = Object.values((await import(`@solar-icons/react/${path}`)) as object)[0]
  const inside = renderToStaticMarkup(createElement(glyph)).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/currentColor/g, '#000')
    .replace(/ d="([^"]+)"/g, (_, d: string) => ` d="${short(d)}"`)
  return url(svg('0 0 24 24', name.endsWith('~') ? `<g transform='matrix(-1 0 0 1 24 0)'>${inside}</g>` : inside, ` fill='none' stroke-width='${stroke}'`))
}

const pen = (d: string, more = '') => `<path d='${d}' fill='none' stroke='#000' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'${more}/>`
const dividers = SHAPES.map(({ start, line }, i) => {
  const first = url(svg(`0 0 ${START.width} ${START.height}`, pen(start)))
  // Stretched to the width that is there, with a stroke that is not.
  const rest = url(svg(`0 0 ${LINE_WIDTH} ${START.height}`, pen(line, " vector-effect='non-scaling-stroke'"), " preserveAspectRatio='none'"))
  // The second is what there is without an option.
  return `${i === 1 ? 'body,' : ''}body.td-divider-${i + 1}{--td-divider-start:${first};--td-divider-line:${rest}}`
})
dividers.unshift(...dividers.splice(1, 1))

/** The classes of Obsidian's icons that a Solar icon stands in for, and the picture of each. See src/09-icons.css. */
const classes = (names: string) => names.split(' ').map((name) => (name.startsWith('.') ? name : `.lucide-${name}`))
const stand = Object.values(ICONS).flatMap(classes)
const twice = stand.filter((name, at) => stand.indexOf(name) !== at)
if (twice.length > 0) throw new Error(`More than one Solar icon for ${twice.join(', ')}`)
const glyphs = await Promise.all(Object.entries(ICONS).map(async ([name, names]) => `${classes(names).map((it) => `svg${it}`).join(',')}{--td-glyph:${await icon(name)}}`))

// Colors

const cssName = (key: string) => `--td-color-${key.replace(/\./g, '-')}`
const mixes = Object.entries(tokens.mix).map(([key, { of, into, share }]): [string, string] => [
  cssName(key),
  `color-mix(in srgb,var(${cssName(of)}),${into === 'transparent' ? into : `var(${cssName(into)})`} ${share}%)`,
])

/** The names that the theme uses, and those that the mixes among them are made of. */
const used = new Set([...source.matchAll(/--td-color-[\w-]+/g)].map(([name]) => name))
for (const [name, value] of mixes) if (used.has(name)) for (const [part] of value.matchAll(/--td-color-[\w-]+/g)) used.add(part)

/** What Obsidian and its plugins know an accent as: three numbers. */
function hsl(hex: string): [string, string][] {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255) as [number, number, number]
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2
  const h = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  return [['--accent-h', String(Math.round(h * 60))], ['--accent-s', `${Math.round(s * 100)}%`], ['--accent-l', `${Math.round(l * 100)}%`]]
}

/** The brand color as text on a pane: as it is, or as much darker or lighter as it takes to be read. */
function accentText(color: Colors, theme: Theme): string {
  const ground = color['bg.pane']!
  let [l, c, h] = toLch(theme === 'light' ? color['brand.solid']! : color['brand.icon']!)
  while (ratio(toHex([l, c, h]), ground) < 4.5) l += theme === 'light' ? -0.01 : 0.01
  return toHex([l, c, h])
}

const block = (selector: string, properties: [string, string][]) =>
  properties.length === 0 ? '' : `${selector}{${properties.map(([name, value]) => `${name}:${value}`).join(';')}}\n`
/** The four grounds go through the options for the background first, see 01-colors.css. */
const GROUNDS = ['bg.app', 'bg.pane', 'bg.popover', 'bg.footer']
const plain = (color: Partial<Colors>) =>
  Object.entries(color).map(([key, value]): [string, string] => [GROUNDS.includes(key) ? `--td-own-${key.slice(3)}` : cssName(key), value!])
    .filter(([name]) => used.has(name) || name.startsWith('--td-own-'))
const accent = (color: Colors, theme: Theme): [string, string][] => [
  ['--td-color-accent-text', accentText(color, theme)],
  ...hsl(color['brand.icon']!),
]

/** `text`, moved in lightness until it has `least` on `ground`. */
function readable(text: string, ground: string, least = 4.5): string {
  const [l, c, h] = toLch(text.slice(0, 7))
  const dir = toLch(ground)[0] > 0.6 ? -1 : 1
  for (let step = 0; step <= 200; step++) {
    const color = step === 0 ? text.slice(0, 7) : toHex([l + (dir * step) / 200, c, h])
    if (ratio(color, ground) >= least) return color
  }
  throw new Error(`${text} cannot be read on ${ground}`)
}
const blend = (from: string, into: string, share: number) => mix(from, into, share)

/** The app's names for the colors of a scheme. What depends on the accent comes out of the app's own rules for a preset. */
function scheme(row: string, theme: Theme): { color: Colors; named: [string, string][] } {
  const [greys, named] = row.split(' | ').map((it) => it.split(' ')) as [string[], string[]]
  const [pane, ground, line, strong, text, quiet, selection, mark, from] = greys.map((it) => (it === '-' ? '' : it)) as [string, string, string, string, string, string, string, string, string]
  const own = tokens.color[theme] as Colors
  const primary = readable(text, pane, 7)
  const secondary = readable(readable(quiet, pane), ground)
  const loud = blend(secondary, primary, 40)
  // In the sidebar also where a row is selected, with room for the tint that the app's rules lay on it.
  const strongest = readable(loud, over(`${secondary}2b`, ground), 5.5)
  const today: Colors = {
    ...own,
    'bg.app': ground, 'bg.pane': pane, 'bg.popover': theme === 'light' ? blend(pane, ground, 50) : ground, 'bg.footer': blend(pane, ground, 40),
    'bg.hover': `${secondary}17`, 'bg.selected': `${secondary}2b`,
    'text.primary': primary, 'text.secondary': secondary, 'text.muted': secondary, 'text.mutedStrong': loud, 'text.placeholder': secondary, 'text.done': secondary, 'text.faint': secondary,
    'sidebar.text': secondary, 'sidebar.textStrong': strongest,
    'border.subtle': line || `${secondary}33`, 'border.popover': line || `${secondary}40`, 'border.strong': strong || `${secondary}66`, 'border.field': strong || `${secondary}66`,
    'checkbox.border': secondary, 'guide.line': line || `${secondary}33`,
  }
  if (selection) today['bg.textSelection'] = selection
  if (mark) today['bg.highlight'] = mark
  const [red, orange, yellow, green, cyan, blue, purple, pink] = named.map((it) => (it === '-' ? '' : it)) as [string, string, string, string, string, string, string, string]
  if (red) Object.assign(today, {
    'accent.red': red, 'accent.redStrong': red, 'priority.high': red, 'priority.medium': orange, 'accent.green': green, 'accent.blue': blue, 'accent.purple': purple,
    'divider.1': green, 'divider.2': cyan, 'divider.3': purple, 'divider.4': cyan, 'divider.5': blue, 'text.alert': readable(red, pane),
  })
  else today['text.alert'] = readable(blend(own['accent.red']!, text, 10), pane)
  today['sidebar.warning'] = readable(orange || own['sidebar.warning']!, ground, 3.6)
  // The rules look for a color that also reads on a selected row. Where the grounds of a scheme are too light for that, its rows count less.
  let color: Colors | undefined
  for (const [hover, selected] of [['17', '2b'], ['0f', '1c'], ['08', '0f'], ['00', '00']] as const) {
    if (color) break
    try {
      color = palette({ id: 'scheme', label: 'scheme', from: { light: from, dark: from }, greys: 'keep' } as never, theme,
        { ...today, 'bg.hover': `${secondary}${hover}`, 'bg.selected': `${secondary}${selected}` }, {}).color as Colors
    } catch { /* the next, weaker one */ }
  }
  if (!color) throw new Error(`No palette for ${row}`)
  return { color: { ...today, ...color }, named: red ? [['--color-yellow', yellow], ['--color-pink', pink]] : [] }
}

const BRAND = /^(brand|checkbox|control|focus|selection|sidebar\.(icon|accent)|heat)/
const only = (color: Colors, brand: boolean) => Object.fromEntries(Object.entries(color).filter(([key]) => BRAND.test(key) === brand))

/** Parts of the frame that can have the colors of the other theme, or lie on the full color. */
const SIDE = [':is(.mod-primary-split,.workspace-ribbon.mod-primary,.workspace-drawer.mod-primary)']
const colors: string[] = []
const presets: string[] = []
const more: string[] = []
const pairs: { name: string; theme: Theme; color: Colors }[] = []
for (const theme of ['light', 'dark'] as const) {
  const today = tokens.color[theme] as Colors
  const page = `.theme-${theme}`
  // A dark sidebar beside light notes: what is said of the dark theme holds for it, too.
  const side = (own: string) => (theme === 'light' ? [] : SIDE.map((part) => `.theme-light.td-light-contrast${own} ${part}`))
  const ownLight = ':where(:not([class*="td-light-scheme-"]),.td-light-scheme-own)'
  const mine = `:where(:not([class*="td-${theme}-scheme-"]),.td-${theme}-scheme-own)`
  colors.push(block([page, ...side('')].join(','), [...plain(today), ...mixes.filter(([name]) => used.has(name)), ...accent(today, theme)]))
  more.push(block(page, plain(tokens.contrast[theme] as Colors)))
  pairs.push({ name: 'red', theme, color: today })
  presets.push(block([`${page}.td-color-red`, ...side('.td-color-red')].join(','), [...plain(only(today, true)), ...accent(today, theme)]))
  for (const preset of COLORS.slice(1)) {
    const { color, contrast } = palette(preset, theme, today, tokens.contrast[theme] as Partial<Colors>)
    const all = { ...today, ...color }
    colors.push(block([`${page}.td-color-${preset.id}${mine}`, ...side(`.td-color-${preset.id}${ownLight}`)].join(','), plain(only(color as Colors, false))))
    // The accent as well where only some of the colors are named. It comes after the schemes: a color that is chosen wins over theirs.
    presets.push(block([`${page}.td-color-${preset.id}`, ...side(`.td-color-${preset.id}`)].join(','), [...plain(only(color as Colors, true)), ...accent(all, theme)]))
    more.push(block(`${page}.td-color-${preset.id}`, plain(contrast)))
    pairs.push({ name: preset.id, theme, color: all })
  }
  for (const it of SCHEMES) {
    const row = it[theme]
    if (!row) continue
    const { color, named } = scheme(row, theme)
    colors.push(block([`${page}.td-${theme}-scheme-${it.id}`, ...side(`.td-light-scheme-${it.id}`)].join(','), [...plain(color), ...named, ...accent(color, theme)]))
    pairs.push({ name: `${it.name} (scheme)`, theme, color })
  }
}

/**
 * Obsidian's variables get their value on the body, from the colors that are there. A part of the frame with other colors needs
 * them once more. These are all that depend on a color; sizes are left out, so that an option for one still counts there.
 */
function again(): string {
  const rule = read('src/02-variables.css').match(/\.theme-light,\n\.theme-dark \{([\s\S]*?)\n\}/)![1]!.replace(/\/\*[\s\S]*?\*\//g, '')
  const own = [...rule.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]): [string, string] => [name!, value!])
  const depends = new Set<string>()
  for (let before = -1; before !== depends.size; ) {
    before = depends.size
    for (const [name, value] of own) if (/--td-(color|ground)/.test(value) || [...value.matchAll(/var\((--[\w-]+)/g)].some(([, it]) => depends.has(it!))) depends.add(name)
  }
  const SIDEBAR = /^--(td-|background-|text-|interactive-|icon-|input-|dropdown-|checkbox-|tab-|nav-|collapse-|indentation-|vault-|ribbon-|titlebar-|tag-|pill-|color-|link-|toggle-|search-|sidebar-|status-)/
  return own.filter(([name]) => depends.has(name) && SIDEBAR.test(name)).map(([name, value]) => `${name}:${value.replace(/\s+/g, ' ')}`).join(';')
}

// All of it

/** Variables that Obsidian's own rules read, so that there is none needed here. */
const NATIVE = new Set(read('scripts/native.txt').split(/\s+/))

const PARTS: Record<string, () => string> = {
  settings: () => `/* @settings\n${yaml(manifest.name, manifest.version)}\n*/`,
  font: () => readFileSync(join(HERE, 'fonts/nunito.woff2')).toString('base64'),
  colors: () => colors.join(''),
  presets: () => presets.join(''),
  again,
  contrast: () => more.join(''),
  dividers: () => dividers.join('\n'),
  icons: () => stand.join(','),
  glyphs: () => glyphs.join('\n'),
  version: () => manifest.version,
}

const pictures = new Map<string, string>()
for (const [, name] of source.matchAll(/icon\(([\w/@.-]+)\)/g)) if (!pictures.has(name!)) pictures.set(name!, await icon(name!))

/** The box of a task with one of these marks: the editor names the mark on the box itself, reading view on its row. */
const task = (marks: string) => {
  const any = marks.split(' ').map((mark) => `[data-task="${mark.replace('"', '\\"')}"]`)
  return `:is(input:is(${any}),li:is(${any})>input,li:is(${any})>p>input):checked`
}

const css = source
  .replace(/^task\((.+?)\)(::after)? \{/gm, (_, marks: string, part = '') => `${task(marks)}${part} {`)
  .replace(/icon\(([\w/@.-]+)\)/g, (_, name: string) => pictures.get(name)!)
  .replace(/\/\*! (\w+) \*\//g, (whole, part: string) => PARTS[part]?.() ?? whole)
  .replace(/@@(\w+)@@/g, (_, part: string) => PARTS[part]!())
  .replace(/\n{3,}/g, '\n\n')

const unknown = [...new Set([...css.matchAll(/var\((--td-[\w-]+)/g)].map(([, name]) => name!))].filter((name) => !css.includes(`${name}:`) && !css.includes(`id: ${name.slice(2)}\n`) && !css.includes(`(${name},`))
if (unknown.length > 0) throw new Error(`Used and never set: ${unknown.join(', ')}`)
if (/url\((?!"?data:)/.test(css)) throw new Error('A theme may not load anything from outside')

writeFileSync(join(HERE, 'theme.css'), css)
console.log(`theme.css  ${(css.length / 1024).toFixed(0)} KB  ${manifest.name} ${manifest.version}`)
for (const folder of process.argv.slice(2)) {
  mkdirSync(folder, { recursive: true })
  for (const file of ['theme.css', 'manifest.json']) copyFileSync(join(HERE, file), join(folder, file))
  console.log(`copied to ${folder}`)
}

// A look at what people read: every pair at 4.5 or more, in every color and every scheme.
const low: string[] = []
for (const { name, theme, color } of pairs) {
  const see = (what: string, text: string, ground: string) => { const n = ratio(over(text, ground), ground); if (n < 4.5) low.push(`${theme} ${name} ${what} ${n.toFixed(2)}`) }
  see('text on pane', color['text.primary']!, color['bg.pane']!)
  see('accent text on pane', accentText(color, theme), color['bg.pane']!)
  see('label on solid', color['brand.label']!, color['brand.solid']!)
  see('secondary on pane', color['text.secondary']!, color['bg.pane']!)
  see('quiet text on popover', blend(color['text.secondary']!, color['text.primary']!, 25), color['bg.popover']!)
  see('muted on pane', blend(color['text.secondary']!, color['text.primary']!, 10), color['bg.pane']!)
  see('sidebar text on ground', color['sidebar.text']!, color['bg.app']!)
}
console.log(low.length > 0 ? `below 4.5:\n  ${low.join('\n  ')}` : `${pairs.length} palettes, all text at 4.5 or more`)

// Every option does something: its classes and its variables are in the rules.
const rules = css.replace(/\/\*[\s\S]*?\*\//g, '')
const idle = OPTIONS.flatMap((it) =>
  it.kind === 'heading' ? [] : it.kind === 'toggle' ? (new RegExp(`\\.${it.id}(?![\\w-])`).test(rules) ? [] : [it.id])
  : it.kind === 'select' ? it.options.slice(1).filter(([value]) => !new RegExp(`\\.${value}(?![\\w-])`).test(rules)).map(([value]) => value)
  : NATIVE.has(it.id) || rules.includes(`var(--${it.id}`) ? [] : [`--${it.id}`])
if (idle.length > 0) console.log(`options without a rule:\n  ${idle.join('\n  ')}`)
