/** From what is saved to what is put on the page. Nothing in here knows Obsidian, so that it can be tested without it. */
import { OPTIONS, type Option } from '../../scripts/options'

/** Only what differs from the look of the theme by itself. A color has an entry for each theme: `h1-color@light`. */
export type Saved = Record<string, string | number | boolean>

export const byId = new Map(OPTIONS.map((option) => [option.id, option]))

/** The value of an option as long as nothing is chosen. */
export function start(option: Option): string | number | boolean {
  switch (option.kind) {
    case 'toggle': return false
    case 'select': case 'choice': return option.options[0]![0]
    case 'slider': case 'text': return option.start
    default: return ''
  }
}

const COLOR = /^#[0-9a-f]{3,8}$/i
/** What a person types goes into a style sheet: it must not be able to end the rule that it is in. */
const clean = (value: string) => value.replace(/[{};<>\\]|\/\*|\*\//g, '').trim()

export function look(saved: Saved): { classes: string[]; css: string } {
  const classes: string[] = []
  const all: string[] = []
  const only = { light: [] as string[], dark: [] as string[] }
  for (const [key, value] of Object.entries(saved)) {
    const [id, theme] = key.split('@') as [string, 'light' | 'dark' | undefined]
    const option = byId.get(id)
    if (!option || value === start(option)) continue
    if (option.kind === 'toggle' && value === true) classes.push(id)
    if (option.kind === 'select' && option.options.some(([it]) => it === value)) classes.push(String(value))
    if (option.kind === 'choice' && option.options.some(([it]) => it === value)) all.push(`--${id}:${value}`)
    if (option.kind === 'slider' && Number.isFinite(value)) all.push(`--${id}:${value}${option.unit ?? ''}`)
    if (option.kind === 'text' && clean(String(value))) all.push(`--${id}:${clean(String(value))}`)
    if (option.kind === 'color' && (theme === 'light' || theme === 'dark') && COLOR.test(String(value))) only[theme].push(`--${id}:${value}`)
  }
  const rule = (selector: string, lines: string[]) => (lines.length ? `${selector}{${lines.join(';')}}` : '')
  return {
    classes,
    css: rule('body.td-options', all) + rule('body.theme-light.td-options', only.light) + rule('body.theme-dark.td-options', only.dark),
  }
}

/** The value after this one, and the first one again after the last. */
export function next(id: string, saved: Saved): string {
  const option = byId.get(id)
  if (option?.kind !== 'select') throw new Error(`${id} has no values to go through`)
  const values = option.options.map(([value]) => value)
  return values[(values.indexOf(String(saved[id] ?? values[0])) + 1) % values.length]!
}
