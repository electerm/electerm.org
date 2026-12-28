---
title: 'Share and Control a Desktop on Your LAN with Electerm Remote'
description: Use Electerm Remote to help a teammate on the same network. Connect with a temporary link, control their desktop in a tab, and stop access when you’re done.
date: 2026-12-28
tags: [Electerm Remote, remote desktop, LAN, Quick Connect]
bannerScript: banner.js
---

A teammate’s SSH bookmark keeps timing out. With **Electerm Remote**, you can open their desktop in a tab on your laptop, check the port together and try the connection again while they watch.

The feature is new in [Electerm v7.0.6](https://github.com/electerm/electerm/releases/tag/v7.0.6). Both computers need the desktop app and a trusted local network. Your teammate’s computer (the **host**) and your laptop (the **viewer**) connect directly, so there’s no RDP or VNC server to set up.

## Share the desktop with a temporary link

**The link contains the host’s address and temporary password.** Anyone who can reach the host with that password can see the entire primary display and control the mouse and keyboard without another approval prompt. Close private windows first and send the link only to someone you trust.

1. **On the host**, unlock the desktop and click the monitor icon in Electerm’s left sidebar, or open **Settings → Electerm Remote**.
2. Keep the default **Temporary password**. Under **LAN**, choose the private IPv4 address the viewer can reach. Click **Start sharing**.
3. When the status reads **Waiting for connection**, click the copy icon beside **Quick Connect**. Send the link privately to the viewer.
4. **On the viewer**, click the lightning bolt in Electerm’s sidebar, paste the link into **Quick Connect** and press Enter. Click inside the shared desktop to send keystrokes.

One viewer can connect at a time. Open the SSH bookmark on the shared desktop and check the port. If the server listens on `2222` and the bookmark still says `22`, your teammate can watch you correct it and retry the connection.

## What happens when you disconnect?

Try **Disconnect** in the demo above. The viewer loses the picture, but the host goes back to **Waiting for connection**. You can reconnect with the same link until the temporary password changes.

The temporary password refreshes every 30 minutes. Your teammate can also click the refresh icon beside **Temporary password** to invalidate the link sooner. An active session continues even after the link expires.

When you’re done, ask your teammate to click **Stop sharing** on the host. This ends the session and stops new connections. If you’ve already disconnected, the button reads **Stop listening**. Check that the host status returns to **Ready**.

## Save a computer you use often

Suppose you connect to your lab PC every day. You can reuse its address even as the password changes. Try this in **Quick Connect**, substituting the IP and port shown on the host, then enter the current password when prompted.

```text
electerm-remote://192.168.1.10:7443
```

To save the address, create an **Electerm Remote** bookmark on your laptop. Enter the PC’s IP and port (default `7443`), leave the password blank and choose **Save and connect**. Electerm will ask for the current password each time.

For automatic sign-in, stop listening on the host, set a unique **Static password** (12–256 characters) and click **Save password**. Choose **Static password + Temporary password** if you also want to send occasional invitations. Start sharing again and save the static password in the viewer’s bookmark.

The host still needs to be unlocked and listening. On your own PC, you can enable **Start listening when Electerm opens**. It’s off by default.

## If the desktop doesn’t appear

- **Check the network.** Guest Wi-Fi may block connections between devices. Electerm uses TCP port `7443` by default to set up the connection and direct WebRTC traffic, including dynamic UDP ports, for the screen and input. There’s no relay.
- **On a Mac host**, allow Electerm under **System Settings → Privacy & Security** in both **Accessibility** and [Screen & System Audio Recording](https://support.apple.com/guide/mac-help/mchld6aa7d23/mac). Restart Electerm if prompted.
- **On a Linux host**, use an X11 session with the XTest library (`libxtst6` on Ubuntu). Some Linux builds support viewing only.
- **On a Windows host**, if you can see a window but can’t control it, check whether the user running Electerm has permission to interact with that app.

The session carries screen video, mouse and keyboard input. Audio, clipboard sync and file transfer aren’t included. See the [Electerm Remote guide](https://github.com/electerm/electerm/blob/v7.0.6/src/docs/electerm-remote.md) for supported systems and keyboard layouts.
