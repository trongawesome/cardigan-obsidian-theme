// Makes the palettes of a preset from its one color, for `pnpm tokens`: it keeps the hue, and moves the lightness only as far
// as the contrast asks. What it aims at is in docs/superpowers/specs/2026-12-25-brand-color-and-font-design.md. A preset whose
// result the eye does not like can be given a value by hand where `css.ts` calls this.

import { luminance, mix, over, ratio, toHex, toLch } from './oklch'
import type { Preset } from './presets'

export type Colors = Record<string, string>
type Theme = 'light' | 'dark'
type Ground = [color: string, least: number]
const WHITE = '#f7f7ff'
const INK = '#181824'
const GROUNDS = ['bg.app', 'bg.pane', 'bg.popover', 'bg.footer']
const TINTED = [...GROUNDS, 'bg.hover', 'bg.selected', 'bg.textSelection', 'text.primary', 'text.secondary', 'text.placeholder', 'text.done', 'text.faint',
  'border.field', 'border.subtle', 'border.strong', 'border.popover', 'sidebar.text', 'sidebar.textStrong', 'checkbox.border', 'guide.line', 'heat.0']
const WORDS = ['text.primary', 'text.secondary', 'text.placeholder', 'text.done', 'sidebar.text', 'sidebar.textStrong']

/** `from`, moved in lightness alone (`dir`: 1 lighter, -1 darker) until it has its least against every ground. */
function reach(from: string, grounds: Ground[], dir: 1 | -1): string {
  const [L, C, H] = toLch(from)
  for (let step = 0; step <= 400; step++) {
    const color = step === 0 ? from : toHex([L + (dir * step) / 400, C, H])
    if (grounds.every(([ground, least]) => ratio(color, ground) >= least)) return color
  }
  throw new Error(`No lightness of ${from} has enough contrast`)
}

/**
 * What a preset changes in the colors of `theme`, and in those of more contrast. `today` and `todayMore` are the ones of Red:
 * what is as quiet, or as loud, as it is there stays so.
 */
export function palette(preset: Preset, theme: Theme, today: Colors, todayMore: Partial<Colors>): { color: Colors; contrast: Colors } {
  const dark = theme === 'dark'
  const away = dark ? 1 : -1 // from the grounds
  const from = preset.from[theme]
  const hue = toLch(from)[2]
  // In dark the greys of a hue far from today's violet would look dyed with all of its chroma.
  const share = dark && Math.abs(((hue - 285 + 540) % 360) - 180) > 30 ? 0.65 : 1
  const tint = (color: string) => {
    if (preset.greys === 'keep') return color
    const [L, C] = toLch(color.slice(0, 7))
    return toHex([L, C * share, hue]) + color.slice(7)
  }
  const c: Colors = { ...today }
  for (const key of TINTED) c[key] = tint(today[key])
  // The reds, the tags and the warnings stay, so what they lie on is never nearer to them than today's.
  if (preset.greys === 'follow')
    for (const key of GROUNDS) {
      let [L, C, H] = toLch(c[key])
      while (dark ? luminance(c[key]) > luminance(today[key]) : luminance(c[key]) < luminance(today[key])) c[key] = toHex([(L -= away * 0.0005), C, H])
    }
  for (const key of WORDS) {
    const ground = key.startsWith('sidebar') ? 'bg.app' : 'bg.pane'
    c[key] = reach(c[key], [[c[ground], ratio(today[key], today[ground])]], away)
  }
  /** A ground bare, hovered and selected, each with 3:1 or what today's mark has there. */
  const rows = (key: string, mark: string): Ground[] =>
    ['', 'bg.hover', 'bg.selected'].map((tint) => {
      const at = (of: Colors) => (tint ? over(of[tint], of[key]) : of[key])
      return [at(c), Math.min(3, ratio(mark, at(today)))]
    })
  const pane: Ground = [c['bg.pane'], 3]
  const app: Ground = [c['bg.app'], 3]
  const start = reach(from, [pane], away)
  const icon = reach(start, [...rows('bg.pane', today['brand.icon']), ...rows('bg.popover', today['brand.icon'])], away)
  // The ring and the drop line are on rows more than anywhere: 3:1 there too, as Red's purple has.
  const line = reach(icon, ['bg.pane', 'bg.app', 'bg.popover'].flatMap((key) => rows(key, today['brand.line'])), away)

  /** A fill with its label: white, or dark where white would move the fill much further. */
  const filled = (least: number, held = (_: string) => true): [fill: string, label: string] => {
    const L = toLch(start)[0]
    let white = reach(start, [[WHITE, least]], -1)
    while (!held(white)) white = toHex([toLch(white)[0] - 0.0025, toLch(white)[1], toLch(white)[2]])
    const ink = reach(start, [[INK, least]], 1)
    const stands = (fill: string) => ratio(fill, pane[0]) >= 3
    const moved = (fill: string) => Math.abs(toLch(fill)[0] - L)
    return stands(white) && (!stands(ink) || moved(white) <= moved(ink) + 0.1) ? [white, WHITE] : [ink, INK]
  }
  // The tick is seen while the box is held down (14% of the text), at 3:1 or as well as today's.
  const held = (fill: string, text: string) => ratio(WHITE, mix(fill, text, 14))
  const [box, mark] = filled(3, (fill) => held(fill, c['text.primary']) >= Math.min(3, held(today['checkbox.fillDone'], today['text.primary'])))
  const [solid, label] = filled(4.5)

  /** What a button mixes in under the pointer (20%) and held (32%): darker as today, lighter where that would hide the label or not be seen. */
  const state = (fill: string, text: string) => {
    const darker = c[dark ? 'bg.app' : 'text.primary']
    const reads = (into: string) => [20, 32].every((share) => ratio(text, mix(fill, into, share)) >= 4.5)
    const shows = Math.abs(toLch(mix(fill, darker, 20))[0] - toLch(fill)[0]) >= 0.02
    return reads(darker) && (shows || !reads(WHITE)) ? darker : WHITE
  }
  // The ground a task is dragged over: a count and the warning are still read on it.
  let wash = reach(icon, [pane, app], away)
  const reads = () => {
    const ground = mix(wash, c['bg.app'], 84)
    return ratio(c['sidebar.textStrong'], over(c['bg.selected'], ground)) >= 4.5 && ratio(c['sidebar.warning'], ground) >= 3
  }
  while (!reads()) wash = toHex([toLch(wash)[0] - away * 0.005, toLch(wash)[1], toLch(wash)[2]])

  const folder: Ground[] = ['#00000000', c['bg.hover'], c['bg.selected']].map((tint) => [over(tint, c['bg.app']), 4.5])
  Object.assign(c, {
    'brand.icon': icon, 'selection.bar': icon, 'sidebar.icon': reach(icon, [app, ...rows('bg.app', today['sidebar.icon'])], away),
    'brand.solid': solid, 'brand.label': label, 'brand.state': state(solid, label), 'brand.fill': icon + (dark ? '35' : '33'),
    'checkbox.fillDone': box, 'checkbox.mark': mark, 'control.on': box, 'control.knobOn': mark,
    'brand.line': line, 'focus.ring': line, 'brand.wash': wash, 'sidebar.accent': reach(icon, folder, away),
    'heat.1': icon + '40', 'heat.2': icon + '73', 'heat.3': icon + 'b3', 'heat.4': icon,
  })

  const tints = ['#00000000', c['bg.hover'], c['bg.selected']]
  const everywhere = [...GROUNDS.flatMap((key) => tints.map((tint) => over(tint, c[key]))), ...tints.map((tint) => over(c['bg.selected'], over(tint, c['bg.app'])))]
  const onAll = (least: number) => everywhere.map((ground): Ground => [ground, least])
  const strong = reach(from, onAll(7), away)
  const text = dark ? INK : WHITE
  const contrast: Colors = {}
  for (const key of Object.keys(todayMore).filter((key) => TINTED.includes(key) || key === 'border.contrast'))
    contrast[key] = key === 'bg.textSelection' ? tint(todayMore[key]!) : reach(tint(todayMore[key]!), onAll(WORDS.includes(key) ? 7 : 3), away)
  for (const key of ['brand.icon', 'sidebar.icon', 'sidebar.accent', 'brand.solid', 'brand.line', 'brand.wash', 'focus.ring', 'selection.bar', 'checkbox.fillDone', 'control.on']) contrast[key] = strong
  for (const key of ['brand.label', 'checkbox.mark', 'control.knobOn']) contrast[key] = text
  contrast['brand.state'] = state(strong, text)
  return { color: Object.fromEntries(Object.entries(c).filter(([key, value]) => value !== today[key])), contrast }
}
