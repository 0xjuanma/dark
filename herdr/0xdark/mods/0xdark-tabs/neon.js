// 0xdark shared look: spinners, agent/space marks, needs-you blink and pulse, the done tick.
// Canonical copy lives in mods/0xdark-agents/neon.js; sync.sh copies it into every 0xdark mod
// (mods can't import from each other). Choices live in shared state so every mod agrees:
// shared("0xdark.spinners"), shared("0xdark.marks"), shared("0xdark.spaceMarks").
import { div, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { shared, setShared } from "herdr";

export const UI = (name) => `mods/0xdark-agents/ui/${name}.svg`;
export const BRAILLE = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
export const GLITCH = ["▖", "▘", "▝", "▗", "░", "▒", "▓", "█", "▓", "▒"];
// Neon colors for marks and badges (from the 0xdark Neon palette).
export const MARK_COLORS = ["#00ffff", "#ff0055", "#ff0088", "#00ff88", "#ffff00", "#4488ff"];
export const SLOT = 17;
export const BAND_H = 10;

// A kept random choice per key, in shared state (older choices in this mod's localStorage carry over).
function pick(name, key, make) {
  if (!key) return make();
  let map = shared(name);
  if (!map || typeof map !== "object") {
    try { map = JSON.parse(localStorage.getItem(name) ?? "{}") ?? {}; } catch { map = {}; }
  }
  if (map[key] == null) {
    map = { ...map, [key]: make() };
    setShared(name, map);
    try { localStorage.setItem(name, JSON.stringify(map)); } catch {}
  }
  return map[key];
}

export const spinnerOf = (address) => pick("0xdark.spinners", address, () => Math.floor(Math.random() * SPINNERS.length)) % SPINNERS.length;
const randomLook = () => ({ icon: 1 + Math.floor(Math.random() * 25), color: Math.floor(Math.random() * MARK_COLORS.length) });
export const lookOf = (address) => pick("0xdark.marks", address, randomLook);
export const markColor = (address) => MARK_COLORS[lookOf(address).color % MARK_COLORS.length];

// A sharp neon glyph on a black tile with a thin border in its color.
function tile(look, size, inner) {
  const color = MARK_COLORS[look.color % MARK_COLORS.length];
  return h_flex().size(size).flex_none().items_center().justify_center().rounded(4).bg("#0d0d0d").border(1).border_color(color + "55")
    .child(svg(`mods/0xdark-agents/icons/a${String(look.icon).padStart(2, "0")}.svg`).size(inner ?? Math.round(size * 0.6)).text_color(color));
}
export const mark = (address, size, inner) => tile(lookOf(address), size, inner);
export const spaceMark = (id, size = 18, inner = 12) => tile(pick("0xdark.spaceMarks", id, randomLook), size, inner);

// Small spinners (sized for a 17px slot). Each takes the theme and a key for ids.
export const SPINNERS = [
  (t) => svg("mods/0xdark-agents/arc.svg").size(14.5).flex_none().text_color(t.working).spin(800),
  (t) => div().text_size(14.5).text_color(t.working).frames(BRAILLE, 80),
  (t, key) => h_flex().h(14.5).gap(1.2).items_end().children([620, 820, 520].map((period, i) =>
    div().id(`eq-${key}-${i}`).w(2.4).h(5).bg(t.working).loop("height", { from: 3.6, to: 14.5, period }))),
  (t, key) => div().relative().w(SLOT).h(2.4).bg(t.working + "33")
    .child(div().id(`scan-${key}`).absolute().top(0).left(0).w(5).h(2.4).bg(t.working).loop("left", { from: 0, to: SLOT - 5, period: 900 })),
  (t, key) => div().id(`pulse-${key}`).size(8.5).rounded(5).bg(t.working).loop("opacity", { from: 0.2, to: 1, period: 1100 }),
  (t) => div().text_size(13).text_color(t.working).frames(GLITCH, 110),
];
// The agent's own small spinner in a fixed slot.
export const spinner = (t, address, slot = SLOT) =>
  h_flex().w(slot).h(slot).flex_none().items_center().justify_center().child(SPINNERS[spinnerOf(address)](t, address ?? "x"));
// The braille spinner alone (picker).
export const braille = (t, size = 13) => div().flex_none().text_size(size).text_color(t.working).frames(BRAILLE, 80);

// A row of one-character cells cycling the same frames, cell j starting at offset(j).
const cells = (chars, n, offset, ms, t, size, h) => h_flex().w_full().h(h + 2).justify_between().items_center().text_size(size).text_color(t.working)
  .children(Array.from({ length: Math.max(6, n) }, (_, j) => { const o = offset(j) % chars.length; return div().flex_none().frames([...chars.slice(o), ...chars.slice(0, o)], ms); }));

// The same six spinners as full-width bands. Each takes the theme, a key for ids, the width in px and a height.
export const BANDS = [
  (t, key, w, h = BAND_H) => h_flex().w_full().h(h).justify_between().items_center().children(
    Array.from({ length: Math.max(3, Math.floor(w / (h * 2.2))) }, (_, i) =>
      svg("mods/0xdark-agents/arc.svg").id(`arc-${key}-${i}`).size(h).flex_none().text_color(t.working).spin(600 + ((i * 173) % 500)))),
  (t, key, w, h = BAND_H) => cells(BRAILLE, Math.floor(w / 9), (j) => j, 80, t, h + 2, h),
  (t, key, w, h = BAND_H) => h_flex().w_full().h(h).justify_between().items_end().children(
    Array.from({ length: Math.max(8, Math.floor(w / 5)) }, (_, i) =>
      div().id(`eq-${key}-${i}`).w(2.4).h(3).flex_none().bg(t.working).loop("height", { from: 2, to: h, period: 380 + ((i * 137) % 520) }))),
  (t, key, w, h = BAND_H) => div().relative().w_full().h(h).flex().items_center().overflow_hidden()
    .child(div().w_full().h(2).bg(t.working + "33"))
    .child(div().id(`scan-${key}`).absolute().top((h - 2) / 2).left(0).w(Math.round(w / 4)).h(2).bg(t.working)
      .loop("left", { from: -Math.round(w / 4), to: w, period: 1400 })),
  (t, key, w, h = BAND_H) => h_flex().w_full().h(h).items_center()
    .child(div().id(`pulse-${key}`).w_full().h(Math.min(3, h)).rounded(2).bg(t.working).loop("opacity", { from: 0.15, to: 1, period: 1100, easing: "ease-in-out" })),
  (t, key, w, h = BAND_H) => cells(GLITCH, Math.floor(w / 9), (j) => (j * 7 + (j % 3) * 4) % GLITCH.length, 110, t, h + 1, h),
];
export const band = (t, address, w, h = BAND_H) => BANDS[spinnerOf(address)](t, address ?? "x", w, h);

// Needs you: a slow blink on any element; a pink pulse to lay behind a row (parent must be relative()).
export const blink = (el) => el.loop("opacity", { from: 0.25, to: 1, period: 1000, easing: "ease-in-out" });
export const needsBang = (t, size = 14) => blink(div().size(size).flex_none().rounded(4).bg(t.blocked + "26").text_size(size * 0.75).font_bold()
  .text_color(t.blocked).flex().items_center().justify_center().child("!"));
export const needsPulse = (t, id, radius = 8) => div().id(`needs-${id}`).absolute().top(0).left(0).size_full().rounded(radius).bg(t.blocked)
  .loop("opacity", { from: 0.04, to: 0.22, period: 1600, easing: "ease-in-out" });

// Done: a green tick that springs in. Keep one Ticks per view; call ticks.frame(cx, doneKeys) from render.
export class Ticks {
  constructor() { this.shown = new Set(); this.growing = new Set(); }
  tick(t, key, slot = SLOT) {
    const grown = !key || this.shown.has(key);
    if (!grown) this.growing.add(key);
    const size = grown ? Math.round(slot * 0.9) : 1;
    return h_flex().w(slot).h(slot).flex_none().items_center().justify_center()
      .child(svg("mods/0xdark-agents/tick.svg").id(`done-${key ?? "x"}`).w(size).h(size).text_color(t.done)
        .spring("width", { response: 380, damping: 0.45 }).spring("height", { response: 380, damping: 0.45 }));
  }
  // Forget keys no longer done (so they spring again next time); grow this frame's new ticks.
  frame(cx, doneKeys) {
    for (const key of this.shown) if (!doneKeys.has(key)) this.shown.delete(key);
    if (!this.growing.size) return;
    const grow = [...this.growing];
    this.growing.clear();
    cx.timer.after(40, (cx) => { for (const key of grow) this.shown.add(key); cx.notify(); });
  }
}

// Git status as a sharp boxed mark: added/untracked green, modified yellow, deleted pink, conflict pink.
export function diffMark(t, code, size = 12) {
  const c = (code ?? "").trim()[0] ?? "M";
  const [icon, color] = c === "A" || c === "?" ? ["diff-add", t.ansi2] : c === "D" ? ["diff-del", t.blocked]
    : c === "U" ? ["diff-conflict", t.blocked] : ["diff-mod", t.ansi3];
  return svg(UI(icon)).size(size).flex_none().text_color(color);
}

// A panel title: a short hot-pink bar, then the name.
export const panelTitle = (t, name) => h_flex().gap(7).items_center().flex_none()
  .child(div().w(2).h(12).bg(t.accent)).child(div().font_semibold().text_color(t.foreground).child(name));
