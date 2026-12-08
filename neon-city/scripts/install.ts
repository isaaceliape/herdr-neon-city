// Copies each mods/<name> into the Herdr app home (mods/<name>/main.js, mod.json, svgs, fonts).
import { readdir, cp, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const home = process.env.HOME ?? process.env.HOME;
const destRoot = join(home!, ".config", "herdr-app", "mods");

const mods = (await readdir(join(root, "mods"), { withFileTypes: true })).filter((e) => e.isDirectory());
for (const m of mods) {
  const dest = join(destRoot, m.name);
  await mkdir(dest, { recursive: true });
  await cp(join(root, "mods", m.name), dest, { recursive: true, force: true });
  console.log(`installed mods/${m.name}`);
}
