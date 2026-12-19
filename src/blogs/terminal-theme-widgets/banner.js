// Each sample uses the widget's background, text, cursor and ANSI colors 0–7.
// Both ANSI-only samples sit on the same Auto Day/Night night theme.
const pairs = [
  [
    ['07:00', '#f8fafc #202c3c #075baf #202938 #ab2433 #176436 #8f5400 #194eab #833f96 #00636b #566275'],
    ['19:00', '#111822 #dce5ee #88dbff #73859c #ff8288 #87d9a2 #f0c674 #80baff #d7a1f3 #65d4d8 #d2dbe8']
  ],
  [
    ['13:00', '#243447 #ecf5ff #81eaff #9eafc2 #ff939b #85e6ad #f5d786 #85c4ff #d6a9ff #7fdfed #dfeafb'],
    ['01:00', '#181415 #d9c6aa #eeb376 #95837f #ee8f79 #b8c885 #e8bc75 #99b3d2 #d6a0b6 #8ac3b6 #d3c4b8']
  ],
  [
    [['黑底白字', 'White on black'], '#000000 #ffffff #ffff00 #999999 #ff8585 #63e68b #ffd34f #80baff #f099ff #4ed6e0 #dddddd'],
    [['白底黑字', 'Black on white'], '#ffffff #000000 #003399 #000000 #860018 #005021 #613800 #002c89 #5b176f #00484e #383838']
  ],
  [
    [['暖色深底', 'Warm dark'], '#241f1a #e4d4b7 #f1b872 #998670 #df8d76 #aabf82 #dabc72 #8bb0bf #c89db3 #8bc0aa #d8c6a9'],
    [['米色纸张', 'Cream paper'], '#f5ecd8 #453b2e #945225 #382e25 #903e2d #425e2d #79521d #365474 #744563 #2b605c #5c5142']
  ],
  [
    [['鲜明', 'Vivid'], '#111822 #dce5ee #88dbff #808c9c #ff646e #46da87 #ffc14d #58aaff #d787ff #3bd3dc #d4dce6'],
    [['柔和', 'Muted'], '#111822 #dce5ee #88dbff #87929f #e29390 #9ac89d #dec187 #8eb6dc #c5a1d8 #82c3c6 #cdd3dd']
  ]
]

const css = `
.eb-palettes {
  container-type: inline-size;
  background: #263449;
  border: 1px solid #47566d;
  border-radius: var(--radius-lg, 12px);
  overflow: hidden;
}
.eb-palettes .choices {
  display: flex;
  flex-wrap: wrap;
  padding: 10px;
  gap: 4px;
}
.eb-palettes button {
  flex: auto;
  background: transparent;
  color: #e1eaf8;
  font: 600 14px/1.4 system-ui, sans-serif;
  border: none;
  border-radius: 6px;
  padding: 9px 8px;
  cursor: pointer;
}
.eb-palettes button:hover { background: #40526b; }
.eb-palettes button[aria-pressed=true] { background: #b3eddb; color: #0b3935; }
.eb-palettes button:focus-visible { outline: 2px solid white; }
@container (max-width: 520px) {
  .eb-palettes button { flex: 1 0 30%; font-size: 13px; padding-inline: 3px; }
}
.eb-palettes .samples { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; }
.eb-palettes .pane {
  padding: 3cqw 4cqw 4cqw;
  font: 500 clamp(12px, 4cqw, 20px)/1.45 Consolas, monospace;
  text-align: left;
}
.eb-palettes .caption {
  display: flex;
  align-items: center;
  gap: 1.3cqw;
  font: 700 0.94em/1.5 system-ui, sans-serif;
  margin-bottom: 2.4cqw;
}
.eb-palettes .caption::after {
  content: '';
  flex: 1;
  height: 1px;
  background: currentColor;
  opacity: .25;
}
.eb-palettes .cursor { display: inline-block; width: .58em; height: 1.1em; vertical-align: -.18em; }
.eb-palettes .strip { display: flex; gap: .65cqw; margin-top: 2.6cqw; }
.eb-palettes .strip i { flex: 1; height: 2.5cqw; border-radius: .45cqw; }
`

function sample ([label, colors], cn) {
  const [background, text, cursor, ...ansi] = colors.split(' ')
  const caption = Array.isArray(label) ? label[cn ? 0 : 1] : label
  return `<div class="pane" style="background:${background};color:${text}">
    <div class="caption">${caption}</div>
    <div><span style="color:${ansi[4]}">$</span> git diff</div>
    <div style="color:${ansi[6]}">@@ -1 +1 @@</div>
    <div style="color:${ansi[1]}">-port = 3000</div>
    <div style="color:${ansi[2]}">+port = 8080</div>
    <div><span style="color:${ansi[4]}">$</span> <span class="cursor" style="background:${cursor}"></span></div>
    <div class="strip">${ansi.map(color => `<i style="background:${color}"></i>`).join('')}</div>
  </div>`
}

export function initBanners (doc = document) {
  const path = new URL(import.meta.url).pathname
  const cn = doc.documentElement.lang.startsWith('zh')
  const labels = cn
    ? ['自动昼夜', '动态时间', '高对比度', '护眼模式', 'ANSI 色板']
    : ['Day/night', 'Dynamic time', 'High contrast', 'Eye care', 'ANSI palette']

  for (const host of doc.querySelectorAll(`[data-eb-banner-src="${path}"]`)) {
    if (host.querySelector('.eb-palettes')) continue
    const hero = host.dataset.ebBanner === 'hero'
    const buttons = labels.map(label => `<button type="button">${label}</button>`).join('')
    host.innerHTML = `<style>${css}</style><div class="eb-palettes">
      ${hero ? `<div class="choices">${buttons}</div>` : ''}
      <div class="samples" aria-live="polite"></div>
    </div>`
    const samples = host.querySelector('.samples')
    const controls = host.querySelectorAll('button')
    function show (index) {
      controls.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
      samples.innerHTML = pairs[index].map(pair => sample(pair, cn)).join('')
    }
    if (!hero) samples.setAttribute('aria-hidden', 'true')
    controls.forEach((button, i) => { button.onclick = () => show(i) })
    show(0)
  }
}

if (typeof document !== 'undefined') initBanners()
