// Light/dark button: remembers the choice; without one, follows the system.
const root = document.documentElement
const button = document.querySelector('.theme')
const system = matchMedia('(prefers-color-scheme: dark)')
function label() {
  button.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
}
button.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('theme', root.dataset.theme) } catch {}
  label()
})
system.addEventListener('change', () => {
  try { if (localStorage.getItem('theme')) return } catch {}
  root.dataset.theme = system.matches ? 'dark' : 'light'
  label()
})
label()
