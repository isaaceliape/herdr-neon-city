// Notifications in the kit look. Cloned from Herdr's toast mod (0.1.15); the neon-city layout picks it
// with "toast": "neon-toast". A hairline card with the cut corner, a tone bar on the left, a cyan
// caption with the level badge, the title in the tone and the body in body text. Click runs the
// notification's action and dismisses it.

import { View, div, image } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { props, closeOverlay, run, theme } from "herdr";
import { cp, cutBox, badge, FONTS, R, up, A } from "../shared/cp-tokens.ts";

const TONE = { error: "status-danger", warning: "status-warning", success: "status-success", info: "accent-primary" };
const LABEL = { error: "Alert", warning: "Warning", success: "Done", info: "Notice" };

export default class Toast extends View {
  copied: any;
  hovered: any;

  render(cx) {
    const t = theme(), k = cp(t);
    const p = props() ?? {};
    const tone = TONE[p.level] ?? "accent-primary";
    const c = k[tone];
    const login = /^([a-z0-9][a-z0-9_.-]{0,31}) needs login; run hc machine login \1$/.exec(p.body ?? "");
    const command = login ? `hc machine login ${login[1]}` : null;
    return h_flex()
      .id("toast")
      .relative()
      .size_full()
      .pl(16)
      .pr(14)
      .gap(12)
      .items_center()
      .cursor_pointer()
      .on_hover((on, cx) => { this.hovered = on; cx.notify(); })
      .on_click(() => {
        if (p.action?.name) run(p.action.name, p.action.args ?? {});
        closeOverlay(p.overlay);
      })
      .children(cutBox(this.hovered ? k["text-highlight"] : k["bg-base"], this.hovered ? null : k["cyan-a60"], 10))
      .child(div().absolute().left(10).top(10).bottom(10).w(10).flex_none()
        .child(div().absolute().top(0).left(0).size(8).bg(this.hovered ? k["text-on-accent"] : k["text-highlight"])))
      .when(Boolean(p.icon), (el) => el.child(image(p.icon).w(18).h(18).flex_none()))
      .child(div().flex_none().text_size(13).text_color(this.hovered ? k["text-on-accent"] : k["text-highlight"]).child("\u2709"))
      .child(
        v_flex()
          .flex_1()
          .min_w(0)
          .gap(2)
          .child(h_flex().gap(6).items_center()
            .child(div().font_family(FONTS.data).text_size(10).text_color(this.hovered ? k["text-on-accent"] : k["text-highlight"]).child("01"))
            .child(badge(t, LABEL[p.level] ?? "Notice", tone, { solid: true })))
          .child(div().truncate().font_family(FONTS.hud).font_weight(700).text_size(13).text_color(this.hovered ? k["text-on-accent"] : k["text-highlight"])
            .child(up(login ? `${login[1]} needs a login: run` : p.title ?? "")))
          .when(!login && Boolean(p.body), (el) => el.child(div().truncate().text_size(11).text_color(this.hovered ? A(k["text-on-accent"], "b3") : k["text-body"]).child(p.body ?? "")))
          .when(Boolean(login), (el) => el.child(h_flex().gap(8).items_center()
            .child(div().flex_1().min_w(0).truncate().tooltip(command).text_size(11).text_color(this.hovered ? A(k["text-on-accent"], "b3") : k["text-body"]).child(command))
            .child(div().id("toast-login-copy").flex_none().px(6).py(2).rounded(R()).border_1().border_color(c)
              .font_family(FONTS.hud).font_weight(700).text_size(10).text_color(c).cursor_pointer().hover(s => s.bg(k["bg-accent-hover"]))
              .on_click((_e, cx) => { cx.stop_propagation(); cx.write_to_clipboard(command); this.copied = true; cx.notify(); })
              .child(up(this.copied ? "Copied" : "Copy"))))),
      );
  }
}
