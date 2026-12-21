const demo = document.querySelector('#demo')
const modes = document.querySelectorAll('.modes button')
for (const button of modes) {
  button.addEventListener('click', () => {
    for (const item of modes) item.setAttribute('aria-pressed', String(item === button))
    demo.src = 'builds/' + button.dataset.id + '.png'
    demo.alt = button.textContent + '模式下的核心出装示例'
    demo.closest('.sky').style.setProperty('--accent', button.dataset.tint)
  })
}
