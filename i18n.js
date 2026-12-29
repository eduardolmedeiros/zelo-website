// Page language: ?lang= wins, else the first supported system language, else English.
// The picker keeps the choice in links between pages, without cookies or storage.
const supportedLanguages = ['en', 'pt-BR', 'es', 'fr', 'de', 'nl']
const picker = document.querySelector('#language-picker')
const english = {
  text: new Map([...document.querySelectorAll('[data-i18n]')].map(el => [el.dataset.i18n, el.innerHTML])),
  alt: new Map([...document.querySelectorAll('[data-i18n-alt]')].map(el => [el.dataset.i18nAlt, el.alt])),
  aria: new Map([...document.querySelectorAll('[data-i18n-aria]')].map(el => [el.dataset.i18nAria, el.getAttribute('aria-label')]))
}
let language = 'en'

function normalizeLanguage(value) {
  if (!value) return null
  const base = value.toLowerCase().split('-')[0]
  const code = base === 'pt' ? 'pt-BR' : base
  return supportedLanguages.includes(code) ? code : null
}

function preferredLanguage() {
  const requested = new URLSearchParams(location.search).get('lang')
  if (requested !== null) return normalizeLanguage(requested) || 'en'
  for (const candidate of navigator.languages || [navigator.language]) {
    const code = normalizeLanguage(candidate)
    if (code) return code
  }
  return 'en'
}

// Plain text for a key in the current language, for scripts (theme button, contact form).
function t(key, fallback = '') {
  const value = translations[language]?.[key] ?? translations.en[key] ?? fallback
  const scratch = document.createElement('div')
  scratch.innerHTML = value
  return scratch.textContent
}

function setLanguage(next) {
  language = normalizeLanguage(next) || 'en'
  const dictionary = translations[language]
  document.documentElement.lang = language
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.innerHTML = dictionary[el.dataset.i18n] ?? english.text.get(el.dataset.i18n)
  })
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    el.alt = t(el.dataset.i18nAlt, english.alt.get(el.dataset.i18nAlt))
  })
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria, english.aria.get(el.dataset.i18nAria)))
  })
  // Keep the language when moving between pages of this site.
  document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href)
    if (url.origin !== location.origin) return
    url.searchParams.set('lang', language)
    link.href = url.href
  })
  const heading = document.querySelector('article h1')
  document.title = heading ? `${heading.textContent} · ${t('appName')}` : t('appName')
  const description = document.querySelector('meta[name="description"]')
  if (description) description.content = t('metaDescription')
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', t('tagline'))
  picker.value = language
  document.dispatchEvent(new Event('languagechange'))
}

picker.addEventListener('change', () => {
  const url = new URL(location.href)
  url.searchParams.set('lang', picker.value)
  history.replaceState(null, '', url)
  setLanguage(picker.value)
})
setLanguage(preferredLanguage())
