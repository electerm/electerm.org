---
title: 'Use a PKCS#11 Smart Card for SSH in electerm'
description: Sign in to an SSH server with a smart card or a YubiKey in PIV mode. Set up the SSH agent, match the key fingerprint and save it in an electerm bookmark.
date: 2026-12-22
tags: [SSH, PKCS#11, smart card, YubiKey, ssh-agent]
bannerScript: banner.js
---

Your team gives you a smart card to log in to `ops@build.example.com`. What do you put in the bookmark's private key field? **Leave it empty.** Starting with [electerm v6.8.6](https://github.com/electerm/electerm/releases/tag/v6.8.6), you can select the card's key from your SSH agent. The private key stays on the card.

## What does PKCS#11 do?

A smart card can store a private key and use it to sign data. Some USB security keys, such as a [YubiKey configured for PIV](https://developers.yubico.com/PIV/Guides/SSH_with_PIV_and_PKCS11.html), work as smart cards too.

**PKCS#11** is a standard interface that lets software ask the card to perform operations like signing. A library called a **provider** implements that interface for your device. Examples include [OpenSC](https://github.com/OpenSC/OpenSC) and Yubico's [YKCS11](https://developers.yubico.com/yubico-piv-tool/YKCS11/).

When you connect, [electerm asks your local SSH agent](https://github.com/electerm/electerm/blob/master/src/docs/ssh-smart-card.md) for a signature. The card signs the login request, and the server checks the signature against the public key authorized for `ops`. The server uses ordinary SSH public key authentication. Only your computer needs the card software.

## Set up the SSH bookmark

Start with a card that already has a key on it. Insert the card into its reader or plug in the USB key.

1. In the electerm desktop app, create an SSH bookmark. Under **Authentication**, enter your host and username. In this example they're `build.example.com` and `ops`.
2. Select **Password** and leave it blank unless the server also requires an SSH password. The PIN unlocks the card locally. **Never put it in the SSH password field.**
3. Turn on **Use SSH agent**. You can leave **SSH agent forwarding** off for this login.

### macOS or Linux with the default OpenSSH agent

Make sure electerm can reach a running OpenSSH agent through the `SSH_AUTH_SOCK` environment variable. Leave **SSH Agent Path** blank and click **Keys / PKCS#11** beside **SSH agent identity**.

If the key is already listed, go straight to checking the fingerprint. Otherwise, load the card into the agent. **Other apps using this agent will also be able to request signatures.**

1. Install a trusted provider for your card and locate its library. Common filenames include `opensc-pkcs11.so` on Linux and `libykcs11.dylib` on macOS.
2. Enter your PIN in **Card PIN**, click **Load provider…** and select that library. The key list will refresh.

### Windows or a custom SSH agent

Load the card in your agent first. Enter the agent's socket or Windows named pipe in **SSH Agent Path**. Open **Keys / PKCS#11** and click **Refresh keys**. The buttons for loading and unloading providers are only available with the default macOS or Linux agent.

## Which key should you pick?

Your agent might list both your personal key and your work card's key. To tell them apart, ask your administrator for the **fingerprint** of the public key authorized for `ops`. If you have a copy of that public key, you can [calculate its fingerprint](https://man.openbsd.org/ssh-keygen#l) locally. Replace `ops-card.pub` with your filename.

```sh
ssh-keygen -lf ops-card.pub
```

Compare the full `SHA256:…` value with the entries in **Keys / PKCS#11**. Select the matching row. You'll see the fingerprint in **SSH agent identity**. You can also paste the OpenSSH public key or its SHA256 fingerprint directly into that field.

**Setting up the server for the first time?** Run [`ssh-add -L`](https://man.openbsd.org/ssh-add#L) in a terminal using the same agent to list its public keys. Have your administrator add just the card's public key line to [`~/.ssh/authorized_keys`](https://man.openbsd.org/sshd#AUTHORIZED_KEYS_FILE_FORMAT) for the remote `ops` account. The fingerprint identifies the key, but the server needs the full public key to verify signatures.

Save the bookmark and connect. If the card requires a touch to approve the signature, touch it when prompted.

## What happens the next time you connect?

The bookmark remembers the selected fingerprint. electerm doesn't save the PIN or automatically reload the provider. If the agent restarts and the key disappears, load the provider again. You can keep the same bookmark.

**Closing electerm leaves the provider loaded.** If you loaded it through electerm, open **Keys / PKCS#11 → Unload provider…** and choose the same library to remove its keys from the shared agent.

## Troubleshooting

- **Can't find SSH agent identity?** If you selected **Profiles**, edit the SSH profile to choose the key there.
- **Empty key list?** Run `ssh-add -l` (lowercase L) to list the fingerprints your terminal's agent sees. If the card appears there, check that electerm is using the same agent.
- **Provider won't load?** Check the reader and the [provider paths allowed by the agent](https://man.openbsd.org/ssh-agent#P) before trying the PIN again.
