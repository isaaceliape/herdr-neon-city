// src/mods/neon-pane.ts
import { View, div as div2, svg as svg2, image } from "gpui-kit";
import { h_flex as h_flex2 } from "gpui-base";
import { panes, props, run, theme, home, layout } from "herdr";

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
var CYBER_BG = new Set(["#0e0e17", "#0a0b14"]);
var CYBER = true;
function isCyber(t) {
  return CYBER_BG.has(String(t?.background ?? "").toLowerCase().slice(0, 7));
}
var R = (n = 6) => CYBER ? 0 : n;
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
function lamp(color, { glow = true, base = null } = {}) {
  if (!CYBER)
    return div().size(14).flex_none().flex().items_center().justify_center().child(div().size(8).rounded(4).bg(String(color).slice(0, 7)));
  const solid = color;
  color = String(color).slice(0, 7);
  const core = div().size(14).flex().items_center().justify_center().bg(color + (glow ? "14" : "00")).child(div().size(11).flex().items_center().justify_center().bg(color + (glow ? "33" : "00")).child(div().size(8).bg(solid)));
  return div().size(14).flex_none().when(Boolean(base), (el) => el.bg(base)).child(core);
}
function badge(t, label, tone, { solid = false } = {}) {
  const k = cp(t), c = k[tone] ?? tone;
  if (!CYBER)
    return div().flex_none().px(6).h(16).flex().items_center().rounded(5).bg(solid ? c : A(c, "26")).text_color(solid ? k["text-on-accent"] : c).font_weight(600).text_size(10).child(String(label));
  return div().flex_none().px(5).h(15).flex().items_center().rounded_none().border_1().border_color(c).bg(solid ? c : "#00000000").text_color(solid ? LIT_NOW ? "#5ef6ff" : INK : c).font_family(FONTS.hud).font_weight(700).text_size(9).child(String(label).toUpperCase());
}

// src/mods/neon-pane.ts
function paneFrame(node) {
  if (!node || node.hidden)
    return null;
  if (node.content?.tab && node.content.pane)
    return node.content.pane;
  let children = node.children ?? [];
  if (node.type === "stack") {
    const visible = children.filter((child) => !child.hidden);
    children = [visible.find((child) => child.id === node.active) ?? visible[0]];
  }
  for (const child of children) {
    const frame = paneFrame(child);
    if (frame)
      return frame;
  }
  return null;
}
function icon(p, size, color) {
  if (!p?.icon)
    return null;
  return p.tint ? svg2(p.icon).size(size).flex_none().text_color(color) : image(p.icon).w(size).h(size).flex_none();
}
function folder(cwd) {
  if (!cwd)
    return "";
  const h = home();
  return cwd === h ? "~" : cwd.startsWith(h + "/") ? "~" + cwd.slice(h.length) : cwd;
}

class Pane extends View {
  hovered;
  init() {
    this.hovered = false;
  }
  me() {
    return panes().find((p) => p.pane === props()?.pane);
  }
  button(t, id, icon2, command, args) {
    return div2().id(id).p(3).rounded(R()).text_color(t.dim).hover((s) => s.bg(cp(t)["bg-accent-hover"]).text_color(cp(t)["text-primary"])).on_click((_e, cx) => {
      cx.stop_propagation();
      run(command, args);
    }).child(svg2(`mods/neon-pane/${icon2}.svg`).size(14));
  }
  render(cx) {
    const t = theme(), k = cp(t);
    const p = this.me();
    if (!p)
      return div2();
    const name = (p.program?.agent || p.program?.shell) && p.program.name || p.title || p.program?.name || "shell";
    const pic = icon(p.program, 14, k["text-muted"]);
    const st = p.status;
    const pane = p.pane;
    const bottom = paneFrame(layout())?.header?.position === "bottom";
    const tone = st === "working" ? "status-success" : st === "blocked" ? "status-danger" : st === "done" ? "status-warning" : "accent-dim";
    return h_flex2().id(`pane-head-${pane}`).size_full().px(10).gap(8).items_center().bg(p.focused ? k["bg-tint"] : k["bg-base"]).when(bottom, (el) => el.border_t(1)).when(!bottom, (el) => el.border_b(1)).border_color(k["accent-dim"]).on_hover((hovered, cx2) => {
      this.hovered = hovered;
      cx2.notify();
    }).on_click(() => run("pane.focus", { pane })).child(lamp(k[tone], { glow: st === "working" || st === "blocked" || st === "done" })).when(Boolean(pic), (el) => el.child(pic)).child(div2().flex_none().truncate().max_w(260).font_family(FONTS.hud).font_weight(700).text_size(12).text_color(k["accent-primary"]).child(up(name))).when(st === "blocked", (el) => el.child(badge(t, "Needs you", "status-danger", { solid: true }))).child(div2().flex_1()).when(!this.hovered, (el) => el.child(div2().flex_none().truncate().max_w(420).font_family(FONTS.hud).font_weight(600).text_size(10).text_color(k["text-muted"]).child(up(folder(p.cwd))))).when(this.hovered, (el) => el.child(this.button(t, `ph-r-${pane}`, "split-right", "pane.split", { direction: "right", pane })).child(this.button(t, `ph-d-${pane}`, "split-down", "pane.split", { direction: "down", pane })).child(this.button(t, `ph-z-${pane}`, p.zoomed ? "unzoom" : "zoom", "pane.zoom", { pane })).child(this.button(t, `ph-x-${pane}`, "close", "pane.close", { pane })));
  }
}
export {
  Pane as default
};
