---
title: 'Keep Terminal Output After an SSH Reconnect'
description: Set electerm to keep earlier output in the same tab after a manual reload or an automatic SSH reconnect. Adjust the scrollback limit and test it without going offline.
date: 2026-12-22
tags: [SSH, reconnect, terminal, scrollback, session restore]
bannerScript: banner.js
---

You spot a 502 in the logs just as SSH drops. You still need the request ID. **Keep the tab open.** If you can still see the output, you can turn on session restore before you reload.

## Reconnect in the same tab

1. Open **Settings → Terminal → Sessions** in electerm, or search settings for “restore terminal session”.
2. Turn on **Restore terminal session on reload**. This option has been available since [v5.5.6](https://github.com/electerm/electerm/releases/tag/v5.5.6) and is off by default.
3. Return to the disconnected tab and click **Reload**. If the button shows `Enter`, you can also press that key.

Once you’re logged back in, scroll up to copy the request ID from the earlier output. If electerm could detect your previous working directory, it also tries to return you there.

**Do I need auto reconnect?** No. Session restore works with both manual and automatic reconnects. If you want electerm to retry the connection for you, also turn on **Auto reconnect terminal on disconnect** in the same section. Auto reconnect alone won’t preserve the output.

## Try it without going offline

Open a fresh SSH tab for this test. Reloading starts a new connection, so use a tab with no work in progress.

Run `echo req-84f2`. When you see the output, right-click the tab title and choose **Reload**. After the new prompt appears, scroll up and look for `req-84f2` on a line of its own. That’s the original output. electerm didn’t run the command again.

## How much output can I keep?

Under **Settings → Terminal → Sessions**, **Scrollback lines** defaults to **3,000**. If you often read long logs, try setting it to `10000` ahead of time. Raising the limit can’t bring back lines that have already dropped out of the buffer.

- **Need a record after closing the tab?** Opening the bookmark again won’t bring back the output. To keep a copy, enable **Save terminal log to file** under **Settings → Terminal → Session logs** before you start.
- **Want to keep following a live log?** Reconnecting starts a new shell. You can still read the earlier output from `tail -f`, but you’ll need to run it again for new lines. To reattach to a running program after a disconnect, start it in a `tmux` session on the server beforehand.
