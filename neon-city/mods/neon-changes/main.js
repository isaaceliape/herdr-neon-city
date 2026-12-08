// src/mods/neon-changes.ts
import { View, div as div2 } from "gpui-kit";
import { v_flex as v_flex2, h_flex as h_flex2, InputState, Input, Scrollbar, v_virtual_list } from "gpui-base";
import { spaces, panes, focused, exec, readTextFile, watchFolder, theme, settings, window, props } from "herdr";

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

// src/mods/neon-changes.ts
var scans = globalThis[Symbol.for("herdr.repoStatus.v2")] ??= new Map;
async function repoStatus(root, on, { after, visiting, urgent, allowInactive }, cx, current) {
  const repo = JSON.stringify([on, root]), now = Date.now();
  for (const [key, scan] of scans) {
    if (scan.pollAt <= now || !scan.pollAt && scan.task.is_done())
      scans.delete(key);
  }
  while (current()) {
    let scan = scans.get(repo);
    const pending = scan && !scan.pollAt && !scan.task.is_done();
    const reusable = scan?.status?.code === 0 && Date.now() < scan.pollAt && (scan.started >= after || !urgent && Date.now() < scan.watchAt);
    if (!reusable && (!pending || visiting && scan.started !== undefined && scan.started < after)) {
      if (!allowInactive && window()?.active === false)
        return null;
      const next = {};
      next.task = cx.spawn(async (cx2) => {
        await cx2.sleep(25);
        if (!allowInactive && window()?.active === false)
          return;
        next.started = Date.now();
        try {
          next.status = await exec("git", ["--no-optional-locks", "-c", "core.fsmonitor=false", "status", "--porcelain=v1", "-z", "--no-renames", "--untracked-files=all"], { cwd: root, on });
        } catch (error) {
          next.error = error;
        } finally {
          const finished = Date.now(), duration = finished - next.started;
          const delay = duration < 500 ? 0 : Math.min(60000, 5 * duration);
          next.watchAt = finished + delay;
          next.pollAt = finished + Math.max(1e4, delay);
          if (next.status?.code !== 0 && scans.get(repo) === next)
            scans.delete(repo);
        }
      });
      scans.set(repo, next);
      scan = next;
    }
    while (current() && !scan.pollAt && !scan.task.is_done())
      await cx.sleep(50);
    if (!current())
      return null;
    if (!scan.pollAt)
      continue;
    return scan;
  }
  return null;
}
function location() {
  const space = spaces().find((s) => s.active), f = focused();
  const pane = f?.pane ? panes().find((p) => p.pane === f.pane) : null;
  const on = f?.pane === null ? f.terminal?.includes("/") ? f.terminal.split("/")[0] : null : space?.machine ?? null;
  return { cwd: pane?.cwd || f?.cwd || space?.folder, on };
}
var key = () => JSON.stringify(location());
var READ = ["--no-optional-locks", "-c", "core.fsmonitor=false", "-c", "diff.autoRefreshIndex=false"];
var countLines = (text) => text ? text.split(`
`).length - Number(text.endsWith(`
`)) : 0;
var wideGlyph = /[\p{Ideographic}\p{Emoji_Presentation}\p{Extended_Pictographic}\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\ufe10-\ufe19\ufe30-\ufe6f\uff01-\uff60\uffe0-\uffe6]/gu;
function displayColumns(text) {
  let columns = text.length;
  for (const glyph of text.match(wideGlyph) ?? []) {
    if (glyph.length === 1)
      columns++;
  }
  return columns;
}
var rowHeight = (size) => Math.ceil(size * 1.8);
var charWidth = (size) => size * 0.64;
var untab = (text) => text.replace(/[^\t]*\t/g, (s) => s.slice(0, -1).padEnd(s.length - 1 - (s.length - 1) % 4 + 4));
function diffRows(lines) {
  let old = 0, next = 0;
  return lines.map((line) => {
    const match = /^@@ -(\d+)(?:,\d+)? \+(\d+)/.exec(line);
    if (match) {
      old = +match[1];
      next = +match[2];
      return { kind: "@", text: line };
    }
    const kind = line[0];
    if (kind === "-")
      return { kind, number: old++, text: untab(line.slice(1)) || " " };
    if (kind === "+")
      return { kind, number: next++, text: untab(line.slice(1)) || " " };
    if (kind === " ") {
      old++;
      return { kind, number: next++, text: untab(line.slice(1)) || " " };
    }
    return { kind: "", text: line };
  });
}

class Changes extends View {
  busy;
  closed;
  context;
  error;
  files;
  gutterChars;
  input;
  loading;
  longest;
  message;
  note;
  open;
  root;
  rows;
  typing;
  windowActive;
  handle;
  limited;
  on;
  hasHead;
  init(_props, cx) {
    this.files = [];
    this.rows = [];
    this.longest = 0;
    this.gutterChars = 4;
    this.message = "";
    this.handle = cx.focus_handle();
    this.input = InputState.new({ placeholder: "Commit message" });
    this.input.on("change", (_e, cx2) => {
      const hadMessage = Boolean(this.message.trim());
      this.message = this.input.value();
      if (hadMessage !== Boolean(this.message.trim()))
        cx2.notify();
    });
    this.input.on("submit", (_e, cx2) => this.commit(cx2));
    this.input.on("focus", (_e, cx2) => {
      this.typing = true;
      cx2.notify();
    });
    this.input.on("blur", (_e, cx2) => {
      this.typing = false;
      cx2.notify();
    });
    this.refresh(cx);
    cx.timer.every(500, (cx2) => this.refreshIfDue(cx2));
  }
  refreshIfDue(cx) {
    const active = window()?.active !== false, context = this.context;
    const refocused = active && this.windowActive === false;
    this.windowActive = active;
    if (!context)
      return;
    if (refocused && (context.dirtyAt || !context.watch))
      context.catchUp = true;
    if (!active || this.loading || this.busy)
      return;
    const now = Date.now();
    if (context.catchUp || context.dirtyAt && now >= context.watchAt || now >= context.pollAt)
      this.refresh(cx);
  }
  watch(root, context, cx) {
    if (context.on || context.watch?.root === root)
      return;
    context.watch?.pending?.cancel();
    const watch = { root };
    context.watch = watch;
    cx.spawn(async (cx2) => {
      try {
        while (this.context === context && context.watch === watch) {
          watch.pending = watchFolder(root);
          const paths = await watch.pending;
          if (paths.length && context.watch === watch && this.current(context)) {
            context.dirtyAt = Date.now() + 1;
            this.refreshIfDue(cx2);
          }
        }
      } catch {
        if (context.watch === watch)
          context.watch = null;
      }
    });
  }
  current(context) {
    return this.context === context && key() === context.key;
  }
  refresh(cx, force = false) {
    const { cwd, on } = location(), next = key();
    const visiting = next !== this.context?.key;
    if (visiting) {
      this.context?.watch?.pending?.cancel();
      this.context = { key: next, on, dirtyAt: 0 };
      this.root = null;
      this.files = [];
      this.open = null;
      this.setLines([]);
      this.message = "";
      this.input.set_value("");
      this.error = null;
      this.note = null;
      this.closed = false;
      this.limited = false;
      this.loading = false;
    }
    const context = this.context;
    const now = Date.now();
    if (!cwd) {
      context.catchUp = false;
      context.dirtyAt = 0;
      context.pollAt = now + 1e4;
      return;
    }
    if (this.loading || this.busy)
      return;
    if (force || context.catchUp && !context.dirtyAt)
      context.dirtyAt = now + 1;
    const request = {
      after: visiting ? now + 1 : context.dirtyAt || (context.lastStatus ?? -1) + 1,
      visiting,
      urgent: force || visiting || context.catchUp,
      allowInactive: force || visiting
    };
    context.catchUp = false;
    context.pollAt = context.watchAt = now + 1e4;
    this.loading = true;
    cx.spawn(async (cx2) => {
      try {
        const top = await exec("git", ["rev-parse", "--show-toplevel"], { cwd, on });
        if (!this.current(context))
          return;
        if (top.code !== 0) {
          this.root = null;
          this.files = [];
          this.setLines([]);
          this.open = null;
          this.error = "Not a git repository";
          return;
        }
        const root = top.stdout.trim(), git = (args) => exec("git", [...READ, ...args], { cwd: root, on });
        this.watch(root, context, cx2);
        const scan = await repoStatus(root, on, request, cx2, () => this.context === context);
        if (!scan || !this.current(context))
          return;
        const { status, started, pollAt, watchAt } = scan;
        context.lastStatus = started;
        context.pollAt = pollAt;
        context.watchAt = watchAt;
        if (context.dirtyAt <= started)
          context.dirtyAt = 0;
        if (scan.error)
          throw scan.error;
        if (status.code !== 0)
          throw new Error(status.stderr);
        if (request.urgent && request.after > started)
          context.catchUp = true;
        const entries = status.stdout.split("\x00").filter(Boolean), shown = entries.slice(0, 1000);
        const tracked = shown.some((entry) => !entry.startsWith("??"));
        const hasHead = tracked && (await git(["rev-parse", "--verify", "HEAD"])).code === 0;
        const stats = {};
        const results = !tracked ? [] : hasHead ? [await git(["diff", "HEAD", "--numstat", "-z", "--no-renames"])] : [await git(["diff", "--cached", "--numstat", "-z", "--no-renames"]), await git(["diff", "--numstat", "-z", "--no-renames"])];
        for (const result of results) {
          if (result.code !== 0)
            throw new Error(result.stderr);
          for (const entry of result.stdout.split("\x00")) {
            const [a, d, ...parts] = entry.split("\t");
            if (!parts.length)
              continue;
            const path = parts.join("\t"), old = stats[path] ?? { add: 0, del: 0 };
            stats[path] = { add: old.add + (Number(a) || 0), del: old.del + (Number(d) || 0), binary: a === "-" };
          }
        }
        const files = [];
        for (const entry of shown) {
          const xy = entry.slice(0, 2), path = entry.slice(3), fresh = xy === "??";
          const conflict = xy.includes("U") || xy === "AA" || xy === "DD";
          const s = conflict ? "U" : xy.includes("D") ? "D" : fresh || xy.includes("A") ? "A" : "M";
          const stat = stats[path] ?? { add: 0, del: 0 };
          files.push({ path, status: s, fresh, ...stat });
        }
        if (!this.current(context))
          return;
        this.root = root;
        this.on = on;
        this.hasHead = hasHead;
        this.files = files;
        this.limited = entries.length > 1000;
        this.error = null;
        if (this.open && !files.some((f) => f.path === this.open)) {
          this.open = null;
          this.setLines([]);
        }
        if (!this.open && !this.closed && files.length)
          this.open = files[0].path;
        if (this.open) {
          try {
            await this.load(this.open, context);
          } catch {
            if (this.current(context))
              this.setLines(["Cannot preview this diff (too large or unreadable)"]);
          }
        }
      } catch (e) {
        if (this.current(context))
          this.error = String(e);
      } finally {
        if (this.context === context)
          this.loading = false;
        cx2.notify();
      }
    });
  }
  async load(path, context) {
    const file = this.files.find((f) => f.path === path), root = this.root, on = this.on;
    if (!file)
      return;
    let lines;
    if (file.fresh || !this.hasHead && file.status === "A") {
      const text = await readTextFile(`${root}/${path}`, { on }).catch(() => null);
      if (text === null)
        lines = ["Cannot preview this file (binary, too large, or unreadable)"];
      else if (text.includes("\x00"))
        lines = ["Binary file · no text diff"];
      else {
        file.add = countLines(text);
        lines = [`@@ -0,0 +1,${file.add} @@`, ...text.slice(0, 400000).replace(/\n$/, "").split(`
`).slice(0, 1500).map((l) => `+${l}`)];
      }
    } else {
      const r = await exec("git", [...READ, "diff", ...this.hasHead ? ["HEAD"] : [], "--no-ext-diff", "--no-textconv", "--no-color", "--", path], { cwd: root, on });
      if (r.code !== 0)
        throw new Error(r.stderr);
      const all = r.stdout.replace(/\n$/, "").split(`
`), first = all.findIndex((l) => l.startsWith("@@"));
      lines = first < 0 ? [file.binary ? "Binary file changed" : "No text diff available"] : all.slice(first);
    }
    if (this.current(context) && this.open === path)
      this.setLines(lines.slice(0, 1500).map((line) => line.length > 4000 ? line.slice(0, 4000) + "… (line truncated)" : line));
  }
  setLines(lines) {
    this.rows = diffRows(lines);
    this.longest = Math.max(0, ...this.rows.map((row) => displayColumns(row.text)));
    this.gutterChars = Math.max(4, String(Math.max(0, ...this.rows.map((row) => row.number ?? 0))).length);
  }
  pick(path, cx) {
    this.open = this.open === path ? null : path;
    this.setLines([]);
    this.note = null;
    this.closed = !this.open;
    const context = this.context;
    if (this.open)
      cx.spawn(async (cx2) => {
        try {
          await this.load(path, context);
        } catch (e) {
          if (this.current(context) && this.open === path)
            this.note = `Cannot preview this diff (too large or unreadable): ${e}`;
        }
        cx2.notify();
      });
    cx.notify();
  }
  commit(cx) {
    if (!this.message.trim() || !this.root || this.busy || this.loading || this.context?.key !== key())
      return;
    const root = this.root, on = this.on, context = this.context, message = this.message.trim();
    this.busy = true;
    this.note = null;
    cx.spawn(async (cx2) => {
      try {
        for (const args of [["add", "-A"], ["commit", "-m", message]]) {
          const r = await exec("git", args, { cwd: root, on });
          if (r.code !== 0)
            throw new Error((r.stderr || r.stdout).trim());
        }
        if (this.current(context)) {
          this.message = "";
          this.input.set_value("");
        }
      } catch (e) {
        if (this.current(context))
          this.note = `Commit failed: ${e}`;
      } finally {
        this.busy = false;
        this.refresh(cx2, true);
        cx2.notify();
      }
    });
    cx.notify();
  }
  gutter(size) {
    return Math.ceil(this.gutterChars * charWidth(size)) + 2;
  }
  diffRow({ kind, number, text }, t, size) {
    const height = rowHeight(size);
    if (kind === "@")
      return div2().w_full().px(12).h(height).flex_none().truncate().bg(t.raised).text_color(t.dim).child(text);
    return h_flex2().w_full().h(height).flex_none().gap(10).when(kind === "+", (e) => e.bg(t.ansi2 + "18")).when(kind === "-", (e) => e.bg(t.ansi1 + "18")).child(div2().w(this.gutter(size)).flex_none().text_right().text_color(t.dim).child(number === undefined ? "" : String(number))).child(div2().flex_1().min_w(0).truncate().child(text));
  }
  render(cx) {
    if (key() !== this.context?.key)
      this.refresh(cx);
    else
      this.refreshIfDue(cx);
    const t = cpTheme(theme()), k = cp(t), size = settings().font_size, add = this.files.reduce((n, f) => n + f.add, 0), del = this.files.reduce((n, f) => n + f.del, 0);
    const enabled = Boolean(this.message.trim() && this.root && !this.busy && !this.loading);
    const bare = props()?.bare === true;
    return v_flex2().id("changes").size_full().min_h(0).overflow_hidden().text_color(t.foreground).text_size(13).when(!bare, (el) => el.rounded(10).bg(t.background).border_1().border_color(t.border)).track_focus(this.handle).on_key_down((e, cx2) => {
      if (e.key === "escape" && this.typing) {
        this.typing = false;
        this.handle.focus();
        cx2.stop_propagation();
        cx2.notify();
      }
    }).child(h_flex2().h(bare ? 32 : 42).flex_none().px(14).gap(8).items_center().when(bare, (el) => el.text_size(12.5)).when(!bare, (el) => el.border_b(1).border_color(t.border)).when(!bare, (el) => el.child(div2().size(6).bg(k["status-warning"]).flex_none())).child((bare ? div2().font_medium() : div2()).child(up(bare ? "Changes" : "ITEM DETAILS"))).child(div2().px(5).py(1).rounded(4).border_1().border_color(t.border).text_size(10).text_color(t.muted).child(`${this.files.length} files`)).child(div2().flex_1()).when(!bare, (el) => el.child(h_flex2().flex_none().px(10).py(2).border_1().border_color(t.border).child(v_flex2().items_end().child(div2().text_size(8).font_family(FONTS.hud).font_weight(600).text_color(t.muted).child(up("Added"))).child(div2().font_family(FONTS.data).text_size(12).text_color(k["status-success"]).child(`+${add}`)))).child(h_flex2().flex_none().px(10).py(2).border_1().border_color(t.border).child(v_flex2().items_end().child(div2().text_size(8).font_family(FONTS.hud).font_weight(600).text_color(t.muted).child(up("Removed"))).child(div2().font_family(FONTS.data).text_size(12).text_color(k["status-danger"]).child(`−${del}`))))).when(bare, (el) => el.child(div2().text_size(11).text_color(t.ansi2).child(`+${add}`)).child(div2().text_size(11).text_color(t.ansi1).child(`−${del}`)))).child(div2().flex_1().min_h(44).max_h(this.files.length * 28 + 12).relative().border_b(1).border_color(t.border).child(v_flex2().id("changes-list").absolute().inset_0().overflow_y_scroll().p(6).children(this.files.map((f) => {
      const parts = f.path.split("/"), name = parts.pop();
      const on = this.open === f.path;
      const tone = f.status === "A" ? k["status-success"] : f.status === "D" ? k["status-danger"] : f.status === "U" ? k["status-danger"] : k["status-warning"];
      return h_flex2().id(`change-${f.path}`).h(28).flex_none().px(8).gap(8).items_center().rounded(7).cursor_pointer().when(on, (e) => e.bg(k["status-warning"])).hover((s) => s.bg(k["yellow-a10"])).on_click((_e, cx2) => this.pick(f.path, cx2)).child(div2().w(14).text_size(11).text_color(on ? k["text-on-accent"] : tone).child(f.status)).child(h_flex2().flex_1().min_w(0).child(div2().text_color(on ? A(k["text-on-accent"], "b3") : t.dim).truncate().child(parts.length ? parts.join("/") + "/" : "")).child(div2().max_w(260).min_w(0).truncate().child(on ? up(name) : name))).when(f.add > 0, (e) => e.child(div2().text_size(11).text_color(on ? k["text-on-accent"] : t.ansi2).child(`+${f.add}`))).when(f.del > 0, (e) => e.child(div2().text_size(11).text_color(on ? k["text-on-accent"] : t.ansi1).child(`−${f.del}`)));
    })).when(!this.files.length, (e) => e.child(div2().p(8).text_color(t.dim).child(this.error || (this.loading ? "Loading changes…" : this.root ? "No uncommitted changes" : "No folder"))))).child(Scrollbar.vertical("changes-list").absolute().inset_0())).when(this.limited, (el) => el.child(div2().px(12).py(4).text_size(11).text_color(t.dim).child("Showing the first 1,000 changed files"))).child(div2().flex_1().min_h(0).relative().font_family(settings().font_family ?? "JetBrains Mono").text_size(size).child(div2().id("changes-diff-x").size_full().overflow_x_scrollbar().child(div2().w_full().min_w(Math.max(300, this.longest * charWidth(size) + this.gutter(size) + 20)).h_full().child(v_virtual_list("changes-diff", this.rows.length, rowHeight(size), (i) => String(i), (range) => this.rows.slice(range.start, range.end).map((row) => this.diffRow(row, t, size))).size_full()))).child(Scrollbar.vertical("changes-diff").viewport_from_layout().absolute().inset_0()).when(!this.open && this.files.length > 0, (e) => e.child(div2().absolute().top(6).px(12).text_size(11).text_color(t.dim).child("Select a file to view its changes")))).when(Boolean(this.note), (e) => e.child(div2().px(10).pb(8).text_size(11).text_color(t.ansi1).child(this.note))).child(h_flex2().flex_none().p(10).gap(8).border_t(1).border_color(t.border).child(div2().id("commit-message").flex_1().min_w(0).h(32).px(10).flex().items_center().rounded(8).border_1().border_color(this.typing ? t.accent : t.border).cursor_text().on_mouse_down("left", (_e, cx2) => cx2.stop_propagation()).child(Input.new(this.input).h_full().text_size(12).text_color(t.foreground))).child(div2().id("commit").h(32).px(14).flex().items_center().relative().rounded(8).relative().children(enabled && !bare ? cutBox(k["status-warning"], null, 8) : [div2().absolute().top(0).left(0).right(0).bottom(0).rounded(8).bg(t.raised)]).text_color(enabled ? k["text-on-accent"] : t.dim).text_size(12).font_family(FONTS.hud).font_weight(700).when(enabled, (e) => e.cursor_pointer()).on_click((_e, cx2) => this.commit(cx2)).child(up(this.busy ? "Committing" : "Commit"))));
  }
}
export {
  Changes as default
};
