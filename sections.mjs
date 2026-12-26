// Shared sections for the Greek and English pages.
export function sections({t, prefix, services, projects, arrow, icon, offer, quote, steps}) {
  const seeSite = t('Δείτε το site','Visit website')
  const study = t('Δείτε το έργο','View case study')
  const how = t('Πώς δουλεύουμε','How we work')
  const price = t('Τιμές','Pricing')
  const faqTitle = t('Συχνές ερωτήσεις','Frequently asked questions')
  const live = p => `<a class="link live" href="https://${p.domain}/" target="_blank" rel="noopener noreferrer">${seeSite} ${arrow}</a>`
  const story = [
    {
      city:t('Ζάκυνθος','Zakynthos'),
      lead:t('Ο επισκέπτης συγκρίνει σκάφη και προορισμούς και στέλνει την ημερομηνία και το μέγεθος της παρέας του.', 'Guests can compare boats and destinations, then send their preferred date and group size.'),
      route:t(['Επιλογή διαδρομής','Σύγκριση σκαφών','Αίτημα για συγκεκριμένη ημέρα'],['Choose a route','Compare boats','Request a date']),
      point:t('Η χωρητικότητα και ο εξοπλισμός φαίνονται δίπλα σε κάθε σκάφος. Έτσι μια οικογένεια μπορεί να επιλέξει κατάλληλο σκάφος πριν επικοινωνήσει.', 'Each boat lists capacity and equipment so a family can narrow the choices before getting in touch.')
    },
    {
      city:t('Ζάκυνθος','Zakynthos'),
      lead:t('Φωτογραφίες από τις σπηλιές του Κεριού, τις θαλάσσιες χελώνες και το ηλιοβασίλεμα βοηθούν τον επισκέπτη να διαλέξει εκδρομή.', 'Photos of Keri Caves, sea turtles and sunset trips help guests decide what they want to see.'),
      route:t(['Εικόνες της ακτής','Επιλογή εκδρομής','Μήνυμα στο WhatsApp'],['Explore the coast','Pick a cruise','Ask via WhatsApp']),
      point:t('Ο επισκέπτης που θέλει να ρωτήσει για τον καιρό ή τη διαθεσιμότητα βρίσκει τηλέφωνο και WhatsApp όσο διαβάζει για τις εκδρομές.', 'Guests with questions about the weather or availability can reach the operator by phone or WhatsApp while exploring the cruises.')
    },
    {
      city:t('Χαλκίδα','Halkida'),
      lead:t('Από μια ημερήσια εκδρομή μέχρι μια ιδιωτική διαδρομή, οι επισκέπτες βρίσκουν το σκάφος που τους ταιριάζει και ρωτούν για τη διαθεσιμότητα.', 'From a day trip to a custom charter, visitors can find a boat that suits their plans and ask about availability.'),
      route:t(['Τύπος ναύλωσης','Προτίμηση σκάφους','Ερώτηση διαθεσιμότητας'],['Choose a charter','Select a boat','Check availability']),
      point:t('Η φόρμα επιτρέπει στον επισκέπτη να δηλώσει προτίμηση σκάφους. Η ομάδα γνωρίζει από την πρώτη επαφή για ποιο σκάφος ενδιαφέρεται.', 'The enquiry includes a preferred boat, giving the team a useful detail to work with from the first message.')
    },
    {
      route:t(['Πλάτος ελαστικού','Σχέση ύψους προς πλάτος','Διάμετρος ζάντας'],['Tyre width','Aspect ratio','Rim diameter']),
      point:t('Το κόκκινο κουμπί αναζήτησης ξεχωρίζει στο σκούρο φόντο, ενώ το τηλέφωνο εξυπηρέτησης βρίσκεται στην κορυφή για όσους χρειάζονται βοήθεια.', 'The red search button stands out against the dark background. A service number at the top offers help with sizing.')
    }
  ]
  const expand = icon('M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6')
  const screen = (p,large=false) => p.video
    ? `<video class="project-film" width="1200" height="650" muted loop playsinline disablepictureinpicture preload="none"
        aria-label="${t('Προεπισκόπηση αρχικής σελίδας','Homepage preview')} · ${p.name}"
        poster="${prefix}assets/projects/${p.image}-project-main.jpg" src="${prefix}assets/projects/${p.image}.mp4"></video>`
    : `<a class="screen" data-zoom href="${prefix}assets/projects/${p.image}-project-main.jpg" aria-label="${p.domain.replace('www.','')} · ${t('Μεγέθυνση','Enlarge')} · ${p.name}">
    <img src="${prefix}assets/projects/${p.image}.webp" width="1320" height="716" ${large?'fetchpriority="high"':'loading="lazy"'} alt="${t('Αρχική σελίδα','Homepage of')} ${p.name}">
    <span class="expand">${expand}</span>
  </a>`
  const viewer = `<dialog class="viewer" aria-label="${t('Προεπισκόπηση έργου','Project preview')}"><button class="zoom" aria-pressed="false">${t('Μεγέθυνση','Zoom')}</button><button class="close" aria-label="${t('Κλείσιμο','Close')}" autofocus>${icon('M5 5l14 14M5 19 19 5')}</button><div></div></dialog>`
  const portfolio = `<section class="showcase" id="cases" aria-labelledby="selected">
    <div class="wrap">
      <div class="gallery-head"><h2 id="selected">${t('Επιλεγμένα έργα','Selected work')}</h2></div>
      <div class="project-grid">
        ${projects.map((p,i)=>`<article class="feature" id="work-${p.image}">
          <div class="browser-bar">
            ${p.domain ? `<a class="address" href="https://${p.domain}/" target="_blank" rel="noopener noreferrer" aria-label="${seeSite} · ${p.domain}">
              ${icon('M4 4h16v10H4zM4 17.5h16M4 21h10')}
              <span>${icon('M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0v3')}${p.domain.replace('www.','')}</span>
              ${arrow}
            </a>` : `<a class="address" href="${p.slug}.html">
              ${icon('M4 4h16v10H4zM4 17.5h16M4 21h10')}
              <span>${t('Προεπισκόπηση έργου','Project preview')}</span>
              ${arrow}
            </a>`}
          </div>
          ${screen(p)}
          <div class="feature-links">
            <h3><a href="${p.slug}.html" aria-label="${study} · ${p.name}">${p.name} ${icon('M4 12h16m-7-7 7 7-7 7')}</a></h3>
${p.domain ? `            <a class="live" href="https://${p.domain}/" target="_blank" rel="noopener noreferrer" aria-label="${seeSite} · ${p.name}">Live ${arrow}</a>` : ''}
            <p>${[p.scope, story[i].city, p.year].filter(Boolean).join(' · ')}</p>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>${viewer}`

  function casePage(p,i,next){
    const info = story[i]
    return `<article class="wrap case">
      <a class="link" href="./#work-${p.image}">${t('Όλα τα έργα','All work')} ${arrow}</a>
      <h1>${p.name}</h1>
      <div class="meta"><span>${[info.city, p.year, p.scope].filter(Boolean).join(' · ')}</span>${p.domain ? live(p) : ''}</div>
      ${screen(p,true)}
      <div class="story"><div><h2>${p.goal}</h2><p class="focus">${p.focus}</p></div>
        <div><h3>${t('Η ανάγκη','The brief')}</h3><p>${p.story}</p>
        <h3>${t('Η σχεδιαστική επιλογή','Design decision')}</h3><p>${p.design}</p><p>${info.point}</p></div>
      </div>
      <section class="journey"><h2>${t('Η διαδρομή του επισκέπτη','The visitor journey')}</h2>
        <ol>${info.route.map(label=>`<li><h3>${label}</h3></li>`).join('')}</ol>
        <a class="link" href="#request" data-service="0">${t('Συζητήστε ένα αντίστοιχο έργο','Discuss a similar project')} ${arrow}</a>
      </section>
      <a class="next" href="${next.slug}.html"><span>${t('Επόμενο έργο','Next project')}</span><strong>${next.name} ${arrow}</strong></a>
    </article>${viewer}`
  }

  const athens = `<div class="temple"><div class="temple-stage"><img class="athens" src="${prefix}assets/athens.webp" loading="lazy" width="1200" height="900" alt="${t('Γυάλινη απεικόνιση του Παρθενώνα','Glass illustration of the Parthenon')}">
    <button type="button" hidden aria-label="${t('Σύρετε για περιστροφή ή πατήστε για σωματίδια. Περιστροφή και με τα βέλη.', 'Drag to rotate, tap to scatter particles, or rotate with the arrow keys.')}"><canvas aria-hidden="true"></canvas></button>
    </div>
    <div class="sculpture-controls" hidden>
      <span class="sculpture-name" role="status"></span>
      <button type="button" class="change-model">${icon('M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6M4 14a8 8 0 0 0 14 3l3-3m0 6v-6h-6')} ${t('Αλλαγή','Change')}</button>
    </div>
    <span class="model-hint" hidden>${t('Σύρετε για περιστροφή ή πατήστε το γλυπτό','Drag to rotate or tap the sculpture')}</span>
  </div>`
  const studio = `<section id="studio" class="studio wrap">
    ${athens}
    <div><h2>${t('Η Front στην Αθήνα','Front in Athens')}</h2>
      <p>${t('Η Front είναι ομάδα σχεδιασμού και ανάπτυξης με έδρα την Αθήνα. Δουλεύουμε με επιχειρήσεις σε όλη την Ελλάδα, από εταιρείες τουρισμού μέχρι καταστήματα και επαγγελματίες.', 'Front is a design and development team based in Athens. We work with businesses across Greece, from tour operators to shops and professional practices.')}</p>
      <p>${t('Πριν σχεδιάσουμε μια σελίδα, θέλουμε να δούμε πώς εξυπηρετείτε έναν πελάτη σήμερα. Για παράδειγμα, αν κάθε κράτηση ξεκινά με τις ίδιες ερωτήσεις στο τηλέφωνο, μπορούμε να συγκεντρώσουμε αυτές τις πληροφορίες από το πρώτο αίτημα.', 'Before designing a page, we look at how you handle a customer today. If every booking starts with the same questions on the phone, we can collect those details in the first enquiry.')}</p>
      <a class="link" href="#services">${t('Δείτε τις υπηρεσίες','Explore our services')} ${arrow}</a>
    </div>
  </section>`
  const process = `<section id="process" class="process"><div class="wrap"><h2>${how}</h2>
    <p class="process-intro">${t('Από την πρώτη συζήτηση μέχρι την ημέρα που το site σας είναι live, ξέρετε τι γίνεται και ποιο είναι το επόμενο βήμα.', 'From our first conversation to launch day, you know what is happening and what comes next.')}</p>
    <ol>${steps.map(([name,text],i)=>`<li class="step step-${i+1}">
      <div class="step-visual" aria-hidden="true"><span class="step-index">0${i+1}</span><div class="step-object"><i></i><i></i><i></i></div></div>
      <div class="step-copy"><span class="step-label">${t(`Βήμα 0${i+1}`,`Step 0${i+1}`)}</span><h3>${name}</h3><p>${text}</p></div>
    </li>`).join('')}</ol>
    <div class="process-foot"><span>${t('Σκίτσο. Κώδικας. Αποτέλεσμα.','Sketch. Code. Live.')}</span><a class="button" href="#request">${t('Ξεκινήστε μια συζήτηση','Start a conversation')} ${arrow}</a></div>
  </div>
  </section>`

  const performance = `<section id="quality" class="quality"><div class="wrap">
    <div class="quality-head"><div><span class="eyebrow">${t('Ταχύτητα · κινητό · Google','Speed · mobile · Google')}</span>
      <h2>${t('Ένα γρήγορο site, που λειτουργεί παντού.','A fast site that works everywhere.')}</h2></div>
      <aside class="quality-note"><span class="note-mark">↗</span><strong>${t('Χρήσιμο να ξέρεις','Good to know')}</strong><p>${t('Η καλή τεχνική βάση βοηθά ανθρώπους και μηχανές αναζήτησης να χρησιμοποιούν το site. Δεν υπάρχει εγγυημένη θέση στη Google.', 'A solid technical foundation helps people and search engines use your site. No one can guarantee a Google ranking.')}</p></aside>
    </div>
    <div class="quality-grid">
      <article><span class="quality-number">01</span><div class="quality-icon">${icon('M3 5h18v14H3zM8 21h8M12 19v2')}</div><h3>${t('Σχεδιασμός για κινητό','Made for mobile')}</h3><p>${t('Κουμπιά που πατιούνται εύκολα, κείμενο που διαβάζεται και περιεχόμενο που προσαρμόζεται σε κάθε οθόνη.', 'Comfortable tap targets, readable text and layouts that adapt to different screens.')}</p></article>
      <article><span class="quality-number">02</span><div class="quality-icon">${icon('M13 2 4 14h7l-1 8 10-13h-7z')}</div><h3>${t('Ταχύτητα που μετράμε','Speed we measure')}</h3><p>${t('Βελτιστοποιούμε εικόνες και κώδικα και ελέγχουμε την απόδοση πριν από τη δημοσίευση.', 'We optimise images and code, then check performance before launch.')}</p></article>
      <article><span class="quality-number">03</span><div class="quality-icon">${icon('M3 10h18M5 6h14M7 14h10M9 18h6')}</div><h3>${t('Βάσεις για Google','Google foundations')}</h3><p>${t('Καθαρή δομή σελίδων, χρήσιμοι τίτλοι, περιγραφές, sitemap και σωστή εμφάνιση σε κινητό.', 'Clear page structure, useful titles and descriptions, a sitemap and a mobile-friendly experience.')}</p></article>
    </div>
    <div class="quality-bar"><span>${t('Ελέγχουμε την εμπειρία από την πρώτη προβολή μέχρι την επικοινωνία.','We check the experience from the first screen through to the enquiry.')}</span><a class="link" href="#request">${t('Ρωτήστε μας για το site σας','Ask us about your site')} ${arrow}</a></div>
  </div></section>`

  const checklist = [
    [t('Κινητό και ταχύτητα','Mobile experience and speed'), t('Ελέγχουμε αν διαβάζονται τα κείμενα, αν τα κουμπιά πατιούνται εύκολα και αν οι φωτογραφίες καθυστερούν την πρώτη προβολή.', 'We check text size, tap targets and whether large photographs slow down the first screen.')],
    [t('Αναζήτηση και παλιοί σύνδεσμοι','Search and existing links'), t('Εξετάζουμε τίτλους, περιγραφές και χάρτη του site. Σε ανασχεδιασμό αντιστοιχίζουμε τις παλιές διευθύνσεις με τις νέες σελίδες.', 'We review titles, descriptions and your sitemap. For a redesign, we map existing addresses to the new pages.')],
    [t('Αιτήματα και παραγγελίες','Enquiries and orders'), t('Δοκιμάζουμε τη διαδρομή του πελάτη μέχρι το τέλος. Σε ένα e-shop αυτό σημαίνει δοκιμαστική παραγγελία, ενώ σε μια φόρμα ελέγχουμε τι λαμβάνει η ομάδα σας.', 'We test the entire customer journey. In a shop that means a test order. For an enquiry form we check what your team receives.')],
    [t('Παράδοση στην ομάδα σας','Handover to your team'), t('Καταγράφουμε πού βρίσκονται το domain και η φιλοξενία, τι μπορεί να αλλάξει η ομάδα σας και ποιος αναλαμβάνει την τεχνική υποστήριξη.', 'We document where the domain and hosting are managed, what your team can edit and who handles support.')]
  ]
  const launch = `<section class="wrap split launch">
    <div><h2>${t('Πριν βγει το site στον αέρα','Before your site goes live')}</h2>
      <p>${t('Τι ελέγχουμε μαζί, ανάλογα με το έργο σας.', 'What we review with you, depending on your project.')}</p>
    </div>
    <div>${checklist.map(([name,detail])=>`<div><h3>${icon('M4 13l5 5L21 6')} ${name}</h3><p>${detail}</p></div>`).join('')}</div>
  </section>`
  const plans = [
    [t('Ιστοσελίδα','Website'),t('Σελίδες, γλώσσες και έτοιμο υλικό επηρεάζουν το κόστος. Η αρχική τιμή αφορά ιστοσελίδα παρουσίασης.', 'The starting price is for a business website. Page count, languages and content preparation affect the final cost.'),
      t(['Δεύτερη γλώσσα','Κρατήσεις','Νέα κείμενα','Μεταφορά παλιού site'],['Second language','Bookings','Copywriting','Site migration'])],
    [t('Εφαρμογή','App'),t('Για την πρώτη έκδοση υπολογίζουμε τις οθόνες, τους ρόλους των χρηστών και τις συνδέσεις με άλλα εργαλεία.', 'For a first release, we scope the screens, user permissions and connections to existing tools.'),
      t(['Λογαριασμοί χρηστών','Συνδρομές','CRM','Σύνδεση με API'],['User accounts','Subscriptions','CRM','API integration'])],
    ['E-shop',t('Το κόστος εξαρτάται από τον όγκο του καταλόγου και τη σύνδεση του καταστήματος με πληρωμές, μεταφορικές και αποθήκη.', 'Catalogue size, payment methods, shipping and inventory integrations determine the scope of a store.'),
      t(['Εισαγωγή προϊόντων','Πληρωμές','Μεταφορικές','Σύνδεση αποθήκης'],['Product import','Payments','Shipping','Inventory sync'])]
  ]
  const packages = [
    {
      name:'Starter', service:0, cost:400,
      tag:t('Πρώτο site','First website'),
      chips:t(['Εταιρική παρουσία','Mobile design'],['Business site','Mobile design']),
      summary:t('Για να σας βρίσκουν οι πελάτες και να ζητούν προσφορά.', 'For a business that needs a clear introduction and a way to receive enquiries.'),
      list:t(['Σχεδιασμός με τα χρώματα και το λογότυπό σας','Παρουσίαση επιχείρησης και υπηρεσιών','Φόρμα επικοινωνίας και κλήση από κινητό','Τίτλοι και περιγραφές για αναζήτηση','Σύνδεση του site με το domain σας'],
        ['Design based on your colours and logo','Company and service pages','Enquiry form and tap-to-call links','Page titles and search descriptions','Connection to your domain'])
    },
    {
      name:'Growth', service:0, cost:null,
      tag:t('Για ανάπτυξη','For growth'),
      chips:t(['Portfolio','Δύο γλώσσες'],['Portfolio','Two languages']),
      summary:t('Για επιχειρήσεις που θέλουν να δείξουν περισσότερα έργα και να φτάσουν σε νέο κοινό.', 'For businesses ready to showcase their work and reach a wider audience.'),
      list:t(['Όσα περιλαμβάνει το Starter','Ξεχωριστή σελίδα για κάθε υπηρεσία','Συλλογή έργων με αναλυτική παρουσίαση','Πλοήγηση στα ελληνικά και αγγλικά','Σύνδεση με εργαλεία ανάλυσης επισκεψιμότητας'],
        ['Everything in Starter','Dedicated page for each service','Project gallery with individual case studies','Greek and English navigation','Traffic analytics integration'])
    },
    {
      name:'E-shop', service:2, cost:null,
      tag:t('Online πωλήσεις','Online sales'),
      chips:t(['Πληρωμές','Απόθεμα'],['Payments','Inventory']),
      summary:t('Για καταστήματα που θέλουν να δέχονται και να διαχειρίζονται παραγγελίες online.', 'For shops that want to take and manage orders online.'),
      list:t(['Κατάλογος με κατηγορίες και φίλτρα','Επιλογές μεγέθους, χρώματος και τιμής','Καλάθι και ηλεκτρονικές πληρωμές','Ρύθμιση τρόπων αποστολής','Διαχείριση αποθέματος και παραγγελιών'],
        ['Catalogue with categories and filters','Size, colour and price variations','Basket and online payments','Shipping options','Inventory and order management'])
    }
  ]
  const hosting = null
  const euro = amount => t(amount.toLocaleString('el-GR')+'€','€'+amount.toLocaleString('en-IE'))
  const planner = `<section class="packages" id="pricing" aria-labelledby="packages-title">
    <div class="wrap">
      <div class="package-head">
        <h2 id="packages-title">${t('Πακέτα για','Plans for')} <em>${t('ιστοσελίδες &amp; e-shop','websites &amp; stores')}</em></h2>
        <p>${t('Συγκρίνετε τις επιλογές και διαλέξτε το πακέτο που ταιριάζει στην επιχείρησή σας. Η τελική προσφορά εξαρτάται από το περιεχόμενο και τις λειτουργίες που χρειάζεστε.', 'Compare the options and choose what suits your business. Your final quote depends on the content and features you need.')}</p>
      </div>
      <div class="package-grid">${packages.map(pkg=>`
        <article class="package">
          <span class="stamp">${pkg.tag}</span>
          <h3>${pkg.name}</h3>
          <div class="cost">${pkg.cost?`<small>${t('από','from')}</small> ${euro(pkg.cost)}`:`<span>${t('Με προσφορά','Custom quote')}</span>`}</div>
${hosting?`<p class="hosting">+ ${euro(hosting)}${t('/έτος για φιλοξενία &amp; συντήρηση','/year for hosting &amp; maintenance')}</p>`:''}
          <div class="highlights">${pkg.chips.map(word=>`<span>${word}</span>`).join('')}</div>
          <p class="purpose">${pkg.summary}</p>
          <ul role="list">${pkg.list.map(item=>`<li>${icon('M4 12l5 5L20 6')}${item}</li>`).join('')}</ul>
          <a class="button" href="#request" data-service="${pkg.service}" data-package="${pkg.name}">${t('Επιλέξτε','Choose')} ${pkg.name} ${arrow}</a>
        </article>`).join('')}
      </div>
      <details class="custom-plan">
        <summary>${t('Θέλετε εφαρμογή ή διαφορετικές λειτουργίες;','Need an app or a different set of features?')}</summary>
        <div class="split">
          <div><h3>${t('Διαμορφώστε το έργο σας','Build your own brief')}</h3>
            <p>${t('Επιλέξτε όσα χρειάζεστε για την ιστοσελίδα, την εφαρμογή ή το e-shop σας. Θα τα προσθέσουμε στο αίτημα προσφοράς.', 'Select what you need for your website, app or store. Your choices will be included in the quote request.')}</p>
          </div>
      <div class="estimate">
        <div class="choices" hidden>${plans.map(([name],i)=>`<button aria-controls="plan-${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
        ${plans.map(([name,text,options],i)=>`<section id="plan-${i}" class="plan">
          <h3>${name}</h3>
          <strong>${i?t('Εξατομικευμένη προσφορά','Custom quote'):offer}</strong>
          <p>${text}</p>
          <fieldset hidden><legend>${t('Ποιες λειτουργίες χρειάζεστε;','Which features do you need?')}</legend>
            ${options.map(o=>`<label><input type="checkbox" value="${o}">${o}</label>`).join('')}
          </fieldset>
          ${quote(i)}
        </section>`).join('')}
      </div>
        </div>
      </details>
      <p class="terms">${t('Τα πακέτα είναι ενδεικτικά. Επιβεβαιώνουμε μαζί το κόστος κατασκευής και τυχόν χρεώσεις για domain, φιλοξενία, συντήρηση και άδειες πριν την έναρξη.', 'Plans are indicative. We confirm build costs and any charges for the domain, hosting, maintenance and licences before work begins.')}</p>
    </div>
  </section>`
  const questions = [
    [t('Τι σημαίνει «από 400€»;','What does “from €400” cover?'),t('Είναι η τιμή εκκίνησης για μια ιστοσελίδα παρουσίασης. Πριν συμφωνήσουμε, ορίζουμε ποιες σελίδες, λειτουργίες και γλώσσες περιλαμβάνει η προσφορά, ποιος ετοιμάζει το υλικό και ποιο είναι το τελικό ποσό με τους σχετικούς φόρους.', 'It is the starting price for a business website. Before you agree, we specify the pages, features, languages, who prepares the content and the final total including applicable taxes.')],
    [t('Πότε μπορεί να είναι έτοιμο το site;','When can my site go live?'),t('Για να δώσουμε ημερομηνία, χρειαζόμαστε τη λίστα των σελίδων, τις συνδέσεις με άλλα συστήματα και μια εικόνα του διαθέσιμου υλικού. Αν έχετε εγκαίνια ή ξεκινά η σεζόν σας, γράψτε μας την ημερομηνία για να δούμε τι προλαβαίνει να βγει πρώτο.', 'We can propose a schedule once we know the pages, integrations and available content. If you have an opening or a seasonal deadline, include the date so we can identify what to launch first.')],
    [t('Τι υλικό χρειάζεστε από εμένα;','What do I need to provide?'),t('Στείλτε μας μια σύντομη περιγραφή της επιχείρησης, το λογότυπο, φωτογραφίες και τυχόν υπάρχοντα κείμενα. Αν κάτι λείπει, συμφωνούμε μαζί ποιος θα το ετοιμάσει.', 'A short business description, your logo, photos and any existing copy are a good start. We can agree together who prepares anything missing.')],
    [t('Μπορώ να κρατήσω το domain και το email μου;','Can I keep my domain and email?'),t('Συνήθως ναι. Σε ανασχεδιασμό ελέγχουμε πού φιλοξενούνται το site και το email, ποιες διευθύνσεις σελίδων αλλάζουν και πού χρειάζονται ανακατευθύνσεις.', 'Usually, yes. For a redesign we review your hosting and email setup, identify changed page addresses and plan redirects.')],
    [t('Θα μπορούν να με βρίσκουν στη Google;','Will people find me on Google?'),t('Δουλεύουμε τους τίτλους, τις περιγραφές, τη δομή των σελίδων και τον χάρτη του site. Αυτά βοηθούν τις μηχανές αναζήτησης να διαβάσουν το περιεχόμενο. Η κατάταξη εξαρτάται και από τον ανταγωνισμό και το περιεχόμενό σας.', 'We work on page titles, descriptions, site structure and a sitemap to help search engines read the content. Rankings also depend on competition and the quality of your content.')],
    [t('Χρειάζομαι φόρμα ή σύστημα κρατήσεων;','Do I need a form or a booking system?'),t('Αν πρέπει να ελέγξετε τη διαθεσιμότητα πριν απαντήσετε, αρκεί συχνά μια φόρμα με ημερομηνία και αριθμό ατόμων. Για άμεση δέσμευση ώρας ή προκαταβολή, εξετάζουμε σύστημα κρατήσεων.', 'If you confirm availability yourself, a form with a date and group size may be enough. For instant reservations or deposits we can scope a booking system.')],
    [t('Θα μπορώ να κάνω αλλαγές μόνος μου;','Can I update the site myself?'),t('Αν αλλάζετε συχνά τιμές, προϊόντα ή άρθρα, ορίζουμε από την αρχή τι θα διαχειρίζεστε από πίνακα ελέγχου. Κατά την παράδοση σας δείχνουμε πώς γίνονται οι αλλαγές.', 'If you often change prices, products or articles, we define what you want to edit in a dashboard up front. At handover we show you how to make those changes.')],
    [t('Τι γίνεται με τους λογαριασμούς και τον κώδικα;','What about accounts and source code?'),t('Πριν ξεκινήσουμε συμφωνούμε σε ποιον ανήκουν οι λογαριασμοί, ποιες προσβάσεις παραδίδονται και τι καλύπτουν οι άδειες των εργαλείων τρίτων. Πείτε μας αν χρειάζεστε και το αποθετήριο κώδικα.', 'Before work begins, we agree who owns the accounts, which access credentials are handed over and what third-party licences cover. Tell us if you need repository access.')],
    [t('Υπάρχει υποστήριξη μετά την παράδοση;','Is support available after launch?'),t('Μπορούμε να αναλάβουμε τεχνικές ενημερώσεις, αλλαγές περιεχομένου και διορθώσεις. Συμφωνούμε το εύρος και τη χρέωση της συντήρησης χωριστά από τις νέες λειτουργίες.', 'We can handle technical updates, content edits and fixes. We agree on the scope and price of ongoing maintenance separately from new features.')]
  ]
  const faq = `<section class="wrap split faq" id="faq">
    <div><h2>${faqTitle}</h2><a class="link" href="#contact">${t('Ρωτήστε μας','Ask us a question')} ${arrow}</a></div>
    <div>${questions.map(([question,answer])=>`<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div>
  </section>`
  return {portfolio,casePage,studio,launch,process,performance,planner,faq,price,how,faqTitle,athens}
}
