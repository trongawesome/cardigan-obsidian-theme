// Colors as `#rrggbb` or `#rrggbbaa`, and the two measures the palettes are made by: WCAG contrast and OKLCH, in which a
// change of lightness alone keeps a color what it is.

export type Lch = [lightness: number, chroma: number, hue: number]

const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const gamma = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055)
const channels = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
const toHexOf = (rgb: number[]) => '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('')


export function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map(linear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** The contrast of two opaque colors, as WCAG has it: 1 to 21. */
export function ratio(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

/** `color`, with its alpha if it has one, painted on the opaque `ground`. */
export function over(color: string, ground: string): string {
  const alpha = color.length === 9 ? parseInt(color.slice(7), 16) / 255 : 1
  const under = channels(ground)
  return toHexOf(channels(color).map((c, i) => c * alpha + under[i] * (1 - alpha)))
}

/** As `color-mix(in srgb, of, into share%)`. */
export function mix(of: string, into: string, share: number): string {
  const other = channels(into)
  return toHexOf(channels(of).map((c, i) => c * (1 - share / 100) + (other[i] * share) / 100))
}

/** By Björn Ottosson's matrices for OKLab, as `toLinear` back. */
export function toLch(hex: string): Lch {
  const [r, g, b] = channels(hex).map(linear)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(x, y), ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360]
}

function toLinear([L, C, H]: Lch): number[] {
  const x = C * Math.cos((H * Math.PI) / 180)
  const y = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * x + 0.2158037573 * y) ** 3
  const m = (L - 0.1055613458 * x - 0.0638541728 * y) ** 3
  const s = (L - 0.0894841775 * x - 1.291485548 * y) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}

/** A chroma that sRGB does not have at this lightness and hue is lowered to the most it has. */
export function toHex([L, C, H]: Lch): string {
  const fits = (chroma: number) => toLinear([L, chroma, H]).every((c) => c >= -1e-4 && c <= 1.0001)
  let [low, high] = [fits(C) ? C : 0, C]
  for (let i = 0; i < 18 && low < high; i++) {
    const half = (low + high) / 2
    if (fits(half)) low = half
    else high = half
  }
  return toHexOf(toLinear([L, low, H]).map((c) => gamma(Math.max(0, c))))
}
