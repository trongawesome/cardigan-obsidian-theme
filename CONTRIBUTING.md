# Contributing

Found something that looks wrong? Please [open an issue](https://github.com/trongawesome/cardigan-obsidian-theme/issues) with:

- a screenshot
- your Obsidian version and system
- the options you changed in Style Settings, and the names of plugins that show up in the picture

## Changing the theme

1. Run `pnpm install` once.
2. Change the files in `src/`, or `scripts/options.ts` for the options. `theme.css` is made from them, so leave that one alone.
3. Run `pnpm build`, `pnpm types` and `pnpm test`.
4. Look at the result in light and dark mode, in the editor and in reading view.
5. Open a pull request that includes the new `theme.css`.

Two things keep the theme easy to change for others: no `!important`, and `:has()` only where nothing else works.
