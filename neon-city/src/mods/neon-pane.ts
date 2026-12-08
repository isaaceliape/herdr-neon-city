// Pane header in the kit look (briefing header strip). Cloned from Herdr's pane mod (0.1.15).
// A pane's header, for layouts that frame their panes:
//   { "tab": "active", "pane": { "header": { "content": { "mod": "pane" } } } }
// Shows the program's icon (the app's program table), the agent's name or
// the terminal's title, the folder, and the agent's status; buttons split, zoom and close
// this pane. Props from the app: { pane, terminal }. Click: focus the pane.

import { View, div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { panes, props, run, theme, home, layout } from "herdr";
import { cp, lamp, badge, FONTS, R, up } from "../shared/cp-tokens.ts";

// Match the first visible tab frame, including the active child of a stack.
function paneFrame(node) {
  if (!node || node.hidden) return null;
  if (node.content?.tab && node.content.pane) return node.content.pane;
  let children = node.children ?? [];
  if (node.type === "stack") {
    const visible = children.filter(child => !child.hidden);
    children = [visible.find(child => child.id === node.active) ?? visible[0]];
  }
  for (const child of children) {
    const frame = paneFrame(child);
    if (frame) return frame;
  }
  return null;
}

function icon(p, size, color) {
  if (!p?.icon) return null;
  return p.tint ? svg(p.icon).size(size).flex_none().text_color(color) : image(p.icon).w(size).h(size).flex_none();
}

function folder(cwd) {
  if (!cwd) return "";
  const h = home();
  return cwd === h ? "~" : cwd.startsWith(h + "/") ? "~" + cwd.slice(h.length) : cwd;
}

export default class Pane extends View {
  hovered: any;

  init() { this.hovered = false; }

  me() {
    return panes().find((p) => p.pane === props()?.pane);
  }

  button(t, id, icon, command, args) {
    return div()
      .id(id)
      .p(3)
      .rounded(R())
      .text_color(t.dim)
      .hover((s) => s.bg(cp(t)["bg-accent-hover"]).text_color(cp(t)["text-primary"]))
      .on_click((_e, cx) => {
        cx.stop_propagation();
        run(command, args);
      })
      .child(svg(`mods/neon-pane/${icon}.svg`).size(14));
  }

  // Kit briefing header strip: a status lamp, the program as an uppercase tag in the accent, and
  // the folder on the right (where the kit has FIXER: SABLE). The focused pane gets the tinted strip.
  render(cx) {
    const t = theme(), k = cp(t);
    const p = this.me();
    if (!p) return div();
    const name = ((p.program?.agent || p.program?.shell) && p.program.name) || p.title || p.program?.name || "shell";
    const pic = icon(p.program, 14, k["text-muted"]);
    const st = p.status;
    const pane = p.pane;
    const bottom = paneFrame(layout())?.header?.position === "bottom";
    const tone = st === "working" ? "status-success" : st === "blocked" ? "status-danger" : st === "done" ? "status-warning" : "accent-dim";
    return h_flex()
      .id(`pane-head-${pane}`)
      .size_full()
      .px(10)
      .gap(8)
      .items_center()
      .bg(p.focused ? k["bg-tint"] : k["bg-base"])
      .when(bottom, el => el.border_t(1))
      .when(!bottom, el => el.border_b(1))
      .border_color(k["accent-dim"])
      .on_hover((hovered, cx) => { this.hovered = hovered; cx.notify(); })
      .on_click(() => run("pane.focus", { pane }))
      .child(lamp(k[tone], { glow: st === "working" || st === "blocked" || st === "done" }))
      .when(Boolean(pic), (el) => el.child(pic))
      .child(div().flex_none().truncate().max_w(260).font_family(FONTS.hud).font_weight(700).text_size(12).text_color(k["accent-primary"]).child(up(name)))
      .when(st === "blocked", el => el.child(badge(t, "Needs you", "status-danger", { solid: true })))
      .child(div().flex_1())
      .when(!this.hovered, el => el.child(div().flex_none().truncate().max_w(420).font_family(FONTS.hud).font_weight(600).text_size(10).text_color(k["text-muted"]).child(up(folder(p.cwd)))))
      .when(this.hovered, el => el
        .child(this.button(t, `ph-r-${pane}`, "split-right", "pane.split", { direction: "right", pane }))
        .child(this.button(t, `ph-d-${pane}`, "split-down", "pane.split", { direction: "down", pane }))
        .child(this.button(t, `ph-z-${pane}`, p.zoomed ? "unzoom" : "zoom", "pane.zoom", { pane }))
        .child(this.button(t, `ph-x-${pane}`, "close", "pane.close", { pane })));
  }
}
