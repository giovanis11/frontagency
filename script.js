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

const gallery = document.querySelector('.showcase')
if (gallery) {
  const items = [...gallery.querySelectorAll('.feature')]
  const controls = gallery.querySelector('.controls')
  const reel = gallery.querySelector('.reel')
  const selectors = [...reel.querySelectorAll('button')]
  let current = 0

  function select(index) {
    current = (index + items.length) % items.length
    items.forEach((item, i) => {
      item.hidden = current !== i
      selectors[i].setAttribute('aria-pressed', String(current === i))
    })
    const counter = controls.querySelector('span')
    counter.textContent = '0' + (current+1) + ' / 0' + items.length
    const name = document.createElement('span')
    name.className = 'sr-only'
    name.textContent = ' ' + selectors[current].textContent
    counter.append(name)
  }
  function showLinkedProject() {
    const index = items.findIndex(item => '#' + item.id === location.hash)
    if (index >= 0) select(index)
  }
  function choose(index) {
    select(index)
    history.replaceState(null, '', '#' + items[current].id)
    syncLanguageLink()
  }
  controls.hidden = reel.hidden = false
  controls.querySelectorAll('button').forEach((btn, i) => {
    btn.addEventListener('click', () => choose(current + (i ? 1 : -1)))
  })
  selectors.forEach((btn, index) => btn.addEventListener('click', () => choose(index)))
  reel.addEventListener('keydown', event => {
    if (!['ArrowRight','ArrowLeft'].includes(event.key)) return
    event.preventDefault()
    choose(current + (event.key === 'ArrowRight' ? 1 : -1))
    selectors[current].focus()
  })
  select(0)
  showLinkedProject()
  window.addEventListener('hashchange', showLinkedProject)
}

const viewer = document.querySelector('.viewer')
if (viewer?.showModal) {
  const zoom = viewer.querySelector('.zoom')
  zoom.addEventListener('click', () => {
    zoom.setAttribute('aria-pressed', String(viewer.classList.toggle('zoomed')))
  })
  document.querySelectorAll('[data-zoom]').forEach(screen => {
    screen.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const image = new Image()
      image.src = screen.href
      image.alt = screen.querySelector('img').alt
      const pane = viewer.querySelector('div')
      pane.replaceChildren(image)
      viewer.classList.toggle('zoomed', window.innerWidth < 760)
      zoom.setAttribute('aria-pressed', String(viewer.classList.contains('zoomed')))
      viewer.showModal()
      pane.scrollLeft = 0
    })
  })
  viewer.addEventListener('click', e => {
    if (e.target === viewer || e.target.closest('.close')) viewer.close()
  })
}

const fallback = form.querySelector('[role=status]')
const scope = form.elements.scope
const isGreek = document.documentElement.lang === 'el'
const choices = document.querySelector('.choices')
const plans = [...document.querySelectorAll('.plan')]
const planButtons = [...document.querySelectorAll('.choices button')]
const service = form.elements.service

function selectService(index) {
  service.selectedIndex = index
  const plan = plans[index]
  if (plan) {
    plans.forEach((section,i) => {
      section.hidden = i !== index
      planButtons[i].setAttribute('aria-pressed', String(i === index))
    })
  }
  const selected = plan ? [...plan.querySelectorAll(':checked')].map(e=>e.value) : []
  scope.value = selected.join(', ')
  scope.closest('.chosen').hidden = !scope.value
  fallback.hidden = true
}

if (choices) {
  choices.hidden = false
  planButtons.forEach((button,i) => {
    button.addEventListener('click', () => selectService(i))
    const features = plans[i].querySelector('fieldset')
    features.hidden = false
    features.addEventListener('change', () => selectService(i))
  })
  selectService(0)
}

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => selectService(Number(link.dataset.service)))
})
service.addEventListener('change', () => selectService(service.selectedIndex))
form.querySelector('.reset-scope').addEventListener('click', () => {
  plans[service.selectedIndex]?.querySelectorAll('input').forEach(el => {el.checked = false})
  selectService(service.selectedIndex)
  service.focus()
})
const copy = fallback.querySelector('.copy')
const copyTitle = copy.textContent
if (navigator.clipboard?.writeText) {
  copy.hidden = false
  copy.addEventListener('click', async () => {
    const draft = fallback.querySelector('textarea')
    try {
      await navigator.clipboard.writeText(draft.value)
      copy.textContent = isGreek ? 'Αντιγράφηκε' : 'Copied'
    } catch {
      draft.select()
      copy.textContent = isGreek ? 'Αντιγράψτε το επιλεγμένο κείμενο' : 'Copy the selected text'
    }
  })
}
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
  const subject = (isGreek ? 'Αίτημα προσφοράς' : 'Quote request') + ' – ' + data.get('service')
  const optional = ['scope','company','deadline','phone'].flatMap(key => {
    const value = data.get(key).trim()
    const label = form.elements[key].labels[0].firstChild.textContent.trim()
    return value ? [label + ' – ' + value] : []
  })
  const body = [subject,...optional,'',brief,'',data.get('name').trim(),data.get('email')].join('\n')
  copy.textContent = copyTitle
  fallback.querySelector('textarea').value = body
  fallback.hidden = false
  location.href = form.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
})
