---
title: 'Five new widgets for your electerm terminal colors'
description: Compare the same git diff across five terminal widgets. Switch from light to dark on a schedule, warm up a dark theme at night, make the cursor stand out, or change just the 16 ANSI colors.
date: 2026-12-19
tags: [widgets, terminal, themes, ANSI]
bannerScript: banner.js
---

Take a look at the `git diff` above. What would you change first? The bright background after dark, a cursor that blends into the text, or the shades of red and green on the two changed lines? Use the buttons above to compare the same edit in different colors.

These five new electerm widgets work across all terminal panes, including sessions you already have open. Your tabs, sidebar and saved themes stay as they are.

## How should the colors change after dark?

**[Auto Day/Night Theme](https://github.com/electerm/electerm-widget-auto-day-night-theme)** switches to a light palette at **07:00** and a dark one at **19:00** on your local clock. You can change both hours. If you work nights and prefer a light background on shift, set **Day starts at** to `22` and **Night starts at** to `6`. The light palette will stay on from 10 pm until 6 am the next morning.

**[Dynamic Time Theme](https://github.com/electerm/electerm-widget-dynamic-time-theme)** keeps the background dark all day. By default, it shifts from a cool blue-gray at 1 pm to a warm, deep brown at 1 am. The widget recalculates the colors every minute using local time. Set **Brightest hour** to match your schedule, or choose **Subtle** under **Variation** for a smaller shift.

## A bolder cursor or a softer background?

**[High Contrast Theme](https://github.com/electerm/electerm-widget-high-contrast-theme)** pairs white text on black with a bright yellow cursor. Switch to black text on white and the cursor turns deep blue. The selection and all 16 ANSI colors change with the background. If you're giving a terminal demo on a projector, try both and see which cursor you can spot from the back row.

**[Eye Care Mode](https://github.com/electerm/electerm-widget-eye-care-mode)** offers three fixed palettes. The default, **Warm dark**, puts sand-colored text on deep brown. If you like a light background but find pure white too bright, try **Cream paper** or **Sage green**. The colors stay the same all day, and the widget leaves your screen brightness alone.

## Make additions and deletions easier to spot

Already found an [online theme](/blogs/online-themes/) you like? **[Terminal ANSI Palette Enhancer](https://github.com/electerm/electerm-widget-terminal-ansi-palette)** keeps the background, default text, cursor and selection intact. It replaces the eight standard ANSI colors and their eight bright counterparts.

Run this in Bash or Zsh to reproduce the two changed lines from the preview, even outside a Git repository.

```sh
printf '\033[31m-port = 3000\033[0m\n\033[32m+port = 8080\033[0m\n'
```

Compare the default **Vivid** palette with **Muted**. Both adapt to light and dark backgrounds automatically. If a program's colors stay the same, it may be using explicit RGB values or color indexes 16 through 255.

## Try one in your terminal

1. In [electerm v6.6.6](https://github.com/electerm/electerm/releases/tag/v6.6.6) or later, open **Settings → Widgets → Online**.
2. Search for `theme` to find Auto Day/Night, High Contrast and Dynamic Time. Search for `eye care` or `ANSI` for the other two. Check the source, click **Install** and confirm. You'll see the new colors in your open terminal.
3. To change a setting, stop the widget under **Running instances**, select it in the **Widgets** list, adjust the options and start it again. Stopping it immediately restores the previous colors. To keep it off the next time you open electerm, disable auto-run before stopping it.

The first four widgets each set a full terminal palette, so pick one at a time. You can layer the ANSI enhancer on top. For example, start **Auto Day/Night Theme** first, then **Terminal ANSI Palette Enhancer**. When the background turns dark in the evening, the red and green lines will switch to shades suited to the darker background.
