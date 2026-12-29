// The colors a person can choose for the app. `palette.ts` makes the palettes of each from the one or two given here.

export type ColorId = 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'blue' | 'violet' | 'pink' | 'graphite'

export interface Preset {
  id: ColorId
  label: string
  /** What the palettes start from, and the color of the swatch. */
  from: { light: string; dark: string }
  /** Whether the greys take the hue of the preset, or stay those of Red. */
  greys: 'follow' | 'keep'
}

const preset = (id: ColorId, label: string, from: string): Preset => ({ id, label, from: { light: from, dark: from }, greys: 'follow' })

/** In the order they are shown. The first is the default, whose palettes are those of `tokens.ts`. */
export const COLORS: readonly Preset[] = [
  preset('red', 'Red', '#f84f39'),
  preset('orange', 'Orange', '#f07b1a'),
  preset('yellow', 'Yellow', '#f2c200'),
  preset('green', 'Green', '#2f9e62'),
  preset('teal', 'Teal', '#119da4'),
  preset('blue', 'Blue', '#2f7de1'),
  preset('violet', 'Violet', '#7a6cf0'),
  preset('pink', 'Pink', '#e0528f'),
  // One for each theme: with a grey between them a finished task looked cancelled, and the first days of the heatmap empty.
  { id: 'graphite', label: 'Graphite', from: { light: '#2f2e42', dark: '#d6d5e4' }, greys: 'keep' },
]
