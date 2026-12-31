[English](./README.md)

<h1 class="aligncenter">
    <a href="https://electerm.org">
        <img src="https://cdn.jsdelivr.net/gh/electerm/electerm-resource@master/static/images/electerm.png", alt="electerm" />
    </a>
</h1>

# electerm.org

electerm 官方网站的代码仓库，线上地址：[https://electerm.org](https://electerm.org)。

本仓库用于构建并维护 electerm 的官方主页，提供产品介绍、各平台下载入口、主题市场、使用视频等展示内容，并支持多语言访问。

## 关于 electerm

electerm 是一款开源终端，支持 SSH、SFTP、Telnet、串口、RDP、VNC、Spice 和 FTP (Linux, Mac, Windows, Android, HarmonyOS, iOS)。

<p>
  <a href="https://electerm.org/zh-cn/#windows"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/windows.svg" width="104" alt="下载 Windows 版"></a>
  <a href="https://electerm.org/zh-cn/#mac"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/mac.svg" width="104" alt="下载 macOS 版"></a>
  <a href="https://electerm.org/zh-cn/#linux"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/linux.svg" width="104" alt="下载 Linux 版"></a>
  <a href="https://electerm.org/zh-cn/#android"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/android.svg" width="104" alt="下载 Android 版"></a>
  <a href="https://electerm.org/zh-cn/#harmony"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/harmony.svg" width="104" alt="下载 HarmonyOS 版"></a>
  <a href="https://electerm.org/zh-cn/#ios"><img src="https://raw.githubusercontent.com/electerm/electerm-resource/master/static/icons/ios.svg" width="104" alt="下载 iOS 版"></a>
</p>

<p>
  <a href="https://electerm.org/zh-cn/#windows-win7">Windows&nbsp;7</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#mac-old">macOS&nbsp;10.15+</a>
  &emsp;
  <a href="https://electerm.org/zh-cn/#linux-x86_64_legacy">Ubuntu&nbsp;18.04</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-x86_64_legacy">UOS</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-x86_64_legacy">麒&#8288;麟</a>
  &emsp;
  <a href="https://electerm.org/zh-cn/#linux-loong64">龙&#8288;芯</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-riscv64">RISC&#8209;V</a>&nbsp;·&nbsp;<a href="https://electerm.org/zh-cn/#linux-ppc64le">PowerPC</a>
</p>

## 核心特性

- 可作为终端 / 文件管理器，或 SSH / SFTP / FTP / Telnet / 串口 / RDP / VNC / Spice 客户端使用
- 支持 Windows 7+（X64/ARM64）、HarmonyOS、Android、iOS、macOS 10.15+（X64/arm64）、Linux（X64/arm64/armv7/LoongArch64/RISC-V/ppc64le）等，甚至兼容 glibc 2.17+ 的老系统
- 全局快捷键切换窗口显隐（类似 guake，默认 `ctrl + 2`）
- [Electerm Remote](https://electerm.org/blogs/electerm-remote/cn/) 支持通过局域网或互联网共享桌面，用鼠标和键盘远程控制，画质可选 720p、1080p 或 4K。通过互联网连接时，`remote.electerm.org` 和[自建服务器](https://github.com/electerm/electerm-remote-server)都支持一次性链接和可重复使用的链接，两种链接均受密码保护。
- 多语言支持（含中、英、日、韩、俄、西、法等十余种语言）
- 双击直接编辑远程小文件
- 支持密码、公钥、SSH 代理、证书、一次性密码（OTP）和 NetBird 认证
- 可通过 SSH 代理使用 [PKCS#11 智能卡](https://electerm.org/blogs/pkcs11-smart-card/cn/) 登录
- 支持 Zmodem（rz、sz）与 Trzsz（trz/tsz），串口会话支持 XMODEM 文件传输
- 支持 SSH 隧道、跳板机、全局 / 会话级 HTTP、HTTPS 和 SOCKS 代理
- 终端背景图、透明窗口（macOS 和 Windows）
- 快捷命令、自动触发器、UI / 终端主题
- 支持多窗口、多标签与分屏，可向单个终端快速输入，或向所有终端同步输入
- 书签 / 主题 / 快捷命令可同步至 GitHub / Gitee 私密 Gist、WebDAV、自定义服务器或 electerm 云
- 集成 AI 助手，支持 OpenAI Chat Completions、OpenAI Responses 和 Anthropic Messages，可推荐命令、编写脚本、解释选中的终端输出、创建书签和主题。
- 支持保存多套 AI 配置、添加图片附件。Agent 模式可执行终端任务、创建主题、快捷命令和书签、修改应用设置，并支持手动或自动审批。
- 支持 MCP（Model Context Protocol）组件，便于 AI 助手与外部工具集成，可在界面中启动或用 `--mcp` / `--mcp-config-file` 参数随启动开启
- 支持深链（deep link），如 `ssh://user@host:22`、`telnet://192.168.2.31:34554`
- 支持命令行调用

## 子项目与相关链接

- 官网 / 下载：[https://electerm.org](https://electerm.org)
- [Electerm 文档](https://docs.electerm.org)
- 主题在线编辑、实时预览与分享：[https://theme.electerm.org](https://theme.electerm.org)
- 在线演示：[https://demo.electerm.org](https://demo.electerm.org)
- electerm 在线版（云端免费）：[https://cloud.electerm.org](https://cloud.electerm.org)
- electerm AI：[https://ai.electerm.org](https://ai.electerm.org)
- electerm-web（浏览器端，含移动端）：[https://github.com/electerm/electerm-web](https://github.com/electerm/electerm-web)
- electerm-android（安卓端）：[https://github.com/electerm/electerm-android](https://github.com/electerm/electerm-android)
- electerm-harmony（鸿蒙端）：[https://github.com/electerm/electerm-harmony](https://github.com/electerm/electerm-harmony)
- electerm-ios（iOS 端）：[https://github.com/electerm/electerm-ios](https://github.com/electerm/electerm-ios)
- Docker 部署：[https://github.com/electerm/electerm-web-docker](https://github.com/electerm/electerm-web-docker)
- 多语言包：[https://github.com/electerm/electerm-locales](https://github.com/electerm/electerm-locales)
- 应用市场
  - Google Play：[https://play.google.com/store/apps/details?id=org.electerm.electerm](https://play.google.com/store/apps/details?id=org.electerm.electerm)
  - Apple App Store：[https://apps.apple.com/us/app/electerm/id6792971552](https://apps.apple.com/us/app/electerm/id6792971552)
  - 华为应用市场：[https://appgallery.huawei.com/app/detail?id=org.electerm.electerm](https://appgallery.huawei.com/app/detail?id=org.electerm.electerm)
  - Microsoft Store：[https://www.microsoft.com/store/apps/9NCN7272GTFF](https://www.microsoft.com/store/apps/9NCN7272GTFF)
  - Snap Store：[https://snapcraft.io/electerm](https://snapcraft.io/electerm)
- 软件源
  - deb 源：[https://repos.electerm.org/deb](https://repos.electerm.org/deb)
  - rpm 源：[https://repos.electerm.org/rpm](https://repos.electerm.org/rpm)

## 下载与安装

- macOS：`brew install --cask electerm`
- Linux（snap）：`sudo snap install electerm --classic`
- Windows：Microsoft Store、winget（`winget install electerm.electerm`）、scoop
- npm：`npm i -g electerm`
- [下载各平台安装包](https://electerm.org/zh-cn/#downloads)

要分享特定版本的下载链接，请在下载区选择平台和架构，然后复制浏览器地址栏中的网址。使用 `#平台` 可打开该平台的默认版本，使用 `#平台-架构` 可指定版本，例如 [Android](https://electerm.org/zh-cn/#android)、[Windows 7](https://electerm.org/zh-cn/#windows-win7) 和 [Linux ARM64 兼容版](https://electerm.org/zh-cn/#linux-arm64_legacy)。

## 许可证

MIT
