---
title: Electerm now prefers hybrid post-quantum SSH key exchange
description: Electerm 6.5.8 automatically negotiates a hybrid key exchange with compatible SSH servers. See which algorithms it prefers and how this affects your bookmarks.
date: 2026-12-12
tags: [ssh, security, post-quantum]
---

With Electerm 6.5.8, open a new SSH connection using the default settings and Electerm will prefer a hybrid post-quantum key exchange whenever the server offers a compatible one. You can keep using your existing SSH login key or password. [Electerm 6.5.8 release notes](https://github.com/electerm/electerm/releases/tag/v6.5.8)

## Why combine two methods?

Before you type a command or transfer a file over SFTP, the SSH client and server agree on a shared secret from which they derive the session’s encryption keys. Someone could record that encrypted traffic today and keep it in the hope that a future quantum computer can recover the secret.

A hybrid exchange combines a classical method called X25519 with a post-quantum method. Even if a future attacker could break X25519, they would still need to break the post-quantum component to recover the session keys from the recording.

## What happens when you connect?

With the default settings, Electerm offers the hybrid algorithms available in its SSH runtime in this order:

1. `mlkem768x25519-sha256` combines ML-KEM-768 with X25519.
2. `sntrup761x25519-sha512` combines Streamlined NTRU Prime with X25519.
3. `sntrup761x25519-sha512@openssh.com` is the earlier OpenSSH name for the same NTRU Prime exchange.

For example, if a server offers both `curve25519-sha256` and `mlkem768x25519-sha256`, Electerm selects the hybrid ML-KEM exchange when available. An older server that offers only classical methods can still connect using the first algorithm on Electerm’s list that both sides support.

If you previously set a custom key exchange list for a bookmark, that list controls what Electerm offers. To use the new defaults, edit the bookmark, open **Advanced → Key exchange (KEX)**, click **Reset**, save the bookmark, and reconnect. [Guide to SSH algorithm preferences](/blogs/ssh-algorithm-preferences/)
