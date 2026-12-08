// src/mods/neon-files.ts
import { View, div as div2, svg as svg2 } from "gpui-kit";
import { v_flex as v_flex2, h_flex as h_flex2, Editor, EditorState, InputState, Input, TextView, ScrollHandle } from "gpui-base";
import { props, home, run } from "herdr";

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
function caption(t, text) {
  const k = cp(t);
  return CYBER ? div().text_size(8).text_color(k["text-highlight"]).child(text) : div();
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

// src/mods/neon-files.ts
import { spaces, panes, focused, exec, readTextFile, watchFolder, theme, settings, window } from "herdr";
var lastCwd = null;
function location() {
  const space = spaces().find((s) => s.active), f = focused();
  const pane = f?.pane ? panes().find((p) => p.pane === f.pane) : null;
  const on = f?.pane === null ? f.terminal?.includes("/") ? f.terminal.split("/")[0] : null : space?.machine ?? null;
  let cwd = pane?.cwd || f?.cwd;
  if (cwd && !on)
    lastCwd = cwd;
  if (!cwd)
    cwd = on ? space?.folder : lastCwd || home();
  return { cwd, on, space: space?.id };
}
var key = () => JSON.stringify(location());
var LANG = { ts: "js", tsx: "js", mts: "js", cts: "js", jsx: "js", mjs: "js", toml: "yaml", jsonc: "json", svelte: "html", vue: "html" };
var PER_FOLDER = 500;
var TOTAL = 5000;
var FIND_LIMIT = 100;
var INDEX_LIMIT = 1e5;
var FIND_FILES = 'find . -maxdepth 8 \\( -type d \\( -name ".?*" -o -name node_modules -o -name Library -o -name target -o -name dist -o -name build -o -name coverage -o -name tmp \\) -prune \\) -o -type f -print 2>/dev/null | head -n 50000 | sed "s#^\\./##"';
var INDEX_SCRIPT = 'f="${TMPDIR:-/tmp}/neon-files-$(printf %s "$PWD" | cksum | cut -d" " -f1).list"; { git ls-files -co --exclude-standard 2>/dev/null || { ' + FIND_FILES + '; }; } > "$f.$$.tmp" && mv "$f.$$.tmp" "$f" && printf %s "$f"';
var FZF_SCRIPT = 'fzf --filter "$1" < "$2" | head -n 100';
function mdBlocks(text) {
  const out = [];
  let cur = [], fence = null, blank = true, start = true;
  const add = (line) => {
    if (!cur.length)
      start = blank;
    blank = false;
    cur.push(line);
  };
  const flush = () => {
    if (cur.length)
      out.push({ text: cur.join(`
`), start });
    cur = [];
  };
  for (const line of text.split(`
`)) {
    const f = /^\s*(```|~~~)/.exec(line);
    if (fence) {
      cur.push(line);
      if (f && f[1] === fence) {
        fence = null;
        flush();
      }
      continue;
    }
    if (f) {
      flush();
      fence = f[1];
      add(line);
      continue;
    }
    if (/^\s*$/.test(line)) {
      flush();
      blank = true;
      continue;
    }
    if (/^#{1,6}\s/.test(line)) {
      flush();
      add(line);
      flush();
      continue;
    }
    add(line);
  }
  flush();
  return out;
}
var isHeading = (block) => /^#{1,6}\s/.test(block.text);
function fuzzy(query, paths) {
  const q = query.toLowerCase().replace(/\s+/g, "");
  if (!q)
    return [];
  const out = [];
  for (const path of paths) {
    const s = path.toLowerCase(), base = s.lastIndexOf("/") + 1;
    let score = 0, last = -2, from = 0, ok = true;
    for (const ch of q) {
      const at = s.indexOf(ch, from);
      if (at < 0) {
        ok = false;
        break;
      }
      score += 1;
      if (at === last + 1)
        score += 5;
      if (at === 0 || "/-_. ".includes(s[at - 1]))
        score += 4;
      if (at >= base)
        score += 2;
      last = at;
      from = at + 1;
    }
    if (!ok)
      continue;
    score -= path.length * 0.05;
    if (s.slice(base).startsWith(q))
      score += 10;
    out.push({ path, score });
  }
  return out.sort((a, b) => b.score - a.score || a.path.length - b.path.length).slice(0, FIND_LIMIT);
}
async function directory(path, on) {
  const windowsDirectory = async () => {
    const r2 = await exec("powershell", ["-NoProfile", "-Command", "[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false); & { param($p) @(Get-ChildItem -LiteralPath $p -Force -ErrorAction Stop | Where-Object Name -ne '.git' | Select-Object -First 501 | ForEach-Object { @{ name=$_.Name; dir=($_.PSIsContainer -and (-not ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) -or -not $_.LinkType -or ($_.Target -and [IO.Directory]::Exists(([IO.Path]::Combine([IO.Path]::GetDirectoryName($_.FullName), $_.Target[0])))))) } }) | ConvertTo-Json -Compress } '" + path.replace(/['‘’‚‛]/g, "$&$&") + "'"], { on });
    if (r2.code !== 0)
      throw new Error(r2.stderr || "Cannot list this folder");
    const result = JSON.parse(r2.stdout || "[]");
    return Array.isArray(result) ? result : [result];
  };
  if (!on && window()?.platform === "windows")
    return windowsDirectory();
  const script = 'n=0; for p in "$1"/* "$1"/.[!.]* "$1"/..?*; do [ -e "$p" ] || [ -L "$p" ] || continue; name=${p##*/}; [ "$name" = .git ] && continue; if [ -d "$p" ]; then kind=d; else kind=f; fi; printf "%s\\0%s\\0" "$kind" "$name"; n=$((n+1)); [ "$n" -gt 500 ] && break; done; test -d "$1"';
  let r;
  try {
    r = await exec("sh", ["-c", script, "files", path], { on });
  } catch (e) {
    if (on && String(e).includes("cannot start sh: program not found"))
      return windowsDirectory();
    throw e;
  }
  if (r.code !== 0)
    throw new Error(r.stderr || "Cannot list this folder");
  const fields = r.stdout.split("\x00"), out = [];
  for (let i = 0;i + 1 < fields.length; i += 2)
    out.push({ name: fields[i + 1], dir: fields[i] === "d" });
  return out;
}

class Files extends View {
  all;
  at;
  blocks;
  blocksFor;
  cache;
  code;
  context;
  cur;
  draining;
  entries;
  error;
  file;
  fileError;
  found;
  hasFzf;
  indexedAt;
  indexing;
  input;
  inputFocused;
  limited;
  listFile;
  loading;
  loadingAll;
  marks;
  mdRendered;
  mdText;
  nvimAt;
  pend;
  pending;
  query;
  saved;
  scroll;
  want;
  warming;
  watched;
  folders;
  handle;
  on;
  root;
  stale;
  init(_props, cx) {
    this.query = "";
    this.all = null;
    this.loadingAll = false;
    this.at = 0;
    this.cache = null;
    this.inputFocused = false;
    this.hasFzf = null;
    this.found = null;
    this.want = null;
    this.draining = false;
    this.nvimAt = 0;
    this.listFile = null;
    this.indexedAt = 0;
    this.indexing = false;
    this.scroll = ScrollHandle.new();
    this.handle = cx.focus_handle();
    this.blocks = null;
    this.blocksFor = null;
    this.cur = 0;
    this.pend = null;
    this.input = InputState.new({ value: "", placeholder: "Fuzzy find files (Shift+Enter: nvim)" });
    this.input.on("change", (_e, cx2) => {
      this.query = this.input.value();
      this.at = 0;
      this.search(cx2);
      cx2.notify();
    });
    this.input.on("submit", (e, cx2) => {
      const hit = this.results()[this.at];
      if (!hit || Date.now() - this.nvimAt < 400)
        return;
      if (e?.shift)
        this.openInNvim(hit.path);
      else
        this.show(hit.path, cx2);
      cx2.notify();
    });
    this.input.on("focus", (_e, cx2) => {
      this.inputFocused = true;
      cx2.notify();
    });
    this.input.on("blur", (_e, cx2) => {
      this.inputFocused = false;
      cx2.notify();
    });
    this.saved = new Map;
    this.entries = new Map;
    this.folders = new Set;
    this.pending = new Set;
    this.marks = {};
    this.refresh(cx);
    cx.timer.every(1e4, (cx2) => this.refresh(cx2));
  }
  watch(root, cx) {
    if (this.on || this.watched === root)
      return;
    this.watched = root;
    const context = this.context;
    cx.spawn(async (cx2) => {
      try {
        while (this.context === context) {
          await watchFolder(root);
          if (this.current(context))
            this.refresh(cx2);
        }
      } catch {
        if (this.context === context)
          this.watched = null;
      }
    });
  }
  current(context) {
    return this.context === context && (this.inputFocused || key() === context.key);
  }
  async loadFolder(path, context) {
    const { on, cwd: root } = context;
    const entries = await directory(path ? `${root}/${path}` : root, on);
    if (!this.current(context) || path && !this.folders.has(path))
      return;
    const used = [...this.entries.entries()].filter(([p]) => p !== path).reduce((n, [, e]) => n + e.length, 0);
    this.entries.set(path, entries.slice(0, Math.max(0, Math.min(PER_FOLDER, TOTAL - used))).sort((a, b) => Number(b.dir) - Number(a.dir) || a.name.localeCompare(b.name)));
    if (entries.length > PER_FOLDER || used + entries.length > TOTAL)
      this.limited = true;
  }
  refresh(cx) {
    const held = this.inputFocused && this.context;
    const { cwd, on } = held ? this.context : location(), next = held ? this.context.key : key();
    if (next !== this.context?.key) {
      if (this.context)
        this.saved.set(this.context.key, { folders: this.folders, file: this.file });
      const saved = this.saved.get(next);
      this.context = { key: next, cwd, on };
      this.all = null;
      this.cache = null;
      this.stale = false;
      this.hasFzf = null;
      this.found = null;
      this.want = null;
      this.draining = false;
      this.listFile = null;
      this.indexedAt = 0;
      this.root = cwd;
      this.on = on;
      this.entries = new Map;
      this.folders = new Set(saved?.folders);
      this.pending = new Set;
      this.marks = {};
      this.show(null);
      this.watched = null;
      this.error = null;
      this.limited = false;
      this.loading = false;
      if (saved?.file)
        this.show(saved.file, cx);
      else if (props()?.open)
        this.show(props().open, cx);
    }
    if (!cwd || this.loading)
      return;
    const context = this.context;
    this.loading = true;
    this.limited = false;
    cx.spawn(async (cx2) => {
      try {
        for (const path of ["", ...this.folders]) {
          if (!this.current(context))
            return;
          await this.loadFolder(path, context);
        }
        const top = await exec("git", ["rev-parse", "--show-toplevel"], { cwd, on }).catch(() => null);
        const marks = {};
        if (top?.code === 0) {
          const status = await exec("git", ["--no-optional-locks", "-c", "core.fsmonitor=false", "status", "--porcelain=v1", "-z", "--no-renames", "--untracked-files=all"], { cwd, on }).catch(() => null);
          if (status?.code === 0)
            for (const entry of status.stdout.split("\x00").filter(Boolean).slice(0, TOTAL)) {
              const xy = entry.slice(0, 2);
              marks[`${top.stdout.trim()}/${entry.slice(3)}`] = xy === "??" || xy.includes("A") ? "A" : xy.includes("U") ? "U" : xy.includes("D") ? "D" : "M";
            }
        }
        if (!this.current(context))
          return;
        this.marks = marks;
        this.error = null;
        this.stale = true;
        this.warm(cx2);
        this.search(cx2);
        this.watch(cwd, cx2);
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
  ensureAll(cx) {
    if (this.hasFzf !== false || !this.query || this.loadingAll || !this.context?.cwd)
      return;
    if (this.all && !(this.stale && Date.now() - (this.indexedAt ?? 0) > 5000))
      return;
    const context = this.context, { cwd, on } = context;
    this.loadingAll = true;
    this.stale = false;
    cx.spawn(async (cx2) => {
      try {
        let r = await exec("git", ["ls-files", "-co", "--exclude-standard", "-z"], { cwd, on }).catch(() => null);
        let files = r?.code === 0 ? r.stdout.split("\x00").filter(Boolean) : null;
        if (!files) {
          r = await exec("sh", ["-c", FIND_FILES], { cwd, on, timeout: 15000 }).catch(() => null);
          files = r?.stdout ? r.stdout.split(`
`).filter(Boolean) : [];
        }
        files = files.slice(0, INDEX_LIMIT);
        if (this.current(context)) {
          this.indexedAt = Date.now();
          const same = this.all && this.all.length === files.length && this.all.every((f, i) => f === files[i]);
          if (!same) {
            this.all = files;
            this.cache = null;
          }
        }
      } finally {
        if (this.context === context)
          this.loadingAll = false;
        cx2.notify();
      }
    });
  }
  warm(cx) {
    if (this.warming || this.listFile || this.hasFzf === false || !this.context?.cwd)
      return;
    const context = this.context;
    this.warming = true;
    cx.spawn(async (cx2) => {
      try {
        await this.prepare(context);
      } finally {
        this.warming = false;
        cx2.notify();
      }
    });
  }
  search(cx) {
    if (!this.query) {
      this.found = null;
      this.want = null;
      return;
    }
    if (this.hasFzf === false) {
      this.ensureAll(cx);
      return;
    }
    this.want = this.query;
    if (!this.draining)
      this.drain(cx);
  }
  async prepare(context) {
    const { cwd, on } = context;
    if (this.hasFzf === null) {
      const r = await exec("sh", ["-c", "command -v fzf"], { on }).catch(() => null);
      if (!this.current(context))
        return false;
      this.hasFzf = r?.code === 0;
    }
    if (!this.hasFzf)
      return false;
    const reindex = async () => {
      this.indexing = true;
      this.stale = false;
      try {
        const r = await exec("sh", ["-c", INDEX_SCRIPT], { cwd, on, timeout: 30000 }).catch(() => null);
        if (this.current(context) && r?.code === 0 && r.stdout) {
          this.listFile = r.stdout.trim();
          this.indexedAt = Date.now();
        }
      } finally {
        this.indexing = false;
      }
    };
    if (!this.listFile)
      await reindex();
    else if (this.stale && !this.indexing && Date.now() - this.indexedAt > 5000)
      reindex();
    return Boolean(this.listFile);
  }
  drain(cx) {
    const context = this.context;
    this.draining = true;
    cx.spawn(async (cx2) => {
      try {
        while (this.want !== null && this.current(context)) {
          const query = this.want;
          this.want = null;
          if (!await this.prepare(context)) {
            this.hasFzf = false;
            this.ensureAll(cx2);
            break;
          }
          if (!this.current(context))
            break;
          const r = await exec("sh", ["-c", FZF_SCRIPT, "neon-find", query, this.listFile], { cwd: context.cwd, on: context.on, timeout: 20000 }).catch(() => null);
          if (!this.current(context))
            break;
          if (r) {
            this.found = { query, list: r.stdout.split(`
`).filter(Boolean).map((path) => ({ path })) };
            cx2.notify();
          } else {
            this.hasFzf = false;
            this.ensureAll(cx2);
            break;
          }
        }
      } finally {
        if (this.context === context)
          this.draining = false;
        cx2.notify();
      }
    });
  }
  results() {
    if (this.hasFzf)
      return this.found?.list ?? [];
    if (!this.all || !this.query)
      return [];
    if (this.cache?.query === this.query && this.cache.all === this.all)
      return this.cache.list;
    const list = fuzzy(this.query, this.all);
    this.cache = { query: this.query, all: this.all, list };
    return list;
  }
  mdKey(e, cx) {
    const n = this.blocks?.length ?? 0, ch = e.key_char ?? e.key, ctl = e.modifiers.control;
    const go = (i) => {
      this.cur = Math.max(0, Math.min(n - 1, i));
      this.scroll.scroll_to_item(this.cur);
    };
    const heading = (dir) => {
      for (let i = this.cur + dir;i >= 0 && i < n; i += dir)
        if (isHeading(this.blocks[i]))
          return go(i);
      go(dir > 0 ? n - 1 : 0);
    };
    const paragraph = (dir) => {
      for (let i = this.cur + dir;i >= 0 && i < n; i += dir)
        if (this.blocks[i].start)
          return go(i);
      go(dir > 0 ? n - 1 : 0);
    };
    let handled = true;
    if (e.key === "escape" || !ctl && ch === "q")
      this.show(null);
    else if (!n)
      handled = false;
    else if (ctl && e.key === "d")
      go(this.cur + 5);
    else if (ctl && e.key === "u")
      go(this.cur - 5);
    else if (ctl && e.key === "f" || e.key === "pagedown")
      go(this.cur + 10);
    else if (ctl && e.key === "b" || e.key === "pageup")
      go(this.cur - 10);
    else if (ctl || e.modifiers.platform || e.modifiers.alt)
      handled = false;
    else if (ch === "j" || e.key === "down")
      go(this.cur + 1);
    else if (ch === "k" || e.key === "up")
      go(this.cur - 1);
    else if (ch === "G")
      go(n - 1);
    else if (ch === "}")
      paragraph(1);
    else if (ch === "{")
      paragraph(-1);
    else if (ch === "g" || ch === "]" || ch === "[") {
      if (this.pend === ch) {
        this.pend = null;
        if (ch === "g")
          go(0);
        else
          heading(ch === "]" ? 1 : -1);
      } else {
        this.pend = ch;
        const mine = ch;
        cx.timer.after(800, () => {
          if (this.pend === mine)
            this.pend = null;
        });
      }
    } else
      handled = false;
    if (!["g", "]", "["].includes(ch))
      this.pend = null;
    if (handled) {
      cx.stop_propagation();
      cx.notify();
    }
  }
  openInNvim(path) {
    if (Date.now() - this.nvimAt < 400)
      return;
    this.nvimAt = Date.now();
    const file = `${this.root}/${path}`;
    const tab = spaces().find((s) => s.active)?.tabs.find((t) => t.active);
    const terminals = panes().filter((p) => p.tab === tab?.id && p.terminal);
    const target = terminals.find((p) => p.focused) ?? terminals[0];
    if (target)
      run("pane.split", { direction: "right", pane: target.pane, argv: ["nvim", file] });
    else
      run("tab.new", { name: path.split("/").pop(), folder: this.root, argv: ["nvim", file] });
  }
  key(e, cx) {
    if (this.file && this.mdText !== null && this.mdRendered)
      return this.mdKey(e, cx);
    if (!this.file && this.query && e.key === "enter" && e.modifiers.shift) {
      const hit = this.results()[this.at];
      if (hit) {
        this.openInNvim(hit.path);
        cx.stop_propagation();
        cx.notify();
      }
      return;
    }
    const n = this.results().length;
    if (e.key === "escape" && this.query) {
      this.input.set_value("");
    } else if ((e.key === "down" || e.key === "up") && n)
      this.at = (this.at + (e.key === "down" ? 1 : n - 1)) % n;
    else
      return;
    cx.stop_propagation();
    cx.notify();
  }
  resultRows(t) {
    const list = this.results();
    if (this.hasFzf !== false ? !this.found : !this.all)
      return [div2().p(8).text_size(12).text_color(t.dim).child(this.hasFzf !== false ? "Searching…" : "Indexing files…")];
    if (!list.length)
      return [div2().p(8).text_size(12).text_color(t.dim).child("No matches")];
    const k = cp(t), cyan = k["text-highlight"], ink = k["text-on-accent"];
    return list.map((r, i) => {
      const slash = r.path.lastIndexOf("/");
      const on = i === this.at;
      const folder = slash > 0 ? r.path.slice(0, slash) : null;
      return h_flex2().id(`find-${r.path}`).flex_none().px(10).py(4).gap(8).rounded(R()).cursor_pointer().items_center().when(on, (el) => el.bg(cyan)).hover((s) => s.bg(k["cyan-a10"])).on_click((_e, cx) => {
        this.show(r.path, cx);
        cx.notify();
      }).child(div2().flex_none().font_family(FONTS.data).text_size(10).text_color(on ? ink : k["cyan-a60"]).child(String(i + 1).padStart(2, "0"))).child(v_flex2().flex_1().min_w(0).gap(1).child(div2().truncate().text_color(on ? ink : cyan).child(r.path.slice(slash + 1))).when(Boolean(folder), (el) => el.child(div2().truncate().text_size(10).text_color(on ? A(ink, "b3") : t.dim).child(`FROM: ${folder}`))));
    });
  }
  toggle(path, cx) {
    if (this.folders.has(path)) {
      for (const folder of [...this.folders])
        if (folder === path || folder.startsWith(path + "/")) {
          this.folders.delete(folder);
          this.entries.delete(folder);
        }
    } else {
      this.folders.add(path);
      if (!this.entries.has(path) && !this.pending.has(path)) {
        const context = this.context;
        this.pending.add(path);
        cx.spawn(async (cx2) => {
          try {
            await this.loadFolder(path, context);
          } catch (e) {
            if (this.current(context))
              this.error = String(e);
          } finally {
            if (this.context === context)
              this.pending.delete(path);
            cx2.notify();
          }
        });
      }
    }
    cx.notify();
  }
  show(path, cx) {
    this.code?.release();
    this.code = null;
    this.file = path;
    this.fileError = null;
    this.mdText = null;
    this.mdRendered = true;
    this.blocks = null;
    this.cur = 0;
    this.pend = null;
    if (!path || !cx)
      return;
    const context = this.context, root = this.root, on = this.on;
    cx.spawn(async (cx2) => {
      try {
        const text = await readTextFile(`${root}/${path}`, { on });
        if (this.file !== path || !this.current(context))
          return;
        if (text === null) {
          this.fileError = "This file is no longer available";
          return;
        }
        if (text.includes("\x00")) {
          this.fileError = "Binary file · no text preview";
          return;
        }
        if (/\.(md|markdown)$/i.test(path))
          this.mdText = text.length > 400000 ? text.slice(0, 400000) + `

… (file truncated)` : text;
        if (this.mdText !== null)
          cx2.timer.after(60, () => {
            if (this.file === path)
              this.handle.focus();
          });
        const t = theme(), ext = path.includes(".") ? path.split(".").pop() : "txt";
        this.code = EditorState.new({
          language: LANG[ext] ?? ext,
          readonly: true,
          value: text.length > 400000 ? text.slice(0, 400000) + `
… (file truncated)` : text,
          font_family: settings().font_family,
          font_size: 12,
          syntax: { keyword: t.ansi5, string: t.ansi2, comment: t.dim, function: t.ansi4, type: t.ansi3, number: t.ansi1, constant: t.ansi6 }
        });
      } catch {
        if (this.file === path && this.current(context))
          this.fileError = "Cannot preview this file (binary, too large, or unreadable)";
      } finally {
        cx2.notify();
      }
    });
  }
  rows(prefix, depth, out, t) {
    if (out.length >= TOTAL || depth > 40)
      return out;
    for (const entry of this.entries.get(prefix) ?? []) {
      if (out.length >= TOTAL)
        break;
      const path = prefix ? `${prefix}/${entry.name}` : entry.name, open = this.folders.has(path), mark = this.marks[`${this.root}/${path}`];
      out.push(h_flex2().id(`file-${path}`).h(28).flex_none().pl(8 + depth * 18).pr(8).gap(7).items_center().rounded(R()).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => entry.dir ? this.toggle(path, cx) : this.show(path, cx)).child(entry.dir ? svg2(`mods/neon-files/chevron-${open ? "down" : "right"}.svg`).size(12).flex_none().text_color(t.dim) : div2().w(12).flex_none()).child(svg2(`mods/neon-files/${entry.dir ? "folder" : "file"}.svg`).size(14).flex_none().text_color(entry.dir ? cp(t)["text-highlight"] : t.muted)).child(div2().flex_1().min_w(0).truncate().child(entry.name)).when(Boolean(mark), (el) => el.child(div2().text_size(11).text_color(cp(t)[mark === "A" ? "status-success" : mark === "D" || mark === "U" ? "status-danger" : "status-warning"]).child(mark))));
      if (entry.dir && open)
        this.rows(path, depth + 1, out, t);
    }
    return out;
  }
  render(cx) {
    if (!this.inputFocused && key() !== this.context?.key)
      this.refresh(cx);
    const t = theme();
    const finding = !this.file && Boolean(this.query);
    const rendered = Boolean(this.file) && this.mdText !== null && this.mdRendered;
    if (rendered && this.blocksFor !== this.mdText) {
      this.blocks = mdBlocks(this.mdText);
      this.blocksFor = this.mdText;
      this.cur = 0;
    }
    return v_flex2().id("files").size_full().min_h(0).rounded(R()).overflow_hidden().text_color(t.foreground).text_size(13).on_key_down((e, cx2) => this.key(e, cx2)).child(h_flex2().h(42).flex_none().px(14).gap(8).items_center().border_b(1).border_color(t.border).when(Boolean(this.file), (el) => el.child(div2().id("files-back").w(20).cursor_pointer().text_color(t.muted).on_click((_e, cx2) => {
      this.show(null);
      cx2.notify();
    }).child("←"))).child(v_flex2().flex_none().gap(1).child(caption(t, "LINK 05 // FS")).child(div2().text_size(12).font_semibold().text_color(cp(t)["text-highlight"]).child("FILES"))).child(div2().flex_1().min_w(0).truncate().text_right().text_size(12).text_color(t.dim).child(this.file ?? this.root?.split(/[\\/]/).pop() ?? "")).when(this.mdText !== null, (el) => el.child(div2().id("files-md-toggle").flex_none().px(8).py(3).rounded(R()).border_1().border_color(cp(t)["border-default"]).text_color(cp(t)["accent-primary"]).hover((s) => s.bg(cp(t)["bg-accent-hover"])).cursor_pointer().text_size(11).on_click((_e, cx2) => {
      this.mdRendered = !this.mdRendered;
      cx2.notify();
    }).child(this.mdRendered ? "Source" : "Rendered")))).when(!this.file, (el) => el.child(h_flex2().flex_none().px(10).pt(8).pb(2).child(Input.new(this.input).h(30).flex_1().px(10).items_center().rounded(R()).border(1).border_color(this.inputFocused ? cp(t)["accent-primary"] : cp(t)["border-subtle"]).bg(cp(t)["bg-sunken"]).text_color(t.foreground)))).when(finding, (el) => el.child(v_flex2().id("files-find").flex_1().min_h(0).overflow_y_scrollbar().p(6).gap(1).children(this.resultRows(t)))).when(!this.file && !finding, (el) => el.child(v_flex2().id("files-tree").flex_1().min_h(0).overflow_y_scrollbar().p(6).children(this.rows("", 0, [], t)).when(Boolean(this.error) || !this.entries.get("")?.length, (el2) => el2.child(div2().p(8).text_size(12).text_color(t.dim).child(this.error || (this.loading ? "Loading files…" : this.root ? "No files" : "No folder")))).when(this.limited, (el2) => el2.child(div2().p(8).text_size(11).text_color(t.dim).child("File list limited to 500 entries per folder and 5,000 total"))))).when(Boolean(this.file), (el) => el.child(rendered ? v_flex2().id("files-md").flex_1().min_h(0).overflow_y_scrollbar().track_scroll(this.scroll).track_focus(this.handle).p(14).gap(4).on_click(() => this.handle.focus()).children(this.blocks.map((block, i) => div2().id(`mdb-${i}`).px(8).py(2).rounded(R()).border_l(2).border_color(i === this.cur ? t.accent : "#00000000").child(TextView.markdown(`md-${this.file}-${i}`, block.text).selectable(true)))) : this.code ? Editor.new(this.code).flex_1().min_h(0) : div2().p(12).text_color(t.dim).child(this.fileError || "Loading file…")));
  }
}
export {
  Files as default
};
