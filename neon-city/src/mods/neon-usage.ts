// Pi provider usage: today's spend per provider from ~/.pi/agent/sessions, in the
// kit card look. Click the header for the full table (all time, per model).
// Data comes from a bundled node script (this machine only) with an mtime cache,
// so a full history scan happens once and later runs read only changed files.

import { View, div } from "gpui-kit";
import { card, cpTheme, caption, up, FONTS, R, cp } from "../shared/cp-tokens.ts";
import { v_flex, h_flex } from "gpui-base";
import { exec, theme as herdrTheme, props, openOverlay, closeOverlay, layout } from "herdr";

const theme = () => cpTheme(herdrTheme());

// The sidebar's rail goes by its width, not a flag (same test the other cards use).
function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}
const narrow = () => (find(layout(), "sidebar")?.size?.px ?? Infinity) < 160;

// Aggregates pi sessions into per-local-day buckets keyed by provider, and by
// provider+model. Cached by (path, mtime, size) in a temp file, so a minute's
// refresh only reparses the sessions pi wrote since the last run.
const SCRIPT = `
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
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "k";
  return String(Math.round(n));
}

function fmtCost(n) {
  if (n > 0 && n < 0.01) return "<$0.01";
  return "$" + n.toFixed(2);
}

function fmtCredit(n) {
  if (n < 0) return "-$" + Math.abs(n).toFixed(2);
  if (n > 0 && n < 0.01) return "<$0.01";
  return "$" + n.toFixed(2);
}

// Two-letter ticks for the compact sidebar line; full names in the detail popup.
const CREDIT_SHORT = { "cheaper-inference": "CI", "openrouter": "OR", "openai-codex": "OX" };

function parse(out) {
  const data = JSON.parse(out);
  if (!data?.today || !data?.all) throw new Error("bad payload");
  return data;
}

export default class Usage extends View {
  data: any;
  error: any;
  busy: any;

  init(_props, cx) {
    this.refresh(cx);
    // Spend moves when agents work; a minute is often enough, cheap with the cache.
    cx.timer.every(60000, (cx) => this.refresh(cx));
  }

  refresh(cx) {
    if (this.busy) return;
    this.busy = true;
    cx.spawn(async (cx) => {
      try {
        let r;
        try {
          r = await exec("node", ["-e", SCRIPT]);
        } catch {
          // No node on PATH: bun runs the same CommonJS script.
          r = await exec("bun", ["-e", SCRIPT]);
        }
        if (r.code !== 0) throw new Error(r.stderr.trim().split("\n").at(-1) || "node failed");
        this.data = parse(r.stdout);
        this.error = null;
      } catch (e: any) {
        this.error = String(e?.message ?? e);
      } finally {
        this.busy = false;
        cx.notify();
      }
    });
  }

  // A row: the provider in HUD caps, the cost and tokens in mono brackets on the right.
  row(t, name, cost, tok, dim) {
    const k = cp(t);
    return h_flex()
      .px(12)
      .h(22)
      .flex_none()
      .items_center()
      .gap(8)
      .child(
        div()
          .flex_1()
          .min_w(0)
          .truncate()
          .font_family(FONTS.hud)
          .font_weight(600)
          .text_size(10.5)
          .text_color(dim ? k["text-muted"] : k["text-body"])
          .child(up(name)),
      )
      .child(
        h_flex()
          .flex_none()
          .gap(4)
          .font_family(FONTS.data)
          .text_size(10)
          .child(div().text_color(dim ? k["text-muted"] : k["text-body"]).child(fmtCost(cost)))
          .child(div().text_color(k["text-muted"]).child("· " + fmtTokens(tok) + " tok")),
      );
  }

  totalRow(t, label, cost, tok) {
    const k = cp(t);
    return h_flex()
      .px(12)
      .pt(4)
      .mt(1)
      .h(24)
      .flex_none()
      .items_center()
      .gap(8)
      .border_t(1)
      .border_color(k["border-faint"])
      .child(
        div()
          .flex_1()
          .font_family(FONTS.hud)
          .font_weight(600)
          .text_size(10.5)
          .text_color(k["text-highlight"])
          .child(up(label)),
      )
      .child(
        h_flex()
          .flex_none()
          .gap(4)
          .font_family(FONTS.data)
          .text_size(10)
          .child(div().text_color(k["text-body"]).child(fmtCost(cost)))
          .child(div().text_color(k["text-muted"]).child("· " + fmtTokens(tok) + " tok")),
      );
  }

  // Bar color: healthy balances run accent-secondary (cyan); under 20% or
  // negative flips to warning; fully drained is danger red.
  barColor(k, remaining, initial) {
    if (remaining < 0) return k["status-danger"];
    const frac = initial > 0 ? remaining / initial : 0;
    return frac < 0.2 ? k["status-warning"] : (k["accent-secondary"] ?? k["text-body"]);
  }

  // Thin remaining-credit bar: fill width = remaining / initial credit.
  creditBar(k, remaining, initial, widthPx) {
    const frac = initial > 0 ? Math.max(0, Math.min(1, remaining / initial)) : 0;
    const fill = Math.max(remaining > 0 && initial > 0 ? 2 : 0, Math.round(frac * widthPx));
    return h_flex()
      .w(widthPx)
      .h(4)
      .flex_none()
      .bg(k["bg-accent-subtle"])
      .child(div().w(fill).h(4).flex_none().bg(this.barColor(k, remaining, initial)));
  }

  // Sidebar: one row per credit-capable provider — tick + remaining on the
  // left, remaining-vs-initial bar on the right. Low or negative balances
  // take the warning/danger color.
  creditLine(t, credits) {
    const k = cp(t);
    const names = Object.keys(credits ?? {});
    return v_flex()
      .flex_none()
      .border_t(1)
      .border_color(k["border-faint"])
      .child(
        div()
          .px(12)
          .pt(3)
          .font_family(FONTS.hud)
          .font_weight(600)
          .text_size(9)
          .text_color(k["text-muted"])
          .child(up("Credits")),
      )
      .children(
        names.map((n) => {
          const c = credits[n];
          const warn = c.remaining < 0.5;
          return h_flex()
            .px(12)
            .h(20)
            .flex_none()
            .items_center()
            .justify_between()
            .child(
              div()
                .font_family(FONTS.data)
                .text_size(10)
                .text_color(warn ? (k["status-warning"] ?? k["text-body"]) : k["text-body"])
                .child((CREDIT_SHORT[n] ?? n.slice(0, 2).toUpperCase()) + " " + fmtCredit(c.remaining)),
            )
            .child(this.creditBar(k, c.remaining, c.initial, 64));
        }),
      );
  }

  // Detail: one row per provider with its full name and remaining credit.
  creditSection(t) {
    const credits = this.data?.credits ?? {};
    const names = Object.keys(credits);
    if (names.length === 0) return [];
    const out = [
      div()
        .px(12)
        .pt(6)
        .pb(2)
        .font_family(FONTS.hud)
        .font_weight(600)
        .text_size(9)
        .text_color(cp(t)["text-muted"])
        .child(up("Credits")),
    ];
    for (const n of names) {
      const c = credits[n];
      const warn = c.remaining < 0.5;
      out.push(
        h_flex()
          .px(12)
          .h(24)
          .flex_none()
          .items_center()
          .justify_between()
          .gap(10)
          .child(
            div()
              .font_family(FONTS.hud)
              .font_weight(600)
              .text_size(10.5)
              .text_color(cp(t)["text-body"])
              .child(up(n)),
          )
          .child(
            h_flex()
              .gap(8)
              .items_center()
              .child(
                div()
                  .font_family(FONTS.data)
                  .text_size(10)
                  .text_color(warn ? (cp(t)["status-warning"] ?? cp(t)["text-body"]) : cp(t)["text-body"])
                  .child(fmtCredit(c.remaining)),
              )
              .child(this.creditBar(cp(t), c.remaining, c.initial, 90)),
          ),
      );
    }
    return out;
  }

  section(t, data, label, withModels) {
    const rows = data.providers ?? [];
    const out = [
      this.totalRow(t, label, data.total?.cost ?? 0, data.total?.tok ?? 0),
      ...rows.slice(0, withModels ? 8 : 5).map((r) => this.row(t, r.name, r.cost, r.tok, r.cost === 0)),
    ];
    if (withModels && rows.length < 8 && (data.models ?? []).length) {
      out.push(
        div()
          .px(12)
          .pt(6)
          .pb(2)
          .font_family(FONTS.hud)
          .font_weight(600)
          .text_size(9)
          .text_color(cp(t)["text-muted"])
          .child(up("By model")),
      );
      out.push(...data.models.slice(0, 8).map((m) => this.row(t, m.name, m.cost, m.tok, m.cost === 0)));
    }
    return out;
  }

  detailBody(t) {
    const k = cp(t);
    return v_flex()
      .size_full()
      .min_h(0)
      .bg(t.popover)
      .p(5)
      .text_size(12.5)
      .child(
        h_flex()
          .px(8)
          .pb(6)
          .items_center()
          .child(
            v_flex()
              .gap(1)
              .flex_1()
              .child(caption(t, "LINK 01 // LEDGER"))
              .child(div().text_size(12).font_semibold().text_color(t.accent).child("USAGE")),
          )
          .child(
            div()
              .id("usage-close")
              .px(8)
              .h(22)
              .flex()
              .items_center()
              .rounded(R())
              .text_size(10)
              .font_family(FONTS.hud)
              .font_weight(600)
              .text_color(k["text-muted"])
              .cursor_pointer()
              .hover((el) => el.bg(t.hover).text_color(t.foreground))
              .on_click(() => closeOverlay(props().overlay))
              .child(up("Close")),
          ),
      )
      .when(!this.data && !this.error, (el) => el.child(div().px(8).text_size(12).text_color(t.dim).child("Reading pi sessions…")))
      .when(Boolean(this.error), (el) => el.child(div().px(8).text_size(12).text_color(t.blocked ?? t.muted).child(this.error)))
      .when(Boolean(this.data), (el) =>
        el.child(
          v_flex()
            .id("usage-detail")
            .flex_1()
            .min_h(0)
            .overflow_y_scrollbar()
            .children([
              ...this.section(t, this.data.today, "Today", true),
              div().h(8),
              ...this.section(t, this.data.all, "All time", true),
              div().h(8),
              ...this.creditSection(t),
            ]),
        ),
      );
  }

  body(cx) {
    const t = theme();
    if (props()?.detail) return this.detailBody(t);
    const k = cp(t);
    const collapsed = narrow();
    const data = this.data;
    const rows = (data?.today?.providers ?? []).slice(0, 5);
    const total = data?.today?.total;
    const all = data?.all?.total;

    if (collapsed) {
      // Rail: one line, the number that matters.
      return card(t, this, () =>
        h_flex()
          .size_full()
          .items_center()
          .justify_center()
          .child(
            div()
              .id("usage-mini")
              .cursor_pointer()
              .on_click(() => this.openDetail())
              .font_family(FONTS.data)
              .text_size(11)
              .text_color(k["text-body"])
              .child(fmtCost(total?.cost ?? 0)),
          ),
      );
    }

    return card(t, this, () =>
      v_flex()
        .size_full()
        .min_h(0)
        .text_size(13)
        .child(
          h_flex()
            .id("usage-head")
            .px(16)
            .pt(12)
            .pb(5)
            .flex_none()
            .items_center()
            .justify_between()
            .cursor_pointer()
            .on_click(() => this.openDetail())
            .tooltip("Full usage: all time, per model")
            .child(
              v_flex()
                .gap(1)
                .child(caption(t, "LINK 01 // LEDGER"))
                .child(
                  h_flex()
                    .gap(6)
                    .items_center()
                    .child(div().text_size(12).font_semibold().text_color(t.accent).child("USAGE"))
                    .when(this.busy, (el) =>
                      el.child(div().font_family(FONTS.data).text_size(9).text_color(k["text-muted"]).child("…")),
                    ),
                ),
            )
            .child(
              div()
                .font_family(FONTS.data)
                .text_size(10)
                .text_color(k["text-muted"])
                .child(all ? up("All " + fmtCost(all.cost)) : ""),
            ),
        )
        .when(Boolean(this.error), (el) =>
          el.child(
            div()
              .px(12)
              .py(4)
              .text_size(11)
              .text_color(t.blocked ?? k["text-muted"])
              .child("Pi usage unavailable: " + this.error),
          ),
        )
        .when(!this.error && !this.data, (el) =>
          el.child(div().px(12).py(4).text_size(11).text_color(t.dim).child("Reading pi sessions…")),
        )
        .when(!this.error && data && rows.length === 0, (el) =>
          el.child(
            div()
              .px(12)
              .py(4)
              .text_size(11)
              .text_color(t.dim)
              .child(up("No usage today")),
          ),
        )
        .when(!this.error && rows.length > 0, (el) =>
          el.children([
            ...rows.map((r, i) => this.row(t, r.name, r.cost, r.tok, r.cost === 0 && i > 0)),
            this.totalRow(t, "Today", total?.cost ?? 0, total?.tok ?? 0),
          ]),
        )
        .when(!this.error && data && Object.keys(data.credits ?? {}).length > 0, (el) =>
          el.child(this.creditLine(t, data.credits)),
        ),
    );
  }

  openDetail() {
    openOverlay({ mod: "neon-usage", kind: "popup", width: 340, height: 480, props: { detail: true } });
  }

  render(cx) {
    return card(theme(), this, () => this.body(cx));
  }
}
