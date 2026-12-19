---
title: 'Choose Where the Terminal Goes in Split View'
description: Put the terminal above, below, or beside SFTP in electerm. Learn where to find the new layout controls, hide local files, and adjust the split for your next session.
date: 2026-12-19
tags: [split view, terminal, sftp, ssh, layout]
bannerScript: banner.js
---

You’re watching `tail -f app.log` while browsing the server’s log directory in SFTP. With the two panes side by side, each log entry wraps across three lines. Moving the terminal below the file list gives it the full width of the tab.

Here’s a preview of the new layout controls in electerm. You can move the terminal while `tail` keeps running.

## Move the terminal below SFTP

1. Open an SSH session with SFTP enabled. Click the **split view** icon (two rectangles) in the session toolbar.
2. Click the **⋮** button in the same toolbar to open **Settings**. The **Terminal · Layout** controls appear at the top of the menu when split view is on.
3. Click the last layout icon, the one with the **bottom half filled in**. The filled half always represents the terminal. From left to right, the four icons put it on the **left**, **right**, **top**, or **bottom**.

Drag the divider up until you can see enough log entries. If you’d like electerm to choose the layout as you resize the window, select **Auto**. Wide tabs put the panes side by side, and taller tabs stack them.

## Give remote files more room

If you only need the server’s files, check **Hide local files** in the same menu. The remote file list now fills the SFTP pane. Uncheck it when you need to browse your computer for a file to upload.

electerm remembers the terminal position, divider size, and whether you hid local files for new sessions. Other open tabs keep their own layouts.

To start new sessions with both panes visible, turn on **Show terminal and SFTP in split view** under **Settings → Terminal**. The [split view guide](/blogs/terminal-sftp-split-view/) covers that setting and the toolbar toggle.
