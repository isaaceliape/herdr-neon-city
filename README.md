# Neon City for Herdr

A dark HUD layout for the [Herdr](https://herdr.dev) desktop app, in red and cyan, after the community Figma file "Cyberpunk Game UI Kit" (https://www.figma.com/design/msdA2ADB41tmmjJL0GsnFv).

![Neon City](neon-city/preview.png)

The layout lives in `neon-city/`: `layouts/neon-city.json`, seven mods (`mods/neon-*`), a `keys.json` for the command palette, and `RECIPE.md`, the brief an agent can rebuild it from.

## Install

Ask your Herdr agent to add this layout from the repo URL, or copy the files yourself:

```bash
cp neon-city/layouts/neon-city.json ~/.config/herdr-app/layouts/
cp -R neon-city/mods/neon-* ~/.config/herdr-app/mods/
mkdir -p ~/backgrounds && cp neon-city/backgrounds/neon-city.jpg ~/backgrounds/
herdr-app do layout.switch --name neon-city
```

The layout paints `~/backgrounds/neon-city.jpg` (`fit: cover`) behind the cards. The path must be absolute — Herdr doesn't expand `~` or relative paths — so edit the `background.image` value in your installed copy if your home folder differs.

Merge `neon-city/keys.json` into `~/.config/herdr-app/keys.json` for `cmd-shift-p` and `ctrl-f`.

## Credits

- The mods are clones of Herdr's own spaces, agents, tabs, pane, toast, palette and files mods (Apache 2.0).
- Fonts: Rajdhani, Share Tech and Share Tech Mono, SIL Open Font License 1.1 (`neon-city/mods/neon-pane/fonts/OFL-*.txt`).
