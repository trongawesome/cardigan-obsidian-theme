"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// plugin/src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => ThemeOptions
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

// scripts/schemes.ts
var SCHEMES = [
  {
    id: "atom",
    name: "Atom",
    light: "#fafafa #eaeaeb #dbdbdc #d8d8d9 #232324 #8e8e90 #b4b4b74d #d19a6659 #546be8 | #e45749 #b76b02 #c18302 #50a150 #0d97b3 #62afef #a626a4 #e45749",
    dark: "#282c34 #21252c - - #d8dae1 #898f9d #727b8d4d #d19a664d #598cf3 | #e16d76 #d19a66 #cec167 #98c379 #58b6c2 #62afef #c678de #e16d76"
  },
  {
    id: "ayu",
    name: "Ayu",
    light: "#ffffff #f8f9fa #e6eaed - #5c6165 #8a9199 #035bd626 - #ff9900 | #e65050 #fa8d3e #f2ae49 #6cbf43 #4cbf99 #399ee6 #a37acc #ff7383",
    dark: "#232937 #1e2431 #333c4a #333c4a #cccac2 #707a8c #409fff40 - #ffaa33 | #ff6666 #ffad66 #ffd137 #87d96c #95e6cb #73d0ff #dfbfff #f27983"
  },
  {
    id: "catppuccin",
    name: "Catppuccin",
    light: "#f0f1f5 #dce0e8 #ccd0da #acb0be #4d4f69 #5d5f77 #acb0be4d #df8e1d4d #dc8b79 | #e64553 #fe640c #df8e1d #40a02b #17929a #2166f6 #8938ef #ea77cb",
    dark: "#303446 #242634 #41455a #626880 #c6d0f5 #a6adce #62688080 #df8e1d66 #f2d5cf | #eb999c #efa076 #e5c890 #a6d18a #81c8be #8caaee #ca9ee6 #f4b9e5"
  },
  {
    id: "dracula",
    name: "Dracula",
    dark: "#282a37 #21222c - #6272a4 #f8f8f2 #949fbe #868caa4d #bd93f959 #bf95f9 | #ff5555 #ffb86c #f1fa8c #50fa7b #8be9fd #6272a4 #bd93f9 #ff79c6"
  },
  {
    id: "eink",
    name: "E-ink",
    light: "#ffffff #ffffff #000000 #000000 #000000 #000000 #000000 #000000 #000000 | - - - - - - - -",
    dark: "#000000 #000000 #ffffff #ffffff #ffffff #ffffff #ffffff #ffffff #ffffff | - - - - - - - -"
  },
  {
    id: "everforest",
    name: "Everforest",
    light: "#fdf6e3 #efebd4 #e0dcc7 #bec5b2 #5c6a72 #829181 #c6d69866 #deb3334d #91b25c | #f85552 #f57d26 #dfa000 #8da101 #35a77c #3795c5 #df69ba #df69ba",
    dark: "#2d353b #232a2e #475258 #525c62 #d3c6aa #9da9a0 #86465d80 #93b9604d #aac181 | #e67e80 #e69875 #dbbc7f #a7c080 #83c092 #7fbbb3 #d699b6 #d699b6"
  },
  {
    id: "flexoki",
    name: "Flexoki",
    light: "#fffcf0 #f2f0e5 #e6e4d9 #cecdc3 #100f0f #6f6e69 #bbdcce4d #f7d13d4d #24847c | #af3029 #bc5215 #ad8301 #66800b #24837b #205ea6 #5e409d #a02f6f",
    dark: "#100f0f #1c1b1a #282726 #403e3c #cecdc3 #878580 #1e5f5b4d #d59f114d #3baba2 | #d14d41 #da702c #d0a215 #879a39 #3aa99f #4385be #8b7ec8 #ce5d97"
  },
  {
    id: "gruvbox",
    name: "Gruvbox",
    light: "#fcf2c7 #f2e6bd #ebdbb2 #bdae93 #282828 #7c7065 #c0a57d4d #d7992166 #d85f0e | #cc241d #d65d0e #d79921 #98971a #689d6a #458588 #b16286 #b16286",
    dark: "#282828 #1e2021 #3c3836 #665c54 #fbf1c7 #bdae93 #ad958b4d #d7992166 #d85f0e | #cc241d #d65d0e #d79921 #98971a #689d6a #458588 #b16286 #b16286"
  },
  {
    id: "macos",
    name: "macOS",
    light: "#ffffff #f0f0f0 #e7e7e7 - #454545 #808080 #b3d7ff - #0077ff | #ff3b31 #ff9502 #ffcc00 #2acd41 #02c7be #027aff #b051de #ff2e55",
    dark: "#1e1e1e #282828 #373737 #595959 #dcdcdc #8c8c8c #62a9fc80 - #0077ff | #ff3b31 #ff9502 #ffcc00 #2acd41 #02c7be #027aff #b051de #ff2e55"
  },
  {
    id: "nord",
    name: "Nord",
    light: "#ffffff #eceff4 #d8dee9 #81a1c1 #2e3440 #7d8697 - #d0877059 #5d81ac | #bf616a #d08770 #ebcb8b #a3be8c #88c0d0 #81a1c1 #b48ead #b48ead",
    dark: "#2e3440 #3b4252 #434c5e #58647b #d8dee9 #9eafcc #818eb44d #d0877059 #5d81ac | #bf616a #d08770 #ebcb8b #a3be8c #88c0d0 #81a1c1 #b48ead #b48ead"
  },
  {
    id: "rose-pine",
    name: "Ros\xE9 Pine",
    light: "#fffaf3 #faf4ed #eae3e1 #cecacd #575279 #797593 #bfb4b559 - #d7837e | #b4637a #d7827e #ea9d34 #286983 #56949f #56949f #907aa9 #907aa9",
    dark: "#1f1d2e #191724 #312f41 #524f67 #e0def4 #908caa #7e799b59 - #ebbdbc | #eb6f92 #ea9a97 #f6c177 #31748f #9ccfd8 #9ccfd8 #c4a7e7 #c4a7e7"
  },
  {
    id: "sky",
    name: "Sky",
    light: "#ffffff #f7f6f4 #ededec #aaa9a5 #37352f #72706c #83c9e54d - #2eaadc | - - - - - - - -",
    dark: "#2f3437 #373c3f #3e4245 #585d5f #ebebeb #909295 #3986a44d - #2eaadc | - - - - - - - -"
  },
  {
    id: "solarized",
    name: "Solarized",
    light: "#fdf6e3 #eee8d5 #e9e1c8 #d0cab8 #073642 #586e75 #cac5b64d #cb4b164d #2589d0 | #dc322f #cb4b16 #b58900 #859900 #2aa198 #268bd2 #6c71c4 #d33682",
    dark: "#002b36 #073642 #19414b #31535b #93a1a1 #657b83 #0f51624d #cb4b1659 #2589d0 | #dc322f #cb4b16 #b58900 #859900 #2aa198 #268bd2 #6c71c4 #d33682"
  },
  {
    id: "things",
    name: "Things",
    light: "#ffffff #f5f6f8 #eef0f4 #c1c3c6 #26272b #7d7f84 #cae2ff - #1a60c1 | #ff306c #ff9502 #ffd500 #4bbf5e #49aea4 #1b61c2 #b051de #ff2e55",
    dark: "#24262a #202225 #3a3b3f #6c6e70 #fbfbfb #cbcccd #2877ec59 - #5095f7 | #ff306c #ff9502 #ffd500 #4bbf5e #49aea4 #4d95f7 #b051de #ff2e55"
  }
];

// scripts/options.ts
var part = (id, title) => ({ kind: "heading", level: 1, id, title });
var group = (id, title) => ({ kind: "heading", level: 2, id, title });
var toggle = (id, title, note) => ({ kind: "toggle", id, title, note });
var select = (id, title, options, note) => ({ kind: "select", id, title, options, note });
var slider = (id, title, [min, start2, max, step], unit, note) => ({ kind: "slider", id, title, min, start: start2, max, step, unit, note });
var text = (id, title, start2 = "", note) => ({ kind: "text", id, title, start: start2, note });
var choice = (id, title, options, note) => ({ kind: "choice", id, title, options, note });
var color = (id, title, note) => ({ kind: "color", id, title, note });
var schemes = (theme) => [
  [`td-${theme}-scheme-own`, "Cardigan"],
  ...SCHEMES.filter((it) => it[theme]).map((it) => [`td-${theme}-scheme-${it.id}`, it.name])
];
var width = (kind, what) => select(`${kind}-width`, what, [[`${kind}-default-width`, "As wide as the text"], [`${kind}-wide`, "Wide"], [`${kind}-max`, "Maximum"], [`${kind}-100`, "The whole pane"]]);
var VARIANTS = [["normal", "Normal"], ["small-caps", "Small capitals"], ["all-small-caps", "Small capitals only"]];
var STYLES = [["normal", "Upright"], ["italic", "Italic"]];
var heading = (n, size, weight = 700) => [
  group(`td-h${n}`, `Heading ${n}`),
  text(`h${n}-font`, "Font", "", "The name of a font on this device, such as Georgia"),
  slider(`h${n}-size`, "Size", [0.75, size, 4, 0.025], "em"),
  slider(`h${n}-weight`, "Weight", [100, weight, 900, 100]),
  color(`h${n}-color`, "Color"),
  choice(`h${n}-variant`, "Letters", VARIANTS),
  choice(`h${n}-style`, "Style", STYLES),
  toggle(`h${n}-l`, "Line below")
];
var OPTIONS = [
  part("td-colors", "Colors"),
  select("td-color", "Color", [
    ["td-color-auto", "Automatic"],
    ["td-color-red", "Red"],
    ["td-color-orange", "Orange"],
    ["td-color-yellow", "Yellow"],
    ["td-color-green", "Green"],
    ["td-color-teal", "Teal"],
    ["td-color-blue", "Blue"],
    ["td-color-violet", "Violet"],
    ["td-color-pink", "Pink"],
    ["td-color-graphite", "Graphite"]
  ], "Buttons, checkboxes and links. Automatic takes the accent color set in Appearance, or the one of the color scheme."),
  select("td-light-scheme", "Color scheme in light mode", schemes("light")),
  select("td-light", "Background in light mode", [
    ["td-light-default", "Default"],
    ["td-light-low", "Low contrast"],
    ["td-light-high", "Darker around the panes"],
    ["td-light-contrast", "High contrast, with a dark sidebar"],
    ["td-light-white", "All white"]
  ]),
  select("td-dark-scheme", "Color scheme in dark mode", schemes("dark")),
  select("td-dark", "Background in dark mode", [["td-dark-default", "Default"], ["td-dark-low", "Low contrast"], ["td-dark-neutral", "Neutral gray"], ["td-dark-black", "True black"]]),
  toggle("td-colorful-frame", "Colorful frame", "A tint of the color behind the sidebars and the tabs"),
  toggle("td-frame-solid", "Colorful frame in the full color", "Instead of a tint"),
  toggle("td-colorful-active", "Colorful active items", "The open file and the active tab in the color, not in gray"),
  toggle("td-colorful-headings", "Colorful headings", "A color of its own for each level"),
  part("td-colors-grounds", "Backgrounds and borders"),
  color("td-tone", "Tone", "Tints every background with this color"),
  color("td-color-bg-pane", "Notes"),
  color("td-color-bg-app", "Around the notes"),
  color("td-color-bg-popover", "Menus and dialogs"),
  color("td-color-bg-hover", "Under the pointer"),
  color("td-color-bg-selected", "Selected"),
  color("td-color-border-subtle", "Thin lines"),
  color("td-color-border-popover", "Borders"),
  color("td-color-border-strong", "Strong borders"),
  part("td-colors-accent", "Accent color"),
  color("td-color-brand-icon", "Marks"),
  color("td-color-brand-solid", "Buttons"),
  color("td-color-brand-label", "Text on buttons"),
  color("td-color-accent-text", "Colored text"),
  color("text-accent-hover", "Colored text under the pointer"),
  part("td-colors-text", "Text colors"),
  color("td-color-text-primary", "Text"),
  color("td-color-text-muted", "Quiet text"),
  color("text-faint", "Faint text"),
  color("text-selection", "Selected text"),
  color("text-highlight-bg", "Highlighted text"),
  color("bold-color", "Bold text"),
  color("italic-color", "Italic text"),
  color("text-formatting", "Markdown characters"),
  part("td-colors-named", "Named colors"),
  color("td-color-accent-red", "Red", "Callouts, colorful headings, code and special checkboxes take from these colors"),
  color("td-color-priority-medium", "Orange"),
  color("color-yellow", "Yellow"),
  color("td-color-accent-green", "Green"),
  color("td-color-divider-4", "Cyan"),
  color("td-color-accent-blue", "Blue"),
  color("td-color-accent-purple", "Purple"),
  color("color-pink", "Pink"),
  part("td-bases", "Bases"),
  slider("bases-table-row-height", "Height of a row", [24, 36, 60, 1], "px"),
  slider("td-bases-toolbar-opacity", "Opacity of the toolbar", [0, 1, 1, 0.05], "", "Until the pointer is over it"),
  choice("bases-table-header-icon-display", "Icons of the columns", [["none", "Hidden"], ["flex", "Shown"]]),
  part("td-callouts-part", "Callouts"),
  select("td-callouts", "Style", [["td-callouts-gray", "Gray with a colored icon"], ["td-callouts-color", "Tinted in their color"], ["td-callouts-outline", "Outlined"], ["td-callouts-title", "Outlined, with the title in the line"]]),
  choice("callout-blend-mode", "A callout in a callout", [["normal", "Has its own color"], ["var(--td-callout-add)", "Adds its color to the one around it"]]),
  part("td-canvas", "Canvas"),
  color("canvas-dot-pattern", "Dots"),
  part("td-cards", "Cards"),
  text("cards-min-width", "Minimum width", "180px", "For the cssclasses cards and list-cards"),
  text("cards-max-width", "Maximum width", "1fr"),
  text("cards-mobile-width", "Minimum width on phones", "120px"),
  text("cards-padding", "Space inside", "1.2em"),
  text("cards-image-height", "Maximum height of a picture", "400px"),
  text("cards-border-width", "Border", "1px"),
  color("cards-background", "Background"),
  color("cards-background-hover", "Background under the pointer"),
  part("td-code", "Code"),
  text("code-size", "Size", "", "A number with a unit, such as 13px or 0.875em"),
  toggle("td-code-scroll", "Scroll long lines", "They are not wrapped. In the editor as well."),
  toggle("td-code-color", "Colored code within a line", "In blue, not in the color of the text"),
  color("code-background", "Background"),
  color("code-normal", "Text"),
  color("code-comment", "Comments"),
  color("code-function", "Functions"),
  color("code-keyword", "Keywords"),
  color("code-important", "Important"),
  color("code-operator", "Operators"),
  color("code-property", "Properties"),
  color("code-punctuation", "Punctuation"),
  color("code-string", "Strings"),
  color("code-tag", "Tags"),
  color("code-value", "Values"),
  part("td-dataview", "Dataview"),
  toggle("dataview-inline-lists", "Lists on one line", "With commas between the items"),
  toggle("trim-cols", "Cut off long cells"),
  text("max-col-width", "Maximum width of a column", "18em", "A number with a unit, such as 18em"),
  part("td-dividers", "Dividers"),
  select("td-divider", "Divider", [
    ["td-divider-2", "Loop"],
    ["td-divider-1", "Tick"],
    ["td-divider-3", "Hanging loop"],
    ["td-divider-4", "Waves"],
    ["td-divider-5", "Hill"],
    ["td-divider-6", "Zigzag"],
    ["td-divider-7", "Scribble"],
    ["td-divider-8", "Long wave"],
    ["td-divider-plain", "Plain line"]
  ], "How a horizontal rule is drawn"),
  select("td-divider-tint", "Color of the divider", [["td-tint-violet", "Violet"], ["td-tint-green", "Green"], ["td-tint-teal", "Teal"], ["td-tint-cyan", "Cyan"], ["td-tint-blue", "Blue"], ["td-tint-brand", "The accent color"], ["td-tint-gray", "Gray"]]),
  part("td-editor", "Editor"),
  toggle("active-line-on", "Highlight the current line"),
  color("active-line-bg", "Current line"),
  slider("td-fold-offset", "Space for the fold arrows", [0, 0, 60, 1], "px"),
  part("td-embeds", "Embedded notes"),
  toggle("embed-strict", "As part of the text", "Without a background, a border or a title. In one note, use the cssclass embed-strict."),
  toggle("embed-hide-title", "Hide the title", "In one note, use the cssclass embed-hide-title"),
  toggle("embed-hide-h1", "Hide the first-level headings", "For notes that begin with their own title. In one note, use the cssclass embed-hide-h1."),
  toggle("embed-underline", "Underlined text", "In one note, use the cssclass embed-underline"),
  choice("embed-decoration-style", "Underline", [["solid", "Solid"], ["dashed", "Dashed"], ["dotted", "Dotted"], ["double", "Double"], ["wavy", "Wavy"]]),
  color("embed-decoration-color", "Underline"),
  color("embed-background", "Background"),
  text("embed-max-height", "Maximum height", "none", "A number with a unit, such as 400px"),
  part("td-files", "File list"),
  select("td-file-icons", "Icons", [["td-file-icons-none", "None"], ["td-file-icons-gray", "Gray"], ["td-file-icons-color", "In the accent color"]], "Before the names of files, folders and bookmarks"),
  toggle("td-wrap-names", "Show long names in full", "On more than one line, and not cut off"),
  toggle("td-file-guides", "Lines between the levels"),
  slider("td-nav-row", "Height of a row", [22, 26, 44, 1], "px"),
  part("td-graph", "Graph"),
  color("graph-node", "Notes"),
  color("graph-node-focused", "The note under the pointer"),
  color("graph-node-tag", "Tags"),
  color("graph-node-attachment", "Attachments"),
  color("graph-node-unresolved", "Notes that do not exist"),
  color("graph-line", "Lines"),
  part("td-headings", "Headings"),
  text("heading-spacing", "Space above headings", "", "A number with a unit, such as 2em or 32px"),
  ...heading(1, 1.75),
  ...heading(2, 1.375),
  ...heading(3, 1.125),
  ...heading(4, 1),
  ...heading(5, 0.9375),
  ...heading(6, 0.875),
  part("td-icons", "Icons"),
  toggle("td-icons-obsidian", "The icons that Obsidian has", "In place of the Solar icons of this theme"),
  slider("icon-opacity", "Opacity of icons", [0.25, 1, 1, 0.05]),
  color("icon-color", "Icons"),
  color("icon-color-hover", "Icons under the pointer"),
  color("icon-color-active", "Icons that are active"),
  color("icon-color-focused", "Icons in focus"),
  part("td-media", "Images and media"),
  width("img", "Width of pictures"),
  toggle("full-width-media", "Fill the width", "Pictures and videos as wide as the text, also small ones"),
  toggle("img-grid", "Pictures side by side", "Pictures without an empty line between them share a row. In one note, use the cssclass img-grid."),
  choice("image-grid-fit", "Pictures in a row", [["cover", "Cropped to the same height"], ["contain", "Whole"]]),
  color("image-grid-background", "Background of a picture in a row"),
  slider("image-radius", "Corners", [0, 12, 32, 1], "px"),
  slider("image-muted", "Opacity in dark mode", [0.25, 1, 1, 0.05]),
  toggle("image-blend-light", "Blend with the background in light mode", "A white background goes away"),
  width("iframe", "Width of embedded websites"),
  width("chart", "Width of charts"),
  width("map", "Width of maps"),
  part("td-guides", "Indentation guides"),
  slider("indentation-guide-width", "Thickness", [0.5, 1, 4, 0.5], "px"),
  color("indentation-guide-color", "Lines"),
  color("indentation-guide-color-active", "Line of the current list"),
  part("td-type-ui", "Interface text"),
  slider("font-ui-small", "Size", [12, 14, 18, 0.5], "px"),
  slider("font-ui-smaller", "Smaller size", [10, 12, 16, 0.5], "px"),
  toggle("td-hide-descriptions", "Hide the descriptions in settings"),
  part("td-line-numbers", "Line numbers"),
  color("gutter-background", "Background"),
  color("line-number-color", "Numbers"),
  color("line-number-color-active", "Number of the current line"),
  part("td-links-part", "Links"),
  select("td-links", "Links to notes", [["td-links-quiet", "Text color with a colored line"], ["td-links-color", "Colored with a line"], ["td-links-bare", "Colored without a line"], ["td-links-none", "Text color without a line"]]),
  select("td-links-out", "Links to websites", [["td-out-quiet", "Text color with a colored line"], ["td-out-color", "Colored with a line"], ["td-out-bare", "Colored without a line"], ["td-out-none", "Text color without a line"]]),
  toggle("td-links-plain", "No icon after links to websites"),
  color("link-color", "Links to notes"),
  color("link-color-hover", "Links to notes under the pointer"),
  color("link-external-color", "Links to websites"),
  color("link-external-color-hover", "Links to websites under the pointer"),
  color("td-link-line", "Line below links"),
  color("link-unresolved-color", "Links to notes that do not exist"),
  color("link-unresolved-decoration-color", "Line below links to notes that do not exist"),
  slider("link-unresolved-opacity", "Opacity of links to notes that do not exist", [0, 1, 1, 0.05]),
  part("td-lists", "Lists and tasks"),
  toggle("td-round-checkbox", "Round checkboxes"),
  toggle("td-no-strike", "No line through completed tasks"),
  color("td-color-checkbox-fillDone", "Completed checkbox"),
  text("list-spacing", "Space between items", "0.15em", "A number with a unit, such as 0.15em or 4px"),
  text("list-indent", "Indent of a level", "1.8em", "A number with a unit, such as 2em or 32px"),
  part("td-pdf", "PDF"),
  select("pdf-page", "Pages", [["pdf-seamless-on", "Without a border"], ["pdf-shadows-on", "With a shadow"]]),
  toggle("pdf-invert-dark", "Invert in dark mode"),
  toggle("pdf-blend-light", "Blend with the background in light mode"),
  slider("pdf-dark-opacity", "Opacity in dark mode", [0.25, 1, 1, 0.05]),
  part("td-mobile", "Phone and tablet"),
  slider("mobile-left-sidebar-width", "Width of the left sidebar, pinned", [200, 280, 500, 10], "pt", "On a tablet"),
  slider("mobile-right-sidebar-width", "Width of the right sidebar, pinned", [200, 280, 500, 10], "pt", "On a tablet"),
  toggle("td-no-mobile-toolbar", "Hide the toolbar above the keyboard"),
  part("td-progress", "Progress bars"),
  toggle("td-progress-steps", "Color by value", "From red to green"),
  color("progress-complete", "Completed"),
  part("td-properties", "Properties"),
  toggle("td-properties-no-heading", "Hide the heading"),
  toggle("td-properties-no-add", 'Hide "Add property"'),
  toggle("td-properties-no-icons", "Hide the icons"),
  toggle("td-properties-lines", "Lines between the rows"),
  slider("td-properties-name", "Width of the names", [4, 9, 16, 0.5], "em"),
  part("td-quotes", "Quotes"),
  text("blockquote-size", "Size", "", "A number with a unit, such as 0.9em or 15px"),
  choice("blockquote-font-style", "Style", STYLES),
  color("blockquote-color", "Text"),
  color("blockquote-background-color", "Background"),
  color("blockquote-border-color", "Line"),
  slider("blockquote-border-thickness", "Thickness of the line", [0, 2, 6, 0.5], "px"),
  part("td-sidebars", "Sidebars"),
  toggle("td-side-cards", "Lists on cards", "In both sidebars, with space between them. Without it there is a thin line between them."),
  select("td-ribbon", "Ribbon", [
    ["td-ribbon-shown", "Shown"],
    ["td-ribbon-expand", "At the left edge, under the pointer"],
    ["td-ribbon-corner", "In the lower corner, under the pointer"],
    ["td-ribbon-corner-column", "In the lower corner, as a column"]
  ], "It can be hidden altogether in Appearance"),
  select("td-vault", "Vault name", [["td-vault-bottom", "At the bottom"], ["td-vault-top", "At the top"], ["td-hide-vault", "Hidden"]], "With the buttons beside it"),
  toggle("hide-help", "Hide the help button"),
  toggle("hide-settings", "Hide the settings button", "Settings stay available from the command palette"),
  part("td-stacked-tabs", "Stacked tabs"),
  slider("tab-stacked-pane-width", "Width of a note", [300, 700, 1200, 10], "px", "Stacked tabs show several notes side by side, each with its title along its edge"),
  slider("tab-stacked-header-width", "Width of the edge", [24, 40, 60, 1], "px"),
  select("td-stacked", "Title", [
    ["tab-stack-top", "Top"],
    ["tab-stack-top-flipped", "Top, turned around"],
    ["tab-stack-bottom", "Bottom"],
    ["tab-stack-bottom-flipped", "Bottom, turned around"],
    ["tab-stack-center", "Center"],
    ["tab-stack-center-flipped", "Center, turned around"]
  ]),
  choice("td-spine-order", "Order", [["0", "Title, then the close button"], ["-1", "Close button, then the title"]]),
  part("td-tables-part", "Tables"),
  select(
    "td-tables",
    "Lines",
    [["td-tables-rows", "Between the rows"], ["td-tables-grid", "Around every cell"], ["td-tables-stripes", "None, with stripes"], ["td-tables-bare", "None"]],
    "In one note, use the cssclasses row-lines, col-lines, table-lines, row-alt or row-lines-off"
  ),
  toggle("col-lines", "Lines between the columns"),
  toggle("col-alt", "Striped columns"),
  toggle("row-hover", "Highlight the row under the pointer"),
  color("table-row-background-hover", "Row under the pointer"),
  toggle("table-tabular", "Digits of the same width"),
  toggle("table-numbers", "Number the rows"),
  toggle("table-center", "Center small tables"),
  toggle("table-nowrap", "Keep a row on one line"),
  text("table-text-size", "Size of the text", "", "A number with a unit, such as 1em or 16px. Without one, a little smaller than the text of the note."),
  text("table-column-min-width", "Minimum width of a column", "", "A number with a unit, such as 8ch or 100px"),
  text("table-column-max-width", "Maximum width of a column", "", "A number with a unit, such as 40ch or 300px"),
  width("table", "Width of tables"),
  select("td-table-fit", "Tables that are wider than the text", [["maximize-tables-off", "Scroll within the text"], ["maximize-tables-auto", "Go past the text to the right"], ["maximize-tables", "Go past the text on both sides"]]),
  part("td-tabs-part", "Tabs"),
  select("td-tabs", "Style", [
    ["td-tabs-tint", "Tinted"],
    ["td-tabs-underline", "Underlined"],
    ["td-tabs-text", "Text only"],
    ["td-tabs-square", "Square"],
    ["td-tabs-index", "Index cards, round"],
    ["td-tabs-index-square", "Index cards, square"]
  ]),
  slider("header-height", "Height of the row", [32, 40, 60, 1], "px"),
  color("td-tab-text", "Text"),
  color("td-tab-text-active", "Text of the active tab"),
  select("td-side-tabs", "Style in the sidebars", [
    ["td-side-tabs-tint", "Tinted"],
    ["td-side-tabs-wide", "Across the whole width"],
    ["td-side-tabs-underline", "Underlined"],
    ["td-side-tabs-square", "Square"],
    ["td-side-tabs-index", "Index cards, round"],
    ["td-side-tabs-index-square", "Index cards, square"]
  ]),
  select("td-side-names", "Names in the sidebars", [["tab-names-off", "Icons only"], ["tab-names-on", "With names"], ["tab-names-single", "With its name where there is one tab"]]),
  toggle("td-lone-tab", "Icon also where there is one tab", "Without it, a tab that is alone below another list has no icon. The icon is there while a tab is being dragged, and when the pointer rests on the upper edge of the list."),
  toggle("td-labeled-nav", "List of names in the left sidebar", "Files, search and bookmarks below each other with their names, in place of a row of icons"),
  part("td-tags-part", "Tags"),
  toggle("td-tags-plain", "Plain text"),
  slider("tag-radius", "Corners", [0, 32, 32, 1], "px"),
  slider("tag-border-width", "Border", [0, 1.5, 3, 0.25], "px"),
  color("tag-color", "Text"),
  color("tag-background", "Background"),
  color("tag-background-hover", "Background under the pointer"),
  color("tag-border-color", "Border"),
  part("td-type", "Text"),
  slider("file-line-width", "Width of a line", [480, 700, 1200, 10], "px", 'Where "Readable line length" is on'),
  slider("td-wide", "Width of what is wide", [600, 1100, 2e3, 10], "px", "For everything that is set to wide"),
  slider("td-max", "Maximum width", [50, 88, 100, 1], "cqw", "In percent of the pane, for everything that is set to maximum"),
  slider("line-height-normal", "Height of a line", [1.2, 1.6, 2.2, 0.05]),
  text("p-spacing", "Space between paragraphs", "0.75em", "A number with a unit, such as 1em or 12px"),
  slider("bold-modifier", "Weight of bold text", [100, 200, 500, 100], "", "How much heavier it is than the text"),
  toggle("td-hide-markdown", "Hide Markdown characters", "Also on the line that is being edited"),
  part("td-window", "Title bar"),
  toggle("td-hide-window-title", "Hide the title", 'It is there with the frame style "Obsidian frame" or "Native frame"'),
  color("td-frame-ground", "Background of the title bar and the tabs"),
  color("td-frame-icon", "Icons in the title bar"),
  color("titlebar-text-color-focused", "Title"),
  color("titlebar-text-color", "Title of a window in the background"),
  slider("titlebar-text-weight", "Weight of the title", [100, 500, 900, 100]),
  color("workspace-background-translucent", "Background of a translucent window"),
  part("td-title-note", "Title of a note"),
  text("inline-title-font", "Font", "", "The name of a font on this device, such as Georgia"),
  slider("inline-title-size", "Size", [1, 2.625, 4, 0.025], "em"),
  slider("inline-title-weight", "Weight", [100, 700, 900, 100]),
  color("inline-title-color", "Color"),
  choice("inline-title-variant", "Letters", VARIANTS),
  choice("inline-title-style", "Style", STYLES),
  part("td-toolbar", "Toolbar of a note"),
  select("td-title", "Title", [["td-title-shown", "Shown"], ["td-title-hover", "Under the pointer"], ["td-title-hidden", "Hidden"]]),
  slider("file-header-font-size", "Size of the title", [10, 13, 20, 0.5], "px"),
  slider("file-header-font-weight", "Weight of the title", [100, 400, 900, 100]),
  choice("file-header-justify", "Position of the title", [["center", "Center"], ["start", "Left"], ["end", "Right"]]),
  color("td-title-color", "Title"),
  color("td-title-color-quiet", "Title of a pane in the background"),
  toggle("td-plain-toolbar", "Plain buttons", "Without the circle behind each"),
  part("td-layout", "Window"),
  select("td-frame", "Panes", [["td-frame-cards", "Rounded cards"], ["td-frame-lines", "Edge to edge, with lines between"], ["td-frame-plain", "Edge to edge"]]),
  slider("td-gutter", "Space around the cards", [0, 5, 20, 1], "px"),
  slider("td-radius-pane", "Corners of the cards", [0, 12, 28, 1], "px"),
  toggle("td-card-lines", "Line around the cards"),
  toggle("td-focus-mode", "Focus mode", "Hides the tabs, the toolbar and the status bar until the pointer is over them"),
  select("td-status", "Status bar", [["td-status-pill", "Floating"], ["td-status-text", "Text only"], ["td-status-full", "Full width"], ["td-status-hidden", "Hidden"]]),
  select("td-motion", "Motion", [["td-motion-normal", "Normal"], ["td-motion-fast", "Fast"], ["td-motion-off", "None"]]),
  choice("cursor", "Pointer over buttons", [["default", "Arrow"], ["pointer", "Hand"]])
];

// plugin/src/look.ts
var byId = new Map(OPTIONS.map((option) => [option.id, option]));
function start(option) {
  switch (option.kind) {
    case "toggle":
      return false;
    case "select":
    case "choice":
      return option.options[0][0];
    case "slider":
    case "text":
      return option.start;
    default:
      return "";
  }
}
var COLOR = /^#[0-9a-f]{3,8}$/i;
var clean = (value) => value.replace(/[{};<>\\]|\/\*|\*\//g, "").trim();
function look(saved) {
  const classes = [];
  const all = [];
  const only = { light: [], dark: [] };
  for (const [key, value] of Object.entries(saved)) {
    const [id, theme] = key.split("@");
    const option = byId.get(id);
    if (!option || value === start(option)) continue;
    if (option.kind === "toggle" && value === true) classes.push(id);
    if (option.kind === "select" && option.options.some(([it]) => it === value)) classes.push(String(value));
    if (option.kind === "choice" && option.options.some(([it]) => it === value)) all.push(`--${id}:${value}`);
    if (option.kind === "slider" && Number.isFinite(value)) all.push(`--${id}:${value}${option.unit ?? ""}`);
    if (option.kind === "text" && clean(String(value))) all.push(`--${id}:${clean(String(value))}`);
    if (option.kind === "color" && (theme === "light" || theme === "dark") && COLOR.test(String(value))) only[theme].push(`--${id}:${value}`);
  }
  const rule = (selector, lines) => lines.length ? `${selector}{${lines.join(";")}}` : "";
  return {
    classes,
    css: rule("body.td-options", all) + rule("body.theme-light.td-options", only.light) + rule("body.theme-dark.td-options", only.dark)
  };
}
function next(id, saved) {
  const option = byId.get(id);
  if (option?.kind !== "select") throw new Error(`${id} has no values to go through`);
  const values = option.options.map(([value]) => value);
  return values[(values.indexOf(String(saved[id] ?? values[0])) + 1) % values.length];
}

// plugin/src/main.ts
var inner = (app) => app;
var isDark = () => document.body.classList.contains("theme-dark");
var ThemeOptions = class extends import_obsidian.Plugin {
  saved = {};
  classes = [];
  sheet = null;
  async onload() {
    this.saved = { ...await this.loadData() };
    this.sheet = document.createElement("style");
    this.sheet.id = "td-options";
    document.head.append(this.sheet);
    this.apply();
    this.addSettingTab(new Tab(this.app, this));
    this.commands();
  }
  onunload() {
    document.body.classList.remove("td-options", ...this.classes);
    this.classes = [];
    this.sheet?.remove();
    this.app.workspace.trigger("css-change");
  }
  apply() {
    const { classes, css } = look(this.saved);
    document.body.classList.remove(...this.classes);
    document.body.classList.add("td-options", ...classes);
    this.classes = classes;
    if (this.sheet) this.sheet.textContent = css;
    this.app.workspace.trigger("css-change");
  }
  async set(key, value) {
    const option = byId.get(key.split("@")[0]);
    if (!option || value === start(option)) delete this.saved[key];
    else this.saved[key] = value;
    this.apply();
    await this.saveData(this.saved);
  }
  commands() {
    const add = (id, name, run) => this.addCommand({ id, name, callback: () => void run() });
    const app = inner(this.app);
    const size = (by) => {
      const to = Math.min(30, Math.max(10, Number(app.vault.getConfig("baseFontSize") ?? 16) + by));
      app.vault.setConfig("baseFontSize", to);
      app.updateFontSize();
    };
    add("text-larger", "Increase the size of the text", () => size(1));
    add("text-smaller", "Decrease the size of the text", () => size(-1));
    add("switch-theme", "Switch between light and dark", () => app.changeTheme(isDark() ? "moonstone" : "obsidian"));
    const cycle = (id, what) => add(`next-${id}`, `Next ${what}`, async () => {
      const value = next(id, this.saved);
      await this.set(id, value);
      const option = byId.get(id);
      new import_obsidian.Notice(option.options.find(([it]) => it === value)[1]);
    });
    cycle("td-light", "background in light mode");
    cycle("td-dark", "background in dark mode");
    cycle("table-width", "width of tables");
    cycle("img-width", "width of pictures");
    cycle("iframe-width", "width of embedded pages");
    cycle("chart-width", "width of charts");
    cycle("map-width", "width of maps");
    const each = (id, what, theme) => {
      const option = byId.get(id);
      for (const [value, label] of option.options)
        add(`use-${value}`, `${what}: ${label}`, async () => {
          await this.set(id, value);
          if (isDark() !== (theme === "obsidian")) app.changeTheme(theme);
        });
    };
    each("td-light", "Light background", "moonstone");
    each("td-dark", "Dark background", "obsidian");
    each("td-light-scheme", "Light color scheme", "moonstone");
    each("td-dark-scheme", "Dark color scheme", "obsidian");
    const toggle2 = (id, name) => add(`toggle-${id}`, name, () => this.set(id, !this.saved[id]));
    add("toggle-td-frame-lines", "Toggle lines between the panes", () => this.set("td-frame", this.saved["td-frame"] === "td-frame-lines" ? "td-frame-cards" : "td-frame-lines"));
    toggle2("td-colorful-headings", "Toggle colorful headings");
    toggle2("td-colorful-frame", "Toggle colorful frame");
    toggle2("td-focus-mode", "Toggle focus mode");
    toggle2("img-grid", "Toggle picture grids");
  }
};
var Tab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  plugin;
  display() {
    const { containerEl } = this;
    const open = new Set([...containerEl.querySelectorAll("details[open]")].map((it) => it.getAttribute("data-part")));
    containerEl.empty();
    new import_obsidian.Setting(containerEl).setName("Back to the look of the theme").setDesc("Takes back everything that is set here.").addButton((button) => button.setButtonText("Reset all").onClick(async () => {
      this.plugin.saved = {};
      this.plugin.apply();
      await this.plugin.saveData({});
      this.display();
    }));
    const section = (id, title, note) => {
      const part3 = containerEl.createEl("details", { cls: "td-options-part", attr: { "data-part": id } });
      if (open.has(id)) part3.open = true;
      part3.createEl("summary", { cls: "setting-item setting-item-heading", text: title });
      if (note) part3.createEl("p", { cls: "setting-item-description", text: note });
      return part3;
    };
    this.own(section("obsidian", "Reading and writing", "Settings of Obsidian itself, here as well because they belong to the look."));
    let part2 = containerEl;
    for (const option of OPTIONS) {
      if (option.kind === "heading" && option.level === 1) part2 = section(option.id, option.title, option.note);
      else this.row(part2, option);
    }
  }
  /** Settings that Obsidian keeps. */
  own(part2) {
    const app = inner(this.app);
    new import_obsidian.Setting(part2).setName("Size of the text").addSlider((slider2) => slider2.setLimits(10, 30, 1).setValue(Number(app.vault.getConfig("baseFontSize") ?? 16)).setDynamicTooltip().onChange((value) => {
      app.vault.setConfig("baseFontSize", value);
      app.updateFontSize();
    }));
    const toggle2 = (name, keys) => new import_obsidian.Setting(part2).setName(name).addToggle((it) => it.setValue(keys.every((key) => app.vault.getConfig(key) === true)).onChange((value) => keys.forEach((key) => app.vault.setConfig(key, value))));
    toggle2("Lines of a readable length", ["readableLineLength"]);
    toggle2("Fold headings and lists", ["foldHeading", "foldIndent"]);
    toggle2("Line numbers", ["showLineNumber"]);
  }
  row(part2, option) {
    const { plugin } = this;
    const row = new import_obsidian.Setting(part2).setName(option.title);
    if (option.note) row.setDesc(option.note);
    const now = (key = option.id) => plugin.saved[key] ?? start(option);
    const reset = (keys) => {
      if (keys.some((key) => key in plugin.saved))
        row.addExtraButton((button) => button.setIcon("rotate-ccw").setTooltip("Reset").onClick(async () => {
          for (const key of keys) await plugin.set(key, start(option));
          this.display();
        }));
    };
    switch (option.kind) {
      case "heading":
        row.setHeading();
        break;
      case "toggle":
        row.addToggle((it) => it.setValue(now() === true).onChange((value) => plugin.set(option.id, value)));
        break;
      case "select":
      case "choice":
        row.addDropdown((it) => it.addOptions(Object.fromEntries(option.options.map(([value, label]) => [value, label]))).setValue(String(now())).onChange((value) => plugin.set(option.id, value)));
        break;
      case "slider":
        reset([option.id]);
        row.addSlider((it) => it.setLimits(option.min, option.max, option.step).setValue(Number(now())).setDynamicTooltip().onChange((value) => plugin.set(option.id, value)));
        break;
      case "text":
        row.addText((it) => it.setPlaceholder(option.start).setValue(String(plugin.saved[option.id] ?? "")).onChange((value) => plugin.set(option.id, value)));
        break;
      case "color":
        reset([`${option.id}@light`, `${option.id}@dark`]);
        for (const theme of ["light", "dark"])
          row.addColorPicker((it) => it.setValue(String(plugin.saved[`${option.id}@${theme}`] ?? (theme === "light" ? "#ffffff" : "#000000"))).onChange((value) => plugin.set(`${option.id}@${theme}`, value)));
        break;
    }
  }
};
