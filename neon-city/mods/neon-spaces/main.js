// src/mods/neon-spaces.ts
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

// src/mods/neon-spaces.ts
import { v_flex as v_flex2, h_flex as h_flex2 } from "gpui-base";
import { spaces, machines, panes, run, openOverlay, exec, hc, theme as herdrTheme, shared, setShared, watchFolder, window, layout } from "herdr";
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
var narrow = () => (find(layout(), "sidebar")?.size?.px ?? Infinity) < 160;
function place(s, ps) {
  const tabs = new Set((s.tabs ?? []).map((c) => c.id));
  return ps.find((p) => tabs.has(p.tab) && p.cwd)?.cwd || s.folder;
}
var rowHeight = ({ tree }) => tree ? 28 : 30;
var RAIL_CELL = 32;
var railCell = (el) => h_flex2().flex_none().justify_center().child(el);
var where = (s, ps) => JSON.stringify([s.machine ?? null, place(s, ps)]);
var base = (path) => path.replace(/\/+$/, "").split("/").pop();
var FALLBACK = 60000;
var MARK = { ansi6: "#22a99a", ansi3: "#e3814f", ansi4: "#5b8def", ansi5: "#8b7cf6", ansi2: "#3fae6a", ansi1: "#d9649a" };
function glyph(status) {
  return status === "blocked" || status === "done" ? "●" : "·";
}
function tone(t, status) {
  return t[status] ?? t.unknown;
}

class Spaces extends View {
  at;
  __contractHover = null;
  born;
  busy;
  checked;
  copiedLogin;
  folded;
  git;
  machines;
  ordering;
  over;
  pending;
  pressed;
  ready;
  reconnecting;
  refreshing;
  shown;
  unsure;
  watching;
  init(_props, cx) {
    this.git = {};
    this.checked = {};
    this.unsure = new Set;
    this.pending = new Set;
    this.busy = {};
    this.ready = {};
    this.at = {};
    this.watching = new Set;
    this.shown = new Set(spaces().map((s) => s.id));
    this.born = {};
    this.pressed = null;
    this.over = null;
    this.machines = [];
    this.reconnecting = JSON.parse(localStorage.getItem("machines.reconnecting") ?? "{}");
    for (const state of Object.values(this.reconnecting))
      state.busy = false;
    this.folded = new Set(JSON.parse(localStorage.getItem("machines.folded") ?? "[]"));
    this.refreshMachines(cx);
    cx.timer.every(15000, (cx2) => this.refreshMachines(cx2));
    cx.timer.every(250, (cx2) => this.checkNew(cx2));
  }
  checkNew(cx) {
    const now = Date.now();
    const sp = spaces();
    for (const s of sp)
      if (!this.shown.has(s.id))
        this.born[s.id] ??= now;
    const due = this.due(now, sp, panes());
    if (due.size)
      this.refreshGit(due, cx);
    if (sp.some((s) => !this.shown.has(s.id)) || this.orderingDue(now))
      cx.notify();
  }
  due(now, sp, ps) {
    const at = {};
    for (const s of sp)
      at[s.id] = where(s, ps);
    const keys = new Set(Object.values(at).filter((k) => JSON.parse(k)[1]));
    const due = new Set([...keys].filter((k) => !(k in this.git)));
    for (const [id, k] of Object.entries(at))
      if (this.at[id] && this.at[id] !== k && keys.has(k))
        due.add(k);
    this.at = at;
    const spaceOf = {};
    for (const s of sp)
      for (const t of s.tabs ?? [])
        spaceOf[t.id] = s;
    const busy = {};
    for (const p of ps) {
      if (!p.terminal || !spaceOf[p.tab])
        continue;
      busy[p.pane] = p.status === "working" || !(p.program?.shell || p.program?.agent);
      if (this.busy[p.pane] && !busy[p.pane])
        this.sameRepo(at[spaceOf[p.tab].id], keys).forEach((k) => due.add(k));
    }
    this.busy = busy;
    for (const m of machines()) {
      const ready = m.layout === "ready";
      if (ready && this.ready[m.name] === false) {
        for (const k of keys)
          if (JSON.parse(k)[0] === m.name)
            due.add(k);
      }
      this.ready[m.name] = ready;
    }
    if (window().active) {
      for (const k of keys) {
        const asks = this.git[k] || this.unsure.has(k);
        if (asks && !this.folded.has(JSON.parse(k)[0]) && now - (this.checked[k] ?? 0) > FALLBACK)
          due.add(k);
      }
    }
    return due;
  }
  sameRepo(key, keys) {
    const repo = this.git[key]?.repo;
    return [key, ...repo ? [...keys].filter((k) => this.git[k]?.repo === repo) : []];
  }
  refreshMachines(cx) {
    cx.spawn(async (cx2) => {
      try {
        const r = await hc(["machine", "ls", "--json"]);
        if (r.code === 0)
          this.machines = (JSON.parse(r.stdout).machines ?? []).filter((m) => !m.temporary);
      } catch {}
      cx2.notify();
    });
  }
  rebuilt(machine) {
    return machine?.state === "unreachable" && /^a different core answers there \("[^"]+"\)$/.test(machine.why ?? "");
  }
  reconnect(machine, cx) {
    const name = machine.name;
    if (this.reconnecting[name]?.busy)
      return;
    const state = this.reconnecting[name] ??= { machine, removed: false };
    state.busy = true;
    state.error = null;
    localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
    cx.notify();
    cx.spawn(async (cx2) => {
      try {
        const ask = async (args2) => {
          const r = await hc([...args2, "--json"]);
          if (r.code !== 0) {
            let error;
            try {
              error = JSON.parse(r.stdout || r.stderr).error?.message;
            } catch {}
            throw new Error(error || r.stderr || r.stdout || "Couldn't connect.");
          }
        };
        if (!state.removed) {
          await ask(["machine", "rm", name]);
          state.removed = true;
          localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
        }
        const args = ["machine", "add"];
        if (machine.via)
          args.push("--via", machine.target);
        else
          args.push(machine.target);
        args.push("--name", name);
        if (machine.session)
          args.push("--session", machine.session);
        if (machine.temporary)
          args.push("--temp");
        await ask(args);
        this.folded.delete(name);
        localStorage.setItem("machines.folded", JSON.stringify([...this.folded]));
        delete this.reconnecting[name];
      } catch (e) {
        state.error = String(e.message ?? e);
        state.busy = false;
      }
      localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
      this.refreshMachines(cx2);
      cx2.notify();
    });
  }
  refreshGit(keys, cx) {
    for (const k of keys)
      this.pending.add(k);
    if (this.refreshing)
      return;
    this.refreshing = true;
    cx.spawn(async (cx2) => {
      while (this.pending.size) {
        const keys2 = [...this.pending];
        this.pending.clear();
        await Promise.all(keys2.map((key) => this.check(key, cx2)));
      }
      const used = new Set(Object.values(this.git).filter(Boolean).map((g) => JSON.parse(g.repo)).filter(([on]) => !on).map(([, repo]) => repo));
      for (const repo of this.watching)
        if (!used.has(repo))
          this.watching.delete(repo);
      this.refreshing = false;
      cx2.notify();
    });
  }
  async check(key, cx) {
    const [on, cwd] = JSON.parse(key);
    this.checked[key] = Date.now();
    this.unsure.delete(key);
    try {
      const [r, common] = await Promise.all([
        exec("git", ["rev-parse", "--path-format=absolute", "--show-toplevel"], { cwd, on }),
        exec("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd, on })
      ]);
      if (r.code !== 0 || common.code !== 0) {
        if (!/not a git repository/i.test(r.code !== 0 ? r.stderr : common.stderr))
          this.unsure.add(key);
        this.git[key] = null;
        return;
      }
      const top = r.stdout.replace(/\n$/, ""), repo = common.stdout.replace(/\n$/, "");
      const [branch, counts] = await Promise.all([
        exec("git", ["symbolic-ref", "-q", "HEAD"], { cwd, on }),
        exec("git", ["rev-list", "--left-right", "--count", "HEAD...@{upstream}"], { cwd, on })
      ]);
      const name = repo.endsWith("/.git") ? base(repo.slice(0, -5)) : base(repo).replace(/\.git$/, "");
      const [ahead, behind] = counts.code === 0 ? counts.stdout.trim().split(/\s+/).map(Number) : [0, 0];
      const info = { name, branch: branch.code === 0 ? branch.stdout.trim().replace(/^refs\/heads\//, "") : "(detached)", ahead, behind, repo: JSON.stringify([on, repo]), linked: repo !== `${top}/.git` };
      this.git[key] = info;
      if (!on)
        this.watch(repo, cx);
    } catch {
      this.git[key] ??= null;
      this.unsure.add(key);
    }
  }
  watch(repo, cx) {
    if (this.watching.has(repo))
      return;
    this.watching.add(repo);
    cx.spawn(async (cx2) => {
      try {
        while (this.watching.has(repo)) {
          await watchFolder(repo);
          const mine = JSON.stringify([null, repo]);
          if (this.watching.has(repo))
            this.refreshGit(Object.keys(this.git).filter((k) => this.git[k]?.repo === mine), cx2);
        }
      } catch {
        this.watching.delete(repo);
      }
    });
  }
  menu(w) {
    openOverlay({ mod: "menu", kind: "popup", width: 200, height: 260, props: { tab: "space", target: { id: w.id } } });
  }
  orderingDue(now) {
    return this.ordering && now - this.ordering.at >= 1000 && this.ordering.machines.every((name) => machines().some((m) => m.name === name && m.layout === "ready"));
  }
  ordered() {
    const sp = spaces(), ps = panes();
    const ready = (w) => this.shown.has(w.id) || (where(w, ps) in this.git) || Date.now() - (this.born[w.id] ??= Date.now()) > 1500;
    for (const w of sp)
      if (!this.shown.has(w.id) && ready(w))
        this.shown.add(w.id);
    const list = sp.map((w, i) => ({ w, i, g: this.git[where(w, ps)] ?? null }));
    const mains = new Set(list.filter((r) => r.g && !r.g.linked).map((r) => r.g.repo));
    const nested = (r) => r.g?.linked && mains.has(r.g.repo);
    const out = [];
    const placed = new Set;
    for (const r of list) {
      if (nested(r))
        continue;
      out.push({ ...r, tree: null });
      if (!r.g || r.g.linked || placed.has(r.g.repo))
        continue;
      placed.add(r.g.repo);
      const kids = list.filter((k) => nested(k) && k.g.repo === r.g.repo);
      kids.forEach((k, n) => out.push({ ...k, tree: n === kids.length - 1 ? "└─" : "├─" }));
    }
    const order = sp.map((w) => w.id);
    const target = out.map((r) => r.w.id);
    const key = JSON.stringify([order, target, machines()]);
    if (order.every((id, i) => id === target[i])) {
      this.ordering = null;
    } else if (this.ordering?.key !== key || this.orderingDue(Date.now())) {
      const moved = new Set;
      this.ordering = { key, at: Date.now(), machines: [] };
      for (let i = 0;i < out.length; i++) {
        const from = order.indexOf(out[i].w.id);
        if (from === i)
          continue;
        run("space.move", { id: out[i].w.id, index: i + 1 });
        moved.add(out[i].w.machine ?? null);
        order.splice(i, 0, order.splice(from, 1)[0]);
      }
      this.ordering.machines = [...moved];
    }
    return out.filter((r) => this.shown.has(r.w.id));
  }
  grouped(t, collapsed) {
    const rows = this.ordered();
    const draw = (r) => collapsed ? this.compact(r, t) : this.row(r, t);
    const remote = [...new Set([...rows.map((r) => r.w.machine).filter(Boolean), ...this.machines.map((m) => m.name), ...Object.keys(this.reconnecting)])].sort();
    const loading = (m) => {
      const layout2 = machines().find((k) => k.name === m)?.layout;
      return layout2 === "loading" || !layout2 && this.machines.some((k) => k.name === m && k.state === "connected") || spaces().some((s) => (s.machine ?? null) === m && !this.shown.has(s.id));
    };
    const loadingRow = (m) => h_flex2().id(`machine-loading-${m ?? "local"}`).h(28).flex_none().px(collapsed ? 0 : 8).items_center().when(collapsed, (el) => el.justify_center()).text_size(12).text_color(t.dim).child(collapsed ? "…" : "Loading…");
    if (!remote.length)
      return loading(null) && !rows.length ? [loadingRow(null)] : rows.map(draw);
    const machineNames = [null, ...remote];
    const kitYellow = cp(t)["status-warning"];
    return machineNames.flatMap((m) => {
      const mine = rows.filter((r) => (r.w.machine ?? null) === m);
      const repair = this.reconnecting[m];
      const machine = this.machines.find((k) => k.name === m) ?? repair?.machine;
      const connected = !m || machine?.state === "connected";
      const rebuilt = this.rebuilt(machine) || !!repair;
      const login = machine?.state === "needs_login" ? `hc machine login ${m}` : null;
      const folded = this.folded.has(m);
      const icon = svg2(`mods/workspace-chrome/${m ? "server" : "monitor"}.svg`).size(13).flex_none().text_color(kitYellow);
      const badge = div2().absolute().right(-3).bottom(-2).size(6).rounded(3).border_1().border_color(t.chrome).bg(connected ? t.ansi2 : t.dim);
      const head = h_flex2().id(`machine-${m ?? "local"}`).h(26).flex_none().px(collapsed ? 0 : 8).gap(7).items_center().text_size(11).text_color(t.dim).when(collapsed, (el) => el.mt(4).w(RAIL_CELL).justify_center().rounded(6).tooltip(login ? `${m} needs a login: run ${login}. Click for Copy.` : m ? `${m} · ${connected ? "connected" : (machine?.state ?? "asleep").replace(/_/g, " ")}` : "This computer")).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
        if (collapsed && login) {
          run("app.settings", { section: "machines" });
          return;
        }
        folded ? this.folded.delete(m) : this.folded.add(m);
        localStorage.setItem("machines.folded", JSON.stringify([...this.folded]));
        cx.notify();
      }).when(!collapsed, (el) => el.child(icon)).when(collapsed, (el) => el.child(div2().relative().flex_none().child(icon).when(Boolean(m), (el2) => el2.child(badge)))).when(!collapsed, (el) => el.child(div2().flex_1().truncate().font_family(FONTS.hud).font_weight(600).text_color(kitYellow).child(up(m ?? "This computer"))).when(!connected && !rebuilt && !login, (el2) => el2.child(div2().flex_none().child((machine?.state ?? "asleep").replace(/_/g, " ")))).when(rebuilt, (el2) => el2.child(h_flex2().flex_none().gap(3).items_center().child(div2().max_w(140).truncate().child(repair?.error || "rebuilt ·")).child(div2().id(`machine-connect-${m}`).text_color(repair?.error ? t.blocked : t.muted).hover((s) => s.text_color(t.foreground)).tooltip(repair?.error || "This machine was rebuilt or replaced. Click to connect to the new one.").on_click((_e, cx) => {
        cx.stop_propagation();
        this.reconnect(machine, cx);
      }).child(repair?.busy ? "Connecting…" : "Connect")))).when(connected, (el2) => el2.child(div2().id(`machine-add-${m ?? "local"}`).flex_none().px(4).rounded(4).hover((s) => s.bg(t.hover).text_color(t.foreground)).on_click((_e, cx) => {
        cx.stop_propagation();
        run("space.new", { machine: m ?? "" });
      }).child("+"))).child(div2().size(6).rounded(3).flex_none().bg(connected ? t.ansi2 : t.dim)).child(svg2(`mods/workspace-chrome/chevron-${folded ? "right" : "down"}.svg`).size(11).flex_none()));
      const empty = h_flex2().id(`machine-new-${m ?? "local"}`).h(28).flex_none().px(collapsed ? 0 : 8).gap(7).items_center().rounded(R()).text_size(12).text_color(t.dim).hover((s) => s.bg(t.hover).text_color(t.foreground)).on_click(() => run("space.new", { machine: m ?? "" })).when(collapsed, (el) => el.w(RAIL_CELL).rounded(6).justify_center().tooltip(`New space on ${m ?? "this computer"}`).child(h_flex2().size(18).rounded(R()).border_1().border_color(t.dim).items_center().justify_center().child(svg2("mods/workspace-chrome/plus.svg").size(10)))).when(!collapsed, (el) => el.child(svg2("mods/workspace-chrome/plus.svg").size(12)).child("New space there"));
      if (!collapsed && rebuilt)
        return [head];
      const cell = collapsed ? railCell : (el) => el;
      const guidance = !collapsed && login ? [v_flex2().px(8).pb(6).gap(3).flex_none().child(div2().text_size(11).text_color(t.blocked).child("needs a login: run")).child(h_flex2().gap(5).items_center().child(div2().flex_1().min_w(0).truncate().tooltip(login).text_size(11).text_color(t.muted).child(login)).child(div2().id(`machine-login-copy-${m}`).flex_none().px(5).py(2).rounded(4).text_size(11).text_color(t.foreground).bg(t.raised).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
        cx.stop_propagation();
        cx.write_to_clipboard(login);
        this.copiedLogin = login;
        cx.notify();
      }).child(this.copiedLogin === login ? "Copied" : "Copy")))] : [];
      return [cell(head), ...guidance, ...folded ? [] : mine.length ? mine.map(draw) : [loading(m) ? loadingRow(m) : cell(empty)]];
    });
  }
  gitTail(g, tree, name, t) {
    const raw2 = g.branch ?? "detached";
    const same = (a) => a.toLowerCase() === name.toLowerCase();
    const branch = same(raw2) || raw2 === "master" || raw2 === "main" ? "" : raw2;
    const repo = tree || same(g.name) ? "" : g.name;
    const where2 = [repo, branch].filter(Boolean).join(" · ");
    return h_flex2().flex_1().min_w(0).gap(5).justify_end().items_center().text_size(11.5).text_color(t.dim).when(Boolean(where2), (el) => el.child(div2().min_w(0).truncate().child(where2))).when(g.ahead > 0, (el) => el.child(div2().flex_none().text_color(t.ansi2).child(`↑${g.ahead}`))).when(g.behind > 0, (el) => el.child(div2().flex_none().text_color(t.ansi1).child(`↓${g.behind}`)));
  }
  row(args, t) {
    return args.tree ? this.treeRow(args, t) : this.contractRow(args, t);
  }
  treeRow({ w, i, g, tree }, t) {
    const on = w.active;
    const fromIndex = this.pressed === null ? -1 : spaces().findIndex((s) => s.id === this.pressed);
    const colors = shared("space.colors") ?? {};
    const color = colors[w.id] ?? "ansi6";
    const fill = color.startsWith("#") ? color : MARK[color] ?? t[color];
    return v_flex2().relative().id(`space-${w.id}`).px(8).h(rowHeight({ tree })).flex_none().justify_center().rounded(R()).when(on, (el) => el.bg(t.selected).border_l(3).border_color(t.ring)).when(!on, (el) => el.hover((s) => s.bg(t.hover))).when(this.pressed === w.id && this.over !== w.id, (el) => el.opacity(0.5)).when(this.pressed !== null && this.over === w.id && this.pressed !== w.id, (el) => el.child(div2().absolute().left(0).right(0).h(2).bg(t.accent).when(fromIndex < i, (line) => line.bottom(0)).when(fromIndex > i, (line) => line.top(0)))).on_mouse_down("left", () => {
      this.pressed = w.id;
      this.over = w.id;
    }).on_mouse_move((_e, cx) => {
      const source = spaces().find((s) => s.id === this.pressed);
      const over = source && (source.machine ?? null) === (w.machine ?? null) ? w.id : null;
      if (this.pressed !== null && this.over !== over) {
        this.over = over;
        cx.notify();
      }
    }).on_mouse_up("left", (_e, cx) => {
      const from = this.pressed;
      const over = this.over;
      this.pressed = null;
      this.over = null;
      if (from !== null && over === w.id && from !== w.id) {
        const index = spaces().findIndex((s) => s.id === w.id);
        if (index !== -1)
          run("space.move", { id: from, index: index + 1 });
      } else if (from === w.id)
        run("space.select", { id: w.id });
      cx.notify();
    }).on_mouse_down("right", () => this.menu(w)).child(h_flex2().gap(9).items_center().when(Boolean(tree), (el) => el.pl(22).child(svg2("mods/workspace-chrome/branch.svg").size(13).text_color(t.dim))).when(!tree, (el) => el.child(h_flex2().size(18).flex_none().rounded(R()).bg(fill).items_center().justify_center().text_size(10.5).font_bold().text_color("#ffffff").child([...w.name][0]?.toUpperCase() ?? "?"))).child(div2().flex_shrink(0).max_w(150).truncate().text_color(t.foreground).child(w.name)).child(g ? this.gitTail(g, tree, w.name, t) : div2().flex_1()));
  }
  contractRow({ w, i, g, tree }, t) {
    const fromIndex = this.pressed === null ? -1 : spaces().findIndex((s) => s.id === this.pressed);
    const colors = shared("space.colors") ?? {};
    const color = colors[w.id] ?? "ansi6";
    const chip = color.startsWith("#") ? color : MARK[color] ?? t[color];
    const k = cp(t), cyan = k["text-highlight"];
    const hovered = this.__contractHover === w.id;
    const subject = up(w.zoomed ? `${w.name} Z` : w.name);
    const where2 = g ? [tree || (g.branch ?? "").toLowerCase() === w.name.toLowerCase() ? "" : g.branch, g.name].filter(Boolean).join(" · ") : "";
    const sub = where2 ? `FROM: ${up(where2)}` : null;
    return h_flex2().id(`space-${w.id}`).relative().mx(2).my(2).pl(9).pr(10).py(4).gap(8).items_center().cursor_pointer().on_hover((on, cx) => {
      if (this.__contractHover !== (on ? w.id : null)) {
        this.__contractHover = on ? w.id : null;
        cx.notify();
      }
    }).when(this.pressed === w.id && this.over !== w.id, (el) => el.opacity(0.5)).when(this.pressed !== null && this.over === w.id && this.pressed !== w.id, (el) => el.child(div2().absolute().left(0).right(0).h(2).bg(cyan).when(fromIndex < i, (line) => line.bottom(0)).when(fromIndex > i, (line) => line.top(0)))).on_mouse_down("left", () => {
      this.pressed = w.id;
      this.over = w.id;
    }).on_mouse_move((_e, cx) => {
      const source = spaces().find((s) => s.id === this.pressed);
      const over = source && (source.machine ?? null) === (w.machine ?? null) ? w.id : null;
      if (this.pressed !== null && this.over !== over) {
        this.over = over;
        cx.notify();
      }
    }).on_mouse_up("left", (_e, cx) => {
      const from = this.pressed;
      const over = this.over;
      this.pressed = null;
      this.over = null;
      if (from !== null && over === w.id && from !== w.id) {
        const index = spaces().findIndex((s) => s.id === w.id);
        if (index !== -1)
          run("space.move", { id: from, index: index + 1 });
      } else if (from === w.id)
        run("space.select", { id: w.id });
      cx.notify();
    }).on_mouse_down("right", () => this.menu(w)).children(cutBox(w.active ? A(cyan, "1a") : "#00000000", A(cyan, hovered || w.active ? "59" : "30"), 8)).child(div2().absolute().left(4).top(6).bottom(6).w(2).bg(k["status-warning"])).child(div2().flex_none().w(14).font_family(FONTS.data).text_size(9).text_color(k["text-muted"]).child(String(i + 1).padStart(2, "0"))).child(h_flex2().flex_none().size(18).bg(chip).items_center().justify_center().text_size(10.5).font_bold().text_color("#0e0e17").child([...w.name][0]?.toUpperCase() ?? "?")).child(v_flex2().flex_1().min_w(0).gap(1).child(div2().truncate().font_family(FONTS.hud).font_weight(600).text_size(12).text_color(cyan).child(subject)).when(Boolean(sub), (el) => el.child(div2().truncate().font_family(FONTS.hud).font_weight(600).text_size(9).text_color(hovered ? k["text-body"] : k["text-muted"]).child(sub)))).child(h_flex2().flex_none().gap(6).items_center().child(g ? this.gitTail(g, tree, w.name, t) : div2()).child(this.spaceIcon(w, k)));
  }
  spaceIcon(w, k) {
    const ids = new Set((w.tabs ?? []).map((x) => x.id));
    const p = panes().find((x) => ids.has(x.tab) && x.program?.icon)?.program;
    if (!p)
      return div2().flex_none().text_color(tone(theme(), w.status)).child(glyph(w.status));
    return p.tint ? svg2(p.icon).size(14).flex_none().text_color(k["status-warning"]) : image(p.icon).size(14).flex_none();
  }
  compact({ w, i }, t) {
    return railCell(h_flex2().id(`space-${w.id}`).relative().w(RAIL_CELL).h(26).rounded(R()).justify_center().items_center().when(w.active, (el) => el.bg(t.selected)).when(!w.active, (el) => el.hover((s) => s.bg(t.hover))).on_click(() => run("space.select", { id: w.id })).child(div2().text_color(w.active ? t.foreground : t.muted).child(String(i + 1))).child(div2().absolute().right(5).text_color(tone(t, w.status)).child(glyph(w.status))));
  }
  render(cx) {
    return this.body();
  }
  body() {
    const t = theme();
    const collapsed = narrow();
    const palette = ["ansi6", "ansi3", "ansi4", "ansi5", "ansi2", "ansi1"];
    const sp = spaces();
    const ids = new Set(sp.map((p) => p.id));
    const kept = Object.fromEntries(Object.entries(shared("space.colors") ?? {}).filter(([id]) => ids.has(id)));
    let changed = Object.keys(kept).length !== Object.keys(shared("space.colors") ?? {}).length;
    for (const p of sp) {
      if (kept[p.id] || p.name === "~")
        continue;
      const uses = (c) => Object.values(kept).filter((v) => v === c).length;
      kept[p.id] = palette.reduce((best, c) => uses(c) < uses(best) ? c : best);
      changed = true;
    }
    if (changed)
      setShared("space.colors", kept);
    return v_flex2().size_full().min_h(0).text_size(13).child(h_flex2().h(41).px(16).pt(10).pb(5).items_center().justify_between().text_size(11.5).text_color(t.dim).when(collapsed, (el) => el.pl(0).pr(0).justify_center()).when(!collapsed, (el) => el.child(v_flex2().gap(1).child(caption(t, "LINK 01 // HERDR")).child(div2().font_semibold().text_color(t.accent).child("SPACES")))).child(iconButton(t, { id: "space-new", icon: "mods/workspace-chrome/plus.svg", onClick: () => run("space.new") }))).child(v_flex2().flex_1().min_h(0).px(collapsed ? 0 : 8).pb(14).overflow_y_scrollbar().mode("always").on_mouse_up("left", (_e, cx) => {
      this.pressed = null;
      cx.notify();
    }).children(this.grouped(t, collapsed)));
  }
}
export {
  Spaces as default,
  glyph,
  tone
};
