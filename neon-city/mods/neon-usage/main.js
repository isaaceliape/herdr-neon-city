// src/mods/neon-usage.ts
import { View, div as div2 } from "gpui-kit";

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

// src/mods/neon-usage.ts
import { v_flex as v_flex2, h_flex as h_flex2 } from "gpui-base";
import { exec, theme as herdrTheme, props, openOverlay, closeOverlay, layout } from "herdr";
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
var SCRIPT = `
const fs = require("fs"), os = require("os"), path = require("path");
const root = process.env.PI_CODING_AGENT_DIR || path.join(os.homedir(), ".pi", "agent");
const sess = path.join(root, "sessions");
const cachePath = path.join(os.tmpdir(), "herdr-neon-usage-cache.json");
let cache = { version: 1, files: {} };
try { const c = JSON.parse(fs.readFileSync(cachePath, "utf8")); if (c && c.version === 1) cache = c; } catch {}
const SEP = "\\u001f";
function empty() { return { cost: 0, tok: 0, req: 0, model: "" }; }
function localDay(ts) {
  const d = new Date(ts);
  if (isNaN(d)) return null;
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function collect(e, out) {
  const m = e.message;
  if (e.type === "message" && m && m.role === "assistant" && m.usage)
    out.push({ ts: m.timestamp ?? e.timestamp, u: m.usage, prov: m.provider, model: m.model });
  else if (e.type === "usage" && e.usage && e.provider)
    out.push({ ts: e.timestamp, u: e.usage, prov: e.provider, model: e.model });
  else if (e.type === "compaction" && e.usage && e.provider)
    out.push({ ts: e.timestamp, u: e.usage, prov: e.provider, model: e.model });
}
function scan(f) {
  let st;
  try { st = fs.statSync(f); } catch { return; }
  const c = cache.files[f];
  let days;
  if (c && c.mtimeMs === st.mtimeMs && c.size === st.size) { days = c.days; }
  else {
    days = {};
    let lines;
    try { lines = fs.readFileSync(f, "utf8").split("\\n"); } catch { return; }
    for (const line of lines) {
      if (!line || line.length < 2) continue;
      let e;
      try { e = JSON.parse(line); } catch { continue; }
      const got = [];
      try { collect(e, got); } catch { continue; }
      for (const g of got) {
        const day = localDay(g.ts ?? e.timestamp);
        if (!day) continue;
        const u = g.u || {};
        const cost = Number(u.cost && u.cost.total) || 0;
        const tok = (u.input ?? 0) + (u.output ?? 0) + (u.cacheRead ?? 0) + (u.cacheWrite ?? 0);
        if (tok === 0 && cost === 0) continue;
        const prov = g.prov || "(unknown)";
        const d = days[day] ?? (days[day] = {});
        const b = d[prov] ?? (d[prov] = empty());
        b.cost += cost; b.tok += tok; b.req += 1;
        if (g.model) b.model = g.model;
        if (g.model) {
          const mk = prov + SEP + g.model;
          const mb = d[mk] ?? (d[mk] = empty());
          mb.cost += cost; mb.tok += tok; mb.req += 1;
        }
      }
    }
    cache.files[f] = { mtimeMs: st.mtimeMs, size: st.size, days };
  }
}
function walk(dir, depth, out) {
  let es;
  try { es = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of es) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (depth < 2) walk(p, depth + 1, out); }
    else if (e.isFile() && e.name.endsWith(".jsonl")) out.push(p);
  }
}
const files = [];
walk(sess, 0, files);
for (const f of files) scan(f);
try { fs.writeFileSync(cachePath, JSON.stringify(cache)); } catch {}
const today = localDay(Date.now());
function windowAgg(wantToday) {
  const provs = new Map(), models = new Map();
  for (const f of Object.values(cache.files)) {
    for (const day in f.days) {
      if (wantToday && day !== today) continue;
      const d = f.days[day];
      for (const k in d) {
        const b = d[k];
        const i = k.indexOf(SEP);
        const map = i === -1 ? provs : models;
        const name = i === -1 ? k : k.slice(0, i) + " / " + k.slice(i + SEP.length);
        const row = map.get(name) ?? (map.set(name, { cost: 0, tok: 0, req: 0 }), map.get(name));
        row.cost += b.cost; row.tok += b.tok; row.req += b.req;
      }
    }
  }
  const rows = (m) => [...m.entries()].map(([name, v]) => ({ name, ...v })).sort((a, b) => b.cost - a.cost).slice(0, 8);
  const total = { cost: 0, tok: 0, req: 0 };
  for (const v of provs.values()) { total.cost += v.cost; total.tok += v.tok; total.req += v.req; }
  return { providers: rows(provs), models: rows(models), total };
}
// Remaining prepaid credit for providers that expose a balance endpoint.
// Keys come from pi's auth.json; a probe that fails or lacks a key is simply absent.
async function credits(allRows) {
  const out = {};
  let auth = null;
  try { auth = JSON.parse(fs.readFileSync(path.join(root, "auth.json"), "utf8")); } catch {}
  if (!auth || typeof auth !== "object") return out;
  const rowCost = (prov) => {
    const r = (allRows || []).find((x) => x.name === prov);
    return r ? r.cost : 0;
  };
  // OpenRouter reports exactly: total purchased vs total consumed.
  // cheaper-inference has no payment history, so its starting credit is
  // estimated as current balance + lifetime spend seen in pi sessions.
  const probes = [
    ["openrouter", "https://openrouter.ai/api/v1/credits", (j) => {
      if (!j || !j.data) return null;
      const rem = j.data.total_credits - j.data.total_usage;
      return { remaining: rem, initial: j.data.total_credits, est: false };
    }],
    ["cheaper-inference", "https://api.cheaperinference.com/v1/account/balance", (j) => {
      if (!j || typeof j.available_usd !== "number") return null;
      const rem = j.available_usd;
      return { remaining: rem, initial: rem + rowCost("cheaper-inference"), est: true };
    }],
  ];
  await Promise.all(probes.map(async (p) => {
    const prov = p[0], url = p[1], pick = p[2];
    const a = auth[prov];
    if (!a || !a.key) return;
    try {
      const r = await fetch(url, { headers: { Authorization: "Bearer " + a.key }, signal: AbortSignal.timeout(8000) });
      if (!r.ok) return;
      const v = pick(await r.json());
      if (v && typeof v.remaining === "number" && isFinite(v.remaining)) out[prov] = v;
    } catch {}
  }));
  return out;
}
(async () => {
  const all = windowAgg(false);
  const cr = await credits(all.providers);
  process.stdout.write(JSON.stringify({ today: windowAgg(true), all, credits: cr }));
})().catch(() => process.stdout.write(JSON.stringify({ today: windowAgg(true), all: windowAgg(false), credits: {} })));
`;
function fmtTokens(n) {
  if (n >= 1e9)
    return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6)
    return (n / 1e6).toFixed(1) + "M";
  if (n >= 1000)
    return (n / 1000).toFixed(1) + "k";
  return String(Math.round(n));
}
function fmtCost(n) {
  if (n > 0 && n < 0.01)
    return "<$0.01";
  return "$" + n.toFixed(2);
}
function fmtCredit(n) {
  if (n < 0)
    return "-$" + Math.abs(n).toFixed(2);
  if (n > 0 && n < 0.01)
    return "<$0.01";
  return "$" + n.toFixed(2);
}
var CREDIT_SHORT = { "cheaper-inference": "CI", openrouter: "OR", "openai-codex": "OX" };
function parse(out) {
  const data = JSON.parse(out);
  if (!data?.today || !data?.all)
    throw new Error("bad payload");
  return data;
}

class Usage extends View {
  data;
  error;
  busy;
  init(_props, cx) {
    this.refresh(cx);
    cx.timer.every(60000, (cx2) => this.refresh(cx2));
  }
  refresh(cx) {
    if (this.busy)
      return;
    this.busy = true;
    cx.spawn(async (cx2) => {
      try {
        let r;
        try {
          r = await exec("node", ["-e", SCRIPT]);
        } catch {
          r = await exec("bun", ["-e", SCRIPT]);
        }
        if (r.code !== 0)
          throw new Error(r.stderr.trim().split(`
`).at(-1) || "node failed");
        this.data = parse(r.stdout);
        this.error = null;
      } catch (e) {
        this.error = String(e?.message ?? e);
      } finally {
        this.busy = false;
        cx2.notify();
      }
    });
  }
  row(t, name, cost, tok, dim) {
    const k = cp(t);
    return h_flex2().px(12).h(22).flex_none().items_center().gap(8).child(div2().flex_1().min_w(0).truncate().font_family(FONTS.hud).font_weight(600).text_size(10.5).text_color(dim ? k["text-muted"] : k["text-body"]).child(up(name))).child(h_flex2().flex_none().gap(4).font_family(FONTS.data).text_size(10).child(div2().text_color(dim ? k["text-muted"] : k["text-body"]).child(fmtCost(cost))).child(div2().text_color(k["text-muted"]).child("· " + fmtTokens(tok) + " tok")));
  }
  totalRow(t, label, cost, tok) {
    const k = cp(t);
    return h_flex2().px(12).pt(4).mt(1).h(24).flex_none().items_center().gap(8).border_t(1).border_color(k["border-faint"]).child(div2().flex_1().font_family(FONTS.hud).font_weight(600).text_size(10.5).text_color(k["text-highlight"]).child(up(label))).child(h_flex2().flex_none().gap(4).font_family(FONTS.data).text_size(10).child(div2().text_color(k["text-body"]).child(fmtCost(cost))).child(div2().text_color(k["text-muted"]).child("· " + fmtTokens(tok) + " tok")));
  }
  barColor(k, remaining, initial) {
    if (remaining < 0)
      return k["status-danger"];
    const frac = initial > 0 ? remaining / initial : 0;
    return frac < 0.2 ? k["status-warning"] : k["accent-secondary"] ?? k["text-body"];
  }
  creditBar(k, remaining, initial, widthPx) {
    const frac = initial > 0 ? Math.max(0, Math.min(1, remaining / initial)) : 0;
    const fill = Math.max(remaining > 0 && initial > 0 ? 2 : 0, Math.round(frac * widthPx));
    return h_flex2().w(widthPx).h(4).flex_none().bg(k["bg-accent-subtle"]).child(div2().w(fill).h(4).flex_none().bg(this.barColor(k, remaining, initial)));
  }
  creditLine(t, credits) {
    const k = cp(t);
    const names = Object.keys(credits ?? {});
    return v_flex2().flex_none().border_t(1).border_color(k["border-faint"]).child(div2().px(12).pt(3).font_family(FONTS.hud).font_weight(600).text_size(9).text_color(k["text-muted"]).child(up("Credits"))).children(names.map((n) => {
      const c = credits[n];
      const warn = c.remaining < 0.5;
      return h_flex2().px(12).h(20).flex_none().items_center().justify_between().child(div2().font_family(FONTS.data).text_size(10).text_color(warn ? k["status-warning"] ?? k["text-body"] : k["text-body"]).child((CREDIT_SHORT[n] ?? n.slice(0, 2).toUpperCase()) + " " + fmtCredit(c.remaining))).child(this.creditBar(k, c.remaining, c.initial, 64));
    }));
  }
  creditSection(t) {
    const credits = this.data?.credits ?? {};
    const names = Object.keys(credits);
    if (names.length === 0)
      return [];
    const out = [
      div2().px(12).pt(6).pb(2).font_family(FONTS.hud).font_weight(600).text_size(9).text_color(cp(t)["text-muted"]).child(up("Credits"))
    ];
    for (const n of names) {
      const c = credits[n];
      const warn = c.remaining < 0.5;
      out.push(h_flex2().px(12).h(24).flex_none().items_center().justify_between().gap(10).child(div2().font_family(FONTS.hud).font_weight(600).text_size(10.5).text_color(cp(t)["text-body"]).child(up(n))).child(h_flex2().gap(8).items_center().child(div2().font_family(FONTS.data).text_size(10).text_color(warn ? cp(t)["status-warning"] ?? cp(t)["text-body"] : cp(t)["text-body"]).child(fmtCredit(c.remaining))).child(this.creditBar(cp(t), c.remaining, c.initial, 90))));
    }
    return out;
  }
  section(t, data, label, withModels) {
    const rows = data.providers ?? [];
    const out = [
      this.totalRow(t, label, data.total?.cost ?? 0, data.total?.tok ?? 0),
      ...rows.slice(0, withModels ? 8 : 5).map((r) => this.row(t, r.name, r.cost, r.tok, r.cost === 0))
    ];
    if (withModels && rows.length < 8 && (data.models ?? []).length) {
      out.push(div2().px(12).pt(6).pb(2).font_family(FONTS.hud).font_weight(600).text_size(9).text_color(cp(t)["text-muted"]).child(up("By model")));
      out.push(...data.models.slice(0, 8).map((m) => this.row(t, m.name, m.cost, m.tok, m.cost === 0)));
    }
    return out;
  }
  detailBody(t) {
    const k = cp(t);
    return v_flex2().size_full().min_h(0).bg(t.popover).p(5).text_size(12.5).child(h_flex2().px(8).pb(6).items_center().child(v_flex2().gap(1).flex_1().child(caption(t, "LINK 01 // LEDGER")).child(div2().text_size(12).font_semibold().text_color(t.accent).child("USAGE"))).child(div2().id("usage-close").px(8).h(22).flex().items_center().rounded(R()).text_size(10).font_family(FONTS.hud).font_weight(600).text_color(k["text-muted"]).cursor_pointer().hover((el) => el.bg(t.hover).text_color(t.foreground)).on_click(() => closeOverlay(props().overlay)).child(up("Close")))).when(!this.data && !this.error, (el) => el.child(div2().px(8).text_size(12).text_color(t.dim).child("Reading pi sessions…"))).when(Boolean(this.error), (el) => el.child(div2().px(8).text_size(12).text_color(t.blocked ?? t.muted).child(this.error))).when(Boolean(this.data), (el) => el.child(v_flex2().id("usage-detail").flex_1().min_h(0).overflow_y_scrollbar().children([
      ...this.section(t, this.data.today, "Today", true),
      div2().h(8),
      ...this.section(t, this.data.all, "All time", true),
      div2().h(8),
      ...this.creditSection(t)
    ])));
  }
  body(cx) {
    const t = theme();
    if (props()?.detail)
      return this.detailBody(t);
    const k = cp(t);
    const collapsed = narrow();
    const data = this.data;
    const rows = (data?.today?.providers ?? []).slice(0, 5);
    const total = data?.today?.total;
    const all = data?.all?.total;
    if (collapsed) {
      return card(t, this, () => h_flex2().size_full().items_center().justify_center().child(div2().id("usage-mini").cursor_pointer().on_click(() => this.openDetail()).font_family(FONTS.data).text_size(11).text_color(k["text-body"]).child(fmtCost(total?.cost ?? 0))));
    }
    return card(t, this, () => v_flex2().size_full().min_h(0).text_size(13).child(h_flex2().id("usage-head").px(16).pt(12).pb(5).flex_none().items_center().justify_between().cursor_pointer().on_click(() => this.openDetail()).tooltip("Full usage: all time, per model").child(v_flex2().gap(1).child(caption(t, "LINK 01 // LEDGER")).child(h_flex2().gap(6).items_center().child(div2().text_size(12).font_semibold().text_color(t.accent).child("USAGE")).when(this.busy, (el) => el.child(div2().font_family(FONTS.data).text_size(9).text_color(k["text-muted"]).child("…"))))).child(div2().font_family(FONTS.data).text_size(10).text_color(k["text-muted"]).child(all ? up("All " + fmtCost(all.cost)) : ""))).when(Boolean(this.error), (el) => el.child(div2().px(12).py(4).text_size(11).text_color(t.blocked ?? k["text-muted"]).child("Pi usage unavailable: " + this.error))).when(!this.error && !this.data, (el) => el.child(div2().px(12).py(4).text_size(11).text_color(t.dim).child("Reading pi sessions…"))).when(!this.error && data && rows.length === 0, (el) => el.child(div2().px(12).py(4).text_size(11).text_color(t.dim).child(up("No usage today")))).when(!this.error && rows.length > 0, (el) => el.children([
      ...rows.map((r, i) => this.row(t, r.name, r.cost, r.tok, r.cost === 0 && i > 0)),
      this.totalRow(t, "Today", total?.cost ?? 0, total?.tok ?? 0)
    ])).when(!this.error && data && Object.keys(data.credits ?? {}).length > 0, (el) => el.child(this.creditLine(t, data.credits))));
  }
  openDetail() {
    openOverlay({ mod: "neon-usage", kind: "popup", width: 340, height: 480, props: { detail: true } });
  }
  render(cx) {
    return card(theme(), this, () => this.body(cx));
  }
}
export {
  Usage as default
};
