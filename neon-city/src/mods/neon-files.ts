// A lazy file browser for the focused pane's folder, with bounded read-only previews.
import { View, div, svg } from "gpui-kit";
import { v_flex, h_flex, Editor, EditorState, InputState, Input, TextView, ScrollHandle } from "gpui-base";
import { props, home, run } from "herdr";
import { cp, R, caption, FONTS, A } from "../shared/cp-tokens.ts";
import { spaces, panes, focused, exec, readTextFile, watchFolder, theme, settings, window } from "herdr";

// The folder is the focused terminal's. With no terminal focused (a panel or a tab without one) it is
// the last terminal folder seen, else the home folder. The space folder (often ~) is not used locally.
let lastCwd = null;
function location() {
  const space = spaces().find(s => s.active), f = focused();
  const pane = f?.pane ? panes().find(p => p.pane === f.pane) : null;
  const on = f?.pane === null ? (f.terminal?.includes("/") ? f.terminal.split("/")[0] : null) : space?.machine ?? null;
  let cwd = pane?.cwd || f?.cwd;
  if (cwd && !on) lastCwd = cwd;
  if (!cwd) cwd = on ? space?.folder : lastCwd || home();
  return { cwd, on, space: space?.id };
}
const key = () => JSON.stringify(location());
const LANG = { ts: "js", tsx: "js", mts: "js", cts: "js", jsx: "js", mjs: "js", toml: "yaml", jsonc: "json", svelte: "html", vue: "html" };
const PER_FOLDER = 500, TOTAL = 5000, FIND_LIMIT = 100, INDEX_LIMIT = 100000;

// With fzf installed the search is `fzf --filter` over the same file list (fzf query syntax: ^prefix,
// suffix$, 'exact, !not, a | b). Without fzf, or if it fails, the JavaScript matcher below is used.
// Outside a git repo the list comes from a bounded find: no hidden folders, node_modules, Library or
// build output and caches, at most 8 levels deep and 50,000 files, so a big folder such as ~ cannot hang the search.
const FIND_FILES = 'find . -maxdepth 8 \\( -type d \\( -name ".?*" -o -name node_modules -o -name Library -o -name target -o -name dist -o -name build -o -name coverage -o -name tmp \\) -prune \\) -o -type f -print 2>/dev/null | head -n 50000 | sed "s#^\\./##"';
// The file list is written once to a temp file (git ls-files, else the bounded find) and each search
// is `fzf --filter` over that file, like the interactive fzf that keeps its list in memory.
const INDEX_SCRIPT = 'f="${TMPDIR:-/tmp}/neon-files-$(printf %s "$PWD" | cksum | cut -d" " -f1).list"; { git ls-files -co --exclude-standard 2>/dev/null || { ' + FIND_FILES + '; }; } > "$f.$$.tmp" && mv "$f.$$.tmp" "$f" && printf %s "$f"';
const FZF_SCRIPT = 'fzf --filter "$1" < "$2" | head -n 100';

// Rendered markdown is a column of blocks (headings alone, fenced code intact, text split at blank
// lines) so vim keys can move a block cursor and scroll it into view. `start` marks a block that
// begins a paragraph in vim's sense (a blank line, or the top of the file, before it): a heading
// followed directly by text is one paragraph, so { and } skip the block after it.
function mdBlocks(text) {
  const out = [];
  let cur = [], fence = null, blank = true, start = true;
  const add = (line) => { if (!cur.length) start = blank; blank = false; cur.push(line); };
  const flush = () => { if (cur.length) out.push({ text: cur.join("\n"), start }); cur = []; };
  for (const line of text.split("\n")) {
    const f = /^\s*(```|~~~)/.exec(line);
    if (fence) { cur.push(line); if (f && f[1] === fence) { fence = null; flush(); } continue; }
    if (f) { flush(); fence = f[1]; add(line); continue; }
    if (/^\s*$/.test(line)) { flush(); blank = true; continue; }
    if (/^#{1,6}\s/.test(line)) { flush(); add(line); flush(); continue; }
    add(line);
  }
  flush();
  return out;
}
const isHeading = (block) => /^#{1,6}\s/.test(block.text);

// Fuzzy match: the query's letters must appear in order in the path (case-insensitive).
// Scores reward consecutive letters, word starts, and matches inside the file name.
function fuzzy(query, paths) {
  const q = query.toLowerCase().replace(/\s+/g, "");
  if (!q) return [];
  const out = [];
  for (const path of paths) {
    const s = path.toLowerCase(), base = s.lastIndexOf("/") + 1;
    let score = 0, last = -2, from = 0, ok = true;
    for (const ch of q) {
      const at = s.indexOf(ch, from);
      if (at < 0) { ok = false; break; }
      score += 1;
      if (at === last + 1) score += 5;
      if (at === 0 || "/-_. ".includes(s[at - 1])) score += 4;
      if (at >= base) score += 2;
      last = at; from = at + 1;
    }
    if (!ok) continue;
    score -= path.length * 0.05;
    if (s.slice(base).startsWith(q)) score += 10;
    out.push({ path, score });
  }
  return out.sort((a, b) => b.score - a.score || a.path.length - b.path.length).slice(0, FIND_LIMIT);
}

async function directory(path, on) {
  const windowsDirectory = async () => {
    // Windows PowerShell otherwise uses the console code page; exec decodes UTF-8.
    // Links keep directory attributes even when dangling; check their target.
    // Other reparse points (OneDrive's folders) have no LinkType and are folders.
    // PowerShell reads curly single quotes as quotes too, so they're doubled like '.
    const r = await exec("powershell", ["-NoProfile", "-Command", "[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false); & { param($p) @(Get-ChildItem -LiteralPath $p -Force -ErrorAction Stop | Where-Object Name -ne '.git' | Select-Object -First 501 | ForEach-Object { @{ name=$_.Name; dir=($_.PSIsContainer -and (-not ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) -or -not $_.LinkType -or ($_.Target -and [IO.Directory]::Exists(([IO.Path]::Combine([IO.Path]::GetDirectoryName($_.FullName), $_.Target[0])))))) } }) | ConvertTo-Json -Compress } '" + path.replace(/['‘’‚‛]/g, "$&$&") + "'"], { on });
    if (r.code !== 0) throw new Error(r.stderr || "Cannot list this folder");
    const result = JSON.parse(r.stdout || "[]");
    return Array.isArray(result) ? result : [result];
  };
  if (!on && window()?.platform === "windows") return windowsDirectory();
  const script = 'n=0; for p in "$1"/* "$1"/.[!.]* "$1"/..?*; do [ -e "$p" ] || [ -L "$p" ] || continue; name=${p##*/}; [ "$name" = .git ] && continue; if [ -d "$p" ]; then kind=d; else kind=f; fi; printf "%s\\0%s\\0" "$kind" "$name"; n=$((n+1)); [ "$n" -gt 500 ] && break; done; test -d "$1"';
  let r;
  try { r = await exec("sh", ["-c", script, "files", path], { on }); }
  catch (e) {
    if (on && String(e).includes("cannot start sh: program not found")) return windowsDirectory();
    throw e;
  }
  if (r.code !== 0) throw new Error(r.stderr || "Cannot list this folder");
  const fields = r.stdout.split("\0"), out = [];
  for (let i = 0; i + 1 < fields.length; i += 2) out.push({ name: fields[i + 1], dir: fields[i] === "d" });
  return out;
}

export default class Files extends View {
  all: any;
  at: any;
  blocks: any;
  blocksFor: any;
  cache: any;
  code: any;
  context: any;
  cur: any;
  draining: any;
  entries: any;
  error: any;
  file: any;
  fileError: any;
  found: any;
  hasFzf: any;
  indexedAt: any;
  indexing: any;
  input: any;
  inputFocused: any;
  limited: any;
  listFile: any;
  loading: any;
  loadingAll: any;
  marks: any;
  mdRendered: any;
  mdText: any;
  nvimAt: any;
  pend: any;
  pending: any;
  query: any;
  saved: any;
  scroll: any;
  want: any;
  warming: any;
  watched: any;
  folders: any;
  handle: any;
  on: any;
  root: any;
  stale: any;

  init(_props, cx) {
    this.query = ""; this.all = null; this.loadingAll = false; this.at = 0; this.cache = null; this.inputFocused = false;
    this.hasFzf = null; this.found = null; this.want = null; this.draining = false; this.nvimAt = 0;
    this.listFile = null; this.indexedAt = 0; this.indexing = false;
    this.scroll = ScrollHandle.new(); this.handle = cx.focus_handle();
    this.blocks = null; this.blocksFor = null; this.cur = 0; this.pend = null;
    this.input = InputState.new({ value: "", placeholder: "Fuzzy find files (Shift+Enter: nvim)" });
    this.input.on("change", (_e, cx) => { this.query = this.input.value(); this.at = 0; this.search(cx); cx.notify(); });
    // Enter previews the file; Shift+Enter opens it in nvim (the shift flag comes with the submit event).
    this.input.on("submit", (e, cx) => {
      const hit = this.results()[this.at];
      if (!hit || Date.now() - this.nvimAt < 400) return;
      if (e?.shift) this.openInNvim(hit.path);
      else this.show(hit.path, cx);
      cx.notify();
    });
    this.input.on("focus", (_e, cx) => { this.inputFocused = true; cx.notify(); });
    this.input.on("blur", (_e, cx) => { this.inputFocused = false; cx.notify(); });
    this.saved = new Map();
    this.entries = new Map(); this.folders = new Set(); this.pending = new Set(); this.marks = {};
    this.refresh(cx);
    cx.timer.every(10000, cx => this.refresh(cx));
  }

  watch(root, cx) {
    if (this.on || this.watched === root) return;
    this.watched = root;
    const context = this.context;
    cx.spawn(async cx => {
      try { while (this.context === context) { await watchFolder(root); if (this.current(context)) this.refresh(cx); } }
      catch { if (this.context === context) this.watched = null; }
    });
  }

  current(context) {
    return this.context === context && (this.inputFocused || key() === context.key);
  }

  async loadFolder(path, context) {
    const { on, cwd: root } = context;
    const entries = await directory(path ? `${root}/${path}` : root, on);
    if (!this.current(context) || (path && !this.folders.has(path))) return;
    const used = [...this.entries.entries()].filter(([p]) => p !== path).reduce((n, [, e]) => n + e.length, 0);
    this.entries.set(path, entries.slice(0, Math.max(0, Math.min(PER_FOLDER, TOTAL - used))).sort((a, b) => Number(b.dir) - Number(a.dir) || a.name.localeCompare(b.name)));
    if (entries.length > PER_FOLDER || used + entries.length > TOTAL) this.limited = true;
  }

  refresh(cx) {
    const held = this.inputFocused && this.context;
    const { cwd, on } = held ? this.context : location(), next = held ? this.context.key : key();
    if (next !== this.context?.key) {
      if (this.context) this.saved.set(this.context.key, { folders: this.folders, file: this.file });
      const saved = this.saved.get(next);
      this.context = { key: next, cwd, on }; this.all = null; this.cache = null; this.stale = false; this.hasFzf = null; this.found = null; this.want = null; this.draining = false;
      this.listFile = null; this.indexedAt = 0; this.root = cwd; this.on = on; this.entries = new Map(); this.folders = new Set(saved?.folders);
      this.pending = new Set(); this.marks = {}; this.show(null); this.watched = null; this.error = null; this.limited = false;
      this.loading = false;
      if (saved?.file) this.show(saved.file, cx);
      else if (props()?.open) this.show(props().open, cx);
    }
    if (!cwd || this.loading) return;
    const context = this.context;
    this.loading = true;
    this.limited = false;
    cx.spawn(async cx => {
      try {
        for (const path of ["", ...this.folders]) {
          if (!this.current(context)) return;
          await this.loadFolder(path, context);
        }
        const top = await exec("git", ["rev-parse", "--show-toplevel"], { cwd, on }).catch(() => null);
        const marks = {};
        if (top?.code === 0) {
          // Writes nothing under .git (index lock, fsmonitor cookie): the folder watch would refresh again.
          const status = await exec("git", ["--no-optional-locks", "-c", "core.fsmonitor=false", "status", "--porcelain=v1", "-z", "--no-renames", "--untracked-files=all"], { cwd, on }).catch(() => null);
          if (status?.code === 0) for (const entry of status.stdout.split("\0").filter(Boolean).slice(0, TOTAL)) {
            const xy = entry.slice(0, 2);
            marks[`${top.stdout.trim()}/${entry.slice(3)}`] = xy === "??" || xy.includes("A") ? "A" : xy.includes("U") ? "U" : xy.includes("D") ? "D" : "M";
          }
        }
        if (!this.current(context)) return;
        this.marks = marks; this.error = null; this.stale = true; this.warm(cx); this.search(cx); this.watch(cwd, cx);
      } catch (e) { if (this.current(context)) this.error = String(e); }
      finally { if (this.context === context) this.loading = false; cx.notify(); }
    });
  }

  // The file list for the fuzzy find: tracked and untracked-but-not-ignored files, else every file.
  ensureAll(cx) {
    if (this.hasFzf !== false || !this.query || this.loadingAll || !this.context?.cwd) return;
    // An existing list stays on screen while a stale one reloads, at most every 5 seconds.
    if (this.all && !(this.stale && Date.now() - (this.indexedAt ?? 0) > 5000)) return;
    const context = this.context, { cwd, on } = context;
    this.loadingAll = true; this.stale = false;
    cx.spawn(async cx => {
      try {
        let r = await exec("git", ["ls-files", "-co", "--exclude-standard", "-z"], { cwd, on }).catch(() => null);
        let files = r?.code === 0 ? r.stdout.split("\0").filter(Boolean) : null;
        if (!files) {
          r = await exec("sh", ["-c", FIND_FILES], { cwd, on, timeout: 15000 }).catch(() => null);
          files = r?.stdout ? r.stdout.split("\n").filter(Boolean) : [];
        }
        files = files.slice(0, INDEX_LIMIT);
        if (this.current(context)) {
          this.indexedAt = Date.now();
          // Replace only when the list changed, so the results and their cache are not rebuilt for nothing.
          const same = this.all && this.all.length === files.length && this.all.every((f, i) => f === files[i]);
          if (!same) { this.all = files; this.cache = null; }
        }
      } finally { if (this.context === context) this.loadingAll = false; cx.notify(); }
    });
  }

  // Builds the file list ahead of the first keystroke so the first search is as fast as the rest.
  warm(cx) {
    if (this.warming || this.listFile || this.hasFzf === false || !this.context?.cwd) return;
    const context = this.context;
    this.warming = true;
    cx.spawn(async cx => {
      try { await this.prepare(context); } finally { this.warming = false; cx.notify(); }
    });
  }

  // Searches for the current query. With fzf, searches run one at a time and the newest query always
  // wins (no debounce): while one runs, typing only records the latest query to run next.
  search(cx) {
    if (!this.query) { this.found = null; this.want = null; return; }
    if (this.hasFzf === false) { this.ensureAll(cx); return; }
    this.want = this.query;
    if (!this.draining) this.drain(cx);
  }

  // Detects fzf and makes sure a list file exists; a stale list is rebuilt in the background.
  async prepare(context) {
    const { cwd, on } = context;
    if (this.hasFzf === null) {
      const r = await exec("sh", ["-c", "command -v fzf"], { on }).catch(() => null);
      if (!this.current(context)) return false;
      this.hasFzf = r?.code === 0;
    }
    if (!this.hasFzf) return false;
    const reindex = async () => {
      this.indexing = true; this.stale = false;
      try {
        const r = await exec("sh", ["-c", INDEX_SCRIPT], { cwd, on, timeout: 30000 }).catch(() => null);
        if (this.current(context) && r?.code === 0 && r.stdout) { this.listFile = r.stdout.trim(); this.indexedAt = Date.now(); }
      } finally { this.indexing = false; }
    };
    if (!this.listFile) await reindex();
    else if (this.stale && !this.indexing && Date.now() - this.indexedAt > 5000) reindex();
    return Boolean(this.listFile);
  }

  drain(cx) {
    const context = this.context;
    this.draining = true;
    cx.spawn(async cx => {
      try {
        while (this.want !== null && this.current(context)) {
          const query = this.want;
          this.want = null;
          if (!(await this.prepare(context))) { this.hasFzf = false; this.ensureAll(cx); break; }
          if (!this.current(context)) break;
          const r = await exec("sh", ["-c", FZF_SCRIPT, "neon-find", query, this.listFile], { cwd: context.cwd, on: context.on, timeout: 20000 }).catch(() => null);
          if (!this.current(context)) break;
          if (r) { this.found = { query, list: r.stdout.split("\n").filter(Boolean).map(path => ({ path })) }; cx.notify(); }
          else { this.hasFzf = false; this.ensureAll(cx); break; }
        }
      } finally { if (this.context === context) this.draining = false; cx.notify(); }
    });
  }

  results() {
    if (this.hasFzf) return this.found?.list ?? [];
    if (!this.all || !this.query) return [];
    if (this.cache?.query === this.query && this.cache.all === this.all) return this.cache.list;
    const list = fuzzy(this.query, this.all);
    this.cache = { query: this.query, all: this.all, list };
    return list;
  }

  // Vim keys in the rendered markdown: j/k, { and } between paragraphs, ctrl-d/u, ctrl-f/b (or page keys),
  // gg/G, ]]/[[ between headings, q or Escape back to the file list. Anything else is left alone.
  mdKey(e, cx) {
    const n = this.blocks?.length ?? 0, ch = e.key_char ?? e.key, ctl = e.modifiers.control;
    const go = (i) => { this.cur = Math.max(0, Math.min(n - 1, i)); this.scroll.scroll_to_item(this.cur); };
    const heading = (dir) => {
      for (let i = this.cur + dir; i >= 0 && i < n; i += dir) if (isHeading(this.blocks[i])) return go(i);
      go(dir > 0 ? n - 1 : 0);
    };
    // { and } move to the previous or next paragraph start (the last or first block when none is left).
    const paragraph = (dir) => {
      for (let i = this.cur + dir; i >= 0 && i < n; i += dir) if (this.blocks[i].start) return go(i);
      go(dir > 0 ? n - 1 : 0);
    };
    let handled = true;
    if (e.key === "escape" || (!ctl && ch === "q")) this.show(null);
    else if (!n) handled = false;
    else if (ctl && e.key === "d") go(this.cur + 5);
    else if (ctl && e.key === "u") go(this.cur - 5);
    else if ((ctl && e.key === "f") || e.key === "pagedown") go(this.cur + 10);
    else if ((ctl && e.key === "b") || e.key === "pageup") go(this.cur - 10);
    else if (ctl || e.modifiers.platform || e.modifiers.alt) handled = false;
    else if (ch === "j" || e.key === "down") go(this.cur + 1);
    else if (ch === "k" || e.key === "up") go(this.cur - 1);
    else if (ch === "G") go(n - 1);
    else if (ch === "}") paragraph(1);
    else if (ch === "{") paragraph(-1);
    else if (ch === "g" || ch === "]" || ch === "[") {
      if (this.pend === ch) { this.pend = null; if (ch === "g") go(0); else heading(ch === "]" ? 1 : -1); }
      else { this.pend = ch; const mine = ch; cx.timer.after(800, () => { if (this.pend === mine) this.pend = null; }); }
    } else handled = false;
    if (!["g", "]", "["].includes(ch)) this.pend = null;
    if (handled) { cx.stop_propagation(); cx.notify(); }
  }

  // Opens the file in nvim: a split to the right of the active tab's terminal, else a new tab.
  openInNvim(path) {
    if (Date.now() - this.nvimAt < 400) return;
    this.nvimAt = Date.now();
    const file = `${this.root}/${path}`;
    const tab = spaces().find(s => s.active)?.tabs.find(t => t.active);
    const terminals = panes().filter(p => p.tab === tab?.id && p.terminal);
    const target = terminals.find(p => p.focused) ?? terminals[0];
    if (target) run("pane.split", { direction: "right", pane: target.pane, argv: ["nvim", file] });
    else run("tab.new", { name: path.split("/").pop(), folder: this.root, argv: ["nvim", file] });
  }

  key(e, cx) {
    if (this.file && this.mdText !== null && this.mdRendered) return this.mdKey(e, cx);
    if (!this.file && this.query && e.key === "enter" && e.modifiers.shift) {
      const hit = this.results()[this.at];
      if (hit) { this.openInNvim(hit.path); cx.stop_propagation(); cx.notify(); }
      return;
    }
    const n = this.results().length;
    if (e.key === "escape" && this.query) { this.input.set_value(""); }
    else if ((e.key === "down" || e.key === "up") && n) this.at = (this.at + (e.key === "down" ? 1 : n - 1)) % n;
    else return;
    cx.stop_propagation();
    cx.notify();
  }

  resultRows(t) {
    const list = this.results();
    if (this.hasFzf !== false ? !this.found : !this.all) return [div().p(8).text_size(12).text_color(t.dim).child(this.hasFzf !== false ? "Searching…" : "Indexing files…")];
    if (!list.length) return [div().p(8).text_size(12).text_color(t.dim).child("No matches")];
    const k = cp(t), cyan = k["text-highlight"], ink = k["text-on-accent"];
    return list.map((r, i) => {
      const slash = r.path.lastIndexOf("/");
      const on = i === this.at;
      const folder = slash > 0 ? r.path.slice(0, slash) : null;
      return h_flex().id(`find-${r.path}`).flex_none().px(10).py(4).gap(8).rounded(R()).cursor_pointer().items_center()
        .when(on, el => el.bg(cyan)).hover(s => s.bg(k["cyan-a10"]))
        .on_click((_e, cx) => { this.show(r.path, cx); cx.notify(); })
        .child(div().flex_none().font_family(FONTS.data).text_size(10).text_color(on ? ink : k["cyan-a60"]).child(String(i + 1).padStart(2, "0")))
        .child(v_flex().flex_1().min_w(0).gap(1)
          .child(div().truncate().text_color(on ? ink : cyan).child(r.path.slice(slash + 1)))
          .when(Boolean(folder), el => el.child(div().truncate().text_size(10).text_color(on ? A(ink, "b3") : t.dim).child(`FROM: ${folder}`))));
    });
  }

  toggle(path, cx) {
    if (this.folders.has(path)) {
      for (const folder of [...this.folders]) if (folder === path || folder.startsWith(path + "/")) {
        this.folders.delete(folder);
        this.entries.delete(folder);
      }
    } else {
      this.folders.add(path);
      if (!this.entries.has(path) && !this.pending.has(path)) {
        const context = this.context;
        this.pending.add(path);
        cx.spawn(async cx => {
          try { await this.loadFolder(path, context); }
          catch (e) { if (this.current(context)) this.error = String(e); }
          finally { if (this.context === context) this.pending.delete(path); cx.notify(); }
        });
      }
    }
    cx.notify();
  }

  show(path: any, cx?: any) {
    this.code?.release(); this.code = null; this.file = path; this.fileError = null; this.mdText = null; this.mdRendered = true; this.blocks = null; this.cur = 0; this.pend = null;
    if (!path || !cx) return;
    const context = this.context, root = this.root, on = this.on;
    cx.spawn(async cx => {
      try {
        const text = await readTextFile(`${root}/${path}`, { on });
        if (this.file !== path || !this.current(context)) return;
        if (text === null) { this.fileError = "This file is no longer available"; return; }
        if (text.includes("\0")) { this.fileError = "Binary file · no text preview"; return; }
        // Markdown opens rendered; the header button switches to the highlighted source.
        if (/\.(md|markdown)$/i.test(path)) this.mdText = text.length > 400000 ? text.slice(0, 400000) + "\n\n… (file truncated)" : text;
        if (this.mdText !== null) cx.timer.after(60, () => { if (this.file === path) this.handle.focus(); });
        const t = theme(), ext = path.includes(".") ? path.split(".").pop() : "txt";
        this.code = EditorState.new({ language: LANG[ext] ?? ext, readonly: true,
          value: text.length > 400000 ? text.slice(0, 400000) + "\n… (file truncated)" : text,
          font_family: (settings() as any).font_family, font_size: 12,
          syntax: { keyword: t.ansi5, string: t.ansi2, comment: t.dim, function: t.ansi4, type: t.ansi3, number: t.ansi1, constant: t.ansi6 } });
      } catch { if (this.file === path && this.current(context)) this.fileError = "Cannot preview this file (binary, too large, or unreadable)"; }
      finally { cx.notify(); }
    });
  }

  rows(prefix, depth, out, t) {
    if (out.length >= TOTAL || depth > 40) return out;
    for (const entry of this.entries.get(prefix) ?? []) {
      if (out.length >= TOTAL) break;
      const path = prefix ? `${prefix}/${entry.name}` : entry.name, open = this.folders.has(path), mark = this.marks[`${this.root}/${path}`];
      out.push(h_flex().id(`file-${path}`).h(28).flex_none().pl(8 + depth * 18).pr(8).gap(7).items_center().rounded(R()).cursor_pointer().hover(s => s.bg(t.hover))
        .on_click((_e, cx) => entry.dir ? this.toggle(path, cx) : this.show(path, cx))
        .child(entry.dir ? svg(`mods/neon-files/chevron-${open ? "down" : "right"}.svg`).size(12).flex_none().text_color(t.dim) : div().w(12).flex_none())
        .child(svg(`mods/neon-files/${entry.dir ? "folder" : "file"}.svg`).size(14).flex_none().text_color(entry.dir ? cp(t)["text-highlight"] : t.muted))
        .child(div().flex_1().min_w(0).truncate().child(entry.name))
        .when(Boolean(mark), el => el.child(div().text_size(11).text_color(cp(t)[mark === "A" ? "status-success" : mark === "D" || mark === "U" ? "status-danger" : "status-warning"]).child(mark))));
      if (entry.dir && open) this.rows(path, depth + 1, out, t);
    }
    return out;
  }

  render(cx) {
    // While the search box has the keyboard no terminal is focused, so the location would fall back
    // to the space folder and reset the list on every keystroke: keep the current folder instead.
    if (!this.inputFocused && key() !== this.context?.key) this.refresh(cx);
    const t = theme();
    const finding = !this.file && Boolean(this.query);
    const rendered = Boolean(this.file) && this.mdText !== null && this.mdRendered;
    if (rendered && this.blocksFor !== this.mdText) { this.blocks = mdBlocks(this.mdText); this.blocksFor = this.mdText; this.cur = 0; }
    return v_flex().id("files").size_full().min_h(0).rounded(R()).overflow_hidden().text_color(t.foreground).text_size(13)
      .on_key_down((e, cx) => this.key(e, cx))
      .child(h_flex().h(42).flex_none().px(14).gap(8).items_center().border_b(1).border_color(t.border)
        .when(Boolean(this.file), el => el.child(div().id("files-back").w(20).cursor_pointer().text_color(t.muted).on_click((_e, cx) => { this.show(null); cx.notify(); }).child("←")))
        .child(v_flex().flex_none().gap(1).child(caption(t, "LINK 05 // FS")).child(div().text_size(12).font_semibold().text_color(cp(t)["text-highlight"]).child("FILES")))
        .child(div().flex_1().min_w(0).truncate().text_right().text_size(12).text_color(t.dim).child(this.file ?? this.root?.split(/[\\/]/).pop() ?? ""))
        .when(this.mdText !== null, el => el.child(div().id("files-md-toggle").flex_none().px(8).py(3).rounded(R()).border_1().border_color(cp(t)["border-default"]).text_color(cp(t)["accent-primary"]).hover(s => s.bg(cp(t)["bg-accent-hover"])).cursor_pointer()
          .text_size(11).on_click((_e, cx) => { this.mdRendered = !this.mdRendered; cx.notify(); })
          .child(this.mdRendered ? "Source" : "Rendered"))))
      .when(!this.file, el => el.child(h_flex().flex_none().px(10).pt(8).pb(2)
        .child(Input.new(this.input).h(30).flex_1().px(10).items_center().rounded(R()).border(1).border_color(this.inputFocused ? cp(t)["accent-primary"] : cp(t)["border-subtle"]).bg(cp(t)["bg-sunken"]).text_color(t.foreground))))
      .when(finding, el => el.child(v_flex().id("files-find").flex_1().min_h(0).overflow_y_scrollbar().p(6).gap(1).children(this.resultRows(t))))
      .when(!this.file && !finding, el => el.child(v_flex().id("files-tree").flex_1().min_h(0).overflow_y_scrollbar().p(6).children(this.rows("", 0, [], t))
        .when(Boolean(this.error) || !this.entries.get("")?.length, el => el.child(div().p(8).text_size(12).text_color(t.dim).child(this.error || (this.loading ? "Loading files…" : this.root ? "No files" : "No folder"))))
        .when(this.limited, el => el.child(div().p(8).text_size(11).text_color(t.dim).child("File list limited to 500 entries per folder and 5,000 total")))))
      .when(Boolean(this.file), el => el.child(rendered
        ? v_flex().id("files-md").flex_1().min_h(0).overflow_y_scrollbar().track_scroll(this.scroll).track_focus(this.handle).p(14).gap(4)
          .on_click(() => this.handle.focus())
          .children(this.blocks.map((block, i) => div().id(`mdb-${i}`).px(8).py(2).rounded(R()).border_l(2).border_color(i === this.cur ? t.accent : "#00000000")
            .child(TextView.markdown(`md-${this.file}-${i}`, block.text).selectable(true))))
        : this.code ? Editor.new(this.code).flex_1().min_h(0) : div().p(12).text_color(t.dim).child(this.fileError || "Loading file…")));
  }
}
