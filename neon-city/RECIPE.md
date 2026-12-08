# Neon City

A dark HUD layout in red and cyan, after the community Figma file "Cyberpunk Game UI Kit". Panels float as translucent ink cards with one cut corner over a neon-city skyline image. Labels are uppercase in Rajdhani, numbers in Share Tech Mono, and agent states show as small glowing square lamps.

![Neon City](preview.png)

## What you see

- **Window:** 10px padding and 10px gaps between every region, so the background image (`~/backgrounds/neon-city.jpg`, `fit: cover`, given as an absolute path — Herdr doesn't expand `~` or relative paths) shows around and through each card. No system title bar; the traffic lights sit at 22,26.
- **Sidebar (left, 268px):**
  - Brand block (46px): Herdr's workspace-chrome on the `chrome` fill (`#2a121480`) with a 1px `#8e2a26` border.
  - Spaces: a card with a cut bottom-right corner (14px), a dim red hairline and a red `SPACES` title. Each space is a row with its colored initial.
  - Agents: a card captioned `LINK 00 // HERDR` in cyan (`#5ef6ff`, 8px) over a red `AGENTS` title. Agents are grouped under badges (PINNED, WORKING, BLOCKED, DONE, IDLE) followed by a two-digit count. Each agent is a 30px journal row: hairline box with an 8px cut corner, program icon, name, age, status lamp.
  - Footer (69px): workspace-chrome's footer (Settings, Add machine) on the `chrome` fill.
- **Work column:**
  - Tabs (42px): the same kit card as the sidebar (cp-tokens `card()`: `e6` red fill, hairline border, cut corner), with 14px side padding. Uppercase tab names in Rajdhani; the active tab is red with a 2px red underline, the rest are body text (`#b0c8c9`). FILES and CHANGES buttons on the right are beveled outline buttons.
  - Panes: square frames on `#0a0b1480` with a 1px `#00f0ff55` border; the focused pane gets a 2px red border. Terminal text shows the background through it (opacity 0.55, padding 14x12).
  - Pane header (30px): a status lamp, the program name in uppercase red, a "Needs you" badge when blocked, and the folder in uppercase grey on the right. Split, zoom and close buttons replace the folder on hover.
  - Side panel (368px, hidden until opened): a red card on `#2a121480` with the files tree and search in the kit look, or Herdr's changes mod.
  - Status bar (28px): workspace-status on the `chrome` fill.
- **Notifications:** a 340x76 card with the cut corner, a 2px tone bar on the left, a cyan `SYS // NOTIFY` caption, a solid level badge (NOTICE, DONE, WARNING, ALERT), the title in the tone and the body in body text.
- **Command palette** (`cmd-shift-p` or `ctrl-f`): a red-bordered popup with a `COMMAND` label; the selected row is solid red with ink text.
- **Colors:** ink `#0e0e17`, red `#f75049`, light red `#ff8a84`, dim red `#8e2a26`, cyan `#5ef6ff`, green `#1ded83`, yellow `#fbc706`, grey `#747474`, body `#b0c8c9`.

## How it behaves

- **Agent states:** working is a green (`#1ded83`) glowing lamp and a solid green WORKING badge; blocked is red (`#f75049`) with a "Needs you" badge in the pane header; done is yellow (`#fbc706`); idle is a grey lamp without glow.
- **Status emoji:** a colored circle emoji at the start of a tab or agent name (green, orange, red, blue, purple) shows as a square lamp in that color instead.
- **Hover:** cards lift to a brighter fill with the border in full red; journal rows light their hairline; buttons fill with translucent red.
- **Focus:** the focused agent row gets a 2px cyan bar on its left edge.
- **Other themes:** pick a theme from the theme menu that doesn't use the ink background `#0e0e17` and the mods drop the kit look: rounded rows, normal case, round dots, Herdr's fonts.

## Built from

- **Layout:** `layouts/neon-city.json`, cloned from Herdr's main layout (0.1.15).
  - The tree: row `root` > column `sidebar` (brand, column `sidebar-lists` with spaces and agents, sidebar-footer) and column `work` (tabs, row `work-body` with `main` and the hidden `panel` stack of files and changes, status).
  - Carded blocks are transparent with no border (`#00000000`), so the mods draw their own frames.
  - Root look: `"theme": "ink"` with `colors` overriding every theme color, including `background`, `selection`, `cursor` and `ansi0` to `ansi15`. `chrome` (the sidebars' and bars' fill, which the mods paint as their root background) is a translucent red `#2a121480`; surface and canvas are fully transparent (`#...00`).
  - Also on the root: `background` as an image (`/Users/<you>/backgrounds/neon-city.jpg`, `fit: cover` — absolute path only), `terminal_opacity` 0.55, `"toast": "neon-toast"`, and the pane frame's header mod is `neon-pane`. The brand, footer, side panel and status cards paint `#2a121480` instead of the opaque `selected` fill, so the image shows through them.
- **Mods:** neon-spaces, neon-agents, neon-tabs, neon-pane, neon-toast, neon-palette and neon-files are clones of Herdr's spaces, agents, tabs, pane, toast, palette and files mods (0.1.15) with the kit look.
  - Each one carries the same `cp-tokens.js`: the kit palette, a type scale, and helpers for the card frame, cut-corner boxes, journal rows, badges, lamps and beveled buttons.
  - Each one renders its body inside cp-tokens `card()` and must not paint `bg(t.chrome)` on that body: the card already draws the fill, and a second layer on top makes the card darker than the others. The shipped `workspace-chrome` and `workspace-status` mods do paint `t.chrome`, so the theme's `chrome` is the translucent red `#2a121480` to keep those bars in the same family.
  - `isCyber(theme())` checks for the ink background and switches the helpers to plain shapes under other themes.
- **Shipped mods it uses:** workspace-chrome (brand and footer), workspace-status, changes, and their icons.
- **Fonts:** Rajdhani, Share Tech and Share Tech Mono (SIL OFL 1.1) in `mods/neon-pane/fonts/`, with their license files.
- **Keys:** `keys.json` binds `cmd-shift-p` and `ctrl-f` to `mod.open:neon-palette` in a `layout:neon-city` section.
- **Programs it runs:** the same as the stock mods it clones.
  - neon-spaces runs `hc machine ls` and other `hc` machine commands, and `git rev-parse`, `git symbolic-ref` and `git rev-list` for each space's branch.
  - neon-files runs `git`, `sh` with `find`, and `fzf` when present (PowerShell on Windows), and reads the files you open in the focused folder.
  - None of the mods reach the network.

## Watch out

- GPUI has no colored shadows, so each glow is two faint square halos around a solid core, and a hover changes the fill only.
- Herdr's borders paint over children, so a cut corner can't come from a border. The frame is three fill pieces, four edges that stop short of the cut, and a diagonal path.
- A color with alpha must not get more alpha appended. The lamps trim colors to `#rrggbb` before adding their halos.
- `"transparent"` isn't a valid color; use `#00000000`.
- The pane frame, toast and palette are drawn by the mods with `frame: "none"`. Herdr's own frame would add rounded corners.
- The scrollbar thumb takes the panel `foreground` color; its width and shape can't be styled.
- Panels and cards follow the window size; the sidebar is fixed at 268px and isn't resizable.

## Done when

- `herdr-app check` passes for each of the seven mods, and `layout.switch {name: "neon-city"}` shows no errors.
- The gradient shows around every card and behind the terminal text.
- An agent that starts working shows a green lamp in its row and in its pane header; a blocked one shows the red "Needs you" badge.
- A notification appears as the cut-corner card with the `SYS // NOTIFY` caption.
- `cmd-shift-p` opens the red palette with the `COMMAND` label, and the selected row is solid red.
- Picking a theme such as graphite from the theme menu turns the mods plain (rounded rows, normal case).
