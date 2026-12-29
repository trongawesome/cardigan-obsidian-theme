import { type App, Notice, Plugin, PluginSettingTab, Setting } from 'obsidian'
import { OPTIONS, type Option } from '../../scripts/options'
import { byId, look, next, type Saved, start } from './look'

/** What Obsidian has, but does not describe in its types. */
interface Inner {
  changeTheme(theme: 'moonstone' | 'obsidian'): void
  updateFontSize(): void
  vault: { getConfig(key: string): unknown; setConfig(key: string, value: unknown): void }
}
const inner = (app: App) => app as unknown as Inner
const isDark = () => document.body.classList.contains('theme-dark')

export default class ThemeOptions extends Plugin {
  saved: Saved = {}
  private classes: string[] = []
  private sheet: HTMLStyleElement | null = null

  async onload() {
    this.saved = { ...((await this.loadData()) as Saved | null) }
    this.sheet = document.createElement('style')
    this.sheet.id = 'td-options'
    document.head.append(this.sheet)
    this.apply()
    this.addSettingTab(new Tab(this.app, this))
    this.commands()
  }

  onunload() {
    document.body.classList.remove('td-options', ...this.classes)
    this.classes = []
    this.sheet?.remove()
    this.app.workspace.trigger('css-change')
  }

  apply() {
    const { classes, css } = look(this.saved)
    document.body.classList.remove(...this.classes)
    document.body.classList.add('td-options', ...classes)
    this.classes = classes
    if (this.sheet) this.sheet.textContent = css
    // The graph and the canvas read their colors only when they are told to.
    this.app.workspace.trigger('css-change')
  }

  async set(key: string, value: string | number | boolean) {
    const option = byId.get(key.split('@')[0]!)
    if (!option || value === start(option)) delete this.saved[key]
    else this.saved[key] = value
    this.apply()
    await this.saveData(this.saved)
  }

  private commands() {
    const add = (id: string, name: string, run: () => unknown) => this.addCommand({ id, name, callback: () => void run() })
    const app = inner(this.app)

    const size = (by: number) => {
      const to = Math.min(30, Math.max(10, Number(app.vault.getConfig('baseFontSize') ?? 16) + by))
      app.vault.setConfig('baseFontSize', to)
      app.updateFontSize()
    }
    add('text-larger', 'Increase the size of the text', () => size(1))
    add('text-smaller', 'Decrease the size of the text', () => size(-1))
    add('switch-theme', 'Switch between light and dark', () => app.changeTheme(isDark() ? 'moonstone' : 'obsidian'))

    const cycle = (id: string, what: string) =>
      add(`next-${id}`, `Next ${what}`, async () => {
        const value = next(id, this.saved)
        await this.set(id, value)
        const option = byId.get(id) as Extract<Option, { kind: 'select' }>
        new Notice(option.options.find(([it]) => it === value)![1])
      })
    cycle('td-light', 'background in light mode')
    cycle('td-dark', 'background in dark mode')
    cycle('table-width', 'width of tables')
    cycle('img-width', 'width of pictures')
    cycle('iframe-width', 'width of embedded pages')
    cycle('chart-width', 'width of charts')
    cycle('map-width', 'width of maps')

    // One command for each value, which also switches to the theme that it is for.
    const each = (id: string, what: string, theme: 'moonstone' | 'obsidian') => {
      const option = byId.get(id) as Extract<Option, { kind: 'select' }>
      for (const [value, label] of option.options)
        add(`use-${value}`, `${what}: ${label}`, async () => {
          await this.set(id, value)
          if (isDark() !== (theme === 'obsidian')) app.changeTheme(theme)
        })
    }
    each('td-light', 'Light background', 'moonstone')
    each('td-dark', 'Dark background', 'obsidian')
    each('td-light-scheme', 'Light color scheme', 'moonstone')
    each('td-dark-scheme', 'Dark color scheme', 'obsidian')

    const toggle = (id: string, name: string) => add(`toggle-${id}`, name, () => this.set(id, !this.saved[id]))
    add('toggle-td-frame-lines', 'Toggle lines between the panes', () => this.set('td-frame', this.saved['td-frame'] === 'td-frame-lines' ? 'td-frame-cards' : 'td-frame-lines'))
    toggle('td-colorful-headings', 'Toggle colorful headings')
    toggle('td-colorful-frame', 'Toggle colorful frame')
    toggle('td-focus-mode', 'Toggle focus mode')
    toggle('img-grid', 'Toggle picture grids')
  }
}

class Tab extends PluginSettingTab {
  constructor(app: App, private plugin: ThemeOptions) {
    super(app, plugin)
  }

  display() {
    const { containerEl } = this
    const open = new Set([...containerEl.querySelectorAll('details[open]')].map((it) => it.getAttribute('data-part')))
    containerEl.empty()

    new Setting(containerEl)
      .setName('Back to the look of the theme')
      .setDesc('Takes back everything that is set here.')
      .addButton((button) => button.setButtonText('Reset all').onClick(async () => {
        this.plugin.saved = {}
        this.plugin.apply()
        await this.plugin.saveData({})
        this.display()
      }))

    const section = (id: string, title: string, note?: string) => {
      const part = containerEl.createEl('details', { cls: 'td-options-part', attr: { 'data-part': id } })
      if (open.has(id)) part.open = true
      part.createEl('summary', { cls: 'setting-item setting-item-heading', text: title })
      if (note) part.createEl('p', { cls: 'setting-item-description', text: note })
      return part
    }

    this.own(section('obsidian', 'Reading and writing', 'Settings of Obsidian itself, here as well because they belong to the look.'))
    let part = containerEl
    for (const option of OPTIONS) {
      if (option.kind === 'heading' && option.level === 1) part = section(option.id, option.title, option.note)
      else this.row(part, option)
    }
  }

  /** Settings that Obsidian keeps. */
  private own(part: HTMLElement) {
    const app = inner(this.app)
    new Setting(part).setName('Size of the text').addSlider((slider) => slider
      .setLimits(10, 30, 1).setValue(Number(app.vault.getConfig('baseFontSize') ?? 16)).setDynamicTooltip()
      .onChange((value) => { app.vault.setConfig('baseFontSize', value); app.updateFontSize() }))
    const toggle = (name: string, keys: string[]) => new Setting(part).setName(name).addToggle((it) => it
      .setValue(keys.every((key) => app.vault.getConfig(key) === true)).onChange((value) => keys.forEach((key) => app.vault.setConfig(key, value))))
    toggle('Lines of a readable length', ['readableLineLength'])
    toggle('Fold headings and lists', ['foldHeading', 'foldIndent'])
    toggle('Line numbers', ['showLineNumber'])
  }

  private row(part: HTMLElement, option: Option) {
    const { plugin } = this
    const row = new Setting(part).setName(option.title)
    if (option.note) row.setDesc(option.note)
    const now = (key = option.id) => plugin.saved[key] ?? start(option)
    /** A button that takes one option back; without it, there is no way to see or undo a single change. */
    const reset = (keys: string[]) => {
      if (keys.some((key) => key in plugin.saved))
        row.addExtraButton((button) => button.setIcon('rotate-ccw').setTooltip('Reset').onClick(async () => {
          for (const key of keys) await plugin.set(key, start(option))
          this.display()
        }))
    }
    switch (option.kind) {
      case 'heading':
        row.setHeading()
        break
      case 'toggle':
        row.addToggle((it) => it.setValue(now() === true).onChange((value) => plugin.set(option.id, value)))
        break
      case 'select':
      case 'choice':
        row.addDropdown((it) => it.addOptions(Object.fromEntries(option.options.map(([value, label]) => [value, label])))
          .setValue(String(now())).onChange((value) => plugin.set(option.id, value)))
        break
      case 'slider':
        reset([option.id])
        row.addSlider((it) => it.setLimits(option.min, option.max, option.step).setValue(Number(now())).setDynamicTooltip()
          .onChange((value) => plugin.set(option.id, value)))
        break
      case 'text':
        row.addText((it) => it.setPlaceholder(option.start).setValue(String(plugin.saved[option.id] ?? '')).onChange((value) => plugin.set(option.id, value)))
        break
      case 'color':
        reset([`${option.id}@light`, `${option.id}@dark`])
        for (const theme of ['light', 'dark'] as const)
          row.addColorPicker((it) => it.setValue(String(plugin.saved[`${option.id}@${theme}`] ?? (theme === 'light' ? '#ffffff' : '#000000')))
            .onChange((value) => plugin.set(`${option.id}@${theme}`, value)))
        break
    }
  }
}
