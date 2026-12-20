import { getLang } from './lang.js'

export function initListSearch (selector, labels, getText) {
  const search = document.querySelector('.list-search')
  const input = search.querySelector('input')
  const status = document.querySelector('.list-search-status')
  const items = Array.from(document.querySelectorAll(selector), card => ({
    card,
    text: getText(card).toLowerCase()
  }))

  function filter () {
    const query = input.value.trim().toLowerCase()
    const words = query ? query.split(/\s+/) : []
    let count = 0
    for (const { card, text } of items) {
      card.hidden = !words.every(word => text.includes(word))
      if (!card.hidden) count++
    }

    if (!query) {
      status.textContent = ''
    } else if (search.lang === 'zh') {
      status.textContent = count ? `找到 ${count} 条结果` : '未找到匹配结果'
    } else {
      status.textContent = count ? `${count} result${count === 1 ? '' : 's'}` : 'No results found'
    }
  }

  function setLanguage (lang) {
    search.lang = status.lang = lang
    input.placeholder = labels[lang]
    input.setAttribute('aria-label', labels[lang])
    filter()
  }

  setLanguage(document.documentElement.dataset.pageLang || getLang())
  search.hidden = false
  document.addEventListener('site:lang', e => setLanguage(e.detail))
  input.addEventListener('input', filter)
  window.addEventListener('pageshow', filter)
}
