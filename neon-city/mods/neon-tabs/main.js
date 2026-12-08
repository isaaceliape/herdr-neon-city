// src/mods/neon-tabs.ts
import { View, div as div2, svg as svg2, image } from "gpui-kit";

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
function button(t, { label, icon, ...opts }) {
  const z = SIZES[opts.size ?? "s"];
  return control(t, opts).when(Boolean(icon), (el) => el.child(svg(icon).size(z.icon))).when(label != null, (el) => el.child(up(label)));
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

// src/mods/neon-tabs.ts
import { h_flex as h_flex2, ScrollHandle } from "gpui-base";
import { spaces, panes, run, openOverlay, theme as herdrTheme, window, shared, layout, settings } from "herdr";
var theme = () => cpTheme(herdrTheme());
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

class Tabs extends View {
  panels;
  pending;
  pressed;
  scroll;
  selected;
  selectedIndex;
  space;
  init() {
    this.pressed = null;
    this.scroll = ScrollHandle.new();
    this.panels = JSON.parse(localStorage.getItem("panels") ?? "{}");
  }
  syncPanel(space, panel, body, enabled) {
    if (!space || !panel)
      return;
    const now = panel.hidden ? null : body?.active ?? null;
    if (space.id !== this.space) {
      const first = this.space === undefined;
      this.space = space.id;
      this.pending = null;
      if (!(first && !(space.id in this.panels))) {
        const stored = this.panels[space.id] ?? null, want = enabled.includes(stored) ? stored : null;
        if (want !== now) {
          this.pending = { want, until: Date.now() + 1000 };
          if (want) {
            run("layout.select", { stack: "panel-body", child: want });
            run("layout.show", { id: "panel" });
          } else
            run("layout.hide", { id: "panel" });
          return;
        }
      }
    }
    if (this.pending) {
      if (this.pending.want !== now && Date.now() < this.pending.until)
        return;
      this.pending = null;
    }
    if (this.panels[space.id] === now)
      return;
    this.panels[space.id] = now;
    localStorage.setItem("panels", JSON.stringify(this.panels));
  }
  render(cx) {
    return card(theme(), this, () => this.body());
  }
  body() {
    const t = theme();
    const space = spaces().find((p) => p.active);
    const shown = space?.tabs ?? [];
    const active = shown.findIndex((tab) => tab.active);
    const selected = shown[active]?.id;
    if (selected !== this.selected || active !== this.selectedIndex) {
      this.selected = selected;
      this.selectedIndex = active;
      if (active >= 0)
        this.scroll.scroll_to_item(active);
    }
    const stop = (_e, cx) => cx.stop_propagation();
    const button2 = (id, label, action) => div2().id(id).size(26).flex_none().flex().items_center().justify_center().rounded(R()).text_color(t.dim).hover((s) => s.bg(t.hover).text_color(t.foreground)).on_mouse_down("left", stop).on_click(action).child(label);
    const item = (c, i) => {
      const program = panes().find((p) => p.tab === c.id && p.program?.agent)?.program ?? panes().find((p) => p.tab === c.id)?.program;
      const full = /^tb\d+$/.test(c.name) ? program?.name ?? "Terminal" : c.name;
      const emoji = Object.keys(STATUS_EMOJI).find((e) => full.startsWith(e));
      const name = emoji ? full.slice(emoji.length).trimStart() : full;
      const k = cp(t), ink = c.active ? k["accent-primary"] : k["text-body"];
      return h_flex2().id(`tab-${c.id}`).relative().h(26).px(8).gap(6).flex_none().items_center().cursor_pointer().font_family(FONTS.hud).font_weight(700).text_size(12).text_color(ink).when(!c.active, (el) => el.hover((s) => s.text_color(k["text-primary"]).bg(k["bg-accent-subtle"]))).child(div2().absolute().left(0).right(0).bottom(0).h(2).bg(c.active ? k["accent-primary"] : "#00000000")).when(i <= active, (el) => el.on_size_change((_size, cx) => {
        this.scroll.scroll_to_item(active);
        cx.notify();
      })).on_mouse_down("left", (e, cx) => {
        cx.stop_propagation();
        this.pressed = i;
        if (e.click_count === 2)
          run("tab.rename", { id: c.id });
      }).on_mouse_up("left", () => {
        const from = this.pressed;
        this.pressed = null;
        if (from !== null && from !== i)
          run("tab.move", { id: shown[from].id, index: space.tabs.findIndex((x) => x.id === c.id) + 1 });
        else
          run("tab.select", { id: c.id });
      }).on_mouse_down("right", (_e, cx) => {
        cx.stop_propagation();
        openOverlay({ mod: "menu", kind: "popup", width: 200, props: { tab: "tab", target: { id: c.id, space: space.id } } });
      }).when(Boolean(program?.icon), (el) => el.child(program.tint ? svg2(program.icon).size(13).text_color(ink) : image(program.icon).size(13))).when(Boolean(emoji), (el) => el.child(statusLamp(t, emoji))).child(div2().max_w(170).truncate().child(up(c.zoomed ? `${name} Z` : name))).when(c.status === "working", (el) => el.child(svg2("mods/workspace-chrome/spinner.svg").size(12).flex_none().text_color(c.active ? ink : t.working).spin(900))).when(c.status === "blocked" || c.status === "done", (el) => el.child(div2().size(6).rounded(3).bg(t[c.status]))).when(c.active, (el) => el.child(div2().id(`close-${c.id}`).text_color(ink).on_mouse_down("left", stop).on_click((_e, cx) => {
        cx.stop_propagation();
        run("tab.close", { id: c.id });
      }).child(svg2("mods/pane/close.svg").size(12))));
    };
    const root = layout(), sidebar = find(root, "sidebar"), w = window();
    const lightsPadding = w?.platform === "macos" && w.titlebar === "none" && !w.fullscreen && root?.traffic_lights ? Math.max(10, (root.traffic_lights[0] + 64) / settings().zoom - (sidebar?.hidden ? 0 : sidebar?.size?.px ?? 0)) : 10;
    const panel = find(root, "panel"), body = find(root, "panel-body");
    const enabled = shared("workspace.panels") ?? ["files", "changes"];
    this.syncPanel(space, panel, body, enabled);
    const panelButton = (id, label, icon) => {
      const on = panel && !panel.hidden && body?.active === id;
      return button(t, { id: `panel-${id}`, label, icon, style: on ? "primary" : "secondary" }).on_mouse_down("left", stop).on_click(() => {
        if (on)
          run("layout.hide", { id: "panel" });
        else {
          run("layout.select", { stack: "panel-body", child: id });
          run("layout.show", { id: "panel" });
        }
      });
    };
    return h_flex2().size_full().min_w(0).pl(Math.max(lightsPadding, 14)).pr(14).gap(3).items_center().on_mouse_up("left", () => {
      this.pressed = null;
    }).on_scroll_wheel((e) => {
      if (Math.abs(e.delta.y) >= 1)
        run(e.delta.y > 0 ? "tab.prev" : "tab.next");
    }).child(h_flex2().id("tab-scroll").flex_1().min_w(0).h_full().items_center().gap(3).overflow_x_scrollbar().track_scroll(this.scroll).on_size_change((_size, cx) => {
      if (active >= 0) {
        this.scroll.scroll_to_item(active);
        cx.notify();
      }
    }).children(shown.map(item))).child(iconButton(t, { id: "tab-new", icon: "mods/workspace-chrome/plus.svg", onClick: () => openOverlay({ mod: "new-menu", kind: "popup", width: 250, height: 512 }) }).on_mouse_down("left", stop)).when(enabled.includes("files"), (el) => el.child(panelButton("files", "Files", "mods/files/file.svg"))).when(enabled.includes("changes"), (el) => el.child(panelButton("changes", "Changes", "mods/changes/changes.svg"))).when(w?.buttons, (el) => el.child(button2("minimize", w.platform === "windows" ? svg2("mods/neon-tabs/win-min.svg").size(16) : "−", () => run("window.minimize"))).child(button2("maximize", w.platform === "windows" ? svg2(`mods/neon-tabs/${w.maximized ? "win-restore" : "win-max"}.svg`).size(16) : "□", () => run("window.maximize"))).child(button2("close-window", w.platform === "windows" ? svg2("mods/neon-tabs/win-close.svg").size(16) : svg2("mods/pane/close.svg").size(13), () => run("window.close"))));
  }
}
export {
  Tabs as default
};
