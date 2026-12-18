<div align="center">
  <h1>Dark</h1>
</div>

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![Themes](https://img.shields.io/badge/themes-10-000000)

A collection of ten carefully crafted dark themes for VS Code & Cursor: one set to rule them all.
</div>

## Themes

| Theme | Type | Primary | Secondary |
|-------|------|---------|-----------|
| **Neon** | vibrant | ![](https://img.shields.io/badge/-%20-FF0055?style=flat-square) | ![](https://img.shields.io/badge/-%20-00FFFF?style=flat-square) |
| **Purple** | vibrant | ![](https://img.shields.io/badge/-%20-FF00FF?style=flat-square) | ![](https://img.shields.io/badge/-%20-00FFFF?style=flat-square) |
| **Lime** | vibrant | ![](https://img.shields.io/badge/-%20-00FF00?style=flat-square) | ![](https://img.shields.io/badge/-%20-FF4081?style=flat-square) |
| **Sunset** | vibrant | ![](https://img.shields.io/badge/-%20-FF6B00?style=flat-square) | ![](https://img.shields.io/badge/-%20-4488FF?style=flat-square) |
| **Mono** | mono | ![](https://img.shields.io/badge/-%20-00BFFF?style=flat-square) | ![](https://img.shields.io/badge/-%20-87CEEB?style=flat-square) |
| **Ocean** | soft | ![](https://img.shields.io/badge/-%20-5F8A9A?style=flat-square) | ![](https://img.shields.io/badge/-%20-8AB0A0?style=flat-square) |
| **Rose** | soft | ![](https://img.shields.io/badge/-%20-E07090?style=flat-square) | ![](https://img.shields.io/badge/-%20-F0A0B0?style=flat-square) |
| **Minimal Coral** | minimal | ![](https://img.shields.io/badge/-%20-FF6B6B?style=flat-square) | ![](https://img.shields.io/badge/-%20-4ECDC4?style=flat-square) |
| **Minimal Indigo** | minimal | ![](https://img.shields.io/badge/-%20-6B5BFF?style=flat-square) | ![](https://img.shields.io/badge/-%20-FFD166?style=flat-square) |
| **Minimal Crimson** | minimal | ![](https://img.shields.io/badge/-%20-E63946?style=flat-square) | ![](https://img.shields.io/badge/-%20-A8DADC?style=flat-square) |

## Installation

```bash
curl -LO https://github.com/0xjuanma/dark/raw/main/the-one-dark-theme-collection-0.5.0.vsix
code --install-extension the-one-dark-theme-collection-0.5.0.vsix
```

## Build from Source

Requires [Node.js](https://nodejs.org/).

```bash
npm install -g @vscode/vsce
vsce package
code --install-extension *.vsix
```

## Usage

`Cmd+Shift+P` → `Preferences: Color Theme` → Select any `0xDark` theme

## Herdr

This repo also holds **0xdark**, a [Herdr](https://herdr.dev) layout and theme in the Neon palette. See [`herdr/0xdark`](herdr/0xdark) and its [recipe](herdr/0xdark/RECIPE.md) for install steps. The `herdr/` folder is left out of the VS Code extension.
