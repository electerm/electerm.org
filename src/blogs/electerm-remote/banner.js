const desktop = `
  <rect width="208" height="120" rx="5" fill="#8075df"/>
  <circle cx="165" cy="38" r="23" fill="#ffd7a4"/>
  <path d="M0 94L70 36l49 33 24-16 20 16 45-37v81H0" fill="#544cb1"/>
  <path d="M0 84l42-34 73 49 58-26 35 18v24q0 5-5 5H5q-5 0-5-5Z" fill="#303376"/>
  <rect x="22" y="18" width="118" height="82" rx="6" fill="#101d34" stroke="#a7b1ec"/>
  <circle cx="33" cy="28" r="3" fill="#ff9387"/>
  <circle cx="43" cy="28" r="3" fill="#ffcf88"/>
  <circle cx="53" cy="28" r="3" fill="#6fe2bc"/>
  <g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M36 45l7 6-7 6m0 14 7 6-7 6" stroke="#6fe2bc"/>
    <path d="M54 51h37m10 0h12M54 82h12" stroke="#bfdbff"/>
  </g>
  <path d="M122 65l7 32 7-9 8 14 7-4-8-14 12-1Z" stroke="#121c3a" stroke-width="2" fill="white"/>`

const screens = `
  <svg viewBox="0 0 640 176" aria-hidden="true">
    <g fill="#a1b3ca">
      <path d="M144 132h32l4 28h-40Z" fill="#687e98"/>
      <rect x="113" y="158" width="94" height="7" rx="3"/>
      <rect x="50" y="6" width="220" height="132" rx="10"/>
      <rect x="370" y="25" width="220" height="132" rx="10"/>
      <path d="M350 155h260l-9 8q-3 2-10 2H369q-7 0-10-2Z"/>
    </g>
    <g transform="translate(56 12)">${desktop}</g>
    <rect x="376" y="31" width="208" height="120" rx="5" fill="#162741"/>
    <g class="remote-feed">
      <g transform="translate(376 31)">${desktop}</g>
      <path d="M290 72h60l-9-9m9 27h-60l9 9" stroke="#6fe2bc" fill="none" stroke-width="4"
        stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>`

const css = `
.eb-remote {
  container-type: inline-size;
  background: #0c1729;
  border: 1px solid #30425b;
  border-radius: var(--radius-lg, 12px);
  color: #eef4ff;
  font: 500 16px/1.5 system-ui, sans-serif;
  text-align: center;
  overflow: hidden;
}
.eb-remote .remote-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: #172740;
  color: #c4d3eb;
  font-size: clamp(12px, 3.6cqw, 16px);
  padding: 12px 4cqw;
}
.eb-remote [role=status] { color: #6fe2bc; }
.eb-remote[data-state=waiting] [role=status] { color: #ffcf88; }
.eb-remote[data-state=idle] [role=status] { color: #c4d3eb; }
.eb-remote:not([data-state=sharing]) .remote-feed { display: none; }
.eb-remote svg { display: block; width: 100%; margin: 4cqw 0 2cqw; }
.eb-remote .remote-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  font-size: clamp(13px, 4cqw, 18px);
  padding-bottom: 4cqw;
}
.eb-remote button {
  display: block;
  width: 84%;
  max-width: 200px;
  margin: 10px auto 0;
  padding: 10px 2px;
  border-radius: 8px;
  border: 1px solid #567395;
  background: #203654;
  color: inherit;
  font: 500 clamp(13px, 3.7cqw, 16px)/1.4 system-ui, sans-serif;
  cursor: pointer;
}
.eb-remote button:enabled:hover { background: #34537b; }
.eb-remote button:focus-visible { outline: 2px solid #6fe2bc; outline-offset: 2px; }
.eb-remote button:disabled { opacity: .5; cursor: default; }
`

export function initBanners (doc = document) {
  const path = new URL(import.meta.url).pathname
  const cn = doc.documentElement.lang.startsWith('zh')
  const states = cn
    ? {
        sharing: ['正在共享桌面', '停止共享', '断开连接'],
        waiting: ['等待连接', '停止监听', '重新连接'],
        idle: ['就绪', '启动共享', '连接']
      }
    : {
        sharing: ['Sharing desktop', 'Stop sharing', 'Disconnect'],
        waiting: ['Waiting for connection', 'Stop listening', 'Reconnect'],
        idle: ['Ready', 'Start sharing', 'Connect']
      }

  for (const host of doc.querySelectorAll(`[data-eb-banner-src="${path}"]`)) {
    if (host.querySelector('.eb-remote')) continue
    const hero = host.dataset.ebBanner === 'hero'
    const header = `<div class="remote-demo">${cn ? 'Electerm Remote 演示' : 'Electerm Remote demo'}<span role="status"></span></div>`
    const button = hero ? '<button type="button"></button>' : ''
    host.innerHTML = `<style>${css}</style><div class="eb-remote" data-state="sharing">
      ${hero ? header : ''}
      ${screens}
      <div class="remote-pair">
        <div>${cn ? '主机' : 'Host'}${button}</div>
        <div>${cn ? '控制端' : 'Viewer'}${button}</div>
      </div>
    </div>`
    if (!hero) continue
    const demo = host.querySelector('.eb-remote')
    const status = demo.querySelector('[role=status]')
    const [share, connect] = demo.querySelectorAll('button')
    function show (state) {
      demo.dataset.state = state
      const [label, hostAction, viewerAction] = states[state]
      status.textContent = label
      share.textContent = hostAction
      connect.textContent = viewerAction
      connect.disabled = state === 'idle'
    }
    share.onclick = () => show(demo.dataset.state === 'idle' ? 'waiting' : 'idle')
    connect.onclick = () => show(demo.dataset.state === 'sharing' ? 'waiting' : 'sharing')
    show('sharing')
  }
}

if (typeof document !== 'undefined') initBanners()
