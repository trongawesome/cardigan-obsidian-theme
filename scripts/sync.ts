/**
 * Takes the colors, the sizes and the shapes that the theme shares with the app it began with, from the app's sources into
 * scripts/app: `pnpm sync [folder of the app]`. Only needed when they changed there.
 */
import { copyFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const app = resolve(process.argv[2] ?? join(HERE, '../../tododian'))
const design = join(app, 'src/design')
for (const file of ['components/Divider/shapes.ts', 'tokens/oklch.ts', 'tokens/palette.ts', 'tokens/presets.ts'])
  copyFileSync(join(design, file), join(HERE, 'app', file.split('/').at(-1)!))
const { tokens } = (await import(pathToFileURL(join(design, 'tokens/tokens.ts')).href)) as { tokens: Record<string, unknown> }
const { color, contrast, mix } = tokens
writeFileSync(join(HERE, 'app/tokens.json'), JSON.stringify({ color, contrast, mix }, null, 2) + '\n')
console.log(`scripts/app is as in ${app}`)
