---
title: 'Old Router Dropping Your SSH Session? Disable the Monitor Bar per Bookmark'
description: The monitor bar samples server stats with SSH exec requests, and some old routers and embedded devices do not support exec — the probe can break the connection outright. A new per-bookmark advanced option, disable monitor bar, opts those devices out while the bar stays on everywhere else.
date: 2026-12-04
tags: [ssh, monitor, bookmark, router, compatibility, tips]
---

You add a bookmark for the router in the rack, connect, and the session dies a few seconds later. Reconnect, same thing. The credentials are right, the shell works fine from another client, and the box on the other end is not going anywhere. What changed is that electerm is asking the device a question it cannot answer.

## Why a monitoring probe can kill a session

The [monitor bar and info panel](/blogs/monitor-bar-and-info-panel/) do not install an agent and do not type into your shell. Every probe — CPU, memory, uptime, disks, network — is a separate **exec request** on the SSH connection you already have open. On a normal Linux server this is invisible and cheap.

Old network gear is a different story. Many older routers, switches and embedded devices ship an SSH implementation that only really supports an interactive shell. The exec channel is unimplemented, half-implemented, or buggy — and on some of them a single exec request does not just fail, it **breaks the connection**. With the monitor bar enabled globally, electerm sends its first probe seconds after you connect, and the session drops before you have typed anything.

The bar itself is opt-in, but the setting is global: turning it off to save one router turns it off for every server you actually want to watch.

## The fix: one switch, one bookmark

Since **v6.0.6**, SSH bookmarks have a new advanced option: **disable monitor bar**. Edit the bookmark, open the **Advanced** tab, and flip the switch in the SSH settings section. It ships **off**, so nothing changes for existing bookmarks.

The choice is stored on the bookmark itself, so it applies every time you connect from it — and it travels with the bookmark when you export or sync your data.

## What it turns off

With the option on, that bookmark's sessions send **no monitoring exec commands at all**:

| Surface | Normal bookmark | With disable monitor bar on |
| --- | --- | --- |
| Monitor bar | shows when the global setting is on | never shows, even with the global setting on |
| Info panel — remote metrics | CPU, memory, disks, network, processes, users | hidden, along with the section filter |
| Info panel — session basics | session ID, terminal log settings | still there |
| Custom watchers | run on their configured intervals | do not run |

The global **Settings → Terminal → monitor bar** setting is untouched. Your Linux servers keep their sparklines and popovers; only the device that cannot handle exec is opted out.

## One honest caveat: SFTP is separate

This switch disables the monitor and the watchers — it does not turn the connection into a shell-only channel. SFTP uses its own exec requests (for example, to resolve file ownership), independent of the monitor. If your device breaks on *any* exec request, turn off **SFTP** for the same bookmark too; the switch sits right above this one in the Advanced tab.

## Two minutes to try

1. Edit the bookmark for the device that keeps dropping.
2. **Advanced** tab → turn on **disable monitor bar** (and **SFTP** off if the device cannot handle exec at all).
3. Save and connect. The session stays up, and no probe ever reaches the device.

Leave the global monitor bar on. The rack router and the build server can finally coexist in the same bookmark list.

More on how the monitoring works — what runs on the server, at what intervals, and what each item costs — is in [Monitor Bar and Info Panel](/blogs/monitor-bar-and-info-panel/).