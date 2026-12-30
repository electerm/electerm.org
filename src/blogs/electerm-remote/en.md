---
title: 'Share a Desktop over a LAN or the Internet with Electerm Remote'
description: Control a teammate’s desktop in an Electerm tab. Learn how to share over the internet with an invitation or connect directly on a LAN.
date: 2026-12-28
tags: [Electerm Remote, remote desktop, LAN, Internet, Quick Connect]
bannerScript: banner.js
---

A teammate’s SSH bookmark keeps timing out. With **Electerm Remote**, you can open their desktop in a tab on your laptop, check the port together and try the connection again while they watch.

Both computers need the Electerm desktop app. Your teammate shares their screen from the **host** and you connect from the **viewer**. Use **LAN** (the default) on a trusted local network, or choose an internet connection when you’re on different networks.

## Share over the internet

1. On the host, open **Settings → Electerm Remote**. Choose **Official** for a session of up to five minutes, or **Custom server** to use [your own server](https://github.com/electerm/electerm-remote-server).
2. Keep **Temporary password** for a one-time invitation. To create a reusable link, set a **Static password**. Click **Start sharing**.
3. Send the link and password separately. On the viewer, paste the link into **Quick Connect**, check the server address and enter the password.
4. Approve the request on the host to start sharing. Every internet connection needs host approval, even with a saved link. Click **Stop sharing** when you’re done.

For repeat visits, save the **Static link** in an **Electerm Remote** bookmark. A one-time invitation works for one connection attempt. If it fails, create a new invitation.

## Share on a LAN with a temporary link

**The link contains the host’s address and temporary password.** Anyone who can reach the host with that password can see the entire primary display and control the mouse and keyboard without another approval prompt. Close private windows first and send the link only to someone you trust.

1. **On the host**, unlock the desktop and click the monitor icon in Electerm’s left sidebar, or open **Settings → Electerm Remote**.
2. Keep the default **Temporary password**. Under **LAN**, choose the private IPv4 address the viewer can reach. Click **Start sharing**.
3. When the status reads **Waiting for connection**, click the copy icon beside **Quick Connect**. Send the link privately to the viewer.
4. **On the viewer**, click the lightning bolt in Electerm’s sidebar, paste the link into **Quick Connect** and press Enter. Click inside the shared desktop to send keystrokes.

One viewer can connect at a time. Open the SSH bookmark on the shared desktop and check the port. If the server listens on `2222` and the bookmark still says `22`, your teammate can watch you correct it and retry the connection.

### What happens when you disconnect on a LAN?

Try **Disconnect** in the demo above. The viewer loses the picture, but the host goes back to **Waiting for connection**. You can reconnect with the same link until the temporary password changes.

The temporary password refreshes every 30 minutes. Your teammate can also click the refresh icon beside **Temporary password** to invalidate the link sooner. An active session continues even after the link expires.

When you’re done, ask your teammate to click **Stop sharing** on the host. This ends the session and stops new connections. If you’ve already disconnected, the button reads **Stop listening**. Check that the host status returns to **Ready**.

### Save a LAN computer you use often

Suppose you connect to your lab PC every day. You can reuse its address even as the password changes. Try this in **Quick Connect**, substituting the IP and port shown on the host, then enter the current password when prompted.

```text
electerm-remote://192.168.1.10:7443
```

To save the address, create an **Electerm Remote** bookmark on your laptop. Enter the PC’s IP and port (default `7443`), leave the password blank and choose **Save and connect**. Electerm will ask for the current password each time.

For automatic sign-in, stop listening on the host, set a unique **Static password** (12–256 characters) and click **Save password**. Choose **Static password + Temporary password** if you also want to send occasional invitations. Start sharing again and save the static password in the viewer’s bookmark.

The host still needs to be unlocked and listening. On your own PC, you can enable **Start listening when Electerm opens**. It’s off by default.

## If the desktop doesn’t appear

- **Over the internet**, check that both apps can reach the server and establish a direct or relayed WebRTC connection. You don’t need to expose port `7443` to the internet.
- **On a LAN**, guest Wi-Fi may block connections between devices. Electerm uses TCP port `7443` by default to set up the connection and direct WebRTC traffic, including dynamic UDP ports, for the screen and input. LAN sessions use no relay.
- **On a Mac host**, allow Electerm under **System Settings → Privacy & Security** in both **Accessibility** and [Screen & System Audio Recording](https://support.apple.com/guide/mac-help/mchld6aa7d23/mac). Restart Electerm if prompted.
- **On a Linux host**, use an X11 session with the XTest library (`libxtst6` on Ubuntu). Some Linux builds support viewing only.
- **On a Windows host**, if you can see a window but can’t control it, check whether the user running Electerm has permission to interact with that app.

The session carries screen video, mouse and keyboard input. Audio, clipboard sync and file transfer aren’t included. See the [Electerm Remote guide](https://github.com/electerm/electerm/blob/master/src/docs/electerm-remote.md) for supported systems and keyboard layouts.
