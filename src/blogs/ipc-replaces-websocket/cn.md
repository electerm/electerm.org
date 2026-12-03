---
title: 桌面版内部通信改用 IPC，合上笔记本不再断连
description: Electerm 6.0.6 用 Electron IPC 替代本地 WebSocket 进行内部通信，合上笔记本休眠后，界面与会话之间的连接不再中断。
date: 2026-12-03
tags: [桌面版, 版本更新, IPC, 故障排查]
---

合上笔记本，几分钟后重新打开，终端却提示会话已断开——而另一端的服务器明明一直在线。

问题出在应用内部，而不是网络。桌面版的界面原本通过 localhost 上的 WebSocket 与本地后端通信。笔记本休眠时，操作系统会挂起网络栈，这条回环连接也随之断开。于是界面失去了与仍在运行的会话之间的联系。

## 6.0.6 的变化

内部通信现在改用 Electron 内置的 IPC。消息直接在界面与主进程之间传递，不再经过网络栈，因此休眠、合盖都不会切断这条链路。桌面后端也不再需要为会话开放本地 TCP 端口。

新的传输方式覆盖终端、SFTP、文件传输、串口，以及 RDP/VNC/SPICE 会话。无需任何设置——升级到 [6.0.6](https://github.com/electerm/electerm/releases/tag/v6.0.6) 后，桌面版会自动使用 IPC。

需要说明的一点：IPC 保护的只是内部链路。如果休眠期间网络本身断开了（比如 Wi-Fi 掉线），远程 SSH 连接仍可能超时。远程连接的保活与重连行为保持不变。

浏览器中的 [electerm-web](/blogs/electerm-web/) 仍使用 WebSocket，因为网页无法使用 Electron IPC。

从 [electerm.org](https://electerm.org) 下载新版本，或在应用内检查更新即可。