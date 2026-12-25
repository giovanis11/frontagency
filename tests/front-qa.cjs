'use strict';
// Run with node tests/front-qa.cjs [project-dir].
// Offline: no browser or network calls. Capture the mailto URL in jsdom.
const {JSDOM, VirtualConsole} = require('jsdom')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = path.resolve(process.argv[2] || path.join(__dirname,'..'))
const read = file => fs.readFileSync(path.join(root,file),'utf8')
const canonicalOrigin = 'https://frontagency.com'
const toFile = url => decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '')
const site = new JSDOM(read('sitemap.xml'), {contentType:'text/xml'}).window.document
const urls = [...site.querySelectorAll('loc')].map(e=>new URL(e.textContent.trim()))
const pages = new Map(), failures = [], signatures = new Map()
const total = {assetsAndLinks:0,drafts:0,plans:0,gallery:0,viewers:0}
const check = (scope,fn) => {
  try {fn()} catch (e) {failures.push(scope+': '+e.message+' ('+e.stack.split('\n').find(s=>s.includes('front-qa.cjs'))?.trim()+')')}
}
assert.ok(urls.length>=10,'Sitemap should include the five original pages in both languages')
for(const url of urls) {
  assert.equal(url.origin,canonicalOrigin)
  const file=toFile(url), errors=[]
  assert(!pages.has(file),'Duplicate sitemap entry '+file)
  const dom=new JSDOM(read(file),{url:url.href,runScripts:'outside-only',pretendToBeVisual:true,
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.message))})
  pages.set(file,{url,file,w:dom.window,d:dom.window.document,errors})
}
function linkCheck(raw, base) {
  assert(raw?.trim(),'Missing URL '+base)
  assert(!['#','undefined','null'].includes(raw.trim()),'Placeholder link in '+base)
  const url = new URL(raw,base)
  assert(['https:','http:','mailto:','tel:','data:'].includes(url.protocol),'Invalid protocol '+url)
  if (url.origin !== canonicalOrigin) return
  const to = toFile(url)
  const f = path.resolve(root,to)
  assert(f.startsWith(root+'/') && fs.existsSync(f) && fs.statSync(f).isFile(), 'Missing file '+url)
  if(url.hash && to.endsWith('.html'))assert(pages.get(to)?.d.getElementById(decodeURIComponent(url.hash.slice(1))),'Invalid section '+url)
  total.assetsAndLinks++
}
for(const {url,file,d} of pages.values()){
  const en=file.startsWith('en/'),lang=en?'en':'el',slug=file.replace(/^en\//,'')
  const other=en?slug:'en/'+file
  const all=selector=>[...d.querySelectorAll(selector)]
  check(file+' metadata',()=>{
    assert.equal(d.documentElement.lang,lang)
    assert.equal(all('h1').length,1)
    assert(d.title.trim()&&d.querySelector('meta[name=description]')?.content.trim(),'Missing title or description')
    assert.equal(d.querySelector('link[rel=canonical]')?.href,url.href)
    for(const l of ['en','el']){
      const target = pages.get((l==='en'?'en/':'')+slug)
      assert(target,'Missing '+l+' page for '+slug)
      assert.equal(d.querySelector('link[hreflang='+l+']')?.href,target.url.href)
    }
    assert.equal(toFile(new URL(d.querySelector('.language').href)),other)
    const ids=all('[id]').map(e=>e.id)
    assert.equal(new Set(ids).size,ids.length,'Duplicate IDs')
    for(const s of all('script[type="application/ld+json"]')) JSON.parse(s.textContent)
    for(const e of all('img'))assert(e.hasAttribute('alt'),'Missing alt attribute '+e.src)
    for(const e of all('[aria-controls],[aria-labelledby],[aria-describedby]'))for(const key of ['aria-controls','aria-labelledby','aria-describedby']){
      for(const id of (e.getAttribute(key)||'').split(/\s+/).filter(Boolean))assert(d.getElementById(id),'Invalid '+key+' target '+id)
    }
    for(const b of all('button'))assert(b.textContent.trim()||b.getAttribute('aria-label')||b.getAttribute('aria-labelledby')||b.title,'Unlabelled button '+b.outerHTML)
    if(slug==='index.html'){
      assert(/400\s*€|€\s*400/.test(d.body.textContent),'Missing website starting price')
      for(const name of ['zante-blue-cruises','marmoris-cruises','omerta-sea-experience']){
        const links=all('a[href]').map(el=>toFile(new URL(el.href)))
        assert(links.includes((en?'en/':'')+name+'.html'),'Missing project '+name)
      }
    }
  })
  for(const a of all('a[href],link[href],[src],video[poster],meta[property="og:image"]'))
    check(file+' URL',()=>linkCheck(a.getAttribute('href')||a.getAttribute('src')||a.getAttribute('poster')||a.content,url))
  for(const e of all('[srcset]'))for(const item of e.getAttribute('srcset').split(','))check(file+' srcset',()=>linkCheck(item.trim().split(/\s+/)[0],url))
  signatures.set(file,{
    nav:all('header nav a').map(a=>a.href.replace('/en/','/')),
    sections:all('main [id]').map(e=>e.id).sort(),
    contacts:all('a[href^="tel:"],a[href^="mailto:"]').map(a=>a.href).sort(),
    services:all('[data-service]').map(e=>e.dataset.service),
    fields:all('form [name]').map(e=>e.name),
    choices:all('select[name=service] option').length,
    questions:all('details').length
  })
}
for(const [file,s] of signatures)if(!file.startsWith('en/'))check(file+' locale parity',()=>assert.deepEqual(s,signatures.get('en/'+file)))
for(const match of read('styles.css').matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/g))check('CSS',()=>linkCheck(match[1],canonicalOrigin+'/styles.css'))
for(const icon of JSON.parse(read('site.webmanifest')).icons||[])check('manifest',()=>linkCheck(icon.src,canonicalOrigin+'/'))
for(const {url,file,w,d,errors} of pages.values()){
  const events=[]
  w.matchMedia=query=>{const m=new w.EventTarget();m.media=query;m.matches=query.includes('max-width');events.push(m);return m}
  w.scrollTo=w.HTMLElement.prototype.scrollIntoView=()=>{}
  w.IntersectionObserver=class{observe(){} unobserve(){} disconnect(){}}
  w.ResizeObserver=w.IntersectionObserver
  // Let all event handlers run while preventing jsdom anchor navigation.
  w.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()})
  const deepLink=d.querySelector('.showcase .feature:last-of-type')
  if(deepLink)w.history.replaceState(null,'','#'+deepLink.id)
  // jsdom 26 does not implement dialog presentation. Exercise the site's open/close code with an in-memory dialog shim.
  w.HTMLDialogElement.prototype.showModal=function(){ this.open=true }
  w.HTMLDialogElement.prototype.close=function(){ this.open=false }
  check(file+' script',()=>{
    for(const el of d.querySelectorAll('script[src]')){
      const u=new URL(el.src)
      if(u.origin!==url.origin)continue
      const code=read(toFile(u)).replace(/\b(?:window\.)?location\.href\s*=(?!=)/g,'window.__draft =')
      w.eval(code)
    }
  })
  if(/(?:^|\/)(index|for-businesses)\.html$/.test(file))check(file+' gallery',()=>{
    const gallery=d.querySelector('.showcase')
    const items=[...gallery.querySelectorAll('.feature')],reel=gallery.querySelector('.reel')
    const selectors=[...reel.querySelectorAll('button')]
    const [prev,next]=gallery.querySelectorAll('.controls button')
    const link=d.querySelector('.language')
    assert.equal(items.length,3);assert.equal(selectors.length,3)
    assert(!reel.hidden&&!prev.parentElement.hidden)
    function active(i,hashed=true) {
      for(const [j,item] of items.entries()){
        assert.equal(selectors[j].getAttribute('aria-controls'),item.id)
        assert.equal(selectors[j].getAttribute('aria-pressed'),String(i===j))
        assert.equal(item.hidden,i!==j,'Gallery slide '+j+' hidden state')
      }
      const counter=gallery.querySelector('.controls span').textContent
      assert(counter.includes('0'+(i+1)+' / 03')&&counter.includes(items[i].querySelector('h3').textContent),'Counter mismatch '+counter)
      if(hashed)assert.equal(w.location.hash,'#'+items[i].id)
      assert.equal(link.hash,w.location.hash)
      total.gallery++
    }
    function hash(fragment){
      w.history.replaceState(null,'',fragment);w.dispatchEvent(new w.HashChangeEvent('hashchange'))
    }
    active(2) // initially opened via a deep link before script evaluation
    next.click();active(0);prev.click();active(2)
    for(const [i,item] of items.entries()){
      hash('#'+item.id);active(i)
      assert(item.querySelector('.feature-links a[href$=".html"]'),'Missing case study')
    }
    hash('#cases')
    selectors[1].click();active(1)
    for(const [key,i] of [['ArrowRight',2],['ArrowRight',0],['ArrowLeft',2]]){
      const e=new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true})
      reel.dispatchEvent(e);active(i);assert.equal(d.activeElement,selectors[i]);assert(e.defaultPrevented)
    }
    hash('#pricing');selectors[0].click();active(0)
  })
  check(file+' image viewer',()=>{
    const viewer=d.querySelector('.viewer')
    for(const a of d.querySelectorAll('[data-zoom]')){
      a.dispatchEvent(new w.MouseEvent('click',{bubbles:true,ctrlKey:true,cancelable:true}))
      assert(!viewer.open,'Modifier click unexpectedly opened modal')
      a.click();assert(viewer.open)
      const imgs=viewer.querySelectorAll('img')
      assert.equal(imgs.length,1);assert.equal(imgs[0].src,a.href);assert.equal(imgs[0].alt,a.querySelector('img').alt)
      const zoom=viewer.querySelector('.zoom'), close=viewer.querySelector('.close')
      assert.equal(zoom.getAttribute('aria-pressed'),'false')
      zoom.click();assert(viewer.open && viewer.classList.contains('zoomed'))
      assert.equal(zoom.getAttribute('aria-pressed'),'true')
      zoom.click();assert(viewer.open && !viewer.classList.contains('zoomed'))
      close.click();assert(!viewer.open)
      const width=w.innerWidth
      w.innerWidth=375;a.click()
      assert(viewer.open && viewer.classList.contains('zoomed'))
      assert.equal(zoom.getAttribute('aria-pressed'),'true')
      viewer.click();assert(!viewer.open)
      w.innerWidth=width
      total.viewers++
    }
  })
  check(file+' nav',()=>{
    const toggle=d.querySelector('#toggle'),menu=d.querySelector('#nav')
    const expectOpen=open=>assert.equal(toggle.getAttribute('aria-expanded'),String(open))
    expectOpen(false)
    toggle.click();expectOpen(true)
    assert(menu.contains(d.activeElement),'Opening menu should move focus inside')
    d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}))
    expectOpen(false);assert.equal(d.activeElement,toggle)
    toggle.click();menu.querySelector('a').click();expectOpen(false)
    toggle.click();d.body.click();expectOpen(false)
    toggle.click()
    for(const m of events) if (m.media.includes('width')) m.dispatchEvent(new w.Event('change'))
    expectOpen(false)
    const lang=d.querySelector('.language')
    w.history.replaceState(null,'','#contact')
    w.dispatchEvent(new w.HashChangeEvent('hashchange'))
    assert.equal(lang.hash,'#contact','Language switch should retain anchor')
  })
  check(file+' quote',()=>{
    const f=d.querySelector('form[action^="mailto:"]')||d.querySelector('#contact form')
    assert(f,'No quote form')
    const {name,email,brief,service}=f.elements
    assert(!f.checkValidity(),'Empty form should fail')
    name.value='Δοκιμή Δοκιμής';email.value='test+e@example.org';brief.value='Νέο έργο €400 & #design?\n+50% details'
    for(const field of f.querySelectorAll('[required]'))if(!field.checkValidity()){
      if(field.type==='checkbox') field.checked=true
      else if(field.tagName==='SELECT') field.selectedIndex=1
      else if(field.type==='tel') field.value='+306900000000'
      else assert.fail('Unexpected invalid field '+field.name)
    }
    assert(f.checkValidity())
    const addr=email.value
    email.value='invalid';assert(!f.checkValidity(),'Malformed email accepted');email.value=addr
    for(const a of d.querySelectorAll('[data-service]')){
      const i=+a.dataset.service
      assert(Number.isInteger(i)&&i>=0&&i<service.options.length,'Missing service option '+i)
      service.selectedIndex=(i+1)%service.options.length
      a.click()
      assert.equal(service.selectedIndex,i,'Quote CTA failed for '+i)
    }
    for(const option of service.options){
      service.selectedIndex=option.index
      f.dispatchEvent(new w.Event('input',{bubbles:true}))
      w.__draft=null;f.requestSubmit()
      const draft=f.querySelector('[role=status] textarea[readonly]'),holder=draft?.closest('[role=status]')
      assert(draft && !draft.hidden && !holder?.hidden,'Copyable fallback missing')
      const target=new URL(w.__draft)
      assert.equal(target.protocol,'mailto:');assert.equal(target.pathname,'info@frontagency.com')
      assert(target.searchParams.get('subject')?.trim(),'Missing subject')
      const body=target.searchParams.get('body')
      for(const item of [brief.value,name.value,email.value,option.textContent.trim()]){
        assert(body?.includes(item),'Missing draft content '+item)
        assert(draft.value.includes(item),'Missing fallback content '+item)
      }
      total.drafts++
    }
    brief.value='   ';brief.dispatchEvent(new w.Event('input',{bubbles:true}));w.__draft=null;f.requestSubmit()
    assert(!w.__draft,'Whitespace-only project brief accepted')
  })
  if(/(?:^|\/)(index|for-businesses)\.html$/.test(file))check(file+' scope',()=>{
    const f=d.querySelector('#contact form'),controls=[...d.querySelectorAll('.choices button')]
    const plans=[...d.querySelectorAll('.plan')],fallback=f.querySelector('[role=status]')
    const {service,scope,company,deadline,phone,name,email,brief}=f.elements
    name.value='Demo';email.value='test@example.org';brief.value='Δοκιμή & privacy'
    company.value='Demo & C + #1';deadline.value='2030-07-14';phone.value='+30 200 000 0000'
    assert.equal(controls.length,3);assert.equal(plans.length,controls.length)
    assert(!d.querySelector('.choices').hidden)
    function choose(i){
      controls[i].click();assert.equal(service.selectedIndex,i)
      for(const [j,plan] of plans.entries()){
        assert.equal(plan.hidden,j!==i)
        assert.equal(controls[j].getAttribute('aria-pressed'),String(i===j))
        assert.equal(controls[j].getAttribute('aria-controls'),plan.id)
      }
      assert(!plans[i].querySelector('fieldset').hidden)
    }
    function draft(expectedScope){
      if(service.selectedIndex<plans.length)assert(!plans[service.selectedIndex].hidden)
      assert.equal(scope.value,expectedScope)
      assert.equal(scope.closest('.chosen').hidden,!expectedScope)
      assert(fallback.hidden,'Stale draft after change')
      assert(f.checkValidity())
      w.__draft=null
      f.requestSubmit()
      assert(w.__draft&&w.__draft.startsWith('mailto:info@frontagency.com?'))
      const params=new URL(w.__draft).searchParams,body=params.get('body')
      assert(!fallback.hidden)
      assert.equal(body,fallback.querySelector('textarea').value,'Copyable draft differs from mailto')
      assert(params.get('subject').includes(service.value))
      for(const input of [scope,company,deadline,phone]){
        const fieldLabel=input.labels[0].firstChild.textContent.trim()
        const line=body.split('\n').find(s=>s.startsWith(fieldLabel+' – '))
        assert.equal(line,input.value?fieldLabel+' – '+input.value:undefined,'Mismatch for '+input.name)
      }
      total.drafts++
    }
    const packages=[...d.querySelectorAll('.package [data-package]')]
    assert.deepEqual(packages.map(a=>a.dataset.package),['Starter','Growth','E-shop'])
    for(const [k,a] of packages.entries()) {
      a.click()
      assert.equal(service.selectedIndex,k===2?2:0)
      assert(scope.value.includes(a.dataset.package))
      draft(scope.value)
      f.querySelector('.reset-scope').click()
      assert(!scope.value)
    }
    for(const [i,plan] of plans.entries()){
      choose(i)
      const options=[...plan.querySelectorAll('input[type=checkbox]')],cta=plan.querySelector('[data-service]')
      assert(options.length>=2)
      options[0].click();options.at(-1).click()
      const chosen=[options[0].value,options.at(-1).value].join(', ')
      assert.equal(scope.value,chosen)
      choose((i+1)%plans.length);assert.equal(scope.value,'')
      choose(i);assert.equal(scope.value,chosen)
      cta.click();assert.equal(service.selectedIndex,i);draft(chosen)
      service.selectedIndex=(i+1)%plans.length
      service.dispatchEvent(new w.Event('change',{bubbles:true}));draft('')
      service.selectedIndex=i
      service.dispatchEvent(new w.Event('change',{bubbles:true}));draft(chosen)
      service.selectedIndex=service.options.length-1
      service.dispatchEvent(new w.Event('change',{bubbles:true}));draft('')
      cta.click();draft(chosen)
      f.querySelector('.reset-scope').click()
      assert(options.every(box=>!box.checked),'Reset did not clear choices')
      assert.equal(d.activeElement,service)
      draft('')
      service.selectedIndex=(i+1)%plans.length
      service.dispatchEvent(new w.Event('change',{bubbles:true}))
      service.selectedIndex=i
      service.dispatchEvent(new w.Event('change',{bubbles:true}));draft('')
      cta.click();draft('')
      options[0].click();options[0].click();cta.click();draft('')
      total.plans++
    }
  })
  check(file+' JavaScript errors',()=>assert.deepEqual(errors,[]))
  w.close()
}
console.log(pages.size+' pages, '+total.assetsAndLinks+' local URL references, '+total.drafts+' email drafts, '+total.plans+' plan journeys, '+total.gallery+' gallery states, '+total.viewers+' project previews')
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}
else console.log('PASS · English and Greek structure, metadata, assets, links, navigation, validation and mailto drafts')
