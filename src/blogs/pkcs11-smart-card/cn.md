---
title: '在 electerm 里用 PKCS#11 智能卡登录 SSH 服务器'
description: 用智能卡或开启了 PIV 功能的 YubiKey 登录 SSH 服务器。了解 PKCS#11 的作用，在 electerm 里设置 SSH 代理、核对公钥指纹，并把选好的密钥关联到书签。
date: 2026-12-22
tags: [SSH, PKCS#11, 智能卡, YubiKey, ssh-agent]
bannerScript: banner.js
---

公司给你发了一张智能卡，用来登录 `ops@build.example.com`。新建 SSH 书签时，私钥那一栏该怎么填？**留空就行。** 从 [electerm v6.8.6](https://github.com/electerm/electerm/releases/tag/v6.8.6) 起，你可以直接从 SSH 代理里选中卡上的密钥，私钥始终留在卡里。

## PKCS#11 有什么用？

智能卡能保存私钥，还能在卡内用私钥给数据签名。有些 USB 安全密钥也能当智能卡用，比如[配置了 PIV 的 YubiKey](https://developers.yubico.com/PIV/Guides/SSH_with_PIV_and_PKCS11.html)。

**PKCS#11** 是一套标准接口，软件可以通过它请智能卡完成签名等操作。电脑上负责实现这套接口的库叫 **Provider**，常见的有 [OpenSC](https://github.com/OpenSC/OpenSC) 和 Yubico 的 [YKCS11](https://developers.yubico.com/yubico-piv-tool/YKCS11/)。

连接时，[electerm 通过本机的 SSH 代理](https://github.com/electerm/electerm/blob/master/src/docs/ssh-smart-card.md)请求智能卡为这次登录签名。服务器用 `ops` 账号已授权的公钥验证签名。对服务器来说，这就是一次普通的 SSH 公钥认证，智能卡软件只需装在本机。

## 设置 SSH 书签

先准备一张已经配好密钥的智能卡。把卡插入读卡器，或把 USB 安全密钥插到电脑上。

1. 在 electerm 桌面版中新建 SSH 书签，打开**身份验证**，填写主机和用户名。这里分别填 `build.example.com` 和 `ops`。
2. 选中**密码**。除非服务器还要求输入 SSH 密码，否则留空。PIN 码用来在本机解锁智能卡，**不要填进 SSH 密码框**。
3. 打开**使用 ssh 代理**。这次登录用不到 **SSH 代理转发**，保持关闭即可。

### 在 macOS 或 Linux 上使用默认的 OpenSSH 代理

确认 OpenSSH 代理已启动，且 electerm 启动时能读到环境变量 `SSH_AUTH_SOCK`。将 SSH 代理路径留空，点击 **SSH agent identity** 旁的 **Keys / PKCS#11**。

如果列表里已经有卡上的密钥，可以直接核对指纹。否则，按下面两步加载智能卡。**加载后，共用这个代理的其他应用也能请求签名。**

1. 安装适配这张卡、来源可信的 Provider，找到它的库文件。常见的文件名有 Linux 上的 `opensc-pkcs11.so` 和 macOS 上的 `libykcs11.dylib`。
2. 在 **Card PIN** 中输入 PIN 码，点击 **Load provider…**，选择这个库文件。加载后，密钥列表会自动刷新。

### Windows 或自定义 SSH 代理

先在所用的 SSH 代理里加载智能卡，再把代理的套接字路径或 Windows 命名管道填到 SSH 代理路径栏。打开 **Keys / PKCS#11**，点击 **Refresh keys** 刷新列表。只有使用 macOS 或 Linux 的默认代理时，electerm 才会显示加载和卸载 Provider 的按钮。

## 列表里有好几把密钥，选哪一把？

SSH 代理里可能既有你的个人密钥，也有公司智能卡上的密钥。要区分它们，可以请管理员提供 `ops` 账号已授权的公钥**指纹**。如果手上有这份公钥文件，也可以在本机[计算指纹](https://man.openbsd.org/ssh-keygen#l)。把下面的 `ops-card.pub` 换成你的公钥文件名。

```sh
ssh-keygen -lf ops-card.pub
```

把输出中完整的 `SHA256:…` 与 **Keys / PKCS#11** 列表里的指纹逐一核对。点击匹配的那一行，指纹就会填入 **SSH agent identity**。你也可以直接在这个字段里粘贴 OpenSSH 公钥或它的 SHA256 指纹。

**服务器还没授权这把密钥？** 加载智能卡后，在使用同一个代理的终端里运行 [`ssh-add -L`](https://man.openbsd.org/ssh-add#L)，列出所有公钥。找到属于这张卡的那一行，请管理员把这一整行加到服务器上 `ops` 账号的 [`~/.ssh/authorized_keys`](https://man.openbsd.org/sshd#AUTHORIZED_KEYS_FILE_FORMAT) 中。指纹用来辨认公钥，服务器验证签名需要完整的公钥。

保存书签并连接。如果设备要求触摸确认签名，按提示触摸即可。

## 下次连接还要重新设置吗？

书签会记住所选密钥的指纹。electerm 不会保存 PIN 码，也不会在连接时自动加载 Provider。如果代理重启后找不到密钥了，重新加载一次 Provider 就能继续用原来的书签。

**关闭 electerm 后，Provider 依然留在代理里。** 如果是通过 electerm 加载的，打开 **Keys / PKCS#11 → Unload provider…**，选择加载时用的同一个库文件，就能从共享代理中移除它提供的密钥。

## 常见问题

- **找不到 SSH agent identity？** 如果身份验证方式选了**配置文件**，请编辑对应的 SSH 配置文件，在里面选择密钥。
- **密钥列表为空？** 运行 `ssh-add -l`（小写 L），查看当前终端所用代理里的密钥指纹。如果这里能看到卡上的密钥，检查 electerm 用的是不是同一个代理。
- **加载 Provider 失败？** 先检查读卡器，确认库文件所在的路径在[代理允许的范围](https://man.openbsd.org/ssh-agent#P)内，再决定是否重试 PIN 码。
