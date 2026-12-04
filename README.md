## Overview

This plugin enables you to hide certain parts of the Obsidian UI. Note that your CSS theme may override Hider.

- Hide tab bar (can be bound to a hotkey)
- Hide status bar (can be bound to a hotkey)
- Hide vault name (also hides the Settings and vault switcher icons)
- Hide scrollbars
- Hide sidebar toggle buttons
- Hide file explorer buttons
- Hide search suggestions
- Hide count of search term matches
- Hide tooltips
- Hide instructions in prompts
- Hide properties in Reading view

## Making your theme compatible with Hider

Hider injects the following classes on the `body` element when features are toggled on.

| Toggle                     | Class                       |
| -------------------------- | --------------------------- |
| Status bar                 | `.hider-status`             |
| Tab bar                    | `.hider-tabs`               |
| Vault name                 | `.hider-vault`              |
| Scrollbars                 | `.hider-scroll`             |
| Sidebar toggle buttons     | `.hider-sidebar-buttons`    |
| File explorer buttons      | `.hider-file-nav-header`    |
| Search suggestions         | `.hider-search-suggestions` |
| Search term counts         | `.hider-search-counts`      |
| Tooltips                   | `.hider-tooltips`           |
| Instructions               | `.hider-instructions`       |
| Properties in Reading view | `.hider-meta`               |
