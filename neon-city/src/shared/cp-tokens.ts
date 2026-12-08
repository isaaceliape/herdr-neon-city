// Cyberpunk design tokens for the Herdr mods: one source of truth, copied into each mod.
//
// Mods cannot import files outside their own folder, so every neon-city mod carries the same copy.
// Change one, then copy it over the others.
//
// Values come from the Foundations page of the community Figma file "Cyberpunk Game UI Kit"
// (palette, theme modes, type scale, spacing, strokes, effects). layouts/neon-city.json maps the
// red mode onto Herdr's colors.
//
// Use in a mod:
//   import { cp, type, SPACE } from "./cp-tokens.js";
//   const k = cp(theme());                        // the mode that matches the current Herdr theme
//   div().bg(k["bg-tint"]).border_color(k["border-default"]);
//   type(div(), "Label/M").text_color(k["text-primary"]).child("ACCESS");
//   button(theme(), { id: "sync", label: "SYNC", onClick: () => this.load(cx) });

import { div, svg, PathBuilder } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";

// Raw colors. Reference them through a mode (below) where one fits; the a10/a30/a60 entries are
// the 500 shade at 10/30/60% alpha.
export const PALETTE = {
  "red-300": "#ff8a84",
  "red-500": "#f75049",
  "red-700": "#8e2a26",
  "red-900": "#2a1214",
  "cyan-300": "#b3fbff",
  "cyan-500": "#5ef6ff",
  "cyan-700": "#1e7f86",
  "cyan-900": "#0c2629",
  "teal-500": "#00ffe6",
  "yellow-300": "#ffc672",
  "yellow-500": "#fbc706",
  "yellow-600": "#f0b537",
  "yellow-700": "#8a6a0c",
  "yellow-900": "#2a220a",
  "green-300": "#aed5b2",
  "green-500": "#1ded83",
  "green-700": "#127a47",
  "green-900": "#0b2318",
  "ink-950": "#050505",
  "ink-900": "#0e0e17",
  "ink-800": "#222325",
  "ink-700": "#2e3036",
  "navy-500": "#192838",
  "steel-300": "#d6d0d0",
  "steel-400": "#b0c8c9",
  "steel-600": "#747474",
  white: "#ffffff",
  black: "#000000",
  "violet-500": "#9d2bf5",
  "indigo-700": "#211b7b",
  "blue-500": "#2570d4",
  "orange-500": "#fb932e",
  "red-a10": "#f750491a",
  "red-a30": "#f750494d",
  "red-a60": "#f7504999",
  "cyan-a10": "#5ef6ff1a",
  "cyan-a30": "#5ef6ff4d",
  "cyan-a60": "#5ef6ff99",
  "yellow-a10": "#fbc7061a",
  "yellow-a30": "#fbc7064d",
  "yellow-a60": "#fbc70699",
  "green-a10": "#1ded831a",
  "green-a30": "#1ded834d",
  "green-a60": "#1ded8399",
};

// Semantic colors per theme mode. Every mode has the same keys, so code written against one
// re-skins with the others.
export const MODES: any = {
  red: {
    "text-primary": "#f75049",
    "accent-primary": "#f75049",
    "border-faint": "#f750491a",
    "text-body": "#b0c8c9",
    "accent-strong": "#ff8a84",
    "accent-dim": "#8e2a26",
    "accent-secondary": "#5ef6ff",
    "bg-base": "#0e0e17",
    "bg-raised": "#222325",
    "bg-sunken": "#050505",
    "bg-tint": "#2a1214",
    "bg-accent-subtle": "#f750491a",
    "bg-accent-hover": "#f750494d",
    "bg-scrim": "#192838",
    "text-strong": "#ff8a84",
    "text-highlight": "#5ef6ff",
    "text-muted": "#747474",
    "text-on-accent": "#0e0e17",
    "text-white": "#ffffff",
    "border-default": "#f75049",
    "border-subtle": "#f750494d",
    "border-highlight": "#5ef6ff",
    "border-neutral": "#747474",
    "status-danger": "#f75049",
    "status-success": "#1ded83",
    "status-warning": "#fbc706",
    "status-info": "#5ef6ff",
    "effect-glow": "#f7504999",
    "effect-glow-alt": "#5ef6ff99",
  },
  cyan: {
    "text-primary": "#5ef6ff",
    "accent-primary": "#5ef6ff",
    "border-faint": "#5ef6ff1a",
    "text-body": "#b0c8c9",
    "accent-strong": "#b3fbff",
    "accent-dim": "#1e7f86",
    "accent-secondary": "#fbc706",
    "bg-base": "#0e0e17",
    "bg-raised": "#222325",
    "bg-sunken": "#050505",
    "bg-tint": "#0c2629",
    "bg-accent-subtle": "#5ef6ff1a",
    "bg-accent-hover": "#5ef6ff4d",
    "bg-scrim": "#192838",
    "text-strong": "#b3fbff",
    "text-highlight": "#fbc706",
    "text-muted": "#747474",
    "text-on-accent": "#0e0e17",
    "text-white": "#ffffff",
    "border-default": "#5ef6ff",
    "border-subtle": "#5ef6ff4d",
    "border-highlight": "#fbc706",
    "border-neutral": "#747474",
    "status-danger": "#f75049",
    "status-success": "#1ded83",
    "status-warning": "#fbc706",
    "status-info": "#5ef6ff",
    "effect-glow": "#5ef6ff99",
    "effect-glow-alt": "#fbc70699",
  },
  yellow: {
    "text-primary": "#fbc706",
    "accent-primary": "#fbc706",
    "border-faint": "#fbc7061a",
    "text-body": "#b0c8c9",
    "accent-strong": "#ffc672",
    "accent-dim": "#8a6a0c",
    "accent-secondary": "#5ef6ff",
    "bg-base": "#0e0e17",
    "bg-raised": "#222325",
    "bg-sunken": "#050505",
    "bg-tint": "#2a220a",
    "bg-accent-subtle": "#fbc7061a",
    "bg-accent-hover": "#fbc7064d",
    "bg-scrim": "#192838",
    "text-strong": "#ffc672",
    "text-highlight": "#5ef6ff",
    "text-muted": "#747474",
    "text-on-accent": "#0e0e17",
    "text-white": "#ffffff",
    "border-default": "#fbc706",
    "border-subtle": "#fbc7064d",
    "border-highlight": "#5ef6ff",
    "border-neutral": "#747474",
    "status-danger": "#f75049",
    "status-success": "#1ded83",
    "status-warning": "#fbc706",
    "status-info": "#5ef6ff",
    "effect-glow": "#fbc70699",
    "effect-glow-alt": "#5ef6ff99",
  },
  green: {
    "text-primary": "#1ded83",
    "accent-primary": "#1ded83",
    "border-faint": "#1ded831a",
    "text-body": "#b0c8c9",
    "accent-strong": "#aed5b2",
    "accent-dim": "#127a47",
    "accent-secondary": "#fbc706",
    "bg-base": "#0e0e17",
    "bg-raised": "#222325",
    "bg-sunken": "#050505",
    "bg-tint": "#0b2318",
    "bg-accent-subtle": "#1ded831a",
    "bg-accent-hover": "#1ded834d",
    "bg-scrim": "#192838",
    "text-strong": "#aed5b2",
    "text-highlight": "#fbc706",
    "text-muted": "#747474",
    "text-on-accent": "#0e0e17",
    "text-white": "#ffffff",
    "border-default": "#1ded83",
    "border-subtle": "#1ded834d",
    "border-highlight": "#fbc706",
    "border-neutral": "#747474",
    "status-danger": "#f75049",
    "status-success": "#1ded83",
    "status-warning": "#fbc706",
    "status-info": "#5ef6ff",
    "effect-glow": "#1ded8399",
    "effect-glow-alt": "#fbc70699",
  },
};

// Type scale, largest first. `tracking` is letter spacing in px; GPUI has no letter spacing,
// so it is kept for reference only.
export const TYPE = {
  "Display/XL": {family: "Rajdhani", weight: 600, size: 84, lineHeight: 88, tracking: 0},
  "Display/L": {family: "Rajdhani", weight: 600, size: 60, lineHeight: 64, tracking: 0},
  "Heading/H1": {family: "Rajdhani", weight: 600, size: 40, lineHeight: 44, tracking: 1},
  "Heading/H2": {family: "Rajdhani", weight: 600, size: 32, lineHeight: 36, tracking: 1},
  "Heading/H3": {family: "Rajdhani", weight: 500, size: 24, lineHeight: 28, tracking: 2},
  "Data/L": {family: "Share Tech Mono", weight: 400, size: 24, lineHeight: 28, tracking: 0},
  "Title/Card": {family: "Rajdhani", weight: 500, size: 20, lineHeight: 24, tracking: 2},
  "Body/L": {family: "Rajdhani", weight: 500, size: 18, lineHeight: 24, tracking: 0},
  "Body/M": {family: "Rajdhani", weight: 500, size: 16, lineHeight: 22, tracking: 0},
  "Label/L": {family: "Rajdhani", weight: 600, size: 16, lineHeight: 20, tracking: 4},
  "Label/M": {family: "Rajdhani", weight: 600, size: 14, lineHeight: 16, tracking: 4},
  "Body/S": {family: "Rajdhani", weight: 500, size: 14, lineHeight: 18, tracking: 0},
  "Data/M": {family: "Share Tech Mono", weight: 400, size: 14, lineHeight: 18, tracking: 2},
  "Logotype/Ext": {family: "Share Tech", weight: 400, size: 12, lineHeight: 14, tracking: 24},
  "Label/S": {family: "Rajdhani", weight: 600, size: 10, lineHeight: 12, tracking: 6},
  "Data/S": {family: "Share Tech Mono", weight: 400, size: 10, lineHeight: 12, tracking: 4},
  "Micro/Tag": {family: "Rajdhani", weight: 600, size: 8, lineHeight: 10, tracking: 6},
  "Micro/Fluff": {family: "Rajdhani", weight: 600, size: 6, lineHeight: 8, tracking: 4},
};

// The fonts the scale names. They ship in the herdr-themes repo (SIL OFL) and install into the Herdr home.
// Under any other theme they read as the person's own fonts (settings.json ui_font and font).
const KIT_FONTS = { hud: "Rajdhani", data: "Share Tech Mono", logotype: "Share Tech" };
const USER_FONTS = { hud: "Geist", data: "JetBrains Mono" };
export const FONTS = {
  get hud() { return CYBER ? KIT_FONTS.hud : USER_FONTS.hud; },
  get data() { return CYBER ? KIT_FONTS.data : USER_FONTS.data; },
  get logotype() { return CYBER ? KIT_FONTS.logotype : USER_FONTS.hud; },
};

// 4px base grid.
export const SPACE = {
  "2xs": 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
  "4xl": 64,
};

// Strokes: hairline for decorative lines, thin for components, bold for focus.
export const STROKE = { hairline: 0.5, thin: 1, bold: 2 };

// Effects. Glows are drop shadows in the mode's glow color; GPUI shadows cannot take these
// directly, so they are kept as data for code that draws its own.
export const EFFECT = {
  "glow/soft": [{ color: "effect-glow", blur: 12 }],
  "glow/strong": [{ color: "effect-glow", blur: 4 }, { color: "effect-glow", blur: 24 }],
  "glow/alt": [{ color: "effect-glow-alt", blur: 12 }],
  "glow/text": [{ color: "effect-glow", blur: 8 }],
  "blur/glass": [{ backgroundBlur: 24 }],
};

// The mode whose primary accent is the theme's accent, else red. Pass Herdr's theme().
// While a card is hovered (see card()), its content renders in LIT: ink on a cyan fill, the kit's
// highlighted item card. cp() and cpTheme() read this flag, so a mod's own colors flip with it.
let LIT_NOW = false;
const INK = "#0e0e17";
export const LIT: any = {
  "text-primary": INK, "accent-primary": INK, "border-faint": INK + "1a", "text-body": INK + "cc",
  "accent-strong": "#1e2a3a", "accent-dim": INK + "66", "accent-secondary": "#1e7f86",
  "bg-base": "#5ef6ff", "bg-raised": "#b3fbff", "bg-sunken": "#b3fbff", "bg-tint": "#5ef6ff",
  "bg-accent-subtle": INK + "14", "bg-accent-hover": INK + "29", "bg-scrim": "#1e7f86",
  "text-strong": INK, "text-highlight": "#0c2629", "text-muted": INK + "99", "text-on-accent": "#5ef6ff",
  "text-white": INK, "border-default": INK, "border-subtle": INK + "4d", "border-highlight": INK,
  "border-neutral": INK + "80", "status-danger": "#8e2a26", "status-success": "#0b6b3a",
  "status-warning": "#7a5d00", "status-info": "#0c2629", "effect-glow": INK + "33", "effect-glow-alt": INK + "33",
};
// A Herdr theme with its panel colors flipped while a card is lit; the base theme otherwise.
export function cpTheme(t) {
  if (!LIT_NOW) return t;
  return { ...t, accent: INK, accent_foreground: "#5ef6ff", foreground: INK, muted: INK + "cc", dim: INK + "99",
    border: INK + "4d", hover: INK + "14", selected: INK + "1f", raised: "#b3fbff", input: INK + "4d", ring: INK,
    working: "#7a5d00", blocked: "#8e2a26", done: "#0b6b3a", idle: INK + "80", chrome: "#5ef6ff00" };
}

// The kit look belongs to the cyberpunk themes (the herdr-themes repo). They all share the kit's
// ink terminal background, which no other theme uses, so that is the test. Under any other theme
// cp() returns PLAIN tokens built from the theme's own colors and the helpers below draw Herdr's
// plain shapes (rounded boxes, no cut corners or glows, normal case).
const CYBER_BG = new Set(["#0e0e17", "#0a0b14"]);
let CYBER = true;
export function isCyber(t) {
  return CYBER_BG.has(String(t?.background ?? "").toLowerCase().slice(0, 7));
}
// True while the last cp() call saw a cyberpunk theme.
export const kit = () => CYBER;
// Corner radius: square in the kit, rounded otherwise.
export const R = (n = 6) => (CYBER ? 0 : n);
// The kit's small HUD caption over a panel title ("LINK 00 // HERDR"); nothing outside the kit.
export function caption(t, text) {
  const k = cp(t);
  return CYBER ? div().text_size(8).text_color(k["text-highlight"]).child(text) : div();
}
// Uppercase in the kit, the text as written otherwise.
export function up(s) {
  return CYBER ? String(s ?? "").toUpperCase() : String(s ?? "");
}
const c7: any = (c) => String(c ?? "#808080").slice(0, 7);
// A color at the given alpha (two hex digits). A color that already carries alpha (Herdr's plain
// themes use them for hover and selected) keeps its own.
export const A = (c: any, aa: any) => (String(c).length === 9 ? String(c) : String(c).slice(0, 7) + aa);
const raw = (c: any, fb?: any) => String(c ?? fb ?? "#808080");
let plainKey = "", plainTokens: any = null;
function plain(t) {
  const key = JSON.stringify([t.accent, t.foreground, t.surface, t.raised, t.border, t.dim]);
  if (key === plainKey) return plainTokens;
  const fg = c7(t.foreground), accent = c7(t.accent), border = c7(t.border), dim = c7(t.dim ?? t.muted);
  plainKey = key;
  plainTokens = {
    "text-primary": fg, "accent-primary": accent, "border-faint": raw(t.border), "text-body": c7(t.muted ?? t.foreground),
    "accent-strong": accent, "accent-dim": raw(t.border), "accent-secondary": accent,
    "bg-base": raw(t.surface), "bg-raised": raw(t.raised, t.surface), "bg-sunken": raw(t.canvas, t.surface),
    "bg-tint": raw(t.surface), "bg-accent-subtle": raw(t.hover, t.raised), "bg-accent-hover": raw(t.selected, t.hover),
    "bg-scrim": raw(t.raised, t.surface), "text-strong": fg, "text-highlight": accent, "text-muted": dim,
    "text-on-accent": c7(t.accent_foreground ?? t.background), "text-white": fg, "border-default": raw(t.border),
    "border-subtle": raw(t.border), "border-highlight": accent, "border-neutral": dim,
    "status-danger": c7(t.blocked), "status-success": c7(t.done), "status-warning": c7(t.working), "status-info": accent,
    "effect-glow": accent + "33", "effect-glow-alt": accent + "33",
  };
  // The kit's raw colors ride along under any theme, so identity accents resolve outside cyber mode.
  return { ...PALETTE, ...plainTokens };
}
let T: any = {};
export function cp(t: any): any {
  T = t ?? {};
  CYBER = isCyber(t);
  if (!CYBER) return plain(t);
  if (LIT_NOW) return LIT;
  const accent = String(t?.accent ?? "").toLowerCase().slice(0, 7);
  const mode = Object.values(MODES).find((m) => m["accent-primary"] === accent) ?? MODES.red;
  // The kit's raw colors (cyan-700, green-a10, yellow-a10, ...) ride along with the mode, so a mod
  // can borrow another screen's identity without losing the mode's semantic keys.
  return { ...PALETTE, ...mode };
}

// Applies a TYPE entry: family, weight, size and line height.
export function type(el, name) {
  const s = TYPE[name];
  if (!s) throw new Error(`unknown type style: ${name}`);
  return el.font_family(s.family).font_weight(s.weight).text_size(s.size).line_height(`${s.lineHeight}px`);
}

// The kit's card fill. A control's cut corner
// is painted in this color, so it reads as cut out of the card it sits on.
export const CARD = PALETTE["ink-900"];

// ---- Controls, after the kit's Buttons & Controls page ----
// Beveled HUD controls: square, one 45° cut at the bottom right, uppercase HUD labels.
// The kit's hover glow needs colored shadows, which GPUI lacks, so hover changes fill only.

// Sizes. M and L are the kit's (140x40, 180x52); S is ours, for panel headers and tab bars.
export const SIZES = {
  s: { h: 22, px: 8, gap: 4, text: 12, weight: 600, icon: 12, bevel: 6 },
  m: { h: 40, px: 24, gap: 8, text: 14, weight: 600, icon: 16, bevel: 8 },
  l: { h: 52, px: 24, gap: 12, text: 16, weight: 600, icon: 16, bevel: 10 },
};

const layer = (path, color) => globalThis.window.paint_path(path, color).absolute().top(0).left(0).size_full();

// The outline of a beveled control, drawn as children because GPUI borders paint over children
// and would close the cut corner: top and left edges in full, right and bottom edges stopping
// short of the cut.
export function outline(size, color) {
  const edge = () => div().absolute().bg(color);
  return [
    edge().top(0).left(0).right(0).h(1),
    edge().top(0).left(0).bottom(0).w(1),
    edge().top(0).right(0).bottom(size).w(1),
    edge().bottom(0).left(0).right(size).h(1),
  ];
}

// The cut corner: a triangle in the surface color over the bottom-right corner, and, for outlined
// controls, the diagonal edge drawn in the border color.
export function bevel(size, cover = CARD, edge = null) {
  const tri = PathBuilder.fill().move_to("100%", "0%").line_to("100%", "100%").line_to("0%", "100%").close().build();
  const box = div().absolute().right(0).bottom(0).size(size).child(layer(tri, cover));
  if (!edge) return box;
  const line = PathBuilder.stroke(1).move_to("100%", "0%").line_to("0%", "100%").build();
  return box.child(layer(line, edge));
}

// Colors per style and state, from the kit's component variables.
function looks(k) {
  const clear = "#00000000";
  return {
    primary: {
      idle: { bg: k["accent-primary"], fg: k["text-on-accent"], border: k["accent-primary"] },
      hover: { bg: k["accent-strong"], fg: k["text-on-accent"], border: k["accent-strong"] },
      pressed: { bg: k["accent-secondary"], fg: k["text-on-accent"], border: k["accent-secondary"] },
    },
    secondary: {
      idle: { bg: k["bg-accent-subtle"], fg: k["text-primary"], border: k["border-default"], edge: true },
      hover: { bg: k["bg-accent-hover"], fg: k["text-primary"], border: k["border-default"] },
      pressed: { bg: k["bg-accent-subtle"], fg: k["text-highlight"], border: k["border-highlight"] },
    },
    ghost: {
      idle: { bg: clear, fg: k["text-primary"], border: clear, flat: true },
      hover: { bg: k["bg-accent-subtle"], fg: k["text-primary"], border: clear },
      pressed: { bg: k["bg-accent-hover"], fg: k["text-highlight"], border: k["border-subtle"] },
    },
    icon: {
      idle: { bg: k["bg-tint"], fg: k["text-primary"], border: k["accent-dim"], edge: true },
      hover: { bg: k["bg-accent-hover"], fg: k["text-primary"], border: k["border-default"] },
      pressed: { bg: k["accent-primary"], fg: k["text-on-accent"], border: k["accent-primary"] },
    },
  };
}

// The shell every control shares: size, state colors, hover/press styles, the cut corner.
// `selected` holds the pressed look (an open panel, the active tab). Returns an h_flex to add
// children to.
export function control(t: any, { id, style = "secondary", size = "s", selected = false, disabled = false, cover = CARD, onClick, square = false }: any = {}) {
  const z = SIZES[size], set = looks(cp(t))[style] ?? looks(cp(t)).secondary;
  if (!CYBER) {
    const solid = style === "primary";
    let el = h_flex().id(id).relative().flex_none().items_center().justify_center().rounded(4)
      .h(z.h).gap(z.gap).font_family(FONTS.hud).font_weight(500).text_size(z.text)
      .bg(solid ? T.solid ?? T.accent : selected ? T.selected ?? T.hover : "#00000000")
      .text_color(solid ? T.solid_foreground ?? T.background : selected ? T.foreground : T.dim ?? T.muted);
    el = square ? el.w(z.h) : el.px(z.px);
    if (disabled) return el.opacity(0.4);
    el = el.cursor_pointer().hover((s) => s.bg(solid ? T.solid ?? T.accent : T.hover).text_color(solid ? T.solid_foreground ?? T.background : T.foreground));
    return onClick ? el.on_click(onClick) : el;
  }
  const now = selected ? set.pressed : set.idle;
  let el = h_flex().id(id).relative().flex_none().items_center().justify_center().rounded(CYBER ? 0 : 4)
    .h(z.h).gap(z.gap).font_family(FONTS.hud).font_weight(z.weight).text_size(z.text)
    .bg(now.bg).text_color(now.fg);
  el = square ? el.w(z.h) : el.px(z.px);
  if (disabled) el = el.opacity(0.4);
  else {
    el = el.cursor_pointer();
    // The outline keeps its color on hover and press: it is drawn as children (see outline).
    if (!selected) el = el.hover((s) => s.bg(set.hover.bg).text_color(set.hover.fg));
    el = el.active((s) => s.bg(set.pressed.bg).text_color(set.pressed.fg));
    if (onClick) el = el.on_click(onClick);
  }
  if (!CYBER) {
    if (!set.idle.flat || selected) el = el.border_1().border_color(now.border.endsWith("00") ? now.bg : now.border);
  } else if (!set.idle.flat || selected) {
    const lined = now.border !== now.bg && !now.border.endsWith("00");
    if (lined) el = el.children(outline(z.bevel, now.border));
    el = el.child(bevel(z.bevel, cover, lined ? now.border : null));
  }
  return el;
}

// A labelled button: primary (solid), secondary (outline on a tint) or ghost (text only).
export function button(t, { label, icon, ...opts }) {
  const z = SIZES[opts.size ?? "s"];
  return control(t, opts)
    .when(Boolean(icon), (el) => el.child(svg(icon).size(z.icon)))
    .when(label != null, (el) => el.child(up(label)));
}

// A square icon button. `selected` is the kit's Active state (solid accent).
export function iconButton(t: any, { icon, glyph, ...opts }: any = {}) {
  const z = SIZES[opts.size ?? "s"];
  return control(t, { ...opts, style: "icon", square: true })
    .child(icon ? svg(icon).size(z.icon) : div().child(glyph ?? ""));
}

// ON/OFF toggle: two segments, the chosen one solid.
export function toggle(t, { id, on, onChange, labels = ["ON", "OFF"] }) {
  const k = cp(t);
  const seg = (label, chosen, value) => div().id(`${id}-${label}`).w(46).h_full().flex().items_center().justify_center()
    .bg(chosen ? k["accent-primary"] : "#00000000").text_color(chosen ? k["text-on-accent"] : k["text-muted"])
    .when(!chosen && Boolean(onChange), (el) => el.cursor_pointer().hover((s) => s.text_color(k["text-primary"])).on_click(() => onChange(value)))
    .child(label);
  return h_flex().id(id).h(22).flex_none().rounded_none().border(1).border_color(k["border-neutral"])
    .font_family(FONTS.hud).font_weight(600).text_size(10)
    .child(seg(labels[0], on, true)).child(seg(labels[1], !on, false));
}

// Checkbox with its label: a square that holds a smaller filled square when checked.
export function checkbox(t, { id, label, checked, disabled = false, onChange }) {
  const k = cp(t);
  let el = h_flex().id(id).gap(8).items_center().flex_none().font_family(FONTS.hud).font_weight(600).text_size(12)
    .text_color(checked ? k["text-primary"] : k["text-body"])
    .child(div().size(14).flex().items_center().justify_center().rounded_none().border(1)
      .border_color(checked ? k["border-default"] : k["border-neutral"])
      .when(checked, (el) => el.child(div().size(8).bg(k["accent-primary"]))))
    .child(up(label));
  if (disabled) return el.opacity(0.4);
  return onChange ? el.cursor_pointer().on_click(() => onChange(!checked)) : el;
}

// Settings slider as a readout: label, zero-padded value, a hairline track with the filled part
// and a thumb. Display only.
export function slider(t, { id, label, value, max = 100 }) {
  const k = cp(t), pct = Math.max(0, Math.min(100, (value / max) * 100));
  return div().id(id).flex().flex_col().gap(6)
    .child(h_flex().justify_between().font_family(FONTS.hud).font_weight(600).text_size(10).text_color(k["text-body"])
      .child(up(label))
      .child(div().font_family(FONTS.data).text_color(k["text-primary"]).child(String(Math.round(value)).padStart(3, "0"))))
    .child(div().relative().h(12).w_full()
      .child(div().absolute().left(0).top(6).h(1).w_full().bg(k["border-subtle"]))
      .child(div().absolute().left(0).top(5).h(2).w(`${pct}%`).bg(k["accent-primary"]))
      .child(div().absolute().left(`${pct}%`).top(0).w(3).h(12).bg(k["accent-strong"])));
}

// Kit status lamp (Data & Status page): a square with a glow. gpui has no colored shadows, so the
// glow is two faint halos around a solid core. `base` backs it with a solid fill, for use on top
// of an accent surface where a same-colored lamp would vanish.
export function lamp(color, { glow = true, base = null } = {}) {
  if (!CYBER) return div().size(14).flex_none().flex().items_center().justify_center()
    .child(div().size(8).rounded(4).bg(String(color).slice(0, 7)));
  // Halos append an alpha, so start from the 6-digit color (LIT colors can carry their own).
  const solid = color;
  color = String(color).slice(0, 7);
  const core = div().size(14).flex().items_center().justify_center().bg(color + (glow ? "14" : "00"))
    .child(div().size(11).flex().items_center().justify_center().bg(color + (glow ? "33" : "00"))
      .child(div().size(8).bg(solid)));
  return div().size(14).flex_none().when(Boolean(base), (el) => el.bg(base)).child(core);
}

// Status lamps for a colored circle emoji at the start of a tab or agent name (green, orange, red,
// blue, purple), so a name like "🟢 build" shows a lamp instead of the emoji.
export const STATUS_EMOJI = { "🟢": "status-success", "🟠": "status-warning", "🔴": "status-danger", "🔵": "status-info", "🟣": "border-neutral" };
export function statusLamp(t, emoji, opts = {}) {
  const tone = STATUS_EMOJI[emoji];
  cp(t);
  if (!CYBER) return tone ? div().flex_none().text_size(11).child(emoji) : null;
  return tone ? lamp(cp(t)[tone], { glow: tone !== "border-neutral", ...opts }) : null;
}

// Card frame (kit item card): a tinted fill with the bottom-right corner cut, a hairline border in
// the dim accent, and a diagonal edge on the cut. Hover lifts the fill and lights the border in the
// full accent. The fill is three pieces (top block, bottom strip, corner triangle) so the cut shows
// whatever is behind the card, the layout's background image included.
export const CARD_CUT = 14;
export function cardFrame(t, hovered = false, cut = CARD_CUT) {
  const k = cp(t);
  if (!CYBER) return [div().absolute().top(0).left(0).right(0).bottom(0).bg(T.chrome ?? k["bg-base"])];
  // Hovered: the kit's hover card, a lifted fill with the border in the full accent.
  const border = hovered ? k["accent-primary"] : k["accent-dim"];
  const fills = hovered ? [k["bg-tint"], k["bg-accent-subtle"]] : [A(k["bg-tint"], "e6")];
  const tri = PathBuilder.fill().move_to("0%", "0%").line_to("100%", "0%").line_to("0%", "100%").close().build();
  const line = PathBuilder.stroke(1).move_to("100%", "0%").line_to("0%", "100%").build();
  const pieces = (fill) => [
    div().absolute().top(0).left(0).right(0).bottom(cut).bg(fill),
    div().absolute().left(0).right(cut).bottom(0).h(cut).bg(fill),
    div().absolute().right(0).bottom(0).size(cut).child(layer(tri, fill)),
  ];
  return [
    ...fills.flatMap(pieces),
    ...outline(cut, border),
    div().absolute().right(0).bottom(0).size(cut).child(layer(line, border)),
  ];
}

// Wraps a mod's content in the card frame. `view` keeps the hover state; `body` is a function, so
// it renders after the LIT flag is set and its colors (through cp() and the mod's theme()) flip.
export function card(t, view, body, { id = "cp-card", cut = CARD_CUT } = {}) {
  const lit = !!view.__cardHover;
  const frame = cardFrame(t, lit, cut);
  // The cyan LIT content is off for whole cards (too loud for panels); LIT stays for other uses.
  LIT_NOW = false;
  let content;
  try { content = typeof body === "function" ? body() : body; } finally { LIT_NOW = false; }
  return div().id(id).relative().size_full().overflow_hidden()
    .on_hover((on, cx) => { if (view.__cardHover !== on) { view.__cardHover = on; cx.notify(); } })
    .children(frame)
    .child(content);
}

// Kit badge (Data & Status): a small uppercase tag, solid (ink on the tone) or outline (tone on clear).
export function badge(t, label, tone, { solid = false } = {}) {
  const k = cp(t), c = k[tone] ?? tone;
  if (!CYBER) return div().flex_none().px(6).h(16).flex().items_center().rounded(5)
    .bg(solid ? c : A(c, "26")).text_color(solid ? k["text-on-accent"] : c)
    .font_weight(600).text_size(10).child(String(label));
  return div().flex_none().px(5).h(15).flex().items_center().rounded_none().border_1().border_color(c)
    .bg(solid ? c : "#00000000").text_color(solid ? (LIT_NOW ? "#5ef6ff" : INK) : c)
    .font_family(FONTS.hud).font_weight(700).text_size(9).child(String(label).toUpperCase());
}

// A hairline box with the bottom-right corner cut, as absolute children: fill pieces, edges and the
// diagonal. Unlike bevel(), nothing is painted over the cut, so it works on any background.
export function cutBox(fill, border, cut = 8) {
  const tri = PathBuilder.fill().move_to("0%", "0%").line_to("100%", "0%").line_to("0%", "100%").close().build();
  const line = PathBuilder.stroke(1).move_to("100%", "0%").line_to("0%", "100%").build();
  const out = [];
  if (!CYBER) {
    const box = div().absolute().top(0).left(0).right(0).bottom(0).rounded(8);
    return fill && !fill.endsWith("00") ? [box.bg(fill)] : [];
  }
  if (fill && !fill.endsWith("00")) out.push(
    div().absolute().top(0).left(0).right(0).bottom(cut).bg(fill),
    div().absolute().left(0).right(cut).bottom(0).h(cut).bg(fill),
    div().absolute().right(0).bottom(0).size(cut).child(layer(tri, fill)));
  if (border) out.push(...outline(cut, border), div().absolute().right(0).bottom(0).size(cut).child(layer(line, border)));
  return out;
}

// Kit journal message row (Cards & Lists): index, title, a small sub line, and a right slot.
// state: "idle" (dim hairline), "focus" (cyan bar on the left, lit hairline), "active" (solid
// accent, ink text). Hover lights the hairline; `view` keeps which row is hovered.
export function journalRow(t, view, { id, index, title, sub, right, state = "idle", onClick, cut = 8 }) {
  const k = cp(t), hovered = view.__rowHover === id;
  const active = state === "active";
  if (!CYBER) return h_flex().id(id).mx(8).my(1).px(8).py(5).gap(8).items_center().rounded(8).cursor_pointer()
    .when(active || state === "focus", (el) => el.bg(T.selected ?? T.hover))
    .hover((s) => s.bg(T.hover))
    .when(Boolean(onClick), (el) => el.on_click(onClick))
    .when(index != null, (el) => el.child(div().flex_none().text_size(10).text_color(T.dim).child(String(index))))
    .child(v_flex().flex_1().min_w(0).gap(1)
      .child(div().truncate().text_size(12.5).font_medium().text_color(T.foreground).child(String(title ?? "")))
      .when(Boolean(sub), (el) => el.child(div().truncate().text_size(11).text_color(T.dim).child(String(sub)))))
    .when(right != null, (el) => el.child(h_flex().flex_none().gap(6).items_center().text_size(11).text_color(T.dim).children([].concat(right))));
  const fill = active ? k["accent-primary"] : hovered || state === "focus" ? k["bg-accent-subtle"] : A(k["bg-tint"], "99");
  const border = active ? k["accent-primary"] : hovered || state === "focus" ? k["border-default"] : k["accent-dim"];
  const ink = active ? k["text-on-accent"] : k["text-primary"];
  const dim = active ? A(k["text-on-accent"], "b3") : k["text-muted"];
  return h_flex().id(id).relative().mx(10).my(3).pl(state === "focus" ? 12 : 9).pr(10).py(6).gap(8).items_center().cursor_pointer()
    .on_hover((on, cx) => { if (on) view.__rowHover = id; else if (view.__rowHover === id) view.__rowHover = null; cx.notify(); })
    .when(Boolean(onClick), (el) => el.on_click(onClick))
    .children(cutBox(fill, border, cut))
    .when(state === "focus", (el) => el.child(div().absolute().left(4).top(6).bottom(6).w(2).bg(k["text-highlight"])))
    .when(index != null, (el) => el.child(div().flex_none().font_family(FONTS.data).text_size(9).text_color(dim).child(String(index))))
    .child(v_flex().flex_1().min_w(0).gap(2)
      .child(div().text_size(11).font_semibold().text_color(ink).child(String(title ?? "")))
      .when(Boolean(sub), (el) => el.child(div().truncate().font_family(FONTS.hud).font_weight(600).text_size(9).text_color(dim).child(up(sub)))))
    .when(right != null, (el) => el.child(h_flex().flex_none().gap(6).items_center().font_family(FONTS.data).text_size(10).text_color(dim).children([].concat(right))));
}

// Kit briefing panel (Panels & HUD): a header strip (lamp, tag, right tag), a title, a body, and a
// footer strip of up to three items. `live` is the kit's middle variant: tinted body, solid footer.
export function briefing(t, { id, tag, side, title, body, footer = [], live = false, tone = "accent-primary" }) {
  const k = cp(t), c = k[tone] ?? tone;
  if (!CYBER) return v_flex().id(id).mx(0).px(10).py(8).gap(3).rounded(8).bg(live ? T.selected ?? T.raised : T.raised ?? T.popover)
    .child(h_flex().gap(6).items_center().text_size(11).text_color(T.dim)
      .child(div().size(7).rounded(4).bg(c7(c)))
      .child(div().flex_1().min_w(0).truncate().child(String(tag ?? "")))
      .when(Boolean(side), (el) => el.child(div().flex_none().child(String(side)))))
    .when(Boolean(title), (el) => el.child(div().text_size(13).font_semibold().text_color(T.foreground).child(String(title))))
    .when(Boolean(body), (el) => el.children([].concat(body).map((b) => typeof b === "string" ? div().text_size(12).text_color(T.muted).child(b) : b)))
    .when(footer.length > 0, (el) => el.child(h_flex().gap(8).justify_between().text_size(11).text_color(live ? c7(c) : T.dim)
      .children(footer.map((f) => div().child(String(f))))));
  return v_flex().id(id).relative().rounded(0).overflow_hidden().border_1().border_color(live ? c : k["accent-dim"])
    .bg(live ? k["bg-tint"] : A(k["bg-base"], "cc"))
    .child(h_flex().px(10).h(22).gap(6).items_center().border_b(1).border_color(k["accent-dim"])
      .child(div().size(6).bg(c))
      .child(div().flex_1().min_w(0).truncate().font_family(FONTS.hud).font_weight(700).text_size(10).text_color(c).child(up(tag)))
      .when(Boolean(side), (el) => el.child(div().flex_none().font_family(FONTS.hud).font_weight(600).text_size(8).text_color(k["text-muted"]).child(up(side)))))
    .child(v_flex().px(10).pt(8).pb(8).gap(4)
      .when(Boolean(title), (el) => el.child(div().font_family(FONTS.hud).font_weight(600).text_size(14).text_color(c).child(up(title))))
      .when(Boolean(body), (el) => el.children([].concat(body).map((b) => typeof b === "string" ? div().text_size(11).text_color(k["text-body"]).child(b) : b))))
    .when(footer.length > 0, (el) => el.child(h_flex().px(10).h(16).justify_between().items_center()
      .bg(live ? c : k["bg-tint"])
      .children(footer.map((f) => div().font_family(FONTS.hud).font_weight(700).text_size(8).text_color(live ? k["text-on-accent"] : c).child(up(f))))));
}
