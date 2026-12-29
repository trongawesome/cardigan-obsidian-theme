![Cardigan on a laptop: a row of notes as dark cards](screenshots/hero.png)

# Cardigan

A calm theme for [Obsidian](https://obsidian.md), light and dark: notes on rounded cards, a rounded font, clear
checkboxes, and quiet menus and sidebars.

![Two notes side by side in light mode](screenshots/light.png)
![Two notes side by side in dark mode](screenshots/dark.png)

- 14 light and 15 dark color schemes, 9 accent colors
- Lists on one grid: checkbox, bullet and guide line share one middle
- Stacked tabs as separate cards
- Solar icons in place of Obsidian's own, with a switch to go back
- Made for phone and tablet too
- The options and helper classes known from the Minimal theme, so notes written for it keep their look

![Three notes side by side as cards](screenshots/stacked.png)
![Many open notes as a row of cards](screenshots/many-cards.png)
![Six of the color schemes](screenshots/schemes.png)

<img src="screenshots/phone-light.png" width="280" alt="A note on a phone in light mode"> <img src="screenshots/phone-dark.png" width="280" alt="The same note on a phone in dark mode">

The pictures of my own notes show fonts I chose myself. Out of the box the theme uses SF Pro Rounded if it is installed, and
otherwise Nunito, which is built in.

Free and open source. It works offline and loads nothing from the internet. Needs Obsidian 1.16 or later.

## Install

1. In Obsidian, open Settings → Appearance and select **Manage** beside Themes.
2. Search for **Cardigan**, then select **Install and use**.

By hand: put `manifest.json` and `theme.css` from the
[latest release](https://github.com/trongawesome/cardigan-obsidian-theme/releases/latest) into
`<vault>/.obsidian/themes/Cardigan/`.

To change the options, install the community plugin [Style Settings](https://github.com/community-archive/obsidian-style-settings)
and open Settings → Style Settings → Cardigan. Without it the theme has its standard look.

The color schemes on the page of the plugin *Minimal Theme Settings* are for Minimal alone and change nothing here.

## Options

The page is one list of headings: the colors first, then everything else by name.

| About | What there is |
| --- | --- |
| Colors | 14 light and 15 dark schemes (Atom, Ayu, Catppuccin, Dracula, E-ink, Everforest, Flexoki, Gruvbox, macOS, Nord, Rosé Pine, Sky, Solarized, Things and the theme's own), 9 accents, 5 light and 4 dark backgrounds, a colorful frame, and each color by itself |
| Window, tabs, sidebars | Cards, lines or a plain frame, 6 styles of tabs, stacked tabs, the ribbon, the vault's name, focus mode |
| Text and notes | Fonts, sizes, widths, each level of heading, links, lists, dividers, quotes, callouts, code, tags, properties |
| Tables and media | Lines, stripes, widths, cards, Bases, Dataview, picture grids, PDF |
| The rest | Canvas, graph, icons, phone and tablet |

An accent color chosen in Settings → Appearance works as well.

## In a note

Write these under `cssclasses` in the properties of a note:

- **Cards:** `cards`, `cards-cover`, `cards-align-bottom`, `cards-cols-1` to `cards-cols-8`, `cards-1-1`, `cards-2-1`,
  `cards-2-3`, `cards-16-9`, `list-cards`
- **Tables:** `row-lines`, `row-lines-off`, `row-alt`, `row-hover`, `col-lines`, `col-alt`, `table-lines`, `table-small`,
  `table-tiny`, `table-numbers`, `table-tabular`, `table-center`, `table-nowrap`, `table-nowrap-first`, `table-wrap`
- **Widths:** `table-`, `img-`, `iframe-`, `chart-` or `map-` followed by `wide`, `max` or `100`
- **Pictures:** `img-grid`, `img-grid-ratio`

At the end of a picture's address: `#invert`, `#invertW`, `#blend`, `#circle`, `#round`, `#outline`, `#interface`.

## Change it

```sh
pnpm install
pnpm build   # src/ and scripts/ → theme.css
pnpm test
pnpm types
```

`theme.css` is made by the build, so change `src/` and `scripts/options.ts` instead. Which Solar icon stands in for which of
Obsidian's is in `scripts/icons.ts`. The build stops when a variable is used that does not exist, and lists every pair of
colors below a contrast of 4.5:1.

The folder `plugin/` holds an options page of its own, as an alternative to Style Settings. It is not in the community
directory. Use one of the two, not both.

## Credits

- [Minimal](https://github.com/kepano/obsidian-minimal) by Steph Ango was the model for the options, their names and the
  values of the color schemes. The schemes themselves belong to their makers.
- [Solar Icons](https://www.figma.com/community/file/1166831539721848736) by 480 Design (CC BY 4.0)
- [Nunito](https://github.com/googlefonts/nunito) (SIL Open Font License 1.1)

Details are in [THIRD-PARTY.md](THIRD-PARTY.md). The theme is under the [MIT License](LICENSE).
