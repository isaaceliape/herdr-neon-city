import { View, div, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { spaces, agents, theme, run, window, keys } from "herdr";
import { cp, cpTheme } from "../shared/cp-tokens.ts";

function formatShortcut(keys, mac) {
  const labels = mac
    ? { control: "⌃", alt: "⌥", shift: "⇧", platform: "⌘", function: "Fn" }
    : { control: "Ctrl", alt: "Alt", shift: "⇧", platform: "Super", function: "Fn" };
  const modifier = new Map([
    ["ctrl", "control"], ["alt", "alt"], ["shift", "shift"], ["fn", "function"],
    ["cmd", "platform"], ["super", "platform"], ["win", "platform"],
    ["secondary", mac ? "platform" : "control"],
  ]);
  const keyLabels = new Map([...Object.entries(labels), ["escape", "Esc"], ["pageup", "Page Up"], ["pagedown", "Page Down"]]);
  const lowerAscii = text => text.replace(/[A-Z]/g, letter => letter.toLowerCase());

  return (keys ?? "").split(/\p{White_Space}+/u).filter(Boolean).map(stroke => {
    const parts = stroke.split("-");
    const held = new Set();
    let key;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const lower = lowerAscii(part);
      const mod = modifier.get(lower);
      if (mod) {
        held.add(mod);
      } else if (i === parts.length - 1) {
        if (/^[A-Z]$/.test(part)) held.add("shift");
        key = lower;
      } else if (parts[i + 1] === "" && stroke.endsWith("-")) {
        key = "-";
        break;
      } else if (parts[i + 1].length > 1 && parts[i + 1].startsWith(">")) {
        key = part;
        i++;
      } else {
        return stroke;
      }
    }
    // A modifier-only stroke presses the first held key in GPUI's priority order.
    if (key === undefined) {
      key = ["shift", "control", "alt", "platform", "function"].find(mod => held.has(mod));
      if (key === undefined) return stroke;
      held.delete(key);
    }
    const first = [...key][0] ?? "";
    const label = keyLabels.get(key) ?? first.toUpperCase() + key.slice(first.length);
    return [...Object.keys(labels).filter(mod => held.has(mod)).map(mod => labels[mod]), label].join(mac ? "" : " ");
  }).join(", ");
}

export default class WorkspaceStatus extends View {
  // The palette key as actually bound, not a hardcoded one; without a
  // binding the hint stays useful ("commands") instead of lying.
  hint(t) {
    const b = keys().find((k) => k.section === "global" && k.action === "app.palette");
    const key = formatShortcut(b?.keys, window()?.platform === "macos");
    return key ? `${key}  commands` : "commands";
  }

  render() {
    const t = cpTheme(theme()), k = cp(t);
    const space = spaces().find(s => s.active);
    const list = agents();
    const needs = list.filter(a => a.status === "blocked").length;
    const label = (icon, text) => h_flex().gap(6).items_center().child(svg(`mods/workspace-chrome/${icon}.svg`).size(13).text_color(k["text-highlight"])).child(text);
    // Gameplay HUD vitals: every agent is one segment of a cyan health bar, colored by its state
    // (working green, blocked red, done yellow, idle grey); a RAM-style mono label over it.
    const SEG = { working: k["status-success"], blocked: k["status-danger"], done: k["status-warning"], idle: "#747474" };
    const shown = list.slice(0, 12);
    const vitals = h_flex().gap(2).items_center()
      .children(shown.map((a) => div().w(10).h(5).bg(SEG[a.status] ?? SEG.idle).when(a.focused, (e) => e.border_1().border_color(k["text-highlight"]))))
      .when(list.length > shown.length, (e) => e.child(div().text_size(10).text_color(k["text-muted"]).child(`+${list.length - shown.length}`)))
      .when(!list.length, (e) => e.child(div().text_size(10).text_color(k["text-muted"]).child("no agents")));
    return h_flex().size_full().px(14).gap(16).items_center().bg(t.chrome).border_t(1).border_color(k["cyan-700"]).text_size(11.8).text_color(k["text-muted"])
      .child(label(space?.machine ? "server" : "monitor", space?.machine ?? "This computer"))
      .when(Boolean(space?.branch), el => el.child(label("branch", space.branch)))
      .child(h_flex().gap(8).items_center()
        .child(div().font_family("Share Tech Mono").text_size(11).text_color(k["text-highlight"]).child(`RAM ${String(list.length).padStart(2, "0")}`))
        .child(vitals)
        .when(needs > 0, el => el.child(div().text_color(k["status-danger"]).child(`· ${needs} ${needs === 1 ? "needs" : "need"} you`))))
      .child(div().flex_1())
      .child(div().id("palette").text_color(k["text-muted"]).on_click(() => run("app.palette")).child(this.hint(t)));
  }
}
