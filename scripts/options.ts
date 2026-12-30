/**
 * Every option of the theme, once. The build makes the block for the Style Settings plugin from it, and the companion plugin
 * makes its settings and its commands from it.
 *
 * An option is a class on the body, or a variable. Where the Minimal theme has the same thing, its name is kept (`row-lines`,
 * `table-wide`, `img-grid`), because the same names work as cssclasses in a note. The names of the theme alone begin with `td-`.
 */
import { SCHEMES } from './schemes'

interface Base { id: string; title: string; note?: string }
export type Option =
  | (Base & { kind: 'heading'; level: 1 | 2 })
  /** A class that is there or not. */
  | (Base & { kind: 'toggle' })
  /** One class out of several. The first is the look without any class. */
  | (Base & { kind: 'select'; options: [value: string, label: string][] })
  /** A variable with a number, a text, one of several words, or a color for light and one for dark. */
  | (Base & { kind: 'slider'; min: number; max: number; step: number; start: number; unit?: string })
  | (Base & { kind: 'text'; start: string })
  | (Base & { kind: 'choice'; options: [value: string, label: string][] })
  | (Base & { kind: 'color' })

const part = (id: string, title: string): Option => ({ kind: 'heading', level: 1, id, title })
const group = (id: string, title: string): Option => ({ kind: 'heading', level: 2, id, title })
const toggle = (id: string, title: string, note?: string): Option => ({ kind: 'toggle', id, title, note })
const select = (id: string, title: string, options: [string, string][], note?: string): Option => ({ kind: 'select', id, title, options, note })
const slider = (id: string, title: string, [min, start, max, step]: [number, number, number, number], unit?: string, note?: string): Option =>
  ({ kind: 'slider', id, title, min, start, max, step, unit, note })
const text = (id: string, title: string, start = '', note?: string): Option => ({ kind: 'text', id, title, start, note })
const choice = (id: string, title: string, options: [string, string][], note?: string): Option => ({ kind: 'choice', id, title, options, note })
const color = (id: string, title: string, note?: string): Option => ({ kind: 'color', id, title, note })

const schemes = (theme: 'light' | 'dark'): [string, string][] => [
  [`td-${theme}-scheme-own`, 'Cardigan'],
  ...SCHEMES.filter((it) => it[theme]).map((it): [string, string] => [`td-${theme}-scheme-${it.id}`, it.name]),
]
const width = (kind: string, what: string) =>
  select(`${kind}-width`, what, [[`${kind}-default-width`, 'As wide as the text'], [`${kind}-wide`, 'Wide'], [`${kind}-max`, 'Maximum'], [`${kind}-100`, 'The whole pane']])
const VARIANTS: [string, string][] = [['normal', 'Normal'], ['small-caps', 'Small capitals'], ['all-small-caps', 'Small capitals only']]
const STYLES: [string, string][] = [['normal', 'Upright'], ['italic', 'Italic']]
const heading = (n: number, size: number, weight = 700): Option[] => [
  group(`td-h${n}`, `Heading ${n}`),
  text(`h${n}-font`, 'Font', '', 'The name of a font on this device, such as Georgia'),
  slider(`h${n}-size`, 'Size', [0.75, size, 4, 0.025], 'em'),
  slider(`h${n}-weight`, 'Weight', [100, weight, 900, 100]),
  color(`h${n}-color`, 'Color'),
  choice(`h${n}-variant`, 'Letters', VARIANTS),
  choice(`h${n}-style`, 'Style', STYLES),
  toggle(`h${n}-l`, 'Line below'),
]

/** One flat list: the colors, then everything else by its name. Only the six headings are a level lower. */
export const OPTIONS: Option[] = [
  part('td-colors', 'Colors'),
  select('td-color', 'Color', [
    ['td-color-auto', 'Automatic'], ['td-color-red', 'Red'], ['td-color-orange', 'Orange'], ['td-color-yellow', 'Yellow'], ['td-color-green', 'Green'],
    ['td-color-teal', 'Teal'], ['td-color-blue', 'Blue'], ['td-color-violet', 'Violet'], ['td-color-pink', 'Pink'], ['td-color-graphite', 'Graphite'],
  ], 'Buttons, checkboxes and links. Automatic takes the accent color set in Appearance, or the one of the color scheme.'),
  select('td-light-scheme', 'Color scheme in light mode', schemes('light')),
  select('td-light', 'Background in light mode', [
    ['td-light-default', 'Default'], ['td-light-low', 'Low contrast'], ['td-light-high', 'Darker around the panes'],
    ['td-light-contrast', 'High contrast, with a dark sidebar'], ['td-light-white', 'All white'],
  ]),
  select('td-dark-scheme', 'Color scheme in dark mode', schemes('dark')),
  select('td-dark', 'Background in dark mode', [['td-dark-default', 'Default'], ['td-dark-low', 'Low contrast'], ['td-dark-neutral', 'Neutral gray'], ['td-dark-black', 'True black']]),
  toggle('td-colorful-frame', 'Colorful frame', 'A tint of the color behind the sidebars and the tabs'),
  toggle('td-frame-solid', 'Colorful frame in the full color', 'Instead of a tint'),
  toggle('td-colorful-active', 'Colorful active items', 'The open file and the active tab in the color, not in gray'),
  toggle('td-colorful-headings', 'Colorful headings', 'A color of its own for each level'),

  part('td-colors-grounds', 'Backgrounds and borders'),
  color('td-tone', 'Tone', 'Tints every background with this color'),
  color('td-color-bg-pane', 'Notes'),
  color('td-color-bg-app', 'Around the notes'),
  color('td-color-bg-popover', 'Menus and dialogs'),
  color('td-color-bg-hover', 'Under the pointer'),
  color('td-color-bg-selected', 'Selected'),
  color('td-color-border-subtle', 'Thin lines'),
  color('td-color-border-popover', 'Borders'),
  color('td-color-border-strong', 'Strong borders'),

  part('td-colors-accent', 'Accent color'),
  color('td-color-brand-icon', 'Marks'),
  color('td-color-brand-solid', 'Buttons'),
  color('td-color-brand-label', 'Text on buttons'),
  color('td-color-accent-text', 'Colored text'),
  color('text-accent-hover', 'Colored text under the pointer'),

  part('td-colors-text', 'Text colors'),
  color('td-color-text-primary', 'Text'),
  color('td-color-text-muted', 'Quiet text'),
  color('text-faint', 'Faint text'),
  color('text-selection', 'Selected text'),
  color('text-highlight-bg', 'Highlighted text'),
  color('bold-color', 'Bold text'),
  color('italic-color', 'Italic text'),
  color('text-formatting', 'Markdown characters'),

  part('td-colors-named', 'Named colors'),
  color('td-color-accent-red', 'Red', 'Callouts, colorful headings, code and special checkboxes take from these colors'),
  color('td-color-priority-medium', 'Orange'),
  color('color-yellow', 'Yellow'),
  color('td-color-accent-green', 'Green'),
  color('td-color-divider-4', 'Cyan'),
  color('td-color-accent-blue', 'Blue'),
  color('td-color-accent-purple', 'Purple'),
  color('color-pink', 'Pink'),

  part('td-bases', 'Bases'),
  slider('bases-table-row-height', 'Height of a row', [24, 36, 60, 1], 'px'),
  slider('td-bases-toolbar-opacity', 'Opacity of the toolbar', [0, 1, 1, 0.05], '', 'Until the pointer is over it'),
  choice('bases-table-header-icon-display', 'Icons of the columns', [['none', 'Hidden'], ['flex', 'Shown']]),

  part('td-callouts-part', 'Callouts'),
  select('td-callouts', 'Style', [['td-callouts-gray', 'Gray with a colored icon'], ['td-callouts-color', 'Tinted in their color'], ['td-callouts-outline', 'Outlined'], ['td-callouts-title', 'Outlined, with the title in the line']]),
  choice('callout-blend-mode', 'A callout in a callout', [['normal', 'Has its own color'], ['var(--td-callout-add)', 'Adds its color to the one around it']]),

  part('td-canvas', 'Canvas'),
  color('canvas-dot-pattern', 'Dots'),

  part('td-cards', 'Cards'),
  text('cards-min-width', 'Minimum width', '180px', 'For the cssclasses cards and list-cards'),
  text('cards-max-width', 'Maximum width', '1fr'),
  text('cards-mobile-width', 'Minimum width on phones', '120px'),
  text('cards-padding', 'Space inside', '1.2em'),
  text('cards-image-height', 'Maximum height of a picture', '400px'),
  text('cards-border-width', 'Border', '1px'),
  color('cards-background', 'Background'),
  color('cards-background-hover', 'Background under the pointer'),

  part('td-code', 'Code'),
  text('code-size', 'Size', '', 'A number with a unit, such as 13px or 0.875em'),
  toggle('td-code-scroll', 'Scroll long lines', 'They are not wrapped. In the editor as well.'),
  toggle('td-code-color', 'Colored code within a line', 'In blue, not in the color of the text'),
  color('code-background', 'Background'),
  color('code-normal', 'Text'),
  color('code-comment', 'Comments'),
  color('code-function', 'Functions'),
  color('code-keyword', 'Keywords'),
  color('code-important', 'Important'),
  color('code-operator', 'Operators'),
  color('code-property', 'Properties'),
  color('code-punctuation', 'Punctuation'),
  color('code-string', 'Strings'),
  color('code-tag', 'Tags'),
  color('code-value', 'Values'),

  part('td-dataview', 'Dataview'),
  toggle('dataview-inline-lists', 'Lists on one line', 'With commas between the items'),
  toggle('trim-cols', 'Cut off long cells'),
  text('max-col-width', 'Maximum width of a column', '18em', 'A number with a unit, such as 18em'),

  part('td-dividers', 'Dividers'),
  select('td-divider', 'Divider', [
    ['td-divider-2', 'Loop'], ['td-divider-1', 'Tick'], ['td-divider-3', 'Hanging loop'], ['td-divider-4', 'Waves'], ['td-divider-5', 'Hill'],
    ['td-divider-6', 'Zigzag'], ['td-divider-7', 'Scribble'], ['td-divider-8', 'Long wave'], ['td-divider-plain', 'Plain line'],
  ], 'How a horizontal rule is drawn'),
  select('td-divider-tint', 'Color of the divider', [['td-tint-violet', 'Violet'], ['td-tint-green', 'Green'], ['td-tint-teal', 'Teal'], ['td-tint-cyan', 'Cyan'], ['td-tint-blue', 'Blue'], ['td-tint-brand', 'The accent color'], ['td-tint-gray', 'Gray']]),

  part('td-editor', 'Editor'),
  toggle('active-line-on', 'Highlight the current line'),
  color('active-line-bg', 'Current line'),
  slider('td-fold-offset', 'Space for the fold arrows', [0, 0, 60, 1], 'px'),

  part('td-embeds', 'Embedded notes'),
  toggle('embed-strict', 'As part of the text', 'Without a background, a border or a title. In one note, use the cssclass embed-strict.'),
  toggle('embed-hide-title', 'Hide the title', 'In one note, use the cssclass embed-hide-title'),
  toggle('embed-hide-h1', 'Hide the first-level headings', 'For notes that begin with their own title. In one note, use the cssclass embed-hide-h1.'),
  toggle('embed-underline', 'Underlined text', 'In one note, use the cssclass embed-underline'),
  choice('embed-decoration-style', 'Underline', [['solid', 'Solid'], ['dashed', 'Dashed'], ['dotted', 'Dotted'], ['double', 'Double'], ['wavy', 'Wavy']]),
  color('embed-decoration-color', 'Underline'),
  color('embed-background', 'Background'),
  text('embed-max-height', 'Maximum height', 'none', 'A number with a unit, such as 400px'),

  part('td-files', 'File list'),
  select('td-file-icons', 'Icons', [['td-file-icons-none', 'None'], ['td-file-icons-gray', 'Gray'], ['td-file-icons-color', 'In the accent color']], 'Before the names of files, folders and bookmarks'),
  toggle('td-wrap-names', 'Show long names in full', 'On more than one line, and not cut off'),
  toggle('td-file-guides', 'Lines between the levels'),
  slider('td-nav-row', 'Height of a row', [22, 26, 44, 1], 'px'),

  part('td-graph', 'Graph'),
  color('graph-node', 'Notes'),
  color('graph-node-focused', 'The note under the pointer'),
  color('graph-node-tag', 'Tags'),
  color('graph-node-attachment', 'Attachments'),
  color('graph-node-unresolved', 'Notes that do not exist'),
  color('graph-line', 'Lines'),

  part('td-headings', 'Headings'),
  text('heading-spacing', 'Space above headings', '', 'A number with a unit, such as 2em or 32px'),
  ...heading(1, 1.75), ...heading(2, 1.375), ...heading(3, 1.125), ...heading(4, 1), ...heading(5, 0.9375), ...heading(6, 0.875),

  part('td-icons', 'Icons'),
  toggle('td-icons-obsidian', 'The icons that Obsidian has', 'In place of the Solar icons of this theme'),
  slider('icon-opacity', 'Opacity of icons', [0.25, 1, 1, 0.05]),
  color('icon-color', 'Icons'),
  color('icon-color-hover', 'Icons under the pointer'),
  color('icon-color-active', 'Icons that are active'),
  color('icon-color-focused', 'Icons in focus'),

  part('td-media', 'Images and media'),
  width('img', 'Width of pictures'),
  toggle('full-width-media', 'Fill the width', 'Pictures and videos as wide as the text, also small ones'),
  toggle('img-grid', 'Pictures side by side', 'Pictures without an empty line between them share a row. In one note, use the cssclass img-grid.'),
  choice('image-grid-fit', 'Pictures in a row', [['cover', 'Cropped to the same height'], ['contain', 'Whole']]),
  color('image-grid-background', 'Background of a picture in a row'),
  slider('image-radius', 'Corners', [0, 12, 32, 1], 'px'),
  slider('image-muted', 'Opacity in dark mode', [0.25, 1, 1, 0.05]),
  toggle('image-blend-light', 'Blend with the background in light mode', 'A white background goes away'),
  width('iframe', 'Width of embedded websites'),
  width('chart', 'Width of charts'),
  width('map', 'Width of maps'),

  part('td-guides', 'Indentation guides'),
  slider('indentation-guide-width', 'Thickness', [0.5, 1, 4, 0.5], 'px'),
  color('indentation-guide-color', 'Lines'),
  color('indentation-guide-color-active', 'Line of the current list'),

  part('td-type-ui', 'Interface text'),
  slider('font-ui-small', 'Size', [12, 14, 18, 0.5], 'px'),
  slider('font-ui-smaller', 'Smaller size', [10, 12, 16, 0.5], 'px'),
  toggle('td-hide-descriptions', 'Hide the descriptions in settings'),

  part('td-line-numbers', 'Line numbers'),
  color('gutter-background', 'Background'),
  color('line-number-color', 'Numbers'),
  color('line-number-color-active', 'Number of the current line'),

  part('td-links-part', 'Links'),
  select('td-links', 'Links to notes', [['td-links-quiet', 'Text color with a colored line'], ['td-links-color', 'Colored with a line'], ['td-links-bare', 'Colored without a line'], ['td-links-none', 'Text color without a line']]),
  select('td-links-out', 'Links to websites', [['td-out-quiet', 'Text color with a colored line'], ['td-out-color', 'Colored with a line'], ['td-out-bare', 'Colored without a line'], ['td-out-none', 'Text color without a line']]),
  toggle('td-links-plain', 'No icon after links to websites'),
  color('link-color', 'Links to notes'),
  color('link-color-hover', 'Links to notes under the pointer'),
  color('link-external-color', 'Links to websites'),
  color('link-external-color-hover', 'Links to websites under the pointer'),
  color('td-link-line', 'Line below links'),
  color('link-unresolved-color', 'Links to notes that do not exist'),
  color('link-unresolved-decoration-color', 'Line below links to notes that do not exist'),
  slider('link-unresolved-opacity', 'Opacity of links to notes that do not exist', [0, 1, 1, 0.05]),

  part('td-lists', 'Lists and tasks'),
  toggle('td-round-checkbox', 'Round checkboxes'),
  toggle('td-no-strike', 'No line through completed tasks'),
  color('td-color-checkbox-fillDone', 'Completed checkbox'),
  text('list-spacing', 'Space between items', '0.15em', 'A number with a unit, such as 0.15em or 4px'),
  text('list-indent', 'Indent of a level', '1.8em', 'A number with a unit, such as 2em or 32px'),

  part('td-pdf', 'PDF'),
  select('pdf-page', 'Pages', [['pdf-seamless-on', 'Without a border'], ['pdf-shadows-on', 'With a shadow']]),
  toggle('pdf-invert-dark', 'Invert in dark mode'),
  toggle('pdf-blend-light', 'Blend with the background in light mode'),
  slider('pdf-dark-opacity', 'Opacity in dark mode', [0.25, 1, 1, 0.05]),

  part('td-mobile', 'Phone and tablet'),
  slider('mobile-left-sidebar-width', 'Width of the left sidebar, pinned', [200, 280, 500, 10], 'pt', 'On a tablet'),
  slider('mobile-right-sidebar-width', 'Width of the right sidebar, pinned', [200, 280, 500, 10], 'pt', 'On a tablet'),
  toggle('td-no-mobile-toolbar', 'Hide the toolbar above the keyboard'),

  part('td-progress', 'Progress bars'),
  toggle('td-progress-steps', 'Color by value', 'From red to green'),
  color('progress-complete', 'Completed'),

  part('td-properties', 'Properties'),
  toggle('td-properties-no-heading', 'Hide the heading'),
  toggle('td-properties-no-add', 'Hide "Add property"'),
  toggle('td-properties-no-icons', 'Hide the icons'),
  toggle('td-properties-lines', 'Lines between the rows'),
  slider('td-properties-name', 'Width of the names', [4, 9, 16, 0.5], 'em'),

  part('td-quotes', 'Quotes'),
  text('blockquote-size', 'Size', '', 'A number with a unit, such as 0.9em or 15px'),
  choice('blockquote-font-style', 'Style', STYLES),
  color('blockquote-color', 'Text'),
  color('blockquote-background-color', 'Background'),
  color('blockquote-border-color', 'Line'),
  slider('blockquote-border-thickness', 'Thickness of the line', [0, 2, 6, 0.5], 'px'),

  part('td-sidebars', 'Sidebars'),
  toggle('td-side-cards', 'Lists on cards', 'In both sidebars, with space between them. Without it there is a thin line between them.'),
  select('td-ribbon', 'Ribbon', [
    ['td-ribbon-shown', 'Shown'], ['td-ribbon-expand', 'At the left edge, under the pointer'],
    ['td-ribbon-corner', 'In the lower corner, under the pointer'], ['td-ribbon-corner-column', 'In the lower corner, as a column'],
  ], 'It can be hidden altogether in Appearance'),
  select('td-vault', 'Vault name', [['td-vault-bottom', 'At the bottom'], ['td-vault-top', 'At the top'], ['td-hide-vault', 'Hidden']], 'With the buttons beside it'),
  toggle('hide-help', 'Hide the help button'),
  toggle('hide-settings', 'Hide the settings button', 'Settings stay available from the command palette'),

  part('td-stacked-tabs', 'Stacked tabs'),
  slider('tab-stacked-pane-width', 'Width of a note', [300, 700, 1200, 10], 'px', 'Stacked tabs show several notes side by side, each with its title along its edge'),
  slider('tab-stacked-header-width', 'Width of the edge', [24, 40, 60, 1], 'px'),
  select('td-stacked', 'Title', [
    ['tab-stack-top', 'Top'], ['tab-stack-top-flipped', 'Top, turned around'], ['tab-stack-bottom', 'Bottom'], ['tab-stack-bottom-flipped', 'Bottom, turned around'],
    ['tab-stack-center', 'Center'], ['tab-stack-center-flipped', 'Center, turned around'],
  ]),
  choice('td-spine-order', 'Order', [['0', 'Title, then the close button'], ['-1', 'Close button, then the title']]),

  part('td-tables-part', 'Tables'),
  select('td-tables', 'Lines', [['td-tables-rows', 'Between the rows'], ['td-tables-grid', 'Around every cell'], ['td-tables-stripes', 'None, with stripes'], ['td-tables-bare', 'None']],
    'In one note, use the cssclasses row-lines, col-lines, table-lines, row-alt or row-lines-off'),
  toggle('col-lines', 'Lines between the columns'),
  toggle('col-alt', 'Striped columns'),
  toggle('row-hover', 'Highlight the row under the pointer'),
  color('table-row-background-hover', 'Row under the pointer'),
  toggle('table-tabular', 'Digits of the same width'),
  toggle('table-numbers', 'Number the rows'),
  toggle('table-center', 'Center small tables'),
  toggle('table-nowrap', 'Keep a row on one line'),
  text('table-text-size', 'Size of the text', '', 'A number with a unit, such as 1em or 16px. Without one, a little smaller than the text of the note.'),
  text('table-column-min-width', 'Minimum width of a column', '', 'A number with a unit, such as 8ch or 100px'),
  text('table-column-max-width', 'Maximum width of a column', '', 'A number with a unit, such as 40ch or 300px'),
  width('table', 'Width of tables'),
  select('td-table-fit', 'Tables that are wider than the text', [['maximize-tables-off', 'Scroll within the text'], ['maximize-tables-auto', 'Go past the text to the right'], ['maximize-tables', 'Go past the text on both sides']]),

  part('td-tabs-part', 'Tabs'),
  select('td-tabs', 'Style', [
    ['td-tabs-tint', 'Tinted'], ['td-tabs-underline', 'Underlined'], ['td-tabs-text', 'Text only'], ['td-tabs-square', 'Square'],
    ['td-tabs-index', 'Index cards, round'], ['td-tabs-index-square', 'Index cards, square'],
  ]),
  slider('header-height', 'Height of the row', [32, 40, 60, 1], 'px'),
  color('td-tab-text', 'Text'),
  color('td-tab-text-active', 'Text of the active tab'),
  select('td-side-tabs', 'Style in the sidebars', [
    ['td-side-tabs-tint', 'Tinted'], ['td-side-tabs-wide', 'Across the whole width'], ['td-side-tabs-underline', 'Underlined'],
    ['td-side-tabs-square', 'Square'], ['td-side-tabs-index', 'Index cards, round'], ['td-side-tabs-index-square', 'Index cards, square'],
  ]),
  select('td-side-names', 'Names in the sidebars', [['tab-names-off', 'Icons only'], ['tab-names-on', 'With names'], ['tab-names-single', 'With its name where there is one tab']]),
  toggle('td-lone-tab', 'Icon also where there is one tab', 'Without it, a tab that is alone below another list has no icon. The icon is there while a tab is being dragged, and when the pointer rests on the upper edge of the list.'),
  toggle('td-labeled-nav', 'List of names in the left sidebar', 'Files, search and bookmarks below each other with their names, in place of a row of icons'),

  part('td-tags-part', 'Tags'),
  toggle('td-tags-plain', 'Plain text'),
  slider('tag-radius', 'Corners', [0, 32, 32, 1], 'px'),
  slider('tag-border-width', 'Border', [0, 1.5, 3, 0.25], 'px'),
  color('tag-color', 'Text'),
  color('tag-background', 'Background'),
  color('tag-background-hover', 'Background under the pointer'),
  color('tag-border-color', 'Border'),

  part('td-type', 'Text'),
  slider('file-line-width', 'Width of a line', [480, 700, 1200, 10], 'px', 'Where "Readable line length" is on'),
  slider('td-wide', 'Width of what is wide', [600, 1100, 2000, 10], 'px', 'For everything that is set to wide'),
  slider('td-max', 'Maximum width', [50, 88, 100, 1], 'cqw', 'In percent of the pane, for everything that is set to maximum'),
  slider('line-height-normal', 'Height of a line', [1.2, 1.6, 2.2, 0.05]),
  text('p-spacing', 'Space between paragraphs', '0.75em', 'A number with a unit, such as 1em or 12px'),
  slider('bold-modifier', 'Weight of bold text', [100, 200, 500, 100], '', 'How much heavier it is than the text'),
  toggle('td-hide-markdown', 'Hide Markdown characters', 'Also on the line that is being edited'),

  part('td-window', 'Title bar'),
  toggle('td-hide-window-title', 'Hide the title', 'It is there with the frame style "Obsidian frame" or "Native frame"'),
  color('td-frame-ground', 'Background of the title bar and the tabs'),
  color('td-frame-icon', 'Icons in the title bar'),
  color('titlebar-text-color-focused', 'Title'),
  color('titlebar-text-color', 'Title of a window in the background'),
  slider('titlebar-text-weight', 'Weight of the title', [100, 500, 900, 100]),
  color('workspace-background-translucent', 'Background of a translucent window'),

  part('td-title-note', 'Title of a note'),
  text('inline-title-font', 'Font', '', 'The name of a font on this device, such as Georgia'),
  slider('inline-title-size', 'Size', [1, 2.625, 4, 0.025], 'em'),
  slider('inline-title-weight', 'Weight', [100, 700, 900, 100]),
  color('inline-title-color', 'Color'),
  choice('inline-title-variant', 'Letters', VARIANTS),
  choice('inline-title-style', 'Style', STYLES),

  part('td-toolbar', 'Toolbar of a note'),
  select('td-title', 'Title', [['td-title-shown', 'Shown'], ['td-title-hover', 'Under the pointer'], ['td-title-hidden', 'Hidden']]),
  slider('file-header-font-size', 'Size of the title', [10, 13, 20, 0.5], 'px'),
  slider('file-header-font-weight', 'Weight of the title', [100, 400, 900, 100]),
  choice('file-header-justify', 'Position of the title', [['center', 'Center'], ['start', 'Left'], ['end', 'Right']]),
  color('td-title-color', 'Title'),
  color('td-title-color-quiet', 'Title of a pane in the background'),
  toggle('td-plain-toolbar', 'Plain buttons', 'Without the circle behind each'),

  part('td-layout', 'Window'),
  select('td-frame', 'Panes', [['td-frame-cards', 'Rounded cards'], ['td-frame-lines', 'Edge to edge, with lines between'], ['td-frame-plain', 'Edge to edge']]),
  slider('td-gutter', 'Space around the cards', [0, 5, 20, 1], 'px'),
  slider('td-radius-pane', 'Corners of the cards', [0, 12, 28, 1], 'px'),
  toggle('td-card-lines', 'Line around the cards'),
  toggle('td-focus-mode', 'Focus mode', 'Hides the tabs, the toolbar and the status bar until the pointer is over them'),
  select('td-status', 'Status bar', [['td-status-pill', 'Floating'], ['td-status-text', 'Text only'], ['td-status-full', 'Full width'], ['td-status-hidden', 'Hidden']]),
  select('td-motion', 'Motion', [['td-motion-normal', 'Normal'], ['td-motion-fast', 'Fast'], ['td-motion-off', 'None']]),
  choice('cursor', 'Pointer over buttons', [['default', 'Arrow'], ['pointer', 'Hand']]),
]

/** The block that the Style Settings plugin reads. */
export function yaml(name: string, version: string): string {
  const say = (value: string) => JSON.stringify(value)
  // The id is from before the theme had its name. It stays: Style Settings keeps a person's choices under it.
  const lines = [`# ${name} ${version}`, `name: ${name}`, 'id: tododian', 'settings:']
  for (const it of OPTIONS) {
    const row = (key: string, value: string | number | boolean) => lines.push(`    ${key}: ${value}`)
    lines.push(`  - id: ${it.id}`)
    row('title', say(it.title))
    if (it.note) row('description', say(it.note))
    if (it.kind === 'heading') { row('type', 'heading'); row('level', it.level); row('collapsed', true) }
    if (it.kind === 'toggle') { row('type', 'class-toggle'); row('addCommand', true) }
    if (it.kind === 'select' || it.kind === 'choice') {
      row('type', it.kind === 'select' ? 'class-select' : 'variable-select')
      if (it.kind === 'select') row('allowEmpty', false)
      row('default', say(it.options[0]![0]))
      lines.push('    options:', ...it.options.flatMap(([value, label]) => [`      - label: ${say(label)}`, `        value: ${say(value)}`]))
    }
    if (it.kind === 'slider') {
      row('type', 'variable-number-slider')
      for (const [key, value] of [['default', it.start], ['min', it.min], ['max', it.max], ['step', it.step]] as const) row(key, value)
      if (it.unit) row('format', it.unit)
    }
    if (it.kind === 'text') { row('type', 'variable-text'); row('default', say(it.start)) }
    if (it.kind === 'color') { row('type', 'variable-themed-color'); row('opacity', true); row('format', 'hex'); row('default-light', say('#')); row('default-dark', say('#')) }
  }
  return lines.join('\n')
}
