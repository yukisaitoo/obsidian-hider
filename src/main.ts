import type { App, SettingDefinitionItem } from "obsidian";
import { Plugin, PluginSettingTab } from "obsidian";

interface HiderSettings {
  hideStatus: boolean;
  hideTabs: boolean;
  hideScroll: boolean;
  hideSidebarButtons: boolean;
  hideTooltips: boolean;
  hideFileNavButtons: boolean;
  hideSearchSuggestions: boolean;
  hideSearchCounts: boolean;
  hideInstructions: boolean;
  hidePropertiesReading: boolean;
  hideVault: boolean;
}

type SettingKey = keyof HiderSettings;

const DEFAULT_SETTINGS: HiderSettings = {
  hideStatus: false,
  hideTabs: false,
  hideScroll: false,
  hideSidebarButtons: false,
  hideTooltips: false,
  hideFileNavButtons: false,
  hideSearchSuggestions: false,
  hideSearchCounts: false,
  hideInstructions: false,
  hidePropertiesReading: false,
  hideVault: false,
};

const BODY_CLASSES: Record<SettingKey, string> = {
  hideStatus: "hider-status",
  hideTabs: "hider-tabs",
  hideScroll: "hider-scroll",
  hideSidebarButtons: "hider-sidebar-buttons",
  hideTooltips: "hider-tooltips",
  hideSearchSuggestions: "hider-search-suggestions",
  hideFileNavButtons: "hider-file-nav-header",
  hideSearchCounts: "hider-search-counts",
  hideInstructions: "hider-instructions",
  hidePropertiesReading: "hider-meta",
  hideVault: "hider-vault",
};

export default class Hider extends Plugin {
  settings: HiderSettings = { ...DEFAULT_SETTINGS };

  async onload() {
    await this.loadSettings();

    this.addSettingTab(new HiderSettingTab(this.app, this));

    this.addCommand({
      id: "toggle-tab-containers",
      name: "Toggle tab bar",
      callback: () => this.toggle("hideTabs"),
    });
    this.addCommand({
      id: "toggle-hider-status",
      name: "Toggle status bar",
      callback: () => this.toggle("hideStatus"),
    });
    this.updateStyle();
  }

  onunload() {
    document.body.classList.remove(...Object.values(BODY_CLASSES));
  }

  async loadSettings() {
    this.settings = { ...DEFAULT_SETTINGS, ...(await this.loadData()) };
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  private toggle(key: SettingKey) {
    this.settings[key] = !this.settings[key];
    void this.saveSettings();
    this.updateStyle();
  }

  updateStyle() {
    for (const [key, className] of Object.entries(BODY_CLASSES)) {
      document.body.classList.toggle(
        className,
        this.settings[key as SettingKey],
      );
    }
  }
}

class HiderSettingTab extends PluginSettingTab {
  plugin: Hider;

  constructor(app: App, plugin: Hider) {
    super(app, plugin);
    this.plugin = plugin;
  }

  getSettingDefinitions(): SettingDefinitionItem<SettingKey>[] {
    return [
      {
        type: "group",
        heading: "Interface",
        items: [
          {
            name: "Hide tab bar",
            desc: "Hides the tab container at the top of the window.",
            control: { type: "toggle", key: "hideTabs" },
          },
          {
            name: "Hide status bar",
            desc: "Hides word count, character count and backlink count.",
            control: { type: "toggle", key: "hideStatus" },
          },
          {
            name: "Hide vault name",
            desc: "Hides your vault profile. Warning: this also hides access to the Settings and vault switcher icons. You can use hotkeys or the command palette to open them.",
            control: { type: "toggle", key: "hideVault" },
          },
          {
            name: "Hide scroll bars",
            desc: "Hides all scroll bars.",
            control: { type: "toggle", key: "hideScroll" },
          },
          {
            name: "Hide sidebar toggle buttons",
            desc: "Hides both sidebar buttons.",
            control: { type: "toggle", key: "hideSidebarButtons" },
          },
          {
            name: "Hide tooltips",
            desc: "Hides all tooltips.",
            control: { type: "toggle", key: "hideTooltips" },
          },
        ],
      },
      {
        type: "group",
        heading: "File explorer",
        items: [
          {
            name: "Hide file explorer buttons",
            desc: "Hides buttons at the top of file explorer (new file, new folder, etc).",
            control: { type: "toggle", key: "hideFileNavButtons" },
          },
        ],
      },
      {
        type: "group",
        heading: "Search",
        items: [
          {
            name: "Hide search suggestions",
            desc: "Hides suggestions in search pane.",
            control: { type: "toggle", key: "hideSearchSuggestions" },
          },
          {
            name: "Hide count of search term matches",
            desc: "Hides the number of matches within each search result.",
            control: { type: "toggle", key: "hideSearchCounts" },
          },
        ],
      },
      {
        type: "group",
        heading: "Other",
        items: [
          {
            name: "Hide instructions",
            desc: "Hides instructional tips in quick switcher and command palette.",
            control: { type: "toggle", key: "hideInstructions" },
          },
          {
            name: "Hide properties in Reading view",
            desc: "Hides the properties section in Reading view.",
            control: { type: "toggle", key: "hidePropertiesReading" },
          },
        ],
      },
    ];
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    await super.setControlValue(key, value);
    this.plugin.updateStyle();
  }
}
