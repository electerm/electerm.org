// Split view layout demo. The index thumbnail is already inside a link.
const positions = ['auto', 'left', 'right', 'top', 'bottom']
const cycle = ['left', 'bottom', 'right', 'top']

const css = `
.eb-layout {
  container-type: inline-size;
  border-radius: var(--radius-lg, 12px);
  overflow: hidden;
  color: #132640;
  background:
    radial-gradient(#2f538325 0.85px, transparent 1px) 0 0 / 16px 16px,
    linear-gradient(120deg, #c6f5ed, #e1f0ff 48%, #c9c4ff);
  text-align: left;
  font-family: system-ui, sans-serif;
  line-height: 1.2;
}
.eb-layout *, .eb-layout *::before { box-sizing: border-box; }
.eb-layout .demo { padding: 3.8cqw 5cqw 5cqw; }
.eb-layout .controls, .eb-layout .options, .eb-layout .bar,
.eb-layout .row, .eb-layout .path { display: flex; align-items: center; }
.eb-layout .controls { gap: 1.6cqw; margin-bottom: 3cqw; }
.eb-layout .label {
  margin-right: auto;
  font-weight: 750;
  font-size: 3.6cqw;
  letter-spacing: -.04em;
}
.eb-layout .options, .eb-layout .play {
  background: #ffffffd9;
  box-shadow: 0 .35cqw 1cqw #2d47751a, 0 0 0 1px #17367312;
  border-radius: 1.6cqw;
}
.eb-layout .options { padding: .55cqw; }
.eb-layout button, .eb-layout .option {
  border: 0;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 0;
  color: #33486a;
  font: 650 2.05cqw system-ui, sans-serif;
}
.eb-layout button { cursor: pointer; }
.eb-layout .option {
  width: 8.2cqw;
  height: 5.9cqw;
  background: transparent;
  border-radius: 1.1cqw;
}
.eb-layout .option:first-child { width: 10cqw; }
.eb-layout .play { width: 7cqw; height: 7cqw; }
.eb-layout button:hover { background: #dce6fa; }
.eb-layout button:focus-visible { outline: 2px solid #183aad; outline-offset: 2px; }
.eb-layout .option[aria-pressed=true] { background: #304fd2; color: white; }
.eb-layout svg { display: block; width: 2.5cqw; height: 2.5cqw; fill: currentColor; }
.eb-layout .preview {
  display: flex;
  width: 4.2cqw;
  height: 3.2cqw;
  border: .25cqw solid currentColor;
  padding: .3cqw;
  border-radius: .65cqw;
}
.eb-layout .preview::before { content: ''; background: currentColor; flex: 0 0 50%; border-radius: .15cqw; }
.eb-layout .right { flex-direction: row-reverse; }
.eb-layout .top { flex-direction: column; }
.eb-layout .bottom { flex-direction: column-reverse; }
.eb-layout .window {
  background: #11192c;
  color: #ecf1fa;
  box-shadow: 0 2cqw 4cqw -1cqw #16214c59;
  border-radius: 1.8cqw;
  overflow: hidden;
  font: 2cqw/1.5 Consolas, 'Liberation Mono', monospace;
}
.eb-layout .bar {
  height: 5.6cqw;
  justify-content: center;
  background: #243149;
  color: #dfe9ff;
  position: relative;
  font-size: 1.8cqw;
}
.eb-layout .bar::before {
  content: '';
  position: absolute;
  left: 2.3cqw;
  width: 1.35cqw;
  height: 1.35cqw;
  border-radius: 50%;
  background: #ff837d;
  box-shadow: 2.35cqw 0 #ffd16a, 4.7cqw 0 #54dbab;
}
.eb-layout .bar svg { position: absolute; right: 2.3cqw; color: #ffac6e; }
.eb-layout .panes { display: grid; height: 32cqw; grid-template: "term files" 100% / 1fr 1fr; overflow: hidden; }
.eb-layout [data-side=right] { grid-template-areas: "files term"; }
.eb-layout [data-side=top] { grid-template: "term" 1fr "files" 1fr / 100%; }
.eb-layout [data-side=bottom] { grid-template: "files" 1fr "term" 1fr / 100%; }
.eb-layout :is([data-side=top], [data-side=bottom]) .row:nth-child(n+4) { display: none; }
.eb-layout .term, .eb-layout .files { overflow: hidden; padding: 2.1cqw 2.5cqw; }
.eb-layout .term { grid-area: term; background: #0d1728; }
.eb-layout .cmd { margin-bottom: 1cqw; }
.eb-layout .cmd b, .eb-layout .log b { color: #63e7bf; }
.eb-layout .cmd span { color: #8fc6ff; }
.eb-layout .log { color: #d2dded; overflow-wrap: anywhere; }
.eb-layout .log span { color: #9bafc9; }
.eb-layout .log em { color: #ffcc83; font-style: normal; }
.eb-layout .cursor { display: block; width: 1.25cqw; height: 2.2cqw; background: #63e7bf; margin-top: .6cqw; }
.eb-layout .files { grid-area: files; background: #1b2740; }
.eb-layout .path { gap: 1.2cqw; color: #c6d6f4; margin-bottom: 1cqw; }
.eb-layout .path svg { color: #ffcc83; }
.eb-layout .path b { margin-left: auto; font: 600 1.7cqw system-ui, sans-serif; color: #a0b6df; }
.eb-layout .row {
  padding: 0 1cqw;
  height: 4.5cqw;
  gap: 1.2cqw;
  border-radius: .65cqw;
}
.eb-layout .row svg { color: #aabce0; }
.eb-layout .row span { margin-left: auto; color: #b7c7e3; font-size: .9em; }
.eb-layout .row.selected { background: #32487a; }
.eb-layout .selected svg { color: #99bbff; }
.eb-layout .log .request { color: #d2dded; display: inline-block; }
[data-eb-banner=hero] .eb-layout { container-name: layout-hero; }
@container layout-hero (max-width: 480px) {
  .eb-layout .demo { padding: 4cqw; }
  .eb-layout .panes { height: 60cqw; }
  .eb-layout .bar { height: 8cqw; font-size: 2.7cqw; }
  .eb-layout .window { font-size: 3cqw; }
  .eb-layout .row { height: 6.5cqw; }
  .eb-layout :is([data-side=top], [data-side=bottom]) .row:nth-child(4) { display: flex; }
  .eb-layout .option { width: 9cqw; height: 8cqw; font-size: 2.8cqw; }
  .eb-layout .option:first-child { width: 12cqw; }
  .eb-layout .play { width: 9cqw; height: 9cqw; }
  .eb-layout .preview { width: 5.4cqw; height: 4.3cqw; }
  .eb-layout .path b { font-size: 2.3cqw; }
  .eb-layout .row span, .eb-layout .cmd span { display: none; }
  .eb-layout .cursor { width: 1.8cqw; height: 3.4cqw; }
}
`

function icon (path) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
}

const fileIcon = icon('M5 2h9l5 5v15H5z M13 3v6h5L13 3M8 12v1h8v-1zM8 16v1h6v-1z')
const folderIcon = icon('M2 5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v1H2zM2 10h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z')
const splitIcon = icon('M1 3h9v18H1zM3 5v14h5V5zM14 3h9v18h-9zM16 5v14h5V5z')

function session () {
  const files = [['app.log', '24 KB'], ['access.log', '18 KB'], ['error.log', '2 KB'], ['worker.log', '6 KB'], ['debug.log', '9 KB']]
  return `
    <div class="window" aria-hidden="true">
      <div class="bar">dev@web-01 ${splitIcon}</div>
      <div class="panes" data-side="left">
        <div class="term">
          <div class="cmd"><b>❯</b> <span>/var/log $</span> tail -f app.log</div>
          <div class="log"><span>09:41:02</span> <b>200</b> GET <span class="request">/orders?state=open <em>24ms</em></span></div>
          <div class="log"><span>09:41:03</span> <b>200</b> GET <span class="request">/users?active=true <em>12ms</em></span></div>
          <i class="cursor"></i>
        </div>
        <div class="files">
          <div class="path">${folderIcon} /var/log <b>SFTP</b></div>
          ${files.map(([name, size], i) => `<div class="row${i ? '' : ' selected'}">${fileIcon}${name}<span>${size}</span></div>`).join('')}
        </div>
      </div>
    </div>`
}

function mount (host) {
  const hero = host.dataset.ebBanner === 'hero'
  const cn = host.ownerDocument.documentElement.lang.startsWith('zh')
  const title = cn ? '终端 · 布局' : 'Terminal · Layout'
  const labels = cn
    ? ['自动', '终端在左', '终端在右', '终端在上', '终端在下']
    : ['Auto', 'Terminal left', 'Terminal right', 'Terminal above', 'Terminal below']
  const tag = hero ? 'button' : 'span'
  const options = positions.map((position, i) => {
    const content = i ? `<span class="preview ${position}"></span>` : labels[i]
    return `<${tag} class="option" title="${labels[i]}" aria-label="${labels[i]}">${content}</${tag}>`
  })
  const root = host.ownerDocument.createElement('div')
  root.className = 'eb-layout'
  root.innerHTML = `
    <div class="demo">
      <div class="controls">
        <div class="label">${title}</div>
        <div class="options">${options.join('')}</div>
        ${hero ? '<button class="play"></button>' : ''}
      </div>
      ${session()}
    </div>`
  if (!hero) root.setAttribute('aria-hidden', 'true')
  host.append(root)

  const panes = root.querySelector('.panes')
  const buttons = root.querySelectorAll('.option')
  const play = root.querySelector('.play')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let playing = !reduced.matches
  let visible = false
  let selected = 'left'
  let timer

  function show (position) {
    selected = position
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', positions[i] === selected))
    const auto = panes.clientWidth > panes.clientHeight * 1.6 ? 'left' : 'top'
    const side = selected === 'auto' ? auto : selected
    if (side === panes.dataset.side) return
    panes.dataset.side = side
    if (!reduced.matches) {
      const x = side === 'left' ? -1 : side === 'right' ? 1 : 0
      const y = side === 'top' ? -1 : side === 'bottom' ? 1 : 0
      for (const pane of panes.children) {
        const offset = pane === panes.firstElementChild ? 12 : -12
        pane.animate([
          { opacity: 0.3, transform: `translate(${x * offset}%, ${y * offset}%)` },
          { opacity: 1, transform: 'none' }
        ], { duration: 380, easing: 'ease-out' })
      }
    }
  }

  function update () {
    window.clearInterval(timer)
    if (visible && playing) {
      timer = window.setInterval(() => show(cycle[(cycle.indexOf(selected) + 1) % cycle.length]), 2700)
    }
    if (play) {
      play.title = playing ? (cn ? '暂停演示' : 'Pause demo') : (cn ? '播放演示' : 'Play demo')
      play.setAttribute('aria-label', play.title)
      play.innerHTML = icon(playing ? 'M5 3h5v18H5zM14 3h5v18h-5z' : 'M5 2v20l16-10z')
    }
  }

  if (hero) {
    buttons.forEach((button, i) => {
      button.onclick = () => {
        playing = false
        show(positions[i])
        update()
      }
    })
    play.onclick = () => {
      playing = !playing
      update()
    }
    new window.ResizeObserver(() => {
      if (selected === 'auto') show(selected)
    }).observe(panes)
  }

  show(selected)
  update()
  reduced.addEventListener('change', () => {
    playing = !reduced.matches
    update()
  })
  new window.IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  }).observe(root)
}

export function initBanners (doc = document) {
  const path = new URL(import.meta.url).pathname
  for (const host of doc.querySelectorAll('[data-eb-banner]')) {
    if (host.dataset.ebBannerSrc && host.dataset.ebBannerSrc !== path) continue
    if (host.querySelector('.eb-layout')) continue
    if (!doc.getElementById('eb-layout-style')) {
      const style = doc.createElement('style')
      style.id = 'eb-layout-style'
      style.textContent = css
      doc.head.append(style)
    }
    mount(host)
  }
}

if (typeof document !== 'undefined') initBanners()
