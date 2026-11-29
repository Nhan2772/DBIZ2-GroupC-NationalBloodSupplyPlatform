# Figma scripts for NBSP wireframes

Scripts that draw or finish NBSP wireframes as editable layers in Figma, straight from the screen
specs. Use them when the Figma MCP limit of the team's Starter plan is reached.

| Script | Figma file | What it does |
|---|---|---|
| [`s-f02-02-finish.scripter.js`](s-f02-02-finish.scripter.js) | [S-F02-02 Tổng quan tồn kho](https://www.figma.com/design/N6HhnBVAxExLAYNgn8tQML?node-id=7-2) | The 16 frames are already drawn (29/11/2026). Names each frame as its PNG file (`s-f02-02-default`, `s-f02-02-default-numbered`, …), adds PNG 1x export settings, moves the frames out of the section and deletes the section, so only the screens stay on the canvas. |
| [`s-f02-03-wireframes.scripter.js`](s-f02-03-wireframes.scripter.js) | [S-F02-03 Đơn vị máu gần hết hạn](https://www.figma.com/design/YV3wwLWVScG8wc0t8BTpmv) | Draws the 6 state frames and their numbered versions directly on the canvas (no section, no labels), named as their PNG files, with PNG 1x export settings. Running it again replaces them. |

## How to run

1. Open the Figma file (an editor seat is needed to change it).
2. Menu **Plugins → Find more plugins**, install **Scripter** (by Rasmus Andersson) once.
3. Open Scripter, paste the whole script, press **Run**. The result list is printed at the bottom.
4. Select all screen frames on the page, then in the right panel **Export → Export N layers**. Each
   frame is saved as `<frame name>.png` at 1x.
5. Upload the PNGs into the screen's `img/` folder on GitHub, replacing the old files.

## Rules the scripts follow

- Frame 1440 px wide, height grows with content (minimum 1024 px), Inter font, colours from the
  proposed tokens of UI Conventions §6.
- Every element of the spec's element inventory is a layer named `#<number> <element>`. The
  numbered copy places a blue badge to the left of each such layer (inside the top-right corner for
  the sidebar and the two cards), so badges never cover text and the numbers always match §3.
- Display values are synthetic; no threshold value is drawn.
