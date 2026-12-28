/**
 * Animated banner for the "SFTP synchronized browsing" blog post.
 *
 * Everything is plain DOM + CSS driven by one requestAnimationFrame timeline —
 * no image, no GIF, no canvas. The window is the electerm SFTP file manager:
 * a tab bar and two side-by-side panes (Local and Remote), with the link
 * toggle sitting on the divider between them.
 *
 * Story, in one loop:
 *   1. The pointer clicks the link toggle on the divider. It turns from the
 *      grey broken-link icon to the highlighted link icon.
 *   2. The pointer opens `src` in the Local pane — both path bars change and
 *      both file lists cross-fade to `src`.
 *   3. The pointer opens `assets` in the Remote pane — both panes descend to
 *      `src/assets`.
 *   4. The pointer clicks the up arrow in the Remote path bar — both panes
 *      climb back to `src`.
 *
 * Colours and metrics are taken from the app:
 *   UI theme ........... src/client/css/includes/theme.styl + theme-defaults.js
 *   SFTP toggle ........ sftp-entry.jsx / sftp.styl (.sftp-synchronized-browsing:
 *                        26x18px, --main-lighter off, --primary on, LinkOutlined /
 *                        DisconnectOutlined rotated 45deg)
 *   SFTP layout ........ sftp-entry.jsx renderSftpPanelTitle + AddressBar + file list
 *   icons .............. @ant-design/icons LinkOutlined, DisconnectOutlined,
 *                        ArrowUpOutlined, HomeOutlined, BookOutlined,
 *                        HistoryOutlined, ReloadOutlined, FolderFilled,
 *                        FileOutlined, EyeInvisibleFilled, CloseOutlined,
 *                        PlusOutlined, DownOutlined
 */

const STYLE_ID = 'eb-sb-style'

// One full pass of the story, in ms.
const PERIOD = 10500

const T = {
  move0: [450, 1200], // pointer glides to the toggle
  toggleAt: 1400, // click: link turns on
  tipIn: [600, 950],
  tipOut: [2450, 2900],
  move1: [2250, 2900], // pointer moves to the Local src row
  click1: 3050, // both panes enter src
  move2: [3850, 4500], // pointer moves to the Remote assets row
  click2: 4650, // both panes enter src/assets
  move3: [5450, 6100], // pointer moves to the Remote up arrow
  click3: 6250, // both panes go back to src
  fadeFrom: 9450,
  fadeTo: 10050
}

const LOCAL_BASE = '/home/zxd/project'
const REMOTE_BASE = '/var/www/app'
const PATHS = {
  local: [LOCAL_BASE, LOCAL_BASE + '/src', LOCAL_BASE + '/src/assets'],
  remote: [REMOTE_BASE, REMOTE_BASE + '/src', REMOTE_BASE + '/src/assets']
}

// antd glyphs, exactly as the app renders them.
const LINK_PATH = 'M574 665.4a8.03 8.03 0 00-11.3 0L446.5 781.6c-53.8 53.8-144.6 59.5-204 0-59.5-59.5-53.8-150.2 0-204l116.2-116.2c3.1-3.1 3.1-8.2 0-11.3l-39.8-39.8a8.03 8.03 0 00-11.3 0L191.4 526.5c-84.6 84.6-84.6 221.5 0 306s221.5 84.6 306 0l116.2-116.2c3.1-3.1 3.1-8.2 0-11.3L574 665.4zm258.6-474c-84.6-84.6-221.5-84.6-306 0L410.3 307.6a8.03 8.03 0 000 11.3l39.7 39.7c3.1 3.1 8.2 3.1 11.3 0l116.2-116.2c53.8-53.8 144.6-59.5 204 0 59.5 59.5 53.8 150.2 0 204L665.3 562.6a8.03 8.03 0 000 11.3l39.8 39.8c3.1 3.1 8.2 3.1 11.3 0l116.2-116.2c84.5-84.6 84.5-221.5 0-306.1zM610.1 372.3a8.03 8.03 0 00-11.3 0L372.3 598.7a8.03 8.03 0 000 11.3l39.6 39.6c3.1 3.1 8.2 3.1 11.3 0l226.4-226.4c3.1-3.1 3.1-8.2 0-11.3l-39.5-39.6z'
const DISCONNECT_PATH = 'M832.6 191.4c-84.6-84.6-221.5-84.6-306 0l-96.9 96.9 51 51 96.9-96.9c53.8-53.8 144.6-59.5 204 0 59.5 59.5 53.8 150.2 0 204l-96.9 96.9 51.1 51.1 96.9-96.9c84.4-84.6 84.4-221.5-.1-306.1zM446.5 781.6c-53.8 53.8-144.6 59.5-204 0-59.5-59.5-53.8-150.2 0-204l96.9-96.9-51.1-51.1-96.9 96.9c-84.6 84.6-84.6 221.5 0 306s221.5 84.6 306 0l96.9-96.9-51-51-96.8 97zM260.3 209.4a8.03 8.03 0 00-11.3 0L209.4 249a8.03 8.03 0 000 11.3l554.4 554.4c3.1 3.1 8.2 3.1 11.3 0l39.6-39.6c3.1-3.1 3.1-8.2 0-11.3L260.3 209.4z'
const ARROW_UP_PATH = 'M868 545.5L536.1 163a31.96 31.96 0 00-48.3 0L156 545.5a7.97 7.97 0 006 13.2h81c4.6 0 9-2 12.1-5.5L474 300.9V864c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V300.9l218.9 252.3c3 3.5 7.4 5.5 12.1 5.5h81c6.8 0 10.5-8 6-13.2z'
const HOME_PATH = 'M946.5 505L560.1 118.8l-25.9-25.9a31.5 31.5 0 00-44.4 0L77.5 505a63.9 63.9 0 00-18.8 46c.4 35.2 29.7 63.3 64.9 63.3h42.5V940h691.8V614.3h43.4c17.1 0 33.2-6.7 45.3-18.8a63.6 63.6 0 0018.7-45.3c0-17-6.7-33.1-18.8-45.2zM568 868H456V664h112v204zm217.9-325.7V868H632V640c0-22.1-17.9-40-40-40H432c-22.1 0-40 17.9-40 40v228H238.1V542.3h-96l370-369.7 23.1 23.1L882 542.3h-96.1z'
const BOOK_PATH = 'M832 64H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32zm-260 72h96v209.9L621.5 312 572 347.4V136zm220 752H232V136h280v296.9c0 3.3 1 6.6 3 9.3a15.9 15.9 0 0022.3 3.7l83.8-59.9 81.6 59.4c6.2 4.5 14.8 4.4 20.8-.3 3.3-2.6 5.5-6.4 5.5-10.8V136h76v752z'
const HISTORY_PATH = 'M536.1 273H488c-4.4 0-8 3.6-8 8v275.3c0 2.6 1.2 5 3.3 6.5l165.3 120.7c3.6 2.6 8.6 1.9 11.2-1.7l28.6-39c2.7-3.7 1.9-8.7-1.7-11.2L544.1 528.5V281c0-4.4-3.6-8-8-8zm219.8 75.2l156.8 38.3c5 1.2 9.9-2.6 9.9-7.7l.8-161.5c0-6.7-7.7-10.5-12.9-6.3L752.9 334.1a8 8 0 003 14.1zm167.7 301.1l-56.7-19.5a8 8 0 00-10.1 4.8c-1.9 5.1-3.9 10.1-6 15.1-17.8 42.1-43.3 80-75.9 112.5a353 353 0 01-112.5 75.9 352.18 352.18 0 01-137.7 27.8c-47.8 0-94.1-9.3-137.7-27.8a353 353 0 01-112.5-75.9c-32.5-32.5-58-70.4-75.9-112.5A353.44 353.44 0 01171 512c0-47.8 9.3-94.2 27.8-137.8 17.8-42.1 43.3-80 75.9-112.5a353 353 0 01112.5-75.9C430.6 167.3 477 158 524.8 158s94.1 9.3 137.7 27.8A353 353 0 01775 261.7c10.2 10.3 19.8 21 28.6 32.3l59.8-46.8C784.7 146.6 662.2 81.9 524.6 82 285 82.1 92.6 276.7 95 516.4 97.4 751.9 288.9 942 524.8 942c185.5 0 343.5-117.6 403.7-282.3 1.5-4.2-.7-8.9-4.9-10.4z'
const RELOAD_PATH = 'M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 00-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 01655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 01279 755.2a342.16 342.16 0 01-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 01109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 003 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z'
const FOLDER_PATH = 'M880 298.4H521L403.7 186.2a8.15 8.15 0 00-5.5-2.2H144c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V330.4c0-17.7-14.3-32-32-32z'
const FILE_PATH = 'M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM790.2 326H602V137.8L790.2 326zm1.8 562H232V136h302v216a42 42 0 0042 42h216v494z'
const EYE_PATH_1 = 'M508 624a112 112 0 00112-112c0-3.28-.15-6.53-.43-9.74L498.26 623.57c3.21.28 6.45.43 9.74.43zm370.72-458.44L836 122.88a8 8 0 00-11.31 0L715.37 232.23Q624.91 186 512 186q-288.3 0-430.2 300.3a60.3 60.3 0 000 51.5q56.7 119.43 136.55 191.45L112.56 835a8 8 0 000 11.31L155.25 889a8 8 0 0011.31 0l712.16-712.12a8 8 0 000-11.32zM332 512a176 176 0 01258.88-155.28l-48.62 48.62a112.08 112.08 0 00-140.92 140.92l-48.62 48.62A175.09 175.09 0 01332 512z'
const EYE_PATH_2 = 'M942.2 486.2Q889.4 375 816.51 304.85L672.37 449A176.08 176.08 0 01445 676.37L322.74 798.63Q407.82 838 512 838q288.3 0 430.2-300.3a60.29 60.29 0 000-51.5z'
const CLOSE_PATH = 'M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L511.6 449.8 295.1 191.7c-3-3.6-7.5-5.7-12.3-5.7H203c-6.8 0-10.5 7.9-6.1 13.1L459.4 512 196.9 824.9A7.95 7.95 0 0 0 203 838h79.8c4.7 0 9.2-2.1 12.3-5.7l216.5-258.1 216.5 258.1c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z'
const PLUS_PATH = 'M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z M176 474h672q8 0 8 8v60q0 8-8 8H176q-8 0-8-8v-60q0-8 8-8z'
const CARET_PATH = 'M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z'
const CURSOR_PATH = 'M0 0 L0 30 L7.5 22 L13 33 L19 30 L13.5 19.5 L23 18 Z'

const icon = (path, cls = '') =>
  `<svg class="${cls}" viewBox="64 64 896 896" aria-hidden="true"><path d="${path}"/></svg>`

const eyeIcon = `<svg viewBox="64 64 896 896" aria-hidden="true"><path d="${EYE_PATH_1}"/><path d="${EYE_PATH_2}"/></svg>`

const LOCAL_SETS = [
  [
    { name: '..', dir: true, parent: true },
    { name: 'src', dir: true, size: '—', mod: '12-20 10:32', hl: 'src-local' },
    { name: 'public', dir: true, size: '—', mod: '12-18 16:05' },
    { name: 'package.json', dir: false, size: '1.8 KB', mod: '12-19 09:14' },
    { name: 'README.md', dir: false, size: '2.4 KB', mod: '12-17 21:40' }
  ],
  [
    { name: '..', dir: true, parent: true },
    { name: 'components', dir: true, size: '—', mod: '12-20 10:30' },
    { name: 'assets', dir: true, size: '—', mod: '12-20 10:28', hl: 'assets-local' },
    { name: 'index.js', dir: false, size: '6.2 KB', mod: '12-20 10:12' },
    { name: 'utils.js', dir: false, size: '3.1 KB', mod: '12-19 15:22' }
  ],
  [
    { name: '..', dir: true, parent: true },
    { name: 'fonts', dir: true, size: '—', mod: '12-11 14:08' },
    { name: 'logo.svg', dir: false, size: '12 KB', mod: '12-20 10:28' },
    { name: 'icon.png', dir: false, size: '8.4 KB', mod: '12-20 10:28' },
    { name: 'sprite.svg', dir: false, size: '4.8 KB', mod: '12-15 11:02' }
  ]
]

const REMOTE_SETS = [
  [
    { name: '..', dir: true, parent: true },
    { name: 'src', dir: true, size: '—', mod: '12-20 10:31', hl: 'src-remote' },
    { name: 'public', dir: true, size: '—', mod: '12-18 16:04' },
    { name: 'app.js', dir: false, size: '18 KB', mod: '12-20 10:05' },
    { name: 'package.json', dir: false, size: '2.1 KB', mod: '12-19 09:16' }
  ],
  [
    { name: '..', dir: true, parent: true },
    { name: 'assets', dir: true, size: '—', mod: '12-20 10:27', hl: 'assets-remote' },
    { name: 'server.js', dir: false, size: '9.4 KB', mod: '12-20 10:14' },
    { name: 'config.js', dir: false, size: '2.2 KB', mod: '12-19 09:18' },
    { name: 'package.json', dir: false, size: '2.1 KB', mod: '12-19 09:16' }
  ],
  [
    { name: '..', dir: true, parent: true },
    { name: 'fonts', dir: true, size: '—', mod: '12-11 14:07' },
    { name: 'logo.svg', dir: false, size: '12 KB', mod: '12-20 10:27' },
    { name: 'icon.png', dir: false, size: '8.4 KB', mod: '12-20 10:27' },
    { name: 'sprite.svg', dir: false, size: '4.8 KB', mod: '12-15 11:01' }
  ]
]

const L10N = {
  en: {
    h1: 'Two folders, <em>one click</em>',
    sub: 'Turn on <b>synchronized browsing</b>, open a folder once, and the Local and Remote panes enter it together.',
    local: 'Local',
    remote: 'Remote: zxd@web-01',
    name: 'Name',
    size: 'Size',
    modified: 'Modified',
    aria: 'electerm SFTP file manager: synchronized browsing is on, opening src in the local pane also opens src in the remote pane, opening assets in the remote pane also opens assets locally, and the up button moves both panes back to src'
  },
  cn: {
    h1: '本地和远程，<em>同步浏览</em>',
    sub: '打开<b>同步浏览</b>，双击一次文件夹，Local 和 Remote 两个窗格一起进入同名目录。',
    local: 'Local',
    remote: 'Remote: zxd@web-01',
    name: '名称',
    size: '大小',
    modified: '修改时间',
    aria: 'electerm SFTP 文件管理器：开启同步浏览后，在本地窗格打开 src，远程窗格也进入 src；在远程窗格打开 assets，本地窗格也进入 assets；点击向上，两个窗格一起回到 src'
  }
}

function fileRow (f) {
  const cls = 'eb-sb-row' + (f.parent ? ' is-parent' : '')
  const hl = f.hl ? ` data-hl="${f.hl}"` : ''
  const glyph = f.dir ? FOLDER_PATH : FILE_PATH
  return `<div class="${cls}"${hl}><span class="eb-sb-ficon${f.dir ? ' is-dir' : ''}">${icon(glyph)}</span><span class="eb-sb-fname">${f.name}</span><span class="eb-sb-fsize">${f.size || ''}</span><span class="eb-sb-fmod">${f.mod || ''}</span></div>`
}

function fileSets (sets) {
  return sets.map((rows) => `<div class="eb-sb-fset">${rows.map(fileRow).join('')}</div>`).join('')
}

function pathBar (pane, L, isRemote) {
  return `
    <div class="eb-sb-path">
      <span class="eb-sb-picon">${eyeIcon}</span>
      <span class="eb-sb-picon eb-sb-up"${isRemote ? ' data-target="remote-up"' : ''}>${icon(ARROW_UP_PATH)}</span>
      <span class="eb-sb-picon">${icon(HOME_PATH)}</span>
      <span class="eb-sb-picon">${icon(BOOK_PATH)}</span>
      <span class="eb-sb-ppath" data-path="${pane}"></span>
      <span class="eb-sb-picon eb-sb-pend">${icon(HISTORY_PATH)}</span>
      <span class="eb-sb-picon">${icon(RELOAD_PATH)}</span>
    </div>`
}

function cols (L) {
  return `<div class="eb-sb-cols"><span class="eb-sb-col-name">${L.name}</span><span class="eb-sb-col-size">${L.size}</span><span class="eb-sb-col-mod">${L.modified}</span></div>`
}

function markup (variant, cn) {
  const L = cn ? L10N.cn : L10N.en
  const head = variant === 'card'
    ? ''
    : `
      <div class="eb-sb-head">
        <span class="eb-sb-brand">electerm</span>
        <h2 class="eb-sb-h1">${L.h1}</h2>
        <p class="eb-sb-sub">${L.sub}</p>
      </div>`
  return `
    <div class="eb-sb-deco">
      <span class="eb-sb-blob eb-sb-blob-a"></span>
      <span class="eb-sb-blob eb-sb-blob-b"></span>
      <span class="eb-sb-dots"></span>
      <span class="eb-sb-spark eb-sb-spark-a"></span>
      <span class="eb-sb-spark eb-sb-spark-b"></span>
      <span class="eb-sb-spark eb-sb-spark-c"></span>
    </div>
    ${head}
    <div class="eb-sb-app">
      <div class="eb-sb-tabbar">
        <span class="eb-sb-tab">
          <span class="eb-sb-tab-status"></span>
          <span class="eb-sb-tab-count">2</span>
          <span class="eb-sb-tab-name">zxd@web-01:22</span>
          <span class="eb-sb-tab-close">${icon(CLOSE_PATH)}</span>
        </span>
        <span class="eb-sb-tab-add">${icon(PLUS_PATH)}</span>
        <span class="eb-sb-tabbar-caret">${icon(CARET_PATH)}</span>
      </div>
      <div class="eb-sb-panel">
        <div class="eb-sb-pane" data-pane="local">
          <div class="eb-sb-title">
            <span class="eb-sb-title-txt">${L.local}</span>
            <div class="eb-sb-link">
              <span class="eb-sb-ring"></span>
              <button class="eb-sb-toggle" type="button" tabindex="-1" aria-hidden="true">
                <span class="eb-sb-ico eb-sb-ico-off">${icon(DISCONNECT_PATH)}</span>
                <span class="eb-sb-ico eb-sb-ico-on">${icon(LINK_PATH)}</span>
              </button>
              <span class="eb-sb-tip">Synchronized browsing</span>
            </div>
          </div>
          ${pathBar('local', L, false)}
          ${cols(L)}
          <div class="eb-sb-list">${fileSets(LOCAL_SETS)}</div>
          <span class="eb-sb-flash"></span>
        </div>
        <div class="eb-sb-pane" data-pane="remote">
          <div class="eb-sb-title is-remote">
            <span class="eb-sb-reload">${icon(RELOAD_PATH)}</span>
            <span class="eb-sb-title-txt">${L.remote}</span>
          </div>
          ${pathBar('remote', L, true)}
          ${cols(L)}
          <div class="eb-sb-list">${fileSets(REMOTE_SETS)}</div>
          <span class="eb-sb-flash"></span>
        </div>
        <span class="eb-sb-beam"></span>
      </div>
    </div>
    <span class="eb-sb-pointer"><svg viewBox="-3 -3 29 39" width="100%" height="100%"><path d="${CURSOR_PATH}" fill="#fff" stroke="#1b1b1f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg></span>
    <span class="eb-sb-ripple"></span>`
}

const CSS = `
.eb-sb,
.eb-sb *,
.eb-sb *::before,
.eb-sb *::after { box-sizing: border-box; }

.eb-sb {
  --eb-sb-main-dark: #000;
  --eb-sb-main: #121214;
  --eb-sb-main-lighter: #5b5a5b;
  --eb-sb-text: #ddd;
  --eb-sb-text-light: #fff;
  --eb-sb-text-dark: #888;
  --eb-sb-primary: #08c;
  --eb-sb-blue: #6fc1ff;
  --eb-sb-success: #06d6a0;
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius-lg, 12px);
  border: 1px solid var(--color-border, #d9e2f0);
  background: linear-gradient(135deg, #e9f4ff 0%, #eef0ff 52%, #e7fbf6 100%);
  color: #16233a;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.3;
  text-align: left;
  isolation: isolate;
  -webkit-font-smoothing: antialiased;
}

/* ---------- background decoration ---------- */
.eb-sb-deco { position: absolute; inset: 0; pointer-events: none; }
.eb-sb-dots {
  position: absolute;
  inset: -6em;
  background-image: radial-gradient(rgba(37, 99, 235, 0.18) 0.18em, transparent 0.18em);
  background-size: 4.2em 4.2em;
  animation: eb-sb-drift 34s linear infinite;
}
@keyframes eb-sb-drift { to { transform: translate3d(4.2em, 4.2em, 0); } }
.eb-sb-blob { position: absolute; border-radius: 50%; background: rgba(255, 255, 255, 0.62); }
.eb-sb-blob-a { width: 32em; height: 32em; right: -10em; top: -12em; }
.eb-sb-blob-b { width: 26em; height: 26em; left: -9em; bottom: -11em; }
.eb-sb-spark {
  position: absolute;
  width: 1.7em;
  height: 1.7em;
  background: #0ea5e9;
  clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
  animation: eb-sb-twinkle 3.6s ease-in-out infinite;
}
.eb-sb-spark-a { right: 7.5em; top: 4.6em; }
.eb-sb-spark-b { right: 14.5em; top: 12em; width: 1.05em; height: 1.05em; background: #14b8a6; animation-delay: 0.7s; }
.eb-sb-spark-c { right: 4.2em; top: 15.5em; width: 1.25em; height: 1.25em; background: #f59e0b; animation-delay: 1.4s; }
@keyframes eb-sb-twinkle {
  0%, 100% { transform: scale(0.72) rotate(0deg); opacity: 0.5; }
  50% { transform: scale(1.16) rotate(35deg); opacity: 1; }
}

/* ---------- headline ---------- */
.eb-sb-head { position: absolute; left: 5em; right: 5em; top: 3em; }
.eb-sb-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  font-size: 1.35em;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: #2563eb;
}
.eb-sb-brand::before {
  content: '';
  width: 1.05em;
  height: 1.05em;
  border-radius: 50%;
  background: #2563eb;
  box-shadow: inset 0 0 0 0.32em #fff;
}
.eb-sb-h1 {
  margin: 0.22em 0 0;
  font-size: 3.05em;
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.025em;
  color: #0f172a;
}
.eb-sb-h1 em {
  font-style: normal;
  background: linear-gradient(96deg, #2563eb, #0891b2 52%, #14b8a6);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.eb-sb-sub {
  margin: 0.45em 0 0;
  max-width: 64em;
  font-size: 1.48em;
  line-height: 1.4;
  color: #475569;
}
.eb-sb-sub b { color: #0f172a; font-weight: 700; }

/* ---------- the electerm window ---------- */
.eb-sb-app {
  position: absolute;
  left: 50%;
  bottom: 5.4%;
  transform: translateX(-50%);
  width: 92em;
  background: var(--eb-sb-main);
  border-radius: 0.8em;
  box-shadow: 0 1.3em 2.6em rgba(15, 23, 42, 0.32), 0 0 2.4em rgba(8, 145, 178, 0.22);
  overflow: hidden;
  animation: eb-sb-glow 4.6s ease-in-out infinite;
}
@keyframes eb-sb-glow {
  0%, 100% { box-shadow: 0 1.3em 2.6em rgba(15, 23, 42, 0.32), 0 0 2.4em rgba(8, 145, 178, 0.2); }
  50% { box-shadow: 0 1.3em 2.6em rgba(15, 23, 42, 0.34), 0 0 3.4em rgba(20, 184, 166, 0.38); }
}

/* ---------- tab bar ---------- */
.eb-sb-tabbar {
  display: flex;
  align-items: stretch;
  height: 3.2em;
  padding: 0 0.6em;
  background: var(--eb-sb-main-dark);
}
.eb-sb-tab {
  display: flex;
  align-items: center;
  gap: 0.5em;
  min-width: 13em;
  padding: 0 1em;
  background: var(--eb-sb-main);
  border-radius: 0.28em 0.28em 0 0;
  color: var(--eb-sb-text);
  white-space: nowrap;
}
.eb-sb-tab-status { width: 0.5em; height: 0.5em; border-radius: 50%; background: var(--eb-sb-success); flex: none; }
.eb-sb-tab-count {
  flex: none;
  height: 1.5em;
  padding: 0 0.35em;
  border-radius: 0.75em 0.16em 0.16em 0.75em;
  background: var(--eb-sb-primary);
  color: #fff;
  line-height: 1.5em;
  text-align: center;
}
.eb-sb-tab-name { font-size: 1.15em; font-weight: 600; }
.eb-sb-tab-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.2em;
  height: 1.2em;
  border-radius: 50%;
  background: var(--eb-sb-main-dark);
}
.eb-sb-tab-close svg { width: 0.62em; height: 0.62em; fill: var(--eb-sb-text); }
.eb-sb-tab-add,
.eb-sb-tabbar-caret {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  height: 1.8em;
  color: var(--eb-sb-text);
}
.eb-sb-tab-add { width: 1.6em; margin-left: 0.3em; }
.eb-sb-tab-add svg { width: 1em; height: 1em; fill: currentColor; }
.eb-sb-tabbar-caret { width: 1.5em; margin-left: auto; color: var(--eb-sb-text-dark); }
.eb-sb-tabbar-caret svg { width: 0.9em; height: 0.9em; fill: currentColor; }

/* ---------- sftp file manager: two panes ---------- */
.eb-sb-panel {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.3em;
  padding: 1.5em 1.4em 1.7em;
  background: var(--eb-sb-main);
}
.eb-sb-pane { position: relative; min-width: 0; }
.eb-sb-title {
  position: relative;
  display: flex;
  align-items: center;
  height: 3.1em;
  padding: 0 0.15em;
  color: var(--eb-sb-text);
  white-space: nowrap;
}
.eb-sb-title.is-remote { justify-content: flex-end; gap: 0.55em; }
.eb-sb-title-txt { font-size: 1.35em; overflow: hidden; text-overflow: ellipsis; }
.eb-sb-reload { flex: none; display: inline-flex; width: 1.25em; height: 1.25em; color: var(--eb-sb-text); }
.eb-sb-reload svg { width: 100%; height: 100%; fill: currentColor; }

/* the link toggle on the divider — .sftp-synchronized-browsing */
.eb-sb-link {
  position: absolute;
  right: -0.65em;
  bottom: -0.15em;
  transform: translate(50%, 50%);
  width: 3.4em;
  height: 2.35em;
  z-index: 8;
}
.eb-sb-toggle {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 0.55em;
  background: var(--eb-sb-main-lighter);
  color: var(--eb-sb-text);
  font: inherit;
  cursor: default;
}
.eb-sb-link.is-on .eb-sb-toggle { background: var(--eb-sb-primary); color: #fff; }
.eb-sb-ico { position: absolute; inset: 0; display: grid; place-items: center; transition: opacity 0.18s ease; }
.eb-sb-ico svg { width: 1.55em; height: 1.55em; fill: currentColor; transform: rotate(45deg); }
.eb-sb-ico-on { opacity: 0; }
.eb-sb-link.is-on .eb-sb-ico-on { opacity: 1; }
.eb-sb-link.is-on .eb-sb-ico-off { opacity: 0; }
.eb-sb-ring {
  position: absolute;
  inset: 0;
  border-radius: 0.55em;
  border: 0.14em solid #38bdf8;
  opacity: 0;
  pointer-events: none;
}
.eb-sb-tip {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 0.95em);
  transform: translateX(-50%);
  padding: 0.48em 0.72em;
  border-radius: 0.5em;
  background: rgba(0, 0, 0, 0.86);
  color: #fff;
  font-size: 1.05em;
  line-height: 1.3;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  z-index: 9;
}
.eb-sb-tip::before {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -0.22em;
  width: 0.44em;
  height: 0.44em;
  margin-left: -0.22em;
  background: rgba(0, 0, 0, 0.86);
  transform: rotate(45deg);
}

/* path bar */
.eb-sb-path {
  display: flex;
  align-items: center;
  gap: 0.4em;
  height: 3.6em;
  margin-top: 0.3em;
  padding: 0 0.8em;
  border: 1px solid #3c3c43;
  border-radius: 0.65em;
  background: #1b1b1f;
  color: var(--eb-sb-text);
  white-space: nowrap;
  overflow: hidden;
}
.eb-sb-picon { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 1.3em; height: 1.3em; color: #b9b9be; }
.eb-sb-picon svg { width: 100%; height: 100%; fill: currentColor; }
.eb-sb-up { border-radius: 0.25em; }
.eb-sb-up.is-flash { background: rgba(8, 204, 255, 0.35); color: #fff; box-shadow: 0 0 0 0.18em rgba(8, 204, 255, 0.35); }
.eb-sb-ppath { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-size: 1.25em; color: #ececef; }
.eb-sb-pend { margin-left: 0.2em; }

/* file table */
.eb-sb-cols { display: flex; align-items: center; height: 2.7em; padding: 0 0.85em; color: var(--eb-sb-text-dark); white-space: nowrap; }
.eb-sb-col-name { flex: 1; font-size: 1.02em; }
.eb-sb-col-size { flex: none; width: 5.6em; text-align: right; font-size: 1.02em; }
.eb-sb-col-mod { flex: none; width: 9.6em; text-align: right; font-size: 1.02em; }
.eb-sb-list { position: relative; height: 21.75em; overflow: hidden; }
.eb-sb-fset { position: absolute; inset: 0; opacity: 0; }
.eb-sb-fset:first-child { opacity: 1; }
.eb-sb-row {
  display: flex;
  align-items: center;
  gap: 0.55em;
  height: 4.35em;
  padding: 0 0.85em;
  color: #d7d7db;
  white-space: nowrap;
  border-left: 0.18em solid transparent;
}
.eb-sb-row.is-parent { color: #a9a9b0; }
.eb-sb-row.is-open { border-left-color: var(--eb-sb-primary); background: rgba(8, 204, 255, 0.16); }
.eb-sb-ficon { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 1.5em; height: 1.5em; }
.eb-sb-ficon svg { width: 100%; height: 100%; fill: #9aa4b2; }
.eb-sb-ficon.is-dir svg { fill: var(--eb-sb-blue); }
.eb-sb-fname { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-size: 1.42em; }
.eb-sb-fsize { flex: none; width: 5.6em; text-align: right; font-size: 1.02em; color: var(--eb-sb-text-dark); }
.eb-sb-fmod { flex: none; width: 9.6em; text-align: right; font-size: 1.02em; color: var(--eb-sb-text-dark); }
.eb-sb-flash {
  position: absolute;
  inset: -0.1em;
  border-radius: 0.45em;
  box-shadow: inset 0 0 0 0.16em rgba(8, 204, 255, 0.9);
  opacity: 0;
  pointer-events: none;
  z-index: 6;
}
.eb-sb-beam {
  position: absolute;
  top: 1.2em;
  bottom: 1.4em;
  left: 50%;
  width: 0.2em;
  margin-left: -0.1em;
  border-radius: 999px;
  background: linear-gradient(180deg, transparent, #38bdf8 18%, #a5f3fc 50%, #38bdf8 82%, transparent);
  opacity: 0;
  pointer-events: none;
  z-index: 5;
  filter: blur(0.03em);
}

/* pointer + click ripple */
.eb-sb-pointer {
  position: absolute;
  width: 1.5em;
  height: 2em;
  opacity: 0;
  filter: drop-shadow(0 0.08em 0.16em rgba(0, 0, 0, 0.4));
  pointer-events: none;
  z-index: 20;
}
.eb-sb-ripple {
  position: absolute;
  width: 1.1em;
  height: 1.1em;
  border: 0.16em solid #38bdf8;
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  z-index: 19;
}

/* ---------- card (blog index) variant ---------- */
.eb-sb[data-variant='card'] .eb-sb-app {
  bottom: auto;
  top: 50%;
  transform: translate(-50%, -50%);
}

@media (prefers-reduced-motion: reduce) {
  .eb-sb-dots,
  .eb-sb-spark,
  .eb-sb-app { animation: none; }
}
`

function injectStyle () {
  if (document.getElementById(STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = CSS
  document.head.appendChild(style)
}

function clamp (v, min, max) {
  return Math.max(min, Math.min(max, v))
}

function seg (t, from, to) {
  return clamp((t - from) / (to - from), 0, 1)
}

function easeOut (p) {
  return 1 - Math.pow(1 - p, 3)
}

function easeInOut (p) {
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
}

function pulse (p) {
  return Math.sin(Math.PI * clamp(p, 0, 1))
}

function mount (host) {
  if (host.getAttribute('data-eb-mounted')) return
  host.setAttribute('data-eb-mounted', '1')

  const doc = host.ownerDocument
  const variant = host.getAttribute('data-eb-banner') === 'card' ? 'card' : 'hero'
  const cn = /^zh/i.test(doc.documentElement.lang || '')
  const L = cn ? L10N.cn : L10N.en
  const root = document.createElement('div')
  root.className = 'eb-sb'
  root.setAttribute('data-variant', variant)
  root.setAttribute('role', 'img')
  root.setAttribute('aria-label', L.aria)
  root.innerHTML = markup(variant, cn)
  host.appendChild(root)

  const panes = root.querySelectorAll('.eb-sb-pane')
  const el = {
    app: root.querySelector('.eb-sb-app'),
    link: root.querySelector('.eb-sb-link'),
    toggle: root.querySelector('.eb-sb-toggle'),
    ring: root.querySelector('.eb-sb-ring'),
    tip: root.querySelector('.eb-sb-tip'),
    lpath: root.querySelector('[data-path="local"]'),
    rpath: root.querySelector('[data-path="remote"]'),
    lsets: panes[0].querySelectorAll('.eb-sb-fset'),
    rsets: panes[1].querySelectorAll('.eb-sb-fset'),
    flashes: root.querySelectorAll('.eb-sb-flash'),
    beam: root.querySelector('.eb-sb-beam'),
    hlSrc: root.querySelectorAll('[data-hl="src-local"], [data-hl="src-remote"]'),
    hlAssets: root.querySelectorAll('[data-hl="assets-local"], [data-hl="assets-remote"]'),
    ups: root.querySelectorAll('.eb-sb-up'),
    pointer: root.querySelector('.eb-sb-pointer'),
    ripple: root.querySelector('.eb-sb-ripple'),
    toggleTarget: root.querySelector('.eb-sb-toggle'),
    localSrcTarget: root.querySelector('[data-hl="src-local"]'),
    remoteAssetsTarget: root.querySelector('[data-hl="assets-remote"]'),
    remoteUpTarget: root.querySelector('[data-target="remote-up"]')
  }

  // 1em === 1% of the banner width, so the whole design scales with it.
  const fit = () => {
    const w = root.clientWidth
    if (w) root.style.fontSize = (w / 100) + 'px'
  }
  fit()
  if (window.ResizeObserver) {
    new window.ResizeObserver(fit).observe(root)
  } else {
    window.addEventListener('resize', fit)
  }

  // Pointer targets, measured once and on resize.
  let steps = []
  let clicks = []
  function pct (node, fx, fy) {
    const r = root.getBoundingClientRect()
    const b = node ? node.getBoundingClientRect() : null
    if (!r.width || !r.height || !b || !b.width) return { x: 50, y: 50 }
    return {
      x: ((b.left + b.width * (fx === undefined ? 0.5 : fx) - r.left) / r.width) * 100,
      y: ((b.top + b.height * (fy === undefined ? 0.5 : fy) - r.top) / r.height) * 100
    }
  }
  function measure () {
    const start = { x: 86, y: 82 }
    const pToggle = pct(el.toggleTarget, 0.8, 0.78)
    const pLocalSrc = pct(el.localSrcTarget)
    const pRemoteAssets = pct(el.remoteAssetsTarget)
    const pRemoteUp = pct(el.remoteUpTarget)
    steps = [
      { from: start, to: pToggle, a: T.move0[0], b: T.move0[1] },
      { from: pToggle, to: pLocalSrc, a: T.move1[0], b: T.move1[1] },
      { from: pLocalSrc, to: pRemoteAssets, a: T.move2[0], b: T.move2[1] },
      { from: pRemoteAssets, to: pRemoteUp, a: T.move3[0], b: T.move3[1] }
    ]
    clicks = [
      { t: T.toggleAt, p: pToggle },
      { t: T.click1, p: pLocalSrc },
      { t: T.click2, p: pRemoteAssets },
      { t: T.click3, p: pRemoteUp }
    ]
  }
  measure()
  window.addEventListener('resize', measure)

  function pointerAt (t) {
    let pos = steps[0].from
    for (const s of steps) {
      if (t < s.a) break
      const q = easeInOut(seg(t, s.a, s.b))
      pos = {
        x: s.from.x + (s.to.x - s.from.x) * q,
        y: s.from.y + (s.to.y - s.from.y) * q
      }
    }
    return pos
  }

  function frame (t) {
    const intro = easeOut(seg(t, 0, 380))
    const gone = easeInOut(seg(t, T.fadeFrom, T.fadeTo))
    const vis = Math.min(intro, 1 - gone)

    const p1 = easeOut(seg(t, T.click1 + 100, T.click1 + 620))
    const p2 = easeOut(seg(t, T.click2 + 100, T.click2 + 620))
    const p3 = easeOut(seg(t, T.click3 + 100, T.click3 + 620))

    el.app.style.opacity = vis.toFixed(3)

    // link toggle: off -> on, ring pulse on click
    const on = t >= T.toggleAt
    el.link.classList.toggle('is-on', on)
    const tp = pulse(seg(t, T.toggleAt, T.toggleAt + 620))
    el.toggle.style.transform = 'scale(' + (1 + 0.12 * tp).toFixed(3) + ')'
    el.ring.style.opacity = (tp * 0.9).toFixed(3)
    el.ring.style.transform = 'scale(' + (1 + tp * 0.9).toFixed(3) + ')'
    const tipP = easeOut(seg(t, T.tipIn[0], T.tipIn[1])) * (1 - easeInOut(seg(t, T.tipOut[0], T.tipOut[1])))
    el.tip.style.opacity = tipP.toFixed(3)

    // both path bars follow the current level
    let level = 0
    if (p3 > 0) level = 1
    else if (p2 > 0) level = 2
    else if (p1 > 0) level = 1
    const lp = PATHS.local[level]
    const rp = PATHS.remote[level]
    if (el.lpath.textContent !== lp) el.lpath.textContent = lp
    if (el.rpath.textContent !== rp) el.rpath.textContent = rp

    // file lists cross-fade together
    const setOp = [1 - p1, p1 * (1 - p2) + p3, p2 * (1 - p3)]
    const setY = [0, p2 > 0 ? (1 - p3) * 0.45 : (p1 > 0 ? (1 - p1) * 0.45 : 0), p2 > 0 ? (1 - p2) * 0.45 : 0]
    for (let i = 0; i < 3; i++) {
      const op = setOp[i].toFixed(3)
      const tr = 'translateY(' + setY[i].toFixed(3) + 'em)'
      el.lsets[i].style.opacity = op
      el.lsets[i].style.transform = tr
      el.rsets[i].style.opacity = op
      el.rsets[i].style.transform = tr
    }

    // matching rows flash on each paired move
    const hl1 = t >= T.click1 && t < T.click1 + 680
    const hl2 = t >= T.click2 && t < T.click2 + 680
    const hl3 = t >= T.click3 && t < T.click3 + 680
    for (const n of el.hlSrc) n.classList.toggle('is-open', hl1)
    for (const n of el.hlAssets) n.classList.toggle('is-open', hl2)
    for (const n of el.ups) n.classList.toggle('is-flash', hl3)

    const sync = Math.max(
      pulse(seg(t, T.click1, T.click1 + 680)),
      pulse(seg(t, T.click2, T.click2 + 680)),
      pulse(seg(t, T.click3, T.click3 + 680))
    )
    for (const f of el.flashes) f.style.opacity = (sync * 0.85).toFixed(3)
    el.beam.style.opacity = (sync * 0.9).toFixed(3)

    // pointer
    const pos = pointerAt(t)
    el.pointer.style.left = pos.x.toFixed(2) + '%'
    el.pointer.style.top = pos.y.toFixed(2) + '%'
    el.pointer.style.opacity = (seg(t, T.move0[0], T.move0[0] + 260) * (1 - gone)).toFixed(3)

    // click ripple
    let active = null
    for (const c of clicks) {
      if (t >= c.t && t < c.t + 500) {
        active = c
        break
      }
    }
    if (active) {
      const r = seg(t, active.t, active.t + 500)
      el.ripple.style.opacity = ((1 - r) * (1 - gone)).toFixed(3)
      el.ripple.style.left = active.p.x.toFixed(2) + '%'
      el.ripple.style.top = active.p.y.toFixed(2) + '%'
      el.ripple.style.transform = 'translate(-50%, -50%) scale(' + (0.4 + r * 2.6).toFixed(3) + ')'
    } else {
      el.ripple.style.opacity = '0'
    }
  }

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    frame(5300)
    return
  }

  // Pause the loop while the banner is scrolled out of view.
  const state = { raf: null }
  const start = performance.now()
  const tick = (now) => {
    frame((now - start) % PERIOD)
    state.raf = window.requestAnimationFrame(tick)
  }
  const play = () => {
    if (state.raf === null) state.raf = window.requestAnimationFrame(tick)
  }
  const pause = () => {
    if (state.raf !== null) {
      window.cancelAnimationFrame(state.raf)
      state.raf = null
    }
  }

  if (window.IntersectionObserver) {
    new window.IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) play()
      else pause()
    }, { threshold: 0 }).observe(root)
  } else {
    play()
  }
}

// The path this module was served from, e.g. /blogs/my-post/banner.js.
function selfPath () {
  try {
    return new URL(import.meta.url).pathname
  } catch (err) {
    return ''
  }
}

export function initBanners (doc = document) {
  injectStyle()
  const self = selfPath()
  const hosts = doc.querySelectorAll('[data-eb-banner]')
  for (const host of hosts) {
    // The blog index loads every post's banner module, so a mount has to be
    // the one this module was loaded for. A host with no data-eb-banner-src
    // (a test harness) is fair game for any module.
    const src = host.getAttribute('data-eb-banner-src')
    if (src && self && src !== self) continue
    mount(host)
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initBanners())
  } else {
    initBanners()
  }
}
