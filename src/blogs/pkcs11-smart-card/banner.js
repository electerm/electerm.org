const icons = [
  `<rect x="9" y="10" width="94" height="60" rx="9" fill="#155651"/>
   <rect x="20" y="25" width="25" height="20" rx="4" fill="#ffdc8c" stroke="none"/>
   <path d="M27 25v20m11-20v20M20 35h7m11 0h7" stroke="#9e7536" stroke-width="1.4"/>
   <circle cx="65" cy="35" r="6"/><path d="M71 35h19m-5 0v5m-6-5v3M21 56h24m7 0h12"/>`,
  `<rect x="10" y="9" width="92" height="62" rx="8" fill="#1c4169"/>
   <path d="M10 25h92M21 17h1m6 0h1m6 0h1M24 39l9 8-9 8m17 0h13"/>
   <path d="M70 9v38l10-7 10 7V9z" fill="currentColor"/>`,
  `<rect x="13" y="10" width="86" height="26" rx="6" fill="#423668"/>
   <rect x="13" y="44" width="86" height="26" rx="6" fill="#423668"/>
   <path d="M26 23h24m-24 34h24M75 20v6m8-6v6m-8 28v6m8-6v6"/>`
]

const css = `
.eb-pkcs {
  container-type: inline-size;
  background: #101d30;
  border: 1px solid #324258;
  border-radius: var(--radius-lg, 12px);
  color: #edf5ff;
  text-align: center;
}
.eb-pkcs .parts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 3cqw 2cqw 0;
  gap: 1cqw;
}
.eb-pkcs .part {
  color: inherit;
  background: none;
  padding: 1cqw 0 3cqw;
  border: 0;
  border-bottom: 3px solid transparent;
  border-radius: 8px 8px 0 0;
  font: 600 clamp(11px, 3.5cqw, 18px)/1.5 system-ui, sans-serif;
  --ink: #77ebcc;
}
.eb-pkcs .part:nth-child(2) { --ink: #90c8ff; }
.eb-pkcs .part:nth-child(3) { --ink: #ceb5ff; }
.eb-pkcs svg { display: block; width: 54%; margin: 0 auto 1.4cqw; color: var(--ink); }
.eb-pkcs .part span {
  display: block;
  font-weight: 500;
  color: var(--ink);
  font-size: .92em;
}
.eb-pkcs button { cursor: pointer; }
.eb-pkcs button:hover { background: #1b2b43; }
.eb-pkcs button:focus-visible { outline: 2px solid white; }
.eb-pkcs button[aria-pressed=true] { background: #20314a; border-color: var(--ink); }
.eb-pkcs [role=status] {
  display: grid;
  align-items: center;
  min-height: 3em;
  box-sizing: content-box;
  padding: 1em 4cqw;
  border-top: 1px solid #324258;
  font: 400 clamp(14px, 2.4cqw, 17px)/1.5 system-ui, sans-serif;
  text-wrap: pretty;
}
`

export function initBanners (doc = document) {
  const path = new URL(import.meta.url).pathname
  const parts = doc.documentElement.lang.startsWith('zh')
    ? [
        ['智能卡', '私钥', '智能卡为登录请求签名，私钥始终留在卡里。'],
        ['electerm 书签', '密钥指纹', 'electerm 根据书签里保存的指纹，从 SSH 代理中选出对应的密钥。'],
        ['SSH 服务器', '公钥', '服务器用账号已授权的公钥验证签名。']
      ]
    : [
        ['Smart card', 'Private key', 'The card signs the login request. The private key stays on the card.'],
        ['Bookmark', 'Fingerprint', 'electerm uses the saved fingerprint to pick the right key from your SSH agent.'],
        ['SSH server', 'Public key', 'The server verifies the signature with the public key authorized for your account.']
      ]

  for (const host of doc.querySelectorAll(`[data-eb-banner-src="${path}"]`)) {
    if (host.querySelector('.eb-pkcs')) continue
    const hero = host.dataset.ebBanner === 'hero'
    const tag = hero ? 'button' : 'div'
    const items = parts.map(([label, value], i) => `
      <${tag} class="part">
        <svg viewBox="0 0 112 80" aria-hidden="true" fill="none" stroke="currentColor"
          stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${icons[i]}</svg>
        ${label}<span>${value}</span>
      </${tag}>`).join('')
    host.innerHTML = `<style>${css}</style><div class="eb-pkcs">
      <div class="parts">${items}</div>
      ${hero ? '<div role="status"></div>' : ''}
    </div>`
    if (!hero) continue
    const buttons = host.querySelectorAll('button')
    const status = host.querySelector('[role=status]')
    function select (index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
      status.textContent = parts[index][2]
    }
    buttons.forEach((button, i) => { button.onclick = () => select(i) })
    select(0)
  }
}

if (typeof document !== 'undefined') initBanners()
