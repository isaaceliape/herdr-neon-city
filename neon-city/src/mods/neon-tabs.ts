import { View, div, svg, image } from "gpui-kit";
import { cp, isCyber, control, button as cpButton, iconButton, statusLamp, STATUS_EMOJI, card, cpTheme, FONTS, R, up, cutBox, A } from "../shared/cp-tokens.ts";
import { h_flex, ScrollHandle } from "gpui-base";
import { spaces, panes, run, openOverlay, theme as herdrTheme, themes, window, shared, layout, settings } from "herdr";
// The Herdr theme, flipped while this card is hovered (cp-tokens card()).
const theme = () => cpTheme(herdrTheme());

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

export default class Tabs extends View {
  __panelHover: string | null = null;
  panels: any;
  pending: any;
  pressed: any;
  scroll: any;
  selected: any;
  selectedIndex: any;
  space: any;

  init() {
    this.pressed = null;
    this.scroll = ScrollHandle.new();
    this.panels = JSON.parse(localStorage.getItem("panels") ?? "{}");
  }

  // The side panel is remembered per space: switching shows that space's choice
  // (closed if it never had one), and opening or closing it records it.
  syncPanel(space, panel, body, enabled) {
    if (!space || !panel) return;
    const now = panel.hidden ? null : body?.active ?? null;
    if (space.id !== this.space) {
      const first = this.space === undefined;
      this.space = space.id; this.pending = null;
      if (!(first && !(space.id in this.panels))) {
        const stored = this.panels[space.id] ?? null, want = enabled.includes(stored) ? stored : null;
        if (want !== now) {
          this.pending = { want, until: Date.now() + 1000 };
          if (want) { run("layout.select", { stack: "panel-body", child: want }); run("layout.show", { id: "panel" }); }
          else run("layout.hide", { id: "panel" });
          return;
        }
      }
    }
    // Until the restore lands (or something else won), the old state isn't a choice.
    if (this.pending) {
      if (this.pending.want !== now && Date.now() < this.pending.until) return;
      this.pending = null;
    }
    if (this.panels[space.id] === now) return;
    this.panels[space.id] = now;
    localStorage.setItem("panels", JSON.stringify(this.panels));
  }

  // Content inside the kit card frame (cp-tokens card()).
  // Floating tabs, as in the reference: no card at all — the bar sits directly on the layout's
  // transparent tabs block with the background image showing behind it.
  render(cx) { return this.body(); }

  body() {
    const t = theme();
    const space = spaces().find(p => p.active);
    const shown = space?.tabs ?? [];
    const active = shown.findIndex(tab => tab.active);
    const selected = shown[active]?.id;
    if (selected !== this.selected || active !== this.selectedIndex) {
      this.selected = selected;
      this.selectedIndex = active;
      if (active >= 0) this.scroll.scroll_to_item(active);
    }
    const stop = (_e, cx) => cx.stop_propagation();
    const button = (id, label, action) => div().id(id).size(26).flex_none().flex().items_center().justify_center().rounded(R()).text_color(t.dim).hover(s => s.bg(t.hover).text_color(t.foreground))
      .on_mouse_down("left", stop).on_click(action).child(label);
    const item = (c, i) => {
      const program = panes().find(p => p.tab === c.id && p.program?.agent)?.program ?? panes().find(p => p.tab === c.id)?.program;
      const full = /^tb\d+$/.test(c.name) ? program?.name ?? "Terminal" : c.name;
      // A status emoji at the start of a tab name becomes a kit status lamp.
      const emoji = Object.keys(STATUS_EMOJI).find((e) => full.startsWith(e));
      const name = emoji ? full.slice(emoji.length).trimStart() : full;
      // The Vendor's section tabs (02 Vendor): a bordered icon box, an uppercase label, and an
      // underline on every tab — the active one yellow with a 3px yellow rule, the rest grey over
      // a dim yellow-700 hairline.
      const k = cp(t);
      const ink = c.active ? k["status-warning"] : k["text-muted"];
      return h_flex().id(`tab-${c.id}`).relative().h(30).px(10).gap(8).flex_none().items_center().cursor_pointer()
        .font_family(FONTS.hud).font_weight(600).text_size(11.5).text_color(ink)
        .when(!c.active, el => el.hover(s => s.text_color(k["yellow-300"])))
        .child(div().absolute().left(0).right(0).bottom(0).h(c.active ? 3 : 1).bg(c.active ? k["status-warning"] : A(k["yellow-700"], "99")))
        // A rename or status dot on this or an earlier tab can push the active one out.
        .when(i <= active, el => el.on_size_change((_size, cx) => { this.scroll.scroll_to_item(active); cx.notify(); }))
        .on_mouse_down("left", (e, cx) => { cx.stop_propagation(); this.pressed = i; if (e.click_count === 2) run("tab.rename", { id: c.id }); })
        .on_mouse_up("left", () => {
          const from = this.pressed; this.pressed = null;
          if (from !== null && from !== i) run("tab.move", { id: shown[from].id, index: space.tabs.findIndex(x => x.id === c.id) + 1 });
          else run("tab.select", { id: c.id });
        })
        .on_mouse_down("right", (_e, cx) => { cx.stop_propagation(); openOverlay({ mod: "menu", kind: "popup", width: 200, props: { tab: "tab", target: { id: c.id, space: space.id } } }); })
        .child(div().size(22).flex_none().flex().items_center().justify_center().border_1()
          .border_color(c.active ? A(k["status-warning"], "cc") : A(k["yellow-700"], "99"))
          .child(Boolean(program?.icon)
            ? (program.tint ? svg(program.icon).size(12).text_color(ink) : image(program.icon).size(12))
            : div().font_family(FONTS.data).text_size(10).text_color(ink).child(name.slice(0, 1).toUpperCase())))
        .when(Boolean(emoji), el => el.child(statusLamp(t, emoji)))
        .child(div().max_w(170).truncate().child(up(c.zoomed ? `${name} Z` : name)))
        .when(c.status === "working", el => el.child(svg("mods/workspace-chrome/spinner.svg").size(12).flex_none().text_color(c.active ? ink : t.working).spin(900)))
        .when(c.status === "blocked" || c.status === "done", el => el.child(div().size(6).rounded(3).bg(t[c.status])))
        .when(c.active, el => el.child(div().id(`close-${c.id}`).text_color(ink).on_mouse_down("left", stop).on_click((_e, cx) => { cx.stop_propagation(); run("tab.close", { id: c.id }); }).child(svg("mods/pane/close.svg").size(12))));
    };
    const root = layout(), sidebar = find(root, "sidebar"), w = window();
    // Old saved rails and a dragged-narrow sidebar can be smaller than the window buttons.
    const lightsPadding = w?.platform === "macos" && w.titlebar === "none" && !w.fullscreen && root?.traffic_lights
      ? Math.max(10, ((root.traffic_lights as any)[0] + 64) / settings().zoom - (sidebar?.hidden ? 0 : (sidebar as any)?.size?.px ?? 0))
      : 10;
    const panel = find(root, "panel"), body = find(root, "panel-body");
    const enabled = shared("workspace.panels") ?? ["files", "changes"];
    this.syncPanel(space, panel, body, enabled);
    const panelButton = (id, label, icon) => {
      const on = panel && !panel.hidden && body?.active === id;
      // The Vendor's buttons in yellow: cut-corner outline while closed, solid yellow with ink
      // text while its panel is open.
      const k = cp(t), y = k["status-warning"];
      const hovered = this.__panelHover === id;
      return h_flex().id(`panel-${id}`).relative().flex_none().h(26).px(12).gap(6).items_center().cursor_pointer()
        .font_family(FONTS.hud).font_weight(600).text_size(11).text_color(on ? k["text-on-accent"] : y)
        .on_hover((hov, cx) => { if (this.__panelHover !== (hov ? id : null)) { this.__panelHover = hov ? id : null; cx.notify(); } })
        .on_mouse_down("left", stop)
        .on_click(() => {
          if (on) run("layout.hide", { id: "panel" });
          else { run("layout.select", { stack: "panel-body", child: id }); run("layout.show", { id: "panel" }); }
        })
        .children(cutBox(on ? A(y, "26") : hovered ? A(y, "14") : "#00000000", on ? y : A(k["yellow-700"], "cc"), 6))
        .child(svg(icon).size(13).flex_none().text_color(on ? k["text-on-accent"] : y))
        .child(up(label));
    };
    return h_flex().size_full().min_w(0).pl(Math.max(lightsPadding, 14)).pr(14).gap(3).items_center()
      .on_mouse_up("left", () => { this.pressed = null; })
      .on_scroll_wheel(e => { if (Math.abs(e.delta.y) >= 1) run(e.delta.y > 0 ? "tab.prev" : "tab.next"); })
      .child(h_flex().id("tab-scroll").flex_1().min_w(0).h_full().items_center().gap(3).overflow_x_scrollbar().track_scroll(this.scroll)
        .on_size_change((_size, cx) => { if (active >= 0) { this.scroll.scroll_to_item(active); cx.notify(); } })
        .children(shown.map(item)))
      .child(iconButton(t, { id: "tab-new", icon: "mods/workspace-chrome/plus.svg", onClick: () => openOverlay({ mod: "new-menu", kind: "popup", width: 250, height: 512 }) }).on_mouse_down("left", stop))
      .when(enabled.includes("files"), el => el.child(panelButton("files", "Files", "mods/files/file.svg")))
      .when(enabled.includes("changes"), el => el.child(panelButton("changes", "Changes", "mods/changes/changes.svg")))
      .when(w?.buttons, el => el.child(button("minimize", w.platform === "windows" ? svg("mods/neon-tabs/win-min.svg").size(16) : "−", () => run("window.minimize")))
        .child(button("maximize", w.platform === "windows" ? svg(`mods/neon-tabs/${w.maximized ? "win-restore" : "win-max"}.svg`).size(16) : "□", () => run("window.maximize")))
        .child(button("close-window", w.platform === "windows" ? svg("mods/neon-tabs/win-close.svg").size(16) : svg("mods/pane/close.svg").size(13), () => run("window.close"))));
  }
}
