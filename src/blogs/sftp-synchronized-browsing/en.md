---
title: 'Synchronized Browsing in Electerm SFTP: Open Matching Folders in Both Panes'
description: Electerm's SFTP file manager can link the Local and Remote panes. Turn on synchronized browsing and one double-click opens the same-named folder on both sides — and Up moves both back. How it works, what it does not sync, and what the warning means.
date: 2026-12-28
tags: [sftp, file-manager, productivity, tips]
videos: [electerm-sftp-path-sync-with-terminal, electerm-terminal-and-sftp-split-view, electerm-sftp-transfer-files-and-folders]
bannerScript: banner.js
---

Your project folder on the laptop and its copy on the server have the same subfolders: `src`, `public`, `assets`. In the SFTP file manager you click into `src` on the left, then click into `src` on the right. Then `assets` twice. Every folder, twice.

**Synchronized browsing** in the SFTP file manager removes the second click. New in [Electerm v7.0.6](https://github.com/electerm/electerm/releases/tag/v7.0.6), it links the Local and Remote panes so that opening a folder in one pane opens the same-named folder in the other. The two panes do not need to start at the same path — they only need matching folder names as you go down. Watch the banner above: turn the link on, open `src` on the left, open `assets` on the right, press Up once — both panes move together each time.

## Turn it on

1. Open a session with the SFTP file manager showing both **Local** and **Remote** panes, and wait until both file lists have loaded.
2. In the Local pane, go to the local folder you want to pair. In the Remote pane, go to the folder that corresponds to it. The two paths can be completely different, for example `~/code/my-app` on the left and `/var/www/my-app` on the right.
3. Click the small link button on the divider between the two panes — in the header row, just above the two path bars. Hover it to see the tooltip **Synchronized browsing**.
   - Off: grey broken-link icon.
   - On: link icon highlighted in the primary colour.
4. Double-click a folder on either side (or select it and press Enter). Both panes enter the folder with the same name. Use the parent row (`..`) or the up-arrow button to move both panes back up one level.

The switch is off by default. It applies to that file-manager view for the current session, and turns itself off when the session reconnects.

## What moves together — and what does not

| You do this | With synchronized browsing on |
| --- | --- |
| Double-click a folder (or press Enter) | Both panes enter the same-named folder |
| Go to parent (`..` row or up-arrow button) | Both panes go up one level |
| Type a path in the address bar and press Enter | Only that pane moves |
| Click Home, a history entry, or reload | Only that pane moves |
| Transfer, rename, or delete files | Unchanged — still one side at a time |

Only folder navigation is linked. Typing `/var/www/app/logs` into the Remote address bar, clicking Home, or refreshing a pane affects that pane alone. The link stays on, so the next folder you open from either side pairs from wherever the two panes are now.

## When a folder is missing on one side

Both panes move together, or neither does. Electerm reads the target folder on both sides before either pane changes. If the other side has no folder with that name, or has a file there instead, a warning appears naming the side and path that failed, and both panes stay where they were.

For example, the Local pane has a `local-only` folder and the Remote pane does not. With the link on, double-clicking `local-only` shows a warning like `Remote /var/www/app/local-only` and neither pane enters it. Going up follows the same rule: if either side is already at its root and cannot go up, the warning appears and neither pane moves.

## Why use it

- **Deploy from matching folders.** Pair your local project root with the remote app root. Enter `dist` or `assets` on either side and the other side is already in the matching folder, ready for a drag-and-drop upload or download.
- **Compare two config trees.** Pair a local backup of `/etc/nginx` with the server's `/etc/nginx`; open `sites-enabled` on either side and compare the two file lists.
- **Browse two copies of the same project.** A local repo and a remote test copy share a layout — click through `src/components` once instead of twice.

Synchronized browsing only moves folder locations. Transfers work as before: select files in one pane and send them to the other.

## Good to know

- **Button greyed out?** One pane is still loading, or has no path yet. Wait for both lists to finish, then click it.
- **No link button?** It only appears when both Local and Remote panes are visible. With the Local pane hidden, or on a local or serial tab with no remote side, there is nothing to pair.
- **Warning instead of navigation?** The folder exists on one side only, or the name is a file on the other side. Neither pane moved. Create the matching folder on the other side, or turn the link off for that jump.
- **Different from the paperclip?** The paperclip toggle in the session bar links the terminal's working directory with the SFTP pane ([SFTP Path Follow Terminal](/blogs/sftp-path-follow-terminal/)). Synchronized browsing lives inside the SFTP file manager and links the Local pane with the Remote pane. The two toggles are independent.
- **Windows:** the drive list cannot be part of a pair, and folder names Windows would treat as a drive, UNC path, or alias (such as a trailing dot or space) are refused with a warning.
- **Reconnected and it is off?** Expected. The link is per session and starts off again after a reconnect.

## Cheat-sheet

- **Enable:** click the link button on the divider between Local and Remote; highlighted means on.
- **Move together:** open a folder on either side, or go up with `..` / the up-arrow button.
- **Not linked:** typed paths, Home, history, refresh, transfers.
- **On failure:** warning notification, neither pane moves.
- **Default:** off, per session, and off again after reconnect.

Next: [SFTP Path Follow Terminal](/blogs/sftp-path-follow-terminal/) to link the terminal's directory with the SFTP pane, or [Terminal + SFTP Split View](/blogs/terminal-sftp-split-view/) to keep the terminal and file manager visible together.
