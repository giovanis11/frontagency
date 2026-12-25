const menu = document.querySelector('#nav')
const toggle = document.querySelector('#toggle')
const form = document.querySelector('form')
const language = document.querySelector('.language')

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  menu.classList.toggle('show', open)
}

toggle.addEventListener('click', () => {
  const opening = !menu.classList.contains('show')
  setMenu(opening)
  if (opening) menu.querySelector('a').focus({preventScroll:true})
})
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('show')) {
    setMenu(false)
    toggle.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false)
})
matchMedia('(max-width:950px)').addEventListener('change', () => setMenu(false))

function syncLanguageLink() {
  language.hash = location.hash
}
syncLanguageLink()
window.addEventListener('hashchange', syncLanguageLink)

const art = document.querySelector('.art')
if (art && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  art.addEventListener('pointermove', event => {
    const rect = art.getBoundingClientRect()
    art.style.setProperty('--x', (0.5 - (event.clientY-rect.top)/rect.height)*14+'deg')
    art.style.setProperty('--y', ((event.clientX-rect.left)/rect.width - 0.5)*16+'deg')
  })
  art.addEventListener('pointerleave', () => {
    art.style.removeProperty('--x')
    art.style.removeProperty('--y')
  })
}

const fallback = form.querySelector('[role=status]')
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    form.elements.service.selectedIndex = Number(link.dataset.service)
    fallback.hidden = true
  })
})
form.addEventListener('input', () => { fallback.hidden = true })
form.addEventListener('submit', event => {
  event.preventDefault()
  const data = new FormData(form)
  const brief = data.get('brief').trim()
  if (!brief) {
    form.elements.brief.value = ''
    form.reportValidity()
    return
  }
  const subject = (document.documentElement.lang === 'el' ? 'Αίτημα προσφοράς' : 'Quote request') + ' – ' + data.get('service')
  const body = [subject, '', brief, '', data.get('name').trim(), data.get('email')].join('\n')
  fallback.querySelector('textarea').value = body
  fallback.hidden = false
  location.href = form.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
})
