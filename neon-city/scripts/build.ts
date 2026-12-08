// Builds each src/mods/<name>.ts into mods/<name>/main.js: one self-contained file, since Herdr
// loads a mod's main.js on its own. `--watch` rebuilds on change; Herdr then hot-reloads the mod.
import { readdir, mkdir, watch } from "node:fs/promises";
import { basename, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcMods = join(root, "src", "mods");
const srcShared = join(root, "src", "shared");
const outRoot = join(root, "mods");
const watchMode = process.argv.includes("--watch");

async function entries(): Promise<string[]> {
  return (await readdir(srcMods)).filter((f) => f.endsWith(".ts")).sort();
}

async function buildOne(file: string) {
  const name = file.replace(/\.ts$/, "");
  const outdir = join(outRoot, name);
  await mkdir(outdir, { recursive: true });
  const result = await Bun.build({
    entrypoints: [join(srcMods, file)],
    outdir,
    naming: { entry: "main.js", asset: "[name].[ext]" },
    target: "browser",
    format: "esm",
    minify: false,
    // Herdr injects these modules at runtime; keep the imports intact rather than bundling them.
    external: ["herdr", "herdr/link", "gpui-kit", "gpui-base"],
  });
  if (!result.success) {
    for (const log of result.logs) console.error(log);
    console.error(`build failed: ${file}`);
    return false;
  }
  console.log(`built mods/${name}/main.js`);
  return true;
}

async function buildAll(): Promise<boolean> {
  let ok = true;
  for (const f of await entries()) ok = (await buildOne(f)) && ok;
  return ok;
}

if (watchMode) {
  console.log("watching src/ — Ctrl-C to stop");
  await buildAll();
  let timer: ReturnType<typeof setTimeout> | null = null;
  // One save fires several events; rebuild once, shortly after the last of them.
  const schedule = (files: string[] | null) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(async () => {
      timer = null;
      for (const f of files ?? await entries()) await buildOne(f);
    }, 40);
  };
  for (const dir of [srcMods, srcShared]) {
    // A change under src/shared rebuilds every mod, since each one inlines it.
    const shared = dir === srcShared;
    const watcher = watch(dir);
    (async () => {
      for await (const event of watcher) {
        if (event.filename.endsWith(".ts")) schedule(shared ? null : [event.filename]);
      }
    })();
  }
  await new Promise(() => {}); // run until killed
} else {
  process.exit((await buildAll()) ? 0 : 1);
}
