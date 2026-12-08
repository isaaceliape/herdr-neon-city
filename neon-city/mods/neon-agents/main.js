// src/mods/neon-agents.ts
import { View, div as div2, image, svg as svg2, Background, PathBuilder as PathBuilder2 } from "gpui-kit";

// src/shared/cp-tokens.ts
import { div, svg, PathBuilder } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
var PALETTE = {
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
  "green-a60": "#1ded8399"
};
var MODES = {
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
    "effect-glow-alt": "#5ef6ff99"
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
    "effect-glow-alt": "#fbc70699"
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
    "effect-glow-alt": "#5ef6ff99"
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
    "effect-glow-alt": "#fbc70699"
  }
};
var KIT_FONTS = { hud: "Rajdhani", data: "Share Tech Mono", logotype: "Share Tech" };
var USER_FONTS = { hud: "Geist", data: "JetBrains Mono" };
var FONTS = {
  get hud() {
    return CYBER ? KIT_FONTS.hud : USER_FONTS.hud;
  },
  get data() {
    return CYBER ? KIT_FONTS.data : USER_FONTS.data;
  },
  get logotype() {
    return CYBER ? KIT_FONTS.logotype : USER_FONTS.hud;
  }
};
var LIT_NOW = false;
var INK = "#0e0e17";
var LIT = {
  "text-primary": INK,
  "accent-primary": INK,
  "border-faint": INK + "1a",
  "text-body": INK + "cc",
  "accent-strong": "#1e2a3a",
  "accent-dim": INK + "66",
  "accent-secondary": "#1e7f86",
  "bg-base": "#5ef6ff",
  "bg-raised": "#b3fbff",
  "bg-sunken": "#b3fbff",
  "bg-tint": "#5ef6ff",
  "bg-accent-subtle": INK + "14",
  "bg-accent-hover": INK + "29",
  "bg-scrim": "#1e7f86",
  "text-strong": INK,
  "text-highlight": "#0c2629",
  "text-muted": INK + "99",
  "text-on-accent": "#5ef6ff",
  "text-white": INK,
  "border-default": INK,
  "border-subtle": INK + "4d",
  "border-highlight": INK,
  "border-neutral": INK + "80",
  "status-danger": "#8e2a26",
  "status-success": "#0b6b3a",
  "status-warning": "#7a5d00",
  "status-info": "#0c2629",
  "effect-glow": INK + "33",
  "effect-glow-alt": INK + "33"
};
function cpTheme(t) {
  if (!LIT_NOW)
    return t;
  return {
    ...t,
    accent: INK,
    accent_foreground: "#5ef6ff",
    foreground: INK,
    muted: INK + "cc",
    dim: INK + "99",
    border: INK + "4d",
    hover: INK + "14",
    selected: INK + "1f",
    raised: "#b3fbff",
    input: INK + "4d",
    ring: INK,
    working: "#7a5d00",
    blocked: "#8e2a26",
    done: "#0b6b3a",
    idle: INK + "80",
    chrome: "#5ef6ff00"
  };
}
var CYBER_BG = new Set(["#0e0e17", "#0a0b14"]);
var CYBER = true;
function isCyber(t) {
  return CYBER_BG.has(String(t?.background ?? "").toLowerCase().slice(0, 7));
}
var kit = () => CYBER;
var R = (n = 6) => CYBER ? 0 : n;
function caption(t, text) {
  const k = cp(t);
  return CYBER ? div().text_size(8).text_color(k["text-highlight"]).child(text) : div();
}
function up(s) {
  return CYBER ? String(s ?? "").toUpperCase() : String(s ?? "");
}
var c7 = (c) => String(c ?? "#808080").slice(0, 7);
var A = (c, aa) => String(c).length === 9 ? String(c) : String(c).slice(0, 7) + aa;
var raw = (c, fb) => String(c ?? fb ?? "#808080");
var plainKey = "";
var plainTokens = null;
function plain(t) {
  const key = JSON.stringify([t.accent, t.foreground, t.surface, t.raised, t.border, t.dim]);
  if (key === plainKey)
    return plainTokens;
  const fg = c7(t.foreground), accent = c7(t.accent), border = c7(t.border), dim = c7(t.dim ?? t.muted);
  plainKey = key;
  plainTokens = {
    "text-primary": fg,
    "accent-primary": accent,
    "border-faint": raw(t.border),
    "text-body": c7(t.muted ?? t.foreground),
    "accent-strong": accent,
    "accent-dim": raw(t.border),
    "accent-secondary": accent,
    "bg-base": raw(t.surface),
    "bg-raised": raw(t.raised, t.surface),
    "bg-sunken": raw(t.canvas, t.surface),
    "bg-tint": raw(t.surface),
    "bg-accent-subtle": raw(t.hover, t.raised),
    "bg-accent-hover": raw(t.selected, t.hover),
    "bg-scrim": raw(t.raised, t.surface),
    "text-strong": fg,
    "text-highlight": accent,
    "text-muted": dim,
    "text-on-accent": c7(t.accent_foreground ?? t.background),
    "text-white": fg,
    "border-default": raw(t.border),
    "border-subtle": raw(t.border),
    "border-highlight": accent,
    "border-neutral": dim,
    "status-danger": c7(t.blocked),
    "status-success": c7(t.done),
    "status-warning": c7(t.working),
    "status-info": accent,
    "effect-glow": accent + "33",
    "effect-glow-alt": accent + "33"
  };
  return { ...PALETTE, ...plainTokens };
}
var T = {};
function cp(t) {
  T = t ?? {};
  CYBER = isCyber(t);
  if (!CYBER)
    return plain(t);
  if (LIT_NOW)
    return LIT;
  const accent = String(t?.accent ?? "").toLowerCase().slice(0, 7);
  const mode = Object.values(MODES).find((m) => m["accent-primary"] === accent) ?? MODES.red;
  return { ...PALETTE, ...mode };
}
var CARD = PALETTE["ink-900"];
var SIZES = {
  s: { h: 22, px: 8, gap: 4, text: 12, weight: 600, icon: 12, bevel: 6 },
  m: { h: 40, px: 24, gap: 8, text: 14, weight: 600, icon: 16, bevel: 8 },
  l: { h: 52, px: 24, gap: 12, text: 16, weight: 600, icon: 16, bevel: 10 }
};
var layer = (path, color) => globalThis.window.paint_path(path, color).absolute().top(0).left(0).size_full();
function outline(size, color) {
  const edge = () => div().absolute().bg(color);
  return [
    edge().top(0).left(0).right(0).h(1),
    edge().top(0).left(0).bottom(0).w(1),
    edge().top(0).right(0).bottom(size).w(1),
    edge().bottom(0).left(0).right(size).h(1)
  ];
}
function bevel(size, cover = CARD, edge = null) {
  const tri = PathBuilder.fill().move_to("100%", "0%").line_to("100%", "100%").line_to("0%", "100%").close().build();
  const box = div().absolute().right(0).bottom(0).size(size).child(layer(tri, cover));
  if (!edge)
    return box;
  const line = PathBuilder.stroke(1).move_to("100%", "0%").line_to("0%", "100%").build();
  return box.child(layer(line, edge));
}
function looks(k) {
  const clear = "#00000000";
  return {
    primary: {
      idle: { bg: k["accent-primary"], fg: k["text-on-accent"], border: k["accent-primary"] },
      hover: { bg: k["accent-strong"], fg: k["text-on-accent"], border: k["accent-strong"] },
      pressed: { bg: k["accent-secondary"], fg: k["text-on-accent"], border: k["accent-secondary"] }
    },
    secondary: {
      idle: { bg: k["bg-accent-subtle"], fg: k["text-primary"], border: k["border-default"], edge: true },
      hover: { bg: k["bg-accent-hover"], fg: k["text-primary"], border: k["border-default"] },
      pressed: { bg: k["bg-accent-subtle"], fg: k["text-highlight"], border: k["border-highlight"] }
    },
    ghost: {
      idle: { bg: clear, fg: k["text-primary"], border: clear, flat: true },
      hover: { bg: k["bg-accent-subtle"], fg: k["text-primary"], border: clear },
      pressed: { bg: k["bg-accent-hover"], fg: k["text-highlight"], border: k["border-subtle"] }
    },
    icon: {
      idle: { bg: k["bg-tint"], fg: k["text-primary"], border: k["accent-dim"], edge: true },
      hover: { bg: k["bg-accent-hover"], fg: k["text-primary"], border: k["border-default"] },
      pressed: { bg: k["accent-primary"], fg: k["text-on-accent"], border: k["accent-primary"] }
    }
  };
}
function control(t, { id, style = "secondary", size = "s", selected = false, disabled = false, cover = CARD, onClick, square = false } = {}) {
  const z = SIZES[size], set = looks(cp(t))[style] ?? looks(cp(t)).secondary;
  if (!CYBER) {
    const solid = style === "primary";
    let el2 = h_flex().id(id).relative().flex_none().items_center().justify_center().rounded(4).h(z.h).gap(z.gap).font_family(FONTS.hud).font_weight(500).text_size(z.text).bg(solid ? T.solid ?? T.accent : selected ? T.selected ?? T.hover : "#00000000").text_color(solid ? T.solid_foreground ?? T.background : selected ? T.foreground : T.dim ?? T.muted);
    el2 = square ? el2.w(z.h) : el2.px(z.px);
    if (disabled)
      return el2.opacity(0.4);
    el2 = el2.cursor_pointer().hover((s) => s.bg(solid ? T.solid ?? T.accent : T.hover).text_color(solid ? T.solid_foreground ?? T.background : T.foreground));
    return onClick ? el2.on_click(onClick) : el2;
  }
  const now = selected ? set.pressed : set.idle;
  let el = h_flex().id(id).relative().flex_none().items_center().justify_center().rounded(CYBER ? 0 : 4).h(z.h).gap(z.gap).font_family(FONTS.hud).font_weight(z.weight).text_size(z.text).bg(now.bg).text_color(now.fg);
  el = square ? el.w(z.h) : el.px(z.px);
  if (disabled)
    el = el.opacity(0.4);
  else {
    el = el.cursor_pointer();
    if (!selected)
      el = el.hover((s) => s.bg(set.hover.bg).text_color(set.hover.fg));
    el = el.active((s) => s.bg(set.pressed.bg).text_color(set.pressed.fg));
    if (onClick)
      el = el.on_click(onClick);
  }
  if (!CYBER) {
    if (!set.idle.flat || selected)
      el = el.border_1().border_color(now.border.endsWith("00") ? now.bg : now.border);
  } else if (!set.idle.flat || selected) {
    const lined = now.border !== now.bg && !now.border.endsWith("00");
    if (lined)
      el = el.children(outline(z.bevel, now.border));
    el = el.child(bevel(z.bevel, cover, lined ? now.border : null));
  }
  return el;
}
function iconButton(t, { icon, glyph, ...opts } = {}) {
  const z = SIZES[opts.size ?? "s"];
  return control(t, { ...opts, style: "icon", square: true }).child(icon ? svg(icon).size(z.icon) : div().child(glyph ?? ""));
}
function lamp(color, { glow = true, base = null } = {}) {
  if (!CYBER)
    return div().size(14).flex_none().flex().items_center().justify_center().child(div().size(8).rounded(4).bg(String(color).slice(0, 7)));
  const solid = color;
  color = String(color).slice(0, 7);
  const core = div().size(14).flex().items_center().justify_center().bg(color + (glow ? "14" : "00")).child(div().size(11).flex().items_center().justify_center().bg(color + (glow ? "33" : "00")).child(div().size(8).bg(solid)));
  return div().size(14).flex_none().when(Boolean(base), (el) => el.bg(base)).child(core);
}
var STATUS_EMOJI = { "\uD83D\uDFE2": "status-success", "\uD83D\uDFE0": "status-warning", "\uD83D\uDD34": "status-danger", "\uD83D\uDD35": "status-info", "\uD83D\uDFE3": "border-neutral" };
function statusLamp(t, emoji, opts = {}) {
  const tone = STATUS_EMOJI[emoji];
  cp(t);
  if (!CYBER)
    return tone ? div().flex_none().text_size(11).child(emoji) : null;
  return tone ? lamp(cp(t)[tone], { glow: tone !== "border-neutral", ...opts }) : null;
}
var CARD_CUT = 14;
function cardFrame(t, hovered = false, cut = CARD_CUT) {
  const k = cp(t);
  if (!CYBER)
    return [div().absolute().top(0).left(0).right(0).bottom(0).bg(T.chrome ?? k["bg-base"])];
  const border = hovered ? k["accent-primary"] : k["accent-dim"];
  const fills = hovered ? [k["bg-tint"], k["bg-accent-subtle"]] : [A(k["bg-tint"], "e6")];
  const tri = PathBuilder.fill().move_to("0%", "0%").line_to("100%", "0%").line_to("0%", "100%").close().build();
  const line = PathBuilder.stroke(1).move_to("100%", "0%").line_to("0%", "100%").build();
  const pieces = (fill) => [
    div().absolute().top(0).left(0).right(0).bottom(cut).bg(fill),
    div().absolute().left(0).right(cut).bottom(0).h(cut).bg(fill),
    div().absolute().right(0).bottom(0).size(cut).child(layer(tri, fill))
  ];
  return [
    ...fills.flatMap(pieces),
    ...outline(cut, border),
    div().absolute().right(0).bottom(0).size(cut).child(layer(line, border))
  ];
}
function card(t, view, body, { id = "cp-card", cut = CARD_CUT } = {}) {
  const lit = !!view.__cardHover;
  const frame = cardFrame(t, lit, cut);
  LIT_NOW = false;
  let content;
  try {
    content = typeof body === "function" ? body() : body;
  } finally {
    LIT_NOW = false;
  }
  return div().id(id).relative().size_full().overflow_hidden().on_hover((on, cx) => {
    if (view.__cardHover !== on) {
      view.__cardHover = on;
      cx.notify();
    }
  }).children(frame).child(content);
}
function badge(t, label, tone, { solid = false } = {}) {
  const k = cp(t), c = k[tone] ?? tone;
  if (!CYBER)
    return div().flex_none().px(6).h(16).flex().items_center().rounded(5).bg(solid ? c : A(c, "26")).text_color(solid ? k["text-on-accent"] : c).font_weight(600).text_size(10).child(String(label));
  return div().flex_none().px(5).h(15).flex().items_center().rounded_none().border_1().border_color(c).bg(solid ? c : "#00000000").text_color(solid ? LIT_NOW ? "#5ef6ff" : INK : c).font_family(FONTS.hud).font_weight(700).text_size(9).child(String(label).toUpperCase());
}
function cutBox(fill, border, cut = 8) {
  const tri = PathBuilder.fill().move_to("0%", "0%").line_to("100%", "0%").line_to("0%", "100%").close().build();
  const line = PathBuilder.stroke(1).move_to("100%", "0%").line_to("0%", "100%").build();
  const out = [];
  if (!CYBER) {
    const box = div().absolute().top(0).left(0).right(0).bottom(0).rounded(8);
    return fill && !fill.endsWith("00") ? [box.bg(fill)] : [];
  }
  if (fill && !fill.endsWith("00"))
    out.push(div().absolute().top(0).left(0).right(0).bottom(cut).bg(fill), div().absolute().left(0).right(cut).bottom(0).h(cut).bg(fill), div().absolute().right(0).bottom(0).size(cut).child(layer(tri, fill)));
  if (border)
    out.push(...outline(cut, border), div().absolute().right(0).bottom(0).size(cut).child(layer(line, border)));
  return out;
}

// src/mods/neon-agents.ts
import { v_flex as v_flex2, h_flex as h_flex2 } from "gpui-base";
import { agents, terminals, panes, focused, spaces, run, theme as herdrTheme, shared, setShared, setAgentOrder, openOverlay, closeOverlay, props, window, layout } from "herdr";
var theme = () => cpTheme(herdrTheme());
var AGENT_TONE = { working: "status-success", blocked: "status-danger", done: "status-warning", idle: "border-neutral" };
var STATUS_LABEL = { working: "Working", blocked: "Needs you", done: "Done", idle: "Idle" };
function find(node, id) {
  if (node?.id === id)
    return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found)
      return found;
  }
  return null;
}
var narrow = () => (find(layout(), "sidebar")?.size?.px ?? Infinity) < 160;
function toggleSidebar() {
  const width = find(layout(), "sidebar")?.size?.px;
  if (!narrow())
    setShared("sidebar.width", width);
  setShared("sidebar.collapsed", !narrow());
  run("layout.resize", { id: "sidebar", px: narrow() ? shared("sidebar.width") ?? 268 : window()?.platform === "macos" ? 76 : 44 });
}
var clean = (s) => (s ?? "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
function leadPanes(all) {
  const leads = new Map;
  for (const p of all) {
    if (!p.terminal)
      continue;
    const current = leads.get(p.tab);
    if (!current || !current.program?.agent && (p.program?.agent || !current.focused && p.focused))
      leads.set(p.tab, p);
  }
  return leads;
}
function title(tab, l) {
  const prog = l?.program?.name;
  const live = clean(l?.title);
  const path = /^[~/]|^[A-Za-z]:\\/.test((l?.title ?? "").replace(/^[^\p{L}\p{N}~/]+/u, ""));
  const telling = live && live !== prog && !path && !live.includes("@") && live.toLowerCase() !== l?.program?.key;
  return (tab.name === prog || !tab.named) && telling ? live : tab.name;
}
var RANK = { blocked: 4, done: 3, working: 2, idle: 1 };
var kidStatus = (k, listed) => {
  const s = listed.get(k.address) ?? k.status;
  return s === "error" ? "blocked" : s === "done" ? "idle" : s;
};
var SORTS = [
  { id: "priority", label: "Priority", icon: "clock" },
  { id: "grouped", label: "Grouped by space", icon: "layers" }
];
var sortOf = () => SORTS.find((s) => s.id === shared("agents.sort")) ?? SORTS[0];
var SECTION = { 4: "Needs you", 3: "Done", 2: "Working", 1: "Idle" };
var SECTION_STATUS = { 4: "blocked", 3: "done", 2: "working" };
function duration(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1)
    return "<1m";
  if (m < 60)
    return `${m}m`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}h` : `${Math.floor(h / 24)}d`;
}
function icon(p, size, color) {
  if (!p?.icon)
    return null;
  return p.tint ? svg2(p.icon).size(size).flex_none().text_color(color) : image(p.icon).w(size).h(size).flex_none();
}

class Agents extends View {
  changed;
  folded;
  hovered;
  listed;
  migratingPins;
  pendingPins;
  init(_props, cx) {
    if (props()?.sortMenu)
      return;
    this.folded = new Set;
    this.changed = JSON.parse(localStorage.getItem("changed") ?? "{}");
    this.pendingPins = JSON.parse(localStorage.getItem("pins") ?? "[]");
    if (!this.pendingPins.length)
      localStorage.removeItem("pins");
    this.migratingPins = new Set;
    cx.timer.every(30000, (cx2) => cx2.notify());
  }
  track(list, now) {
    let dirty = false;
    for (const a of list) {
      const s = a.status === "done" ? "idle" : a.status;
      if (this.changed[a.address]?.s === s)
        continue;
      this.changed[a.address] = { s, at: now };
      dirty = true;
    }
    if (!dirty)
      return;
    const listed = new Set(list.map((a) => a.address));
    for (const [k, c] of Object.entries(this.changed))
      if (!listed.has(k) && now - c.at > 30 * 86400000)
        delete this.changed[k];
    localStorage.setItem("changed", JSON.stringify(this.changed));
  }
  migratePins(all) {
    const listed = new Map(all.filter((t) => t.state === "live").map((t) => [t.address, t]));
    const pending = this.pendingPins.filter((address) => {
      const terminal = listed.get(address);
      if (!terminal)
        return true;
      if (terminal.labels?.["herdr.pinned"])
        return false;
      if (!this.migratingPins.has(address)) {
        this.migratingPins.add(address);
        run("terminal.pin", { terminal: address, pinned: true });
      }
      return true;
    });
    if (pending.length === this.pendingPins.length)
      return;
    this.pendingPins = pending;
    if (pending.length)
      localStorage.setItem("pins", JSON.stringify(pending));
    else
      localStorage.removeItem("pins");
  }
  since(a) {
    return this.changed[a.address]?.at ?? 0;
  }
  rank(a) {
    return RANK[a.status] ?? 0;
  }
  sortMenu(t) {
    const on = sortOf().id;
    return v_flex2().w_full().p(5).bg(t.popover).text_size(12.8).child(div2().px(8).pt(4).pb(6).text_size(11).text_color(t.dim).child("Sort agents")).children(SORTS.map((s) => h_flex2().id(`sort-${s.id}`).h(31).px(8).gap(9).rounded(R()).items_center().text_color(t.foreground).hover((el) => el.bg(t.hover)).on_click(() => {
      setShared("agents.sort", s.id);
      closeOverlay(props().overlay);
    }).child(svg2(`mods/workspace-chrome/${s.icon}.svg`).size(14).flex_none().text_color(t.muted)).child(div2().flex_1().child(s.label)).when(s.id === on, (el) => el.child(svg2("mods/workspace-chrome/check.svg").size(14).flex_none().text_color(t.foreground)))));
  }
  peek(addr) {
    run("terminal.peek", { terminal: addr });
  }
  tree(all, addr, lead = []) {
    const kids = all.filter((k) => k.parent === addr && k.state === "live");
    return kids.flatMap((k, i) => {
      const last = i === kids.length - 1;
      return [
        { t: k, lines: [...lead, last ? "└" : "├"] },
        ...this.tree(all, k.address, [...lead, last ? "" : "│"])
      ];
    });
  }
  subRow(t, s, shown, compact) {
    const k = s.t;
    const st = kidStatus(k, this.listed);
    const pic = icon(k.program, 14, t.foreground);
    const on = k.address === shown;
    return h_flex2().id(`sub-${k.address}`).pl(39).pr(8).rounded(R()).h(26).flex_none().gap(0).items_center().text_size(12.5).when(on, (el) => el.bg(t.raised)).hover((s2) => s2.bg(t.hover)).on_click(() => this.listed.has(k.address) ? run("pane.focus", { terminal: k.address }) : this.peek(k.address)).children(s.lines.map((l) => div2().self_start().mt(-4).w(9).h(17).mr(4).flex_none().when(Boolean(l), (el) => el.border_l(1.5).border_color(t.input)).when(l === "└" || l === "├", (el) => el.border_b(1.5).rounded_bl(6)))).when(Boolean(pic), (el) => el.child(div2().mr(8).child(pic))).child(div2().flex_1().truncate().text_color(on ? t.foreground : t.muted).child(k.name || k.template || k.program?.name || k.address)).child(this.status(t, { status: st }, compact));
  }
  status(t, a, compact = false) {
    const k = cp(t);
    if (a.status === "blocked" && !compact)
      return h_flex2().flex_none().gap(5).items_center().child(lamp(k["status-danger"])).child(div2().text_size(10.5).font_semibold().text_color(k["status-danger"]).child("NEEDS YOU"));
    if (a.status === "working")
      return lamp(k["status-success"]);
    if (a.status === "blocked")
      return lamp(k["status-danger"]);
    if (a.status === "done")
      return lamp(k["status-warning"]);
    return lamp(k["border-neutral"], { glow: false });
  }
  render(cx) {
    return card(theme(), this, () => this.body(cx));
  }
  body(cx) {
    const t = theme();
    if (props()?.sortMenu)
      return this.sortMenu(t);
    const collapsed = narrow();
    const sort = sortOf();
    let list = agents();
    this.listed = new Map(list.map((a) => [a.address, a.status]));
    const all = terminals();
    this.migratePins(all);
    const shown = focused()?.agent;
    const now = Date.now();
    this.track(list, now);
    const nested = new Set(collapsed ? [] : list.flatMap((a) => this.tree(all, a.address).map((s) => s.t.address)));
    list = list.filter((a) => a.pinned || !nested.has(a.address));
    const tabCounts = new Map;
    for (const a of list)
      tabCounts.set(a.tab, (tabCounts.get(a.tab) ?? 0) + 1);
    const byPriority = sort.id === "priority";
    const urgency = new Map(list.map((a) => [a.address, Math.max(this.rank(a), ...this.tree(all, a.address).map((s) => RANK[kidStatus(s.t, this.listed)] ?? 0))]));
    const rankOf = (a) => urgency.get(a.address);
    if (byPriority)
      list = [...list].sort((x, y) => rankOf(y) - rankOf(x) || this.since(y) - this.since(x) || y.seq - x.seq);
    const pinned = list.filter((a) => a.pinned);
    const rest = list.filter((a) => !a.pinned);
    list = [...pinned, ...rest];
    setAgentOrder(list.map((a) => a.address));
    const withKids = (a, i) => {
      const subs = collapsed ? [] : this.tree(all, a.address);
      const r = row(a, i, subs);
      if (this.folded.has(a.address))
        return [r];
      return [r, ...subs.map((s) => this.subRow(t, s, shown, byPriority))];
    };
    const fold = (a, subs) => {
      const sts = subs.map((s) => kidStatus(s.t, this.listed));
      const top = sts.reduce((m, s) => (RANK[s] ?? 0) > (RANK[m] ?? 0) ? s : m, null);
      const open = !this.folded.has(a.address);
      return div2().id(`fold-${a.address}`).h(18).px(3).gap(3).flex().items_center().rounded(4).text_size(11).text_color(open ? t.dim : t[top] ?? t.dim).cursor_pointer().hover((s) => s.bg(t.hover).text_color(t.foreground)).on_click((_e, cx2) => {
        cx2.stop_propagation();
        open ? this.folded.add(a.address) : this.folded.delete(a.address);
        cx2.notify();
      }).child(svg2(`mods/workspace-chrome/chevron-${open ? "down" : "right"}.svg`).size(11).flex_none()).when(!open, (el) => el.child(String(subs.length)));
    };
    const leads = leadPanes(panes());
    const tabs = new Map(spaces().flatMap((s) => s.tabs).map((tab) => [tab.id, tab]));
    const labels = new Map(list.map((a) => {
      const tab = tabs.get(a.tab);
      const many = tabCounts.get(a.tab) > 1;
      return [a.address, tab ? title(many ? { ...tab, named: false } : tab, many ? a : leads.get(a.tab)) : a.title || a.program?.name || ""];
    }));
    const label = (a) => labels.get(a.address);
    const detail = new Map(list.map((a) => [a.address, /^\d+$/.test(label(a)) ? null : label(a)]));
    const seen = {};
    for (const a of list) {
      const k = `${a.space_name}\x00${detail.get(a.address) ?? ""}`;
      seen[k] = (seen[k] ?? 0) + 1;
    }
    for (const a of list) {
      if (detail.get(a.address) == null && seen[`${a.space_name}\x00`] > 1)
        detail.set(a.address, label(a));
    }
    const row = (a, i, subs = []) => {
      const pic = icon(a.program, 16, t.foreground);
      const more = detail.get(a.address);
      const machine = a.address.includes("/") ? a.address.split("/")[0] : null;
      if (collapsed) {
        return h_flex2().id(`ag-${a.address}`).h(26).px(8).flex_none().items_center().gap(4).hover((s) => s.bg(t.hover)).on_click(() => run("pane.focus", { pane: a.pane })).child(div2().flex_1().min_w(0).whitespace_nowrap().text_right().text_color(t.muted).child(String(i + 1))).child(h_flex2().w(14).flex_none().items_center().justify_center().child(this.status(t, a, true)));
      }
      const when = this.since(a);
      const idle = a.status === "idle" && !a.focused;
      const isPinned = a.pinned;
      const pin = div2().id(`pin-${a.address}`).flex_none().p(2).rounded(4).text_color(t.dim).cursor_pointer().hover((s) => s.bg(t.hover).text_color(t.foreground)).tooltip(isPinned ? "Unpin" : "Pin to the top").on_click((_e, cx2) => {
        cx2.stop_propagation();
        run("terminal.pin", { terminal: a.address, pinned: !isPinned });
        this.hovered = null;
        cx2.notify();
      }).child(svg2(`mods/workspace-chrome/${isPinned ? "pin-off" : "pin"}.svg`).size(13));
      const fullName = more ?? (/^\d+$/.test(label(a)) ? a.program?.name || label(a) : label(a));
      const nameEmoji = Object.keys(STATUS_EMOJI).find((e) => String(fullName).startsWith(e));
      const name = nameEmoji ? String(fullName).slice(nameEmoji.length).trimStart() : fullName;
      const k = cp(t), lit = a.focused || this.hovered === a.address, active = a.focused;
      const tone = k[AGENT_TONE[a.status] ?? "border-neutral"];
      const ink = active ? k["text-on-accent"] : this.hovered === a.address ? k["text-highlight"] : idle ? k["text-muted"] : k["text-primary"];
      const sub = active ? A(k["text-on-accent"], "b3") : tone;
      const fill = active ? k["accent-primary"] : this.hovered === a.address ? k["bg-accent-subtle"] : null;
      const border = active ? null : lit ? k["border-default"] : A(k["accent-primary"], "4d");
      return h_flex2().id(`ag-${a.address}`).mx(10).my(2).pl(12).pr(12).h(44).flex_none().rounded(R()).items_center().gap(12).relative().cursor_pointer().when(!kit(), (el) => el.rounded(8).when(a.focused, (e) => e.bg(t.selected)).hover((s) => s.bg(t.hover))).when(kit(), (el) => el.children(cutBox(fill, border))).on_hover((on, cx2) => {
        if (on)
          this.hovered = a.address;
        else if (this.hovered === a.address)
          this.hovered = null;
        cx2.notify();
      }).on_click(() => run("pane.focus", { pane: a.pane })).when(Boolean(pic), (el) => el.child(div2().id(`agent-fold-${a.address}`).flex_none().when(subs.length > 0, (el2) => el2.on_click((_e, cx2) => {
        cx2.stop_propagation();
        this.folded.has(a.address) ? this.folded.delete(a.address) : this.folded.add(a.address);
        cx2.notify();
      })).child(pic))).child(v_flex2().flex_1().min_w(0).gap(1).children([
        h_flex2().min_w(0).gap(5).items_center().when(Boolean(nameEmoji), (el) => el.child(statusLamp(t, nameEmoji))).child(div2().min_w(0).max_w(200).truncate().font_family(FONTS.hud).font_weight(600).text_size(13).text_color(ink).child(up(name))),
        h_flex2().min_w(0).gap(5).items_center().child(div2().truncate().font_family(FONTS.hud).font_weight(600).text_size(8).text_color(sub).child(up(STATUS_LABEL[a.status] ?? a.status))).when(Boolean(machine), (el) => el.child(div2().truncate().font_family(FONTS.hud).font_weight(600).text_size(8).text_color(sub).child(up(machine)))).when(subs.length > 0, (el) => el.child(fold(a, subs)))
      ])).when(this.hovered === a.address, (el) => el.child(pin)).when(this.hovered !== a.address && Boolean(when), (el) => el.child(div2().flex_none().font_family(FONTS.data).text_size(10).text_color(active ? sub : k["text-muted"]).child(`[ ${duration(now - when)} ]`))).child(this.status(t, a, byPriority && !isPinned));
    };
    const groups = pinned.length ? [{ id: "pinned", label: "Pinned", status: null, members: pinned }] : [];
    for (const a of rest) {
      const r = rankOf(a) || RANK.idle;
      const id = byPriority ? `sec-${r}` : `sp-${a.space}`;
      if (groups.at(-1)?.id === id)
        groups.at(-1).members.push(a);
      else
        groups.push({ id, label: byPriority ? SECTION[r] : a.space_name || "", status: byPriority ? SECTION_STATUS[r] : null, members: [a] });
    }
    const header = (g) => {
      const open = !this.folded.has(g.id);
      const top = g.members.reduce((m, a) => (RANK[a.status] ?? 0) > (RANK[m] ?? 0) ? a.status : m, null);
      const k = cp(t);
      const labelColor = g.status ? k[AGENT_TONE[g.status] ?? "text-highlight"] : k["text-highlight"];
      const dim = kit() ? k["text-muted"] : t.dim;
      const closedTail = (el) => el.when(!byPriority && top && top !== "idle", (el2) => el2.child(this.status(t, { status: top }, true))).child(svg2("mods/workspace-chrome/chevron-right.svg").size(11).flex_none().text_color(dim));
      const kitHead = (el) => el.child(div2().font_family(FONTS.hud).font_weight(600).text_size(10).text_color(labelColor).child(up(g.label || "-"))).child(div2().font_family(FONTS.data).text_size(10).text_color(k["text-muted"]).child(String(g.members.length).padStart(2, "0"))).child(div2().flex_1()).when(!open, closedTail);
      const plainHead = (el) => el.text_size(11).font_medium().hover((st) => st.text_color(t.foreground)).child(badge(t, g.label || "-", AGENT_TONE[g.status] ?? "text-highlight", { solid: Boolean(AGENT_TONE[g.status]) })).when(byPriority || !open, (el2) => el2.child(div2().text_size(10).text_color(t.dim).child(String(g.members.length).padStart(2, "0")))).child(div2().flex_1()).when(!open, closedTail);
      return h_flex2().id(g.id).px(12).pt(10).pb(2).h(30).flex_none().gap(8).items_center().cursor_pointer().hover((st) => st.opacity(0.8)).on_click((_e, cx2) => {
        open ? this.folded.add(g.id) : this.folded.delete(g.id);
        cx2.notify();
      }).when(kit(), kitHead).when(!kit(), plainHead);
    };
    const rows = collapsed ? list.flatMap(withKids) : groups.flatMap((g) => [header(g), ...this.folded.has(g.id) ? [] : g.members.flatMap(withKids)]);
    return v_flex2().size_full().min_h(0).text_size(13).when(!collapsed, (el) => el.child(h_flex2().px(16).h(41).pt(14).pb(5).flex_none().items_center().justify_between().child(v_flex2().gap(1).child(caption(t, "LINK 00 // HERDR")).child(div2().text_size(12).font_semibold().text_color(t.accent).child("AGENTS"))).child(iconButton(t, {
      id: "ag-sort",
      icon: `mods/workspace-chrome/${sort.icon}.svg`,
      onClick: () => openOverlay({ mod: "neon-agents", kind: "popup", width: 200, height: 140, props: { sortMenu: true } })
    }).tooltip(`Sort agents: ${sort.label}`)))).when(list.length === 0 && !collapsed, (el) => el.child(div2().px(12).text_size(12).text_color(t.dim).child("No agent status yet. Agents show up here when they report their status. Older versions and agents inside tmux may not."))).child(v_flex2().id("ag-list").flex_1().min_h(0).px(collapsed ? 0 : 8).overflow_y_scrollbar().mode("always").children(rows)).when(collapsed, (el) => el.child(h_flex2().h(28).items_center().justify_center().child(div2().id("collapse").text_size(13).text_color(t.dim).hover((s) => s.text_color(t.foreground)).on_click(toggleSidebar).child("»"))));
  }
}
export {
  Agents as default
};
