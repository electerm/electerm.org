[中文](./README_cn.md)

<h1 class="aligncenter">
    <a href="https://electerm.org">
        <img src="https://cdn.jsdelivr.net/gh/electerm/electerm-resource@master/static/images/electerm.png", alt="electerm" />
    </a>
</h1>

# electerm.org

Source code of the official electerm website: [https://electerm.org](https://electerm.org).

This repository builds and maintains the electerm homepage, providing product introductions, download entry points for each platform, the theme marketplace, usage videos, and more, with multilingual support.

## About electerm

electerm is an open-source terminal that supports SSH, SFTP, Telnet, serial connections, RDP, VNC, Spice, and FTP (Linux, Mac, Windows, Android, HarmonyOS, iOS).

<p>
  <a href="https://electerm.org/#windows"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/windows.svg" width="104" alt="Download for Windows"></a>
  <a href="https://electerm.org/#mac"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/mac.svg" width="104" alt="Download for macOS"></a>
  <a href="https://electerm.org/#linux"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/linux.svg" width="104" alt="Download for Linux"></a>
  <a href="https://electerm.org/#android"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/android.svg" width="104" alt="Download for Android"></a>
  <a href="https://electerm.org/#harmony"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/harmony.svg" width="104" alt="Download for HarmonyOS"></a>
  <a href="https://electerm.org/#ios"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/ios.svg" width="104" alt="Download for iOS"></a>
</p>

<p>
  <a href="https://electerm.org/#windows-win7">Windows&nbsp;7</a>&nbsp;·&nbsp;<a href="https://electerm.org/#mac-old">macOS&nbsp;10.15+</a>
  &emsp;
  <a href="https://electerm.org/#linux-x86_64_legacy">Ubuntu&nbsp;18.04</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-x86_64_legacy">UOS</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-x86_64_legacy">Kylin</a>
  &emsp;
  <a href="https://electerm.org/#linux-loong64">LoongArch</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-riscv64">RISC&#8209;V</a>&nbsp;·&nbsp;<a href="https://electerm.org/#linux-ppc64le">PowerPC</a>
</p>

## Key Features

- Works as a terminal / file manager or an SSH / SFTP / FTP / Telnet / serialport / RDP / VNC / Spice client
- Supports Windows 7+ (X64/ARM64), HarmonyOS, Android, iOS, macOS 10.15+ (X64/arm64), Linux (X64/arm64/armv7/LoongArch64/RISC-V/ppc64le), and even older systems with glibc 2.17+
- [Electerm Remote](https://electerm.org/blogs/electerm-remote/) lets you share and control a desktop over a LAN or the internet at 720p, 1080p or 4K. For internet sessions, create a password-protected one-time or reusable link on `remote.electerm.org` or [your own server](https://github.com/electerm/electerm-remote-server).
- Global hotkey to show or hide the window (default `Ctrl+2`)
- Community translations via [electerm-locales](https://github.com/electerm/electerm-locales)
- Double-click to edit small remote files
- Authentication with passwords, public keys, SSH agents, certificates, one-time passwords (OTP) and NetBird
- [PKCS#11 smart cards](https://electerm.org/blogs/pkcs11-smart-card/) for SSH through an SSH agent
- XMODEM file transfers over serial connections
- Zmodem (rz, sz) and Trzsz (trz/tsz) support
- SSH tunnels, jump hosts and global or per-session HTTP, HTTPS or SOCKS proxies
- Terminal background images and window transparency on macOS and Windows
- Quick commands, automatic triggers and custom themes for the UI and terminal
- Multiple windows, tabs and split panes with quick input to one terminal or mirrored input across all terminals
- Sync bookmarks / themes / quick commands to GitHub / Gitee secret gist, WebDAV, a custom server, or electerm cloud
- The AI assistant suggests commands, writes scripts, explains selected output and creates bookmarks and themes. It supports OpenAI Chat Completions, OpenAI Responses and Anthropic Messages.
- Save multiple AI configurations and attach images. In agent mode, choose manual or automatic approval for terminal tasks, theme and bookmark creation, quick commands and settings changes.
- MCP (Model Context Protocol) widget for AI assistant and external tool integration — start from the GUI or at launch with `--mcp` / `--mcp-config-file`
- Deep link support, e.g. `ssh://user@host:22`, `telnet://192.168.2.31:34554`
- Command-line usage

## Sub-projects and Related Links

- Homepage / Downloads: [https://electerm.org](https://electerm.org)
- [Electerm documentation](https://docs.electerm.org)
- Theme live editor, live preview & sharing: [https://theme.electerm.org](https://theme.electerm.org)
- Online demo: [https://demo.electerm.org](https://demo.electerm.org)
- electerm online (free cloud app): [https://cloud.electerm.org](https://cloud.electerm.org)
- electerm AI: [https://ai.electerm.org](https://ai.electerm.org)
- electerm-web (browser version, including mobile): [https://github.com/electerm/electerm-web](https://github.com/electerm/electerm-web)
- electerm-android: [https://github.com/electerm/electerm-android](https://github.com/electerm/electerm-android)
- electerm-harmony (HarmonyOS): [https://github.com/electerm/electerm-harmony](https://github.com/electerm/electerm-harmony)
- electerm-ios (iOS): [https://github.com/electerm/electerm-ios](https://github.com/electerm/electerm-ios)
- Docker deployment: [https://github.com/electerm/electerm-web-docker](https://github.com/electerm/electerm-web-docker)
- Locales: [https://github.com/electerm/electerm-locales](https://github.com/electerm/electerm-locales)
- App stores
  - Google Play: [https://play.google.com/store/apps/details?id=org.electerm.electerm](https://play.google.com/store/apps/details?id=org.electerm.electerm)
  - Apple App Store: [https://apps.apple.com/us/app/electerm/id6792971552](https://apps.apple.com/us/app/electerm/id6792971552)
  - Huawei AppGallery: [https://appgallery.huawei.com/app/detail?id=org.electerm.electerm](https://appgallery.huawei.com/app/detail?id=org.electerm.electerm)
  - Microsoft Store: [https://www.microsoft.com/store/apps/9NCN7272GTFF](https://www.microsoft.com/store/apps/9NCN7272GTFF)
  - Snap Store: [https://snapcraft.io/electerm](https://snapcraft.io/electerm)
- Package repositories
  - deb repo: [https://repos.electerm.org/deb](https://repos.electerm.org/deb)
  - rpm repo: [https://repos.electerm.org/rpm](https://repos.electerm.org/rpm)

## Download and Install

- macOS: `brew install --cask electerm`
- Linux (snap): `sudo snap install electerm --classic`
- Windows: Microsoft Store, winget (`winget install electerm.electerm`), or scoop
- npm: `npm i -g electerm`
- [Download installers for all platforms](https://electerm.org/#downloads)

To link directly to a build, select the platform and architecture on the download page and copy the URL. Use `#platform` for a platform's default build or `#platform-architecture` for a specific one, such as [Android](https://electerm.org/#android), [Windows 7](https://electerm.org/#windows-win7), or [Linux ARM64 Legacy](https://electerm.org/#linux-arm64_legacy).

## License

MIT
