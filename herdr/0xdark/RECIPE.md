# 0xdark

A black, high-contrast Herdr window in the Neon colors of the [0xdark theme collection](https://github.com/0xjuanma/dark): hot pink for focus and "needs you", cyan for working agents, green for done. Spaces and agents sit on the left, the active tab's panes in the middle, and Files above Changes on the right. Each agent gets its own sharp geometric icon, neon color and spinner, picked at random and kept from then on. Its spinner runs as a full-width band across the agent's row while it works.

![0xdark](preview.png)

## What you see

Left to right, on a black (`#000000`) window with 1px `#1a1a1a` dividers that turn hot pink (`#ff0055`) on hover and drag:

- **Sidebar, 260px** (drag 180–420px). Two blocks:
  - **Spaces** (weight 1, at least 90px): a "Spaces" header with a sharp `+`. Each space row is the stock height. In place of the colored letter avatar, it has an 18px near-black tile (`#0d0d0d`) with a 1px border, holding a 12px icon in one of six neon colors (`#00ffff`, `#ff0055`, `#ff0088`, `#00ff88`, `#ffff00`, `#4488ff`). Worktree rows keep a branch icon.
  - **Agents** (weight 2, at least 120px): rows grouped by space or by priority ("Needs you", "Done", "Working", "Idle"). Each agent row is two lines, 50px tall:
    - a 34px icon tile on the left (one of 25 original geometric marks: hexagon, triangle, diamond, framed square, ring and dot, plus, cross, double chevron, bolt, bars, checker grid, half moon, target, arrow, orbit, pentagon, sparkle, brackets, double slash, zigzag, stacked chevrons, hourglass, cube, node graph, crosshair)
    - top line: the status mark, then the name
    - bottom line: a model badge for Claude Code agents (for example "Opus 5.5", outlined in the agent's own color), then how long it has been in that state
- **Center** (weight 3, at least 360px):
  - **Tab strip, 30px:** stock tabs with sharp icons (`+`, close, Files, Changes).
  - **Active tab's panes:** 4px gaps, 1px `#1a1a1a` borders, a 1px hot-pink border on the focused pane, and a 0.2 veil over unfocused panes. Terminals have 8×14px padding. Each pane has a 28px header: for an agent, its icon tile (18px) in place of the program icon, then the name and folder. Hovering shows sharp split-right, split-down, zoom and close buttons.
- **Right panel, 340px** (drag 240–700px):
  - **Files** (weight 3): a header with a 2×12px hot-pink bar, "Files" and the folder name in cyan (`#00cccc`). Rows are 26px with 2px corners: cyan folder icons, muted file names, a hot-pink chevron on open folders, and a 2px hot-pink edge on the file being previewed. Git state shows as a boxed mark.
  - **Changes** (weight 2): the same pink-bar title, boxed git marks per file, and square-cornered (2px) commit field and button.

Text is Herdr's default UI font. Every color comes from the 0xdark theme (`themes/0xdark.json`). The layout's root `colors` also carries the same values.

## How it behaves

- **Working:** only in the agent list. The agent's row gets a full-width cyan band above its icon and name. Each agent keeps one of six bands, picked at random the first time:
  1. a row of arcs, each turning at its own speed
  2. braille dots `⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏` rolling across in a wave
  3. equalizer bars bouncing at different speeds
  4. a scanline sweeping edge to edge
  5. the whole band breathing in and out
  6. glitch blocks `▖▘▝▗░▒▓█` flickering out of step

  Helper rows and the folded sidebar use a small 17px version of the same spinner. Tabs and pane headers show only a still 6px cyan square, and the picker a cyan `●`.
- **Needs you (blocked):** the agent row, the space row and the tab pulse hot pink behind their content (opacity 0.04 to 0.22 over 1.6s). A "Needs you" pill (pane header; agent rows when grouped by space or pinned) or a `!` tile (agent rows in the default priority sort, tabs, space rows, the folded rail) blinks (opacity 0.25 to 1 over 1s). The Dock icon shows how many agents need you (macOS).
- **Done:** a green (`#00ff88`) tick springs in with a small overshoot in the agent row, the tab, the pane header and the folded spaces rail. It springs again the next time that agent finishes.
- **Idle:** a gray ring (`#555555`).
- **Git marks** in Files and Changes, as boxed 2px-line icons:
  - added or untracked: green `+`
  - modified: yellow (`#ffff00`) filled square
  - deleted: hot-pink `−`
  - conflict: hot-pink `×`
- **Clicks and keys:**
  - Clicking a row focuses that agent or space; hovering an agent shows a pin button.
  - `cmd-p` opens the 0xdark picker. It is the stock "Go to…" picker with space icon tiles, a sharp search icon and a blinking dot for tabs that need you.
  - Everything else is stock Herdr.
- **What moves:** the active agent bands, the needs-you pulse and blink, and the done tick. All are native `spin`, `frames`, `loop` and `spring` animations, with no redraw timers. The one exception is a single 40ms redraw that starts each tick's spring.

## Built from

- **Layout** `layouts/0xdark.json`:
  - The root is a `row` with title "0xdark", `theme: "0xdark"`, background `chrome`, `terminal_padding: [8, 14]`, a 1px divider (`border`, hover and active `accent`), and a `colors` object with every theme color except the cursor.
  - It has three children:
    - `sidebar`: a column, 260px, min 180, max 420. It holds `spaces` (block, weight 1, min 90, `0xdark-spaces`) and `agents` (block, weight 2, min 120, `0xdark-agents`).
    - `work`: a column, weight 3, min 360. It holds `tabs` (block, 30px, `0xdark-tabs`) and `main` (block, background `chrome`).
      - `main` holds `{tab: "active"}`.
      - Its pane frame: gap 4, background `background`, border 1 `border`, focus 1 `accent`, veil 0.2, `lone: true`, and a header 28px high from `0xdark-pane`.
    - `panel`: a column, 340px, min 240, max 700. It holds `files` (block, weight 3, min 120, `0xdark-files`, props `{bare: true}`) and `changes` (block, weight 2, min 100, `0xdark-changes`, props `{bare: true}`).
- **Theme** `themes/0xdark.json`:
  - background `#000000`, foreground `#cccccc`, selection `#004d4d`, cursor `#00ffff`
  - ANSI: `#1a1a1a #ff0055 #00ff88 #ffff00 #4488ff #ff0088 #00cccc #cccccc #555555 #ff6699 #66ffaa #ffff66 #88bbff #ff66cc #00ffff #ffffff`
  - Panel colors: canvas and chrome `#000000`; surface and popover `#0d0d0d`; raised and selected `#1a1a1a`; hover `#141414`; border `#1a1a1a`; input `#404040`; muted `#aaaaaa`; dim `#666666`; accent and solid `#ff0055` on `#ffffff`; working `#00ffff`; blocked `#ff0055`; done `#00ff88`; idle and unknown `#555555`.
  - Mapped from the collection's Neon variant. Blue `#4488ff` comes from its Sunset variant.
- **Mods:** all seven are modified copies of Herdr's shipped mods (`mod.json` records `cloned_from`, version 0.1.21). Their changes are marked with `0xdark` comments.
  - `0xdark-agents` (from `agents`): the two-line rows, bands, icons, model badge (`models.js`) and Dock badge (`setBadge`).
    - It holds the shared assets every other 0xdark mod loads by path:
      - `icons/a01.svg` to `a25.svg`: agent and space marks, from `gen_icons.py`
      - `ui/*.svg`: the sharp interface icons, from `gen_ui.py`
      - `arc.svg`: the arc spinner
      - `tick.svg`: the done tick
    - `neon.js` holds the shared look: spinners, bands, icon tiles, blink and pulse, `Ticks` (the spring tick), `diffMark` and `panelTitle`. Mods can't import from each other, so `sync.sh` copies `neon.js` into every 0xdark mod.
  - `0xdark-spaces` (from `spaces`), `0xdark-tabs` (from `tabs`), `0xdark-pane` (from `pane`), `0xdark-files` (from `files`), `0xdark-changes` (from `changes`), `0xdark-picker` (from `picker`, opened by `keys.json`).
- **Shared state:** spinner and icon choices live in `shared("0xdark.spinners")`, `shared("0xdark.marks")` (by terminal address) and `shared("0xdark.spaceMarks")` (by space id), so every panel shows the same one.
- **`herdr` functions and commands:** `agents`, `terminals`, `panes`, `spaces`, `focused`, `layout`, `theme`, `settings`, `shared`/`setShared`, `setAgentOrder`, `setBadge`, `hc`, `exec`, `readTextFile`, `home`, `checking`, `openOverlay` (the shipped `menu`, `new-menu` and `machine-add`), and `run` with `pane.focus`, `pane.split`, `pane.zoom`, `pane.close`, `tab.select`, `tab.new`, `tab.close`, `tab.move`, `tab.rename`, `space.select`, `space.new`, `space.move`, `terminal.pin`, `terminal.peek`, `layout.resize`, `layout.show`, `layout.hide`, `layout.select`, `app.settings` and `window.minimize`/`maximize`/`close`.
- **Programs it runs and files it reads:**
  - `0xdark-files`, `0xdark-changes` and `0xdark-spaces` run `git` (stock behavior). Files lists folders with `sh`, or `powershell` on Windows (stock).
  - `0xdark-spaces` and `0xdark-picker` run `hc machine ls`; Spaces also runs `hc` to reconnect remote machines (stock).
  - The model badge in `0xdark-agents/models.js` is new. Every 5 seconds, while the window is visible, for each local Claude Code agent it:
    - runs `hc get <terminal> --json` to find the agent's process id
    - reads `~/.claude/sessions/<pid>.json`
    - runs `tail -c 262144` on that session's transcript in `~/.claude/projects/`
    - takes the model name from the last reply

  Nothing is sent over the network.
- **Art:** all icons are original 24×24 SVGs drawn for 0xdark. The two Python generators rebuild them (`python3 -I gen_icons.py icons`, `python3 -I gen_ui.py ui`).

## Watch out

- **Install the theme too.** Copy `themes/0xdark.json` to `~/.config/herdr-app/themes/`. The layout's root `colors` already carries every theme color Herdr's `colors` can set: the terminal background, foreground, selection, all 16 ANSI colors and every panel color. The cursor color (`#00ffff`) can't be set there, so without the theme file the cursor falls back to the base theme's.
- **Merge `keys.json`** (`cmd-p` opens `0xdark-picker`). Without it, `cmd-p` opens the stock picker. `cmd` is macOS's key; elsewhere, bind the picker yourself.
- **Keep the mod names.** Every 0xdark mod loads icons from `mods/0xdark-agents/`. Renaming a mod on install, or leaving out `0xdark-agents`, breaks the icons in the others.
- **After editing `neon.js`** in `0xdark-agents`, run `sync.sh` so every mod gets the change.
- **Band width:** the agent band's width comes from the sidebar's width, so it can lag a moment while you drag the sidebar edge.
- **A terminal in two blocks flickers.** Showing the focused agent in its own block as well as the tab made both resize constantly. This layout shows terminals only through the active tab.
- **Stacks can't take tab headers.** This Herdr version rejected `"header": "tabs"` on a `stack` ("expected struct Header"), so Files and Changes are a column, not a tabbed stack. The tab strip's Files and Changes buttons are stock: they target a `panel-body` stack this layout doesn't have, so they only show the right panel and never hide it.
- **Model badges are Claude Code only**, and only for agents on this machine. Other agents show no badge.
- **Typings aren't included.** `gpui-kit.d.ts` and `jsconfig.json` are left out; `herdr-app types <mod folder>` writes them again.
- **Dark only.** The layout sets hex colors, which apply in light mode too.

## Done when

- `herdr-app check mods/0xdark-<name>` passes for all seven mods, and `layout.switch {"name":"0xdark"}` loads with no errors in `herdr-app status`.
- The window is black, with a hot-pink border on the focused pane and pink dividers when dragged.
- Each space and agent shows an icon tile, and the same agent shows the same icon in the sidebar and its pane header after a restart.
- A working agent's row shows a full-width cyan band; a second agent can get a different band. The tab strip and pane header show only a still cyan square.
- An agent waiting on you pulses pink in the sidebar and tab, blinks "Needs you", and puts a count on the Dock icon. When it finishes, a green tick springs in.
- Claude Code agents show a model badge such as "Opus 5.5" within about 5 seconds.
- Files shows cyan folders and boxed git marks. Changes shows the pink-bar title and square buttons.
- `cmd-p` opens the "Go to…" picker with space icon tiles.
