const chooser = document.querySelector('.platform')
const platforms = [...chooser.querySelectorAll('button')]
const requested = location.hash.slice(1)
const preferred = /Mac/i.test(navigator.platform) && navigator.maxTouchPoints < 2 ? 'mac' : 'windows'
function selectPlatform(os) {
  for (const button of platforms) {
    const active = button.dataset.os === os
    button.setAttribute('aria-pressed', String(active))
    document.querySelectorAll('.' + button.dataset.os).forEach(el => { el.hidden = !active })
  }
}
selectPlatform(platforms.some(button => button.dataset.os === requested) ? requested : preferred)
chooser.hidden = false
for (const button of platforms) {
  button.addEventListener('click', () => {
    selectPlatform(button.dataset.os)
    history.replaceState(null, '', '#' + button.dataset.os)
  })
}
window.addEventListener('hashchange', () => {
  const os = location.hash.slice(1)
  if (platforms.some(button => button.dataset.os === os)) selectPlatform(os)
})

for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false
  button.setAttribute('aria-live', 'polite')
  const label = button.textContent
  const field = document.getElementById(button.dataset.copy)
  let timer
  button.addEventListener('click', async () => {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(field.textContent)
      button.textContent = '已复制 ✓'
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(field)
      button.textContent = '请手动复制'
    }
    timer = setTimeout(() => { button.textContent = label }, 2200)
  })
}
