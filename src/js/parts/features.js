const toggle = document.querySelector('.feature-toggle')
const items = Array.from(document.querySelectorAll('.features details'))

function updateToggle () {
  const expanded = items.every(item => item.open)
  toggle.querySelector('span').textContent = expanded ? toggle.dataset.collapse : toggle.dataset.expand
  toggle.classList.toggle('is-expanded', expanded)
}

toggle.hidden = false
toggle.addEventListener('click', () => {
  const expand = items.some(item => !item.open)
  for (const item of items) item.open = expand
})
for (const item of items) item.addEventListener('toggle', updateToggle)
updateToggle()
