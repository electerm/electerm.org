const css = `
.eb-reload {
  container-type: inline-size;
  background: #0b1522;
  border: 1px solid #324457;
  border-radius: var(--radius-lg, 12px);
  color: #eff6ff;
  overflow: hidden;
  text-align: left;
  font-family: system-ui, sans-serif;
}
.eb-reload .bar, .eb-reload button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: clamp(12px, 2.5cqw, 18px) 5cqw;
  background: #162638;
}
.eb-reload .bar { font-size: clamp(12px, 3.7cqw, 15px); color: #c5d4e8; }
.eb-reload .host { display: flex; align-items: center; gap: .65em; color: #eff6ff; }
.eb-reload .host::before {
  content: '';
  width: .55em;
  height: .55em;
  background: #6ee7b7;
  border-radius: 50%;
}
.eb-reload .screen {
  padding: 4cqw 5cqw;
  font: clamp(10px, 3.9cqw, 18px)/1.8 ui-monospace, monospace;
  white-space: pre-wrap;
  min-height: 7.2em;
  box-sizing: content-box;
}
.eb-reload .prompt { color: #73e6c0; }
.eb-reload .time { color: #94aec9; }
.eb-reload .error { color: #ff9888; }
.eb-reload .request { background: #553e22; color: #ffda8e; }
.eb-reload .cursor { background: #73e6c0; display: inline-block; width: .6em; height: 1.1em; vertical-align: text-bottom; }
.eb-reload button {
  width: 100%;
  border: 0;
  text-align: left;
  font: 500 clamp(14px, 3.7cqw, 17px)/1.4 system-ui, sans-serif;
  color: inherit;
  cursor: pointer;
}
.eb-reload button:hover { background: #203449; }
.eb-reload button:focus-visible { outline: 2px solid #92caff; outline-offset: -3px; }
.eb-reload .switch {
  flex: none;
  padding: 3px;
  width: 46px;
  box-sizing: border-box;
  border-radius: 20px;
  background: #75849a;
}
.eb-reload .switch::before {
  content: '';
  display: block;
  background: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
}
.eb-reload [aria-checked=true] .switch { background: #0c947d; }
.eb-reload [aria-checked=true] .switch::before { margin-left: auto; }
`

export function initBanners (doc = document) {
  const path = new URL(import.meta.url).pathname
  const cn = doc.documentElement.lang.startsWith('zh')
  const preview = cn ? '重连效果预览' : 'Reconnect preview'
  const setting = cn ? '在重新加载时恢复终端会话' : 'Restore terminal session on reload'
  const control = `<button type="button" role="switch" aria-checked="true">
    ${setting}<span class="switch"></span>
  </button>`
  const prompt = '<span class="prompt">$</span> '
  const history = [
    prompt + 'tail -n 2 api.log',
    '<span class="time">14:32:08</span>  <span class="prompt">200</span>  GET /health',
    '<span class="time">14:32:09</span>  <span class="error">502</span>  GET /orders  <span class="request">req-84f2</span>'
  ].join('\n')

  for (const host of doc.querySelectorAll(`[data-eb-banner-src="${path}"]`)) {
    if (host.querySelector('.eb-reload')) continue
    const hero = host.dataset.ebBanner === 'hero'
    host.innerHTML = `<style>${css}</style><div class="eb-reload">
      <div class="bar"><span class="host">ops@api-01</span>${preview}</div>
      <div class="screen" aria-live="polite" aria-atomic="true"><div class="history">${history}</div>${prompt}<span class="cursor"></span></div>
      ${hero ? control : ''}
    </div>`
    if (!hero) continue
    const button = host.querySelector('button')
    const output = host.querySelector('.history')
    button.onclick = () => {
      output.hidden = !output.hidden
      button.setAttribute('aria-checked', String(!output.hidden))
    }
  }
}

if (typeof document !== 'undefined') initBanners()
