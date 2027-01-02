---
title: 'Share a Desktop over a LAN or the Internet with Electerm Remote'
description: Control a teammate’s desktop in an Electerm tab. Share over the internet through remote.electerm.org or your own server, or connect directly on a LAN.
date: 2026-12-28
tags: [Electerm Remote, remote desktop, LAN, Internet, Quick Connect, Custom server]
bannerScript: banner.js
---

A teammate’s SSH bookmark keeps timing out. With **Electerm Remote**, you can open their desktop in a tab on your laptop, check the port together and try the connection again while they watch.

Both computers need the Electerm desktop app. Your teammate shares their screen from the **host** and you connect from the **viewer**. Use **LAN** (the default) on a trusted local network, or connect over the internet through **remote.electerm.org** or [your own server](https://github.com/electerm/electerm-remote-server).

## Share over the internet

Both computers need an Electerm version with internet support. A server introduces the two apps; screen video and input then use a direct WebRTC connection when the network allows it, or a relay when it doesn’t.

- **remote.electerm.org** is the free service. A session lasts up to five minutes. Everyone shares ten simultaneous sessions and 100 GB of server traffic per UTC day; direct connections don’t count toward that traffic. Per-IP limits can shorten a session. When a limit is reached, try again after 00:00 UTC or use your own server.
- **Custom server** is [Electerm Remote Server](https://github.com/electerm/electerm-remote-server) on a machine you control. The default Docker Compose setup serves secure WebSockets on TCP port `8443` and handles its own certificate, so you don’t need a domain name or a reverse proxy. You set its session and traffic limits.

### Start sharing

1. On the host, open **Settings → Electerm Remote**. Choose **remote.electerm.org**, or choose **Custom server** and enter the server’s address and port, for example `203.0.113.10:8443`. For a server behind a reverse proxy with a public certificate, enter its hostname instead; the port defaults to `443`.
2. Keep **Temporary password** for a one-time invitation. To create a reusable link, set a **Static password** (12–256 characters) and click **Save password**. Choose **Static password + Temporary password** if you want the reusable link to also accept a temporary password. Click **Start sharing**.
3. On a custom server with a self-signed certificate, Electerm shows a **SHA256** fingerprint. Compare it with the **Server public key fingerprint** printed when the server started, and click **Trust and remember** only if they match. The server stays in **Trusted servers**, and invitations from it carry the fingerprint so the viewer checks it automatically.
4. Send the full link and the password separately to someone you trust. On the viewer, paste the link into **Quick Connect**, check the server address and enter the password. The session starts automatically once Electerm verifies the password; the host doesn’t need to approve it.
5. Click inside the shared desktop to use the mouse and keyboard. On the host, **Settings → Electerm Remote** lists current connections under **Sessions**; click **Disconnect** to drop one viewer and keep listening. Click **Stop sharing** to end the session and stop listening.

An internet link never contains the password. A reusable link looks like `electerm-remote://server:port/host/…`; from a self-signed server it ends with `#sha256=…`. Keep that part when you copy the link, because the viewer uses it to check the server. One-time invitations use `/join/…` and work for one connection attempt; if it fails, create a new invitation.

With a static link, the host resumes listening after a failed login or when the viewer disconnects, and **Stop sharing** takes it offline. A waiting invitation expires after ten minutes by default, and authentication and setup have a 60-second deadline. After a timeout or the session limit, click **Start sharing** again to reuse the same link.

Locking the host doesn’t stop sharing: existing sessions stay connected and new viewers can still connect with a valid password. Use **Stop sharing** or **Stop listening** to end access. If **Start listening when Electerm opens** is on, an internet host starts accepting viewers as soon as Electerm opens.

### Save an internet computer you use often

A static link can be saved. On the viewer, choose **New bookmark** in the session toolbar, or create an **Electerm Remote** bookmark and paste the full static link into its **Host** field. Give it a name and optionally enter the static password; leave the password blank to be asked on each connection. The toolbar never copies the password you used. A one-time invitation cannot be bookmarked.

### If you replace a custom server’s key

If Electerm blocks the connection because the server’s key changed, check with the server operator first. After confirming an intentional replacement, open **Settings → Electerm Remote → Custom server → Trusted servers**, click **Forget** on the old key, then reconnect and verify the new fingerprint. Ask the host for a fresh link and update any bookmarks that contain the old fingerprint.

## Share on a LAN with a temporary link

**The link contains the host’s address and temporary password.** Anyone who can reach the host with that password can see the entire primary display and control the mouse and keyboard. Close private windows first and send the link only to someone you trust.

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

- **Over the internet**, check that both apps can reach the server and establish a direct or relayed WebRTC connection. You don’t need to expose port `7443` to the internet. If a limit notice appears, the daily traffic allowance resets at 00:00 UTC, a session limit means the host can start sharing again, and a full server means try later or use your own. For a custom server, check that its TCP port (for example `8443`) is open from both networks.
- **On a LAN**, guest Wi-Fi may block connections between devices. Electerm uses TCP port `7443` by default to set up the connection and direct WebRTC traffic, including dynamic UDP ports, for the screen and input. LAN sessions use no relay.
- **On a Mac host**, allow Electerm under **System Settings → Privacy & Security** in both **Accessibility** and [Screen & System Audio Recording](https://support.apple.com/guide/mac-help/mchld6aa7d23/mac). Restart Electerm if prompted.
- **On a Linux host**, use an X11 session with the XTest library (`libxtst6` on Ubuntu). Some Linux builds support viewing only.
- **On a Windows host**, if you can see a window but can’t control it, check whether the user running Electerm has permission to interact with that app.

The session carries screen video, mouse and keyboard input. Audio, clipboard sync and file transfer aren’t included. See the [Electerm Remote guide](https://github.com/electerm/electerm/blob/master/src/docs/electerm-remote.md) for supported systems and keyboard layouts.
