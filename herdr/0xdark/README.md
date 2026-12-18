# 0xdark

A black, high-contrast layout and theme for [Herdr](https://herdr.dev), in the Neon colors of the
[0xdark theme collection](https://github.com/0xjuanma/dark): hot pink for focus and "needs you",
cyan for working agents, green for done.

![0xdark: spaces and agents on the left, panes in the middle, files and changes on the right](preview.png)

## The window

- **Sidebar** (left): **Spaces** above **Agents**. Agents sort by priority ("Needs you", "Done",
  "Working", "Idle") or group by space.
- **Center**: the tab strip, then the active tab's panes. The focused pane has a hot-pink border;
  the others are slightly dimmed. Each pane's header shows the agent's icon, name and folder, with
  split, zoom and close buttons on hover.
- **Right panel**: **Files** above **Changes**.

Drag the dividers to resize the sidebar and the right panel; they turn hot pink as you do.

## Agent states

| State | In the agent list | Elsewhere |
|---|---|---|
| Working | A full-width cyan band across the row | A still cyan square on the tab and pane header |
| Needs you | The row pulses hot pink; a `!` or "Needs you" blinks | The space, tab and pane header pulse and blink too; the Dock icon shows a count (macOS) |
| Done | A green tick springs in | The same tick on the tab and pane header |
| Idle | A gray ring | |

The working band comes in six styles: turning arcs, a braille wave, equalizer bars, a scanline, a
breathing bar and glitch blocks. Each agent gets one at random and keeps it.

## Icons, badges and git marks

- **Agent marks**: 25 geometric icons (hexagon, bolt, orbit, hourglass and so on) in six neon
  colors. Each agent and space gets a random pair and keeps it; an agent's mark is the same in the
  sidebar and its pane header.
- **Interface icons**: 26 sharp-cornered icons for folders, splits, zoom, search and the rest, drawn
  for 0xdark like the marks.
- **Model badges**: Claude Code agents on this machine show their model, such as "Opus 5.5". Every 5
  seconds while the window is visible, 0xdark asks Herdr for the agent's process id, then reads its
  session file and the end of its transcript under `~/.claude/`. It only takes the model name, and
  the badge makes no network requests. Other agents show no badge.
- **Git marks** in Files and Changes: a boxed green `+` for added or untracked, a yellow square for
  modified, a hot-pink `−` for deleted and `×` for a conflict.

## Picker

`cmd-p` opens "Go to…": type to filter tabs, spaces and agents, move with the arrows and press Enter
to go. Spaces that need you come first. `cmd` is macOS's key; elsewhere, bind `mod.open:0xdark-picker`
to a key of your own in Herdr's `keys.json`.

## Colors

| Color | Used for |
|---|---|
| `#000000` | Window and terminal background |
| `#0d0d0d` / `#1a1a1a` | Icon tiles and popovers / borders and selected rows |
| `#cccccc` / `#aaaaaa` / `#666666` | Text / muted / dim |
| `#ff0055` | Accent, focus, needs you, deleted |
| `#00ffff` | Working, cursor |
| `#00cccc` | Folder icons |
| `#00ff88` | Done, added |
| `#ffff00` | Modified |
| `#555555` | Idle |

Marks use `#00ffff`, `#ff0055`, `#ff0088`, `#00ff88`, `#ffff00` and `#4488ff`. The full palette is in
[themes/0xdark.json](themes/0xdark.json). 0xdark is dark only, also in light mode.

## Install

Ask your coding agent to add the 0xdark layout from this folder. It installs by
[RECIPE.md](RECIPE.md): the layout, the seven `0xdark-*` mods (keep their names, they share icons by
path) and the `cmd-p` line in [keys.json](keys.json).

Have it copy the theme too, `themes/0xdark.json` into `~/.config/herdr-app/themes/`. The layout
carries every other color itself, but without the theme file you lose the cyan cursor.

## Maintaining it

[save.sh](save.sh) copies a live 0xdark setup back into this folder. It needs `jq`, `rsync` and
`herdr-app`, checks each mod and scans for personal data. It only writes here, never to your Herdr
config. Review the result with `git diff`, and update RECIPE.md if the behavior changed.

## License

MIT ([LICENSE](../../LICENSE)) for the layout, theme, icons and other new files. The seven mods are
modified copies of mods that ship with Herdr 0.1.21, under Herdr's Apache License 2.0
([LICENSE-HERDR](LICENSE-HERDR)). [NOTICE](NOTICE) says which is which.
