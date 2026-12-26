import { sections } from './sections.mjs'
// Regenerate the static Greek and English pages with node build.mjs.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
mkdirSync('en', {recursive:true})

const asset = file => file+'?v='+createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
const origin = 'https://digitalfront.gr'
const email = 'info@frontagency.com'
const phones = ['6948094394','6988702405','6981074739']
const icon = (path, cls='') => `<svg aria-hidden="true" class="${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`
const arrow = icon('M5 19 19 5M5 5h14v14','arrow')
const down = icon('M12 3v18M4 13l8 8 8-8')
const globe = icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20')
const mark = '<svg aria-hidden="true" width="39" height="36" viewBox="0 0 39 36" fill="currentColor"><path d="M8 1h31l-2.2 8.6h-31zm-3.1 12h25l-2.2 8.6h-25zm-3.1 12h10L9.5 35H0z"/></svg>'
writeFileSync('favicon.svg',mark.replace('aria-hidden="true"','xmlns="http://www.w3.org/2000/svg"').replace('currentColor','#244cff'))
const pages = []
for(const lang of ['el','en']){
  const en = lang === 'en'
  const t = (el, english) => en ? english : el
  const prefix = en ? '../' : ''
  const folder = en ? 'en/' : ''
  const offer = t('από 400€','from €400')
  const ask = t('Ζητήστε προσφορά','Get a quote')
  const work = t('Έργα','Work')
  const serviceLabel = t('Υπηρεσίες','Services')
  const business = t('Για επιχειρήσεις','For businesses')
  const contact = t('Επικοινωνία','Contact')
  const projects = [
    {
      slug:'zante-blue-cruises', name:'Zante Blue Cruises', image:'zanteblue', year:2025, domain:'www.zantebluecruises.com',
      scope:t('Ιδιωτικές κρουαζιέρες','Private charters'),
      goal:t('Πώς επιλέγει κάποιος κρουαζιέρα στη Ζάκυνθο από το κινητό του;', 'How do you choose a cruise in Zakynthos on your phone?'),
      story:t('Οι επισκέπτες χρειάζονται μια γρήγορη εικόνα της διαδρομής και των διαθέσιμων σκαφών πριν ρωτήσουν για κράτηση. Βάλαμε τις κρουαζιέρες και τον στόλο δίπλα δίπλα στην πλοήγηση.', 'Visitors want to see the route and the available boats before asking about dates. We placed cruises and the fleet side by side in the navigation.'),
      design:t('Δώσαμε στην πρώτη οθόνη δύο επιλογές. Όσοι ακόμα ψάχνουν μπορούν να δουν τον στόλο. Όσοι έχουν αποφασίσει μπορούν να ρωτήσουν για τη διαθεσιμότητα.', 'We gave the first screen two clear paths. Visitors still comparing boats can explore the fleet. Those with a date in mind can ask about availability.'),
      focus:t('Σχεδιασμός για κινητά, αίτημα κράτησης','Mobile design, booking enquiry')
    },
    {
      slug:'marmoris-cruises', name:'Marmoris Cruises', image:'marmoris', year:2024, domain:'marmoris-cruises.com',
      scope:t('Ενοικιάσεις σκαφών','Boat rentals'),
      goal:t('Μια πρώτη ματιά στις ακτές της Ζακύνθου.', 'A first look at the coast of Zakynthos.'),
      story:t('Πώς διαλέγει μια παρέα εκδρομή όταν δεν ξέρει ακόμη την περιοχή; Στη σελίδα της Marmoris η αφετηρία είναι η ίδια η ακτογραμμή, με μια φωτογραφία που γεμίζει την οθόνη.', 'How do visitors choose a trip on an unfamiliar coast? Marmoris opens with a full-screen photograph of the coastline.'),
      design:t('Οι εκδρομές ξεχωρίζουν από αυτό που θα δει ο επισκέπτης. Μπορεί να συγκρίνει μια βόλτα στις σπηλιές με μια έξοδο στο ηλιοβασίλεμα και να διαβάσει κριτικές ταξιδιωτών.', 'The trips are organised around what visitors can see. They can compare a cave trip with a sunset cruise and read reviews from other travellers.'),
      focus:t('Παρουσίαση διαδρομών και επικοινωνία','Cruise discovery and direct contact')
    },
    {
      slug:'omerta-sea-experience', name:'Omerta Sea Experience', image:'omerta', year:2023, domain:'www.omerta-sea.com',
      scope:t('Ναυλώσεις σκαφών','Yacht charters'),
      goal:t('Από τη Χαλκίδα στις Σποράδες με ιδιωτικό σκάφος.', 'Private charters from Halkida to the Sporades.'),
      story:t('Για την Omerta, η πρώτη σελίδα έπρεπε να απαντά σε δύο βασικές ερωτήσεις. Από πού ξεκινά η εκδρομή και σε ποιους απευθύνεται;', 'The Omerta homepage needed to answer two questions at a glance. Where does a trip start and who is it for?'),
      design:t('Συγκεντρώσαμε την αφετηρία, τον τύπο υπηρεσίας και το κοινό σε μια σύντομη ενότητα πάνω στη φωτογραφία. Δίπλα στην περιγραφή τοποθετήσαμε το αίτημα διαθεσιμότητας.', 'We grouped the departure point, charter type and audience into a short summary over the photograph. Guests can request availability directly from the introduction.'),
      focus:t('Οπτική ταυτότητα, αίτημα διαθεσιμότητας','Visual direction, availability requests')
    },
    {
      slug:'giovanis-tyres', name:t('Ελαστικά Γιοβάνης','Giovanis Tyres'), image:'giovanis', video:true,
      scope:t('Βουλκανιζατέρ · Αναζήτηση ελαστικών','Tyre service · Product search'),
      goal:t('Το σωστό ελαστικό σε τρεις επιλογές.', 'Three selections to find the right tyre.'),
      story:t('Οι οδηγοί που γνωρίζουν τις διαστάσεις των ελαστικών τους μπορούν να ξεκινήσουν την αναζήτηση απευθείας από την αρχική σελίδα.', 'Drivers who know their tyre size can start searching directly from the homepage.'),
      design:t('Τοποθετήσαμε τα πεδία με τη σειρά που εμφανίζονται στο πλαϊνό του ελαστικού. Για παράδειγμα, το 225/45 R17 αντιστοιχεί στις επιλογές 225, 45 και 17.', 'The fields follow the markings on the tyre sidewall. For example, a driver with 225/45 R17 tyres selects 225, 45 and 17.'),
      focus:t('Σχεδιασμός αρχικής σελίδας, φίλτρα προϊόντων','Homepage design, product filters')
    }
  ]
  const services = [
    [t('Σχεδιασμός & ανάπτυξη ιστοσελίδων','Website design & development'),t('Σχεδιάζουμε το site σας γύρω από τη δουλειά σας. Ο επισκέπτης βλέπει τι προσφέρετε, βρίσκει σχετικά έργα και ζητά προσφορά.', 'We build a site around your work so visitors can understand your services, browse relevant projects and ask for a quote.')],
    [t('Εφαρμογές, SaaS & CRM','Apps, SaaS & CRM'),t('Αναπτύσσουμε εφαρμογές για την ομάδα ή τους πελάτες σας, από ένα CRM που οργανώνει τις πωλήσεις σας μέχρι μια συνδρομητική πλατφόρμα.', 'We build applications for your team or customers, from a CRM that tracks sales to a subscription platform.')],
    [t('Ηλεκτρονικό εμπόριο','E-commerce'),t('Φτιάχνουμε e-shop όπου οι πελάτες βρίσκουν εύκολα το σωστό προϊόν και η ομάδα σας παρακολουθεί κάθε παραγγελία μέχρι την παράδοση.', 'We build online stores where shoppers can find the right product and your team can track orders through delivery.')],
    [t('Συστήματα κρατήσεων','Booking systems'),t('Δεχτείτε κρατήσεις για ραντεβού ή εκδρομές, ακόμη και όταν η επιχείρησή σας είναι κλειστή.', 'Let guests book appointments or tours even when your business is closed.')],
    [t('CRM, αυτοματισμοί & AI','CRM, automation & AI'),t('Συνδέουμε τις φόρμες με το CRM σας. Οργανώνουμε υπενθυμίσεις, αυτόματες απαντήσεις και ταξινόμηση αιτημάτων με AI.', 'Connect forms to your CRM, schedule reminders, automate replies and use AI to sort incoming requests.')],
    [t('Στρατηγική & ανάλυση δεδομένων','Strategy & analytics'),t('Εξετάζουμε πώς βρίσκουν οι πελάτες την ιστοσελίδα σας και πού εγκαταλείπουν μια αγορά ή μια κράτηση.', 'We look at how people find your site and where they leave a purchase or booking unfinished.')],
    [t('Συντήρηση & υποστήριξη','Maintenance & support'),t('Μετά τη δημοσίευση αναλαμβάνουμε ενημερώσεις περιεχομένου, τεχνικές διορθώσεις και νέες λειτουργίες.', 'After launch we can update content, fix technical issues and add new features.')]
  ]
  const logo = `<a class="brand" href="./">${mark}Front</a>`
  const quote = (i=0) => `<a class="button" data-service="${i}" href="#request">${ask} ${arrow}</a>`
  const steps = [
    [t('Συζήτηση & ανάλυση','Discovery'),t('Μας δείχνετε πώς δουλεύει σήμερα η επιχείρησή σας. Εξετάζουμε την υπάρχουσα ιστοσελίδα και επιλέγουμε μαζί τον βασικό στόχο, όπως περισσότερα αιτήματα για προσφορά.', 'Walk us through how your business works today. We review your current site and agree on a goal, such as getting more quote requests.')],
    [t('Σχεδιασμός','Design'),t('Οργανώνουμε τις σελίδες και σχεδιάζουμε τη διαδρομή του επισκέπτη από την πρώτη προβολή μέχρι την επικοινωνία, την αγορά ή την κράτηση.', 'We map the pages and design the path from the first visit to an enquiry, a purchase or a reservation.')],
    [t('Ανάπτυξη & έλεγχος','Development & testing'),t('Υλοποιούμε το σχέδιο, συνδέουμε τα εργαλεία σας και ελέγχουμε τις βασικές λειτουργίες σε κινητά και υπολογιστές.', 'We build the site, connect your tools and test key tasks on phones and computers.')],
    [t('Δημοσίευση & υποστήριξη','Launch & support'),t('Σας δείχνουμε πώς να διαχειρίζεστε τον ιστότοπο. Μετά τη δημοσίευση μπορούμε να αναλάβουμε τη συντήρηση και να αξιολογούμε μαζί τα στοιχεία επισκεψιμότητας.', 'We show you how to manage the site. Once it’s live, we can handle maintenance and review traffic data with you.')]
  ]
  const {portfolio,casePage,studio,launch,process:workflow,performance,planner,faq,price,how,faqTitle} =
    sections({t,prefix,services,projects,arrow,icon,offer,quote,steps})
  const features = [
    t(['Σχεδιασμός για κινητά και υπολογιστές', 'Σελίδες υπηρεσιών και έργων', 'Βασικές ρυθμίσεις SEO', 'Φόρμες για αιτήματα προσφοράς'],
      ['Mobile and desktop layouts', 'Service pages and project galleries', 'On-page SEO setup', 'Quote request forms']),
    t(['Λογαριασμοί και ρόλοι χρηστών', 'Διαχείριση πελατών και πωλήσεων', 'Συνδρομές και πληρωμές', 'Αυτοματισμοί και αναφορές'],
      ['User accounts and roles', 'Customer and sales management', 'Subscriptions and payments', 'Automation and reporting']),
    t(['Φίλτρα και παραλλαγές προϊόντων', 'Καλάθι και ηλεκτρονικές πληρωμές', 'Παραγγελίες και απόθεμα', 'Ενημερώσεις για την αποστολή'],
      ['Product filters and variants', 'Basket and online payments', 'Orders and inventory', 'Shipping updates'])
  ]
  const actions = t(['Ζητήστε προσφορά','Συζητήστε την ιδέα σας','Ξεκινήστε το e-shop σας'],
    ['Get a quote','Discuss your idea','Start your online store'])
  const check = icon('M5 12l5 5L20 6')
  const rates = (showMore = false) => `<section class="wrap rates" id="services">
    <div class="rates-head">
      <h2>${t('Οι υπηρεσίες μας','Our services')}</h2>
      <a class="link" href="#pricing">${t('Οδηγός τιμών','Pricing guide')} ${down}</a>
    </div>
    <div class="service-grid">${features.map((items,i)=>{
      const [name,description] = services[i]
      return `<article class="service-card">
        <div class="service-art" aria-hidden="true"></div>
        <div class="service-copy">
          <h3>${name}</h3>
          <p>${description}</p>
          <ul role="list">${items.map(item=>`<li>${check}${item}</li>`).join('')}</ul>
          <div class="service-action">
            <a class="button" href="#request" data-service="${i}" aria-label="${actions[i]} · ${name}">${actions[i]} ${arrow}</a>
          </div>
        </div>
      </article>`
    }).join('')}</div>
    <div class="rates-foot">
      <p>${t('Οι λειτουργίες είναι ενδεικτικές. Η προσφορά ορίζει ποιες περιλαμβάνονται στο δικό σας έργο.', 'These are examples of available features. Your quote specifies which ones are included.')}</p>
${showMore?'':`<a href="#additional" class="link">${t('Περισσότερες υπηρεσίες','More services')} ${arrow}</a>`}
    </div>
${showMore?`<div id="additional">
      <h3>${t('Επιπλέον υπηρεσίες','Additional services')}</h3>
      ${services.slice(features.length).map(([name,desc],i)=>`<details>
        <summary>${name}</summary>
        <p>${desc}</p><a class="link" href="#request" data-service="${i+features.length}">${ask} ${arrow}</a>
      </details>`).join('')}
    </div>`:''}
  </section>`
  const footer = `<footer id="contact"><div class="wrap">
    <div class="contact-grid"><div><h2>${t('Ας μιλήσουμε','Let’s talk')}</h2>
    <p class="after">${t('Πείτε μας τι θέλετε να αλλάξει στην επιχείρησή σας και αν υπάρχει συγκεκριμένη προθεσμία. Στην πρώτη συζήτηση θα δούμε μαζί τις προτεραιότητες, το κόστος και τον χρόνο υλοποίησης.', 'Tell us what you want to change in your business and whether you have a deadline. In our first conversation we’ll go over priorities, costs and timing.')}</p>
    <a class="email" href="mailto:${email}">${email}</a>
    ${phones.map((n,i)=>`<a class="phone" href="tel:+30${n}"><span>${[t('Διοίκηση','Management'),t('Τεχνικό τμήμα','Technical team'),t('Πληροφορίες','Enquiries')][i]}</span>+30 ${n.slice(0,3)} ${n.slice(3,6)} ${n.slice(6)}</a>`).join('')}
    </div>
    <form id="request" action="mailto:${email}" method="post" enctype="text/plain">
      <h3>${ask}</h3>
      <label>${t('Ονοματεπώνυμο','Your name')}<input name="name" required autocomplete="name" maxlength="100" pattern=".*\\S.*"></label>
      <label>Email<input name="email" type="email" autocomplete="email" required maxlength="160"></label>
      <label>${t('Υπηρεσία','Service')}<select name="service">${services.map(([s])=>`<option>${s}</option>`).join('')}<option>${t('Άλλο','Other')}</option></select></label>
      <div class="chosen" hidden><label>${t('Επιλογές έργου','Project selections')}<textarea name="scope" rows="3" readonly></textarea></label><button type="button" class="reset-scope">${t('Αφαίρεση επιλογών','Remove selections')}</button></div>
      <details class="optional"><summary>${t('Στοιχεία έργου (προαιρετικά)','Project details (optional)')}</summary>
        <label>${t('Επιχείρηση ή υπάρχον site','Company or current website')}<input name="company" maxlength="100" autocomplete="organization"></label>
        <label>${t('Επιθυμητή ημερομηνία παράδοσης','Target launch date')}<input name="deadline" type="date"></label>
        <label>${t('Τηλέφωνο','Phone')}<input name="phone" type="tel" autocomplete="tel" maxlength="32"></label>
      </details>
      <label>${t('Τι χρειάζεστε;','What do you need?')}<textarea name="brief" required rows="3" maxlength="600" placeholder="${t('Περιγράψτε το έργο σας','Tell us about your project')}"></textarea></label>
      <button class="button">${t('Σύνταξη email','Prepare email')} ${arrow}</button>
      <small>${t('Το αίτημα ανοίγει στην εφαρμογή email σας για έλεγχο και αποστολή.', 'Your request opens in your email app for you to review and send.')}</small>
      <div hidden role="status"><p>${t('Δεν άνοιξε η εφαρμογή; Αντιγράψτε το κείμενο και στείλτε το στο','If your app didn’t open, copy this text and send it to')} ${email}.</p><textarea aria-label="${t('Προσχέδιο email','Email draft')}" rows="5" readonly></textarea><button type="button" class="copy" hidden>${t('Αντιγραφή','Copy draft')}</button></div>
    </form></div>
    <div class="footer-links">
      <a href="./#cases">${work}</a>
      <a href="./#services">${serviceLabel}</a>
      <a href="./#pricing">${price}</a>
      <a href="./#services">${business}</a>
      <a href="./#process">${how}</a>
      <a href="./#faq">${faqTitle}</a>
    </div>
    <div class="signoff" aria-hidden="true">FRONT${mark}</div>
    <div class="bottom">${logo}<span>© 2026 Front · ${t('Αθήνα, Ελλάδα','Athens, Greece')}</span><a class="link" href="#home">${t('Κορυφή','Back to top')} ${down}</a></div>
  </div></footer>`
  function page(file,title,description,content,project) {
    const path = file==='index.html'?'':file
    const base = project?'./':''
    const url = origin+'/'+folder+path
    const image = origin+'/assets/'+(project?'projects/'+project.image+'-project-main.jpg':'front.webp')
    pages.push(url)
    const schema = {
      '@context':'https://schema.org','@type':'ProfessionalService', '@id':origin+'/#professional-service',
      name:'Front',url:origin+'/',email,telephone:phones.map(n=>'+30'+n),logo:origin+'/favicon.svg',image,
      address:{'@type':'PostalAddress',addressCountry:'GR',addressLocality:'Athens'},
      areaServed:['GR','EU','GB','US'],hasOfferCatalog:{'@type':'OfferCatalog',name:serviceLabel,itemListElement:services.map(([name,description])=>({
        '@type':'Offer',itemOffered:{'@type':'Service',name,description}
      }))}
    }
    writeFileSync(folder+file,`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Front</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="el" href="${origin}/${path}">
  <link rel="alternate" hreflang="en" href="${origin}/en/${path}">
  <link rel="alternate" hreflang="x-default" href="${origin}/${path}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title} | Front">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:locale" content="${t('el_GR','en_US')}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${prefix}favicon.svg">
  <link rel="manifest" href="${prefix}${asset('site.webmanifest')}">
  <link rel="stylesheet" href="${prefix}${asset('styles.css')}">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <script src="${prefix}${asset('script.js')}" defer></script>${path?'':`
  <script src="${prefix}${asset('temple.js')}" defer></script>
  <script src="${prefix}${asset('prism.js')}" defer></script>`}
</head>
<body id="home">
  <a class="skip" href="#main">${t('Μετάβαση στο περιεχόμενο','Skip to content')}</a>
  <header><div class="wrap bar">
    ${logo}
    <nav id="nav" aria-label="${t('Πλοήγηση','Navigation')}">
      <a href="${base}#cases">${work}</a>
      <a href="${base}#services">${serviceLabel}</a>
      <a href="${base}#pricing">${price}</a>
      <a href="${path?'./':''}#studio">${t('Η Front','About')}</a>
      <a href="${base}#faq">FAQ</a>
    </nav>
    <div class="actions">
      <a class="language" lang="${t('en','el')}" aria-label="${t('EN · Switch to English','EL · Μετάβαση στα ελληνικά')}" href="${t('en/','../')}${path}" hreflang="${t('en','el')}">${globe} ${t('EN','EL')}</a>
      <a class="button ink" href="#contact">${contact} ${arrow}</a>
      <button id="toggle" aria-controls="nav" aria-expanded="false" aria-label="${t('Μενού','Menu')}">${icon('M2 8h20M2 16h20')}${icon('M4 4l16 16M20 4 4 20')}</button>
    </div>
  </div></header>
  <main id="main">${content}</main>
  ${footer}
</body>
</html>
`)
  }

  const intro = t('Με έδρα την Αθήνα, σχεδιάζουμε ιστοσελίδες, e-shop και εφαρμογές για επιχειρήσεις σε όλη την Ελλάδα.', 'From our studio in Athens, we build websites, online stores and custom applications for businesses across Greece.')
  const rotationHint = t('Σύρετε για περιστροφή','Drag to rotate')
  const controls = [
    ['layer',t('Στρώσεις','Layers'),'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'],
    ['mesh',t('Πλέγμα','Mesh'),'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M3 17l9-5V2m0 10 9 5'],
    ['reset',t('Επαναφορά','Reset'),'M4 10a8 8 0 1 1 1 7M4 4v6h6']
  ]
  const art = `<div class="prism">
    <svg class="orbit" aria-hidden="true" viewBox="0 0 600 600" fill="none">
      <g stroke="currentColor">
        <circle cx="300" cy="300" r="278" opacity=".32"/>
        <circle cx="300" cy="300" r="288" stroke-dasharray="1 9" opacity=".7" stroke-width="6"/>
        <path d="M288 22h24m-12-12v24M288 578h24m-12-12v24M10 300h24m-12-12v24m544-12h24m-12-12v24"/>
        <ellipse cx="300" cy="300" rx="353" ry="126" transform="rotate(-32 300 300)" opacity=".5"/>
      </g>
      <g class="flare"><path d="M510 42Q512 77 545 77Q512 79 510 112Q508 79 475 77Q508 77 510 42Z"/>
      <path d="M44 409q2 21 22 22-20 1-22 22-2-21-22-22 20-1 22-22Z"/></g>
    </svg>
    <div class="stand">
      <img class="static-f" src="${prefix}assets/front.webp" alt="" width="1254" height="1254">
      <canvas tabindex="0" role="button" aria-label="${t('Σήμα Front 3D. Περιστροφή με τα βέλη, στρώσεις με Enter, επαναφορά με Home.','Front 3D mark. Rotate with arrows, toggle layers with Enter, reset with Home.')}"></canvas>
    </div>
    <div class="tools">
      <span class="drag-hint">${icon('M2 12h20M6 8l-4 4 4 4m12-8 4 4-4 4')} ${rotationHint}</span>
      ${controls.map(([key,label,path])=>`<button data-${key} ${key==='reset'?'':'aria-pressed="false"'} aria-label="${label}" title="${label}">${icon(path)}${key!=='reset'?label:''}</button>`).join('')}
    </div>
  </div>`
  const burst = '<svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30"><path d="M16 0v32M0 16h32M5 5l22 22M5 27 27 5" stroke="currentColor" stroke-width="5"/></svg>'
  const ribbon = `<div class="ribbon" aria-hidden="true"><div>${['Web Design','Development','E-Commerce','UI / UX','SaaS','Automation'].map(x=>`<span>${x} ${burst}</span>`).join('')}</div></div>`
  page('index.html',t('Κατασκευή ιστοσελίδων από 400€','Business websites from €400'),intro,`
    <div class="mast">
    <canvas class="tide" aria-hidden="true"></canvas>
    <section class="wrap hero">
      <div>
        <h1><span>${t('Κατασκευή','Business')}</span> <span>${t('ιστοσελίδων','websites')}</span> <em>${offer}</em></h1>
        <p>${intro}</p>
        <div class="ctas">${quote()}<a class="link" href="#cases">${t('Δείτε τα έργα μας','See our work')} ${down}</a></div>
      </div>
      ${art}
    </section></div>
    ${ribbon}
    ${portfolio}
    ${rates(true)}
    ${planner}
    ${studio}
    ${workflow}
    ${performance}
    ${launch}
    ${faq}`)

  // Keep old links working while the site now lives on one main page.
  writeFileSync(folder+'for-businesses.html',`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=./index.html#services"><link rel="canonical" href="${origin}/${folder}"></head><body><p><a href="./index.html#services">${t('Συνέχεια στην αρχική σελίδα','Continue to the homepage')}</a></p><script>location.replace('./index.html#services')</script></body></html>`)

  projects.forEach((p,i)=>{
    const next=projects[(i+1)%projects.length]
    page(p.slug+'.html',p.name,p.story,casePage(p,i,next),p)
  })
}
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`)
