/* ============================================================
   SerpentGuard Nepal — main.js
   Language Toggle (EN / NP), Drawer, Modal, Filters, Scroll Reveals, Counters
   ============================================================ */


/* ══════════════════════════════════════════
   TRANSLATIONS  (English & Nepali)
══════════════════════════════════════════ */
const TRANSLATIONS = {
  en: {
    /* Nav */
    'nav.mission':       'Mission',
    'nav.species':       'Species',
    'nav.howItWorks':    'How It Works',
    'nav.contact':       'Contact',

    /* Hero */
    'hero.eyebrow':      'Nepal Wildlife Rescue Network',
    'hero.imgLabel':     'Nepal Wildlife — Rescue Network',
    'hero.h1':           'SAVE THE<br>SERPENT',
    'hero.sub':          'Fear is born from ignorance. Every snake that enters your home is a guardian of the ecosystem — not an enemy. We rescue, rehabilitate, and release.',
    'hero.findRescuer':  'Find a Rescuer',
    'hero.learnMore':    'Learn More',
    'hero.scroll':       'Scroll',

    /* Action strip */
    'action.rescueTitle': 'Snake Rescue Contacts',
    'action.rescueDesc':  '29 trained rescuers across Nepal — find your nearest one',
    'action.treatTitle':  'Snakebite Treatment Centers',
    'action.treatDesc':   '27 anti-venom centers with contact numbers — find nearest hospital',

    /* Stats */
    'stat.rescues':  'Rescues Completed',
    'stat.rescuers': 'Active Rescuers',
    'stat.release':  'Safe Release Rate',
    'stat.response': 'Emergency Response',

    /* Mission */
    'mission.tag':       'Our Mission',
    'mission.title':     'Guardians of <em>ancient</em> creatures',
    'mission.body':      "Nepal's urban expansion pushes humans and snakes into shared spaces. Most encounters end badly for the snake — trapped, killed, or displaced. We exist to change that.<br><br>Our network of trained rescuers responds within the hour. We identify, safely relocate, and release each animal back to its natural habitat. Education and coexistence — not extermination.",
    'mission.btn':       'Our Process →',
    'mission.viperLabel':'Karan\'s Pit Viper — Trimeresurus karanshahi',

    /* Species */
    'species.tag':    'Endemic & Native to Nepal',
    'species.title':  'COMMON<br>SPECIES',
    'species.findBtn':'Find Rescuer →',

    /* Card 1 */
    'card1.badge':   'Mildly Venomous',
    'card1.name':    "Karan's Pit Viper",
    'card1.hook':    '"The Cryptic & Mildly Venomous Expert"',
    'card1.desc':    'Endemic to Nepal — found here and <strong>nowhere else on Earth.</strong> Perfectly camouflaged in green foliage, it stays dead-still relying on invisibility rather than aggression. A bite requires medical attention for pain and swelling, but is not life-threatening to healthy adults.',
    'card1.quote':   "It's not looking for a fight; it just wants to stay invisible. Help us protect this world-exclusive species.",
    'card1.status':  'Mildly venomous',
    'card1.endemic': '🇳🇵 Nepal Only',

    /* Card 2 */
    'card2.badge':   'Non-Venomous',
    'card2.name':    'Nepal Kukri Snake',
    'card2.hook':    '"The Completely Non-Venomous Resident"',
    'card2.desc':    'Named after the iconic <strong>Nepalese Kukri blade</strong> — but only uses its unique tooth to slice open bird and reptile eggs for breakfast. Docile, non-aggressive, and entirely harmless to humans. A peaceful neighbor.',
    'card2.quote':   "Named after the iconic Nepalese blade, but only uses its 'tools' for its breakfast.",
    'card2.status':  'Completely non-venomous',
    'card2.endemic': '🌿 Nepal Region',

    /* Card 3 */
    'card3.badge':   'Non-Venomous',
    'card3.name':    'Himalayan Keelback',
    'card3.hook':    '"The Non-Aggressive Utility Snake"',
    'card3.desc':    'A very common sight in the <strong>mid-hills and Kathmandu Valley.</strong> Extremely calm — it almost always glides away rather than strike. Only becomes defensive if physically grabbed or stepped on. Completely harmless.',
    'card3.quote':   'The gentle glider of the hills. Just give it space and it will quietly move on its way.',
    'card3.status':  'Non-aggressive',
    'card3.endemic': '🏔 Kathmandu Hills',

    /* How it works */
    'how.tag':    'The Process',
    'how.title':  'HOW WE RESCUE',
    'step1.title':'You Call / WhatsApp',
    'step1.desc': 'Send your location and a photo if safe. Our dispatcher logs the sighting within minutes.',
    'step2.title':'Team Dispatched',
    'step2.desc': 'A trained rescuer is en route. Average response time across Nepal: 45 minutes.',
    'step3.title':'Safe Capture',
    'step3.desc': 'Professional equipment, zero harm to animal or handler. Species identified on site.',
    'step4.title':'Wild Release',
    'step4.desc': 'Returned to appropriate forest habitat — far from human settlements.',

    /* CTA */
    'cta.title':   'DON\'T <span class="cta-highlight">KILL</span> —<br>CALL US.',
    'cta.sub':     '24 hours a day, 7 days a week. Free of charge. No questions asked. Just a snake that deserves to live.',
    'cta.findBtn': 'Find Your Nearest Rescuer',
    'cta.treatBtn':'Snakebite Treatment',

    /* Footer */
    'footer.privacy':   'Privacy',
    'footer.volunteer': 'Volunteer',
    'footer.rescuers':  'Rescuers',
    'footer.treatment': 'Treatment',
    'footer.copy':      'Credit by Raktapyas',

    /* Drawer */
    'drawer.eyebrow':     '⬡ Nepal Snake Rescue Network',
    'drawer.title':       'RESCUE CONTACTS',
    'drawer.search':      'Search by name, area or number…',
    'drawer.countSingle': 'rescuer found',
    'drawer.countPlural': 'rescuers found',
    'drawer.noResults':   'No rescuers found.',

    /* Modal */
    'modal.eyebrow':    '🏥 Emergency Medical Network',
    'modal.title':      'SNAKEBITE TREATMENT CENTERS',
    'modal.subtitle':   'Anti-venom facilities — hospitals, barracks & rural health posts across Nepal',
    'modal.emergency':  'In case of snakebite — keep calm, immobilise the bitten limb, do NOT cut or suck the wound — reach the nearest centre immediately',
    'modal.search':     'Search by district or location…',
    'modal.footerNote': 'Data by Nepal Snake Rescue Network. Call ahead to confirm anti-venom availability.',
    'modal.noResults':  'No results found',
    'modal.countLabel': 'CENTER',
    'modal.countLabelPlural': 'CENTERS',
  },

  np: {
    /* Nav */
    'nav.mission':       'हाम्रो लक्ष्य',
    'nav.species':       'प्रजातिहरू',
    'nav.howItWorks':    'कसरी काम गर्छ',
    'nav.contact':       'सम्पर्क',

    /* Hero */
    'hero.eyebrow':      'नेपाल वन्यजन्तु उद्धार नेटवर्क',
    'hero.imgLabel':     'नेपाल वन्यजन्तु — उद्धार नेटवर्क',
    'hero.h1':           'सर्पलाई<br>बचाउनुहोस्',
    'hero.sub':          'डर अज्ञानताबाट जन्मन्छ। तपाईंको घरमा पस्ने हरेक सर्प पारिस्थितिकी तन्त्रको संरक्षक हो — शत्रु होइन। हामी उद्धार, पुनर्वास र मुक्त गर्छौं।',
    'hero.findRescuer':  'उद्धारकर्ता खोज्नुहोस्',
    'hero.learnMore':    'थप जान्नुहोस्',
    'hero.scroll':       'तल स्क्रोल',

    /* Action strip */
    'action.rescueTitle': 'सर्प उद्धार सम्पर्कहरू',
    'action.rescueDesc':  'नेपालभर २९ प्रशिक्षित उद्धारकर्ताहरू — आफ्नो नजिकको खोज्नुहोस्',
    'action.treatTitle':  'सर्पदंश उपचार केन्द्रहरू',
    'action.treatDesc':   'सम्पर्क नम्बरसहित २७ एन्टि-भेनम केन्द्रहरू — नजिकको अस्पताल खोज्नुहोस्',

    /* Stats */
    'stat.rescues':  'उद्धार पूर्ण भए',
    'stat.rescuers': 'सक्रिय उद्धारकर्ताहरू',
    'stat.release':  'सुरक्षित मुक्ति दर',
    'stat.response': 'आपतकालीन प्रतिक्रिया',

    /* Mission */
    'mission.tag':       'हाम्रो लक्ष्य',
    'mission.title':     'प्राचीन प्राणीहरूका <em>संरक्षक</em>',
    'mission.body':      'नेपालको शहरी विस्तारले मानव र सर्पलाई साझा ठाउँमा धकेल्दैछ। अधिकांश मुठभेड सर्पको लागि नराम्रो अन्त्य हुन्छ — फसाइएको, मारिएको, वा विस्थापित। हामी यसलाई बदल्न अस्तित्वमा छौं।<br><br>हाम्रो प्रशिक्षित उद्धारकर्ताहरूको नेटवर्क एक घण्टाभित्र प्रतिक्रिया दिन्छ। हामी प्रत्येक जनावरलाई पहिचान गरी, सुरक्षित रूपमा स्थानान्तरण गरी, प्राकृतिक वासस्थानमा फिर्ता गर्छौं। शिक्षा र सहअस्तित्व — विनाश होइन।',
    'mission.btn':       'हाम्रो प्रक्रिया →',
    'mission.viperLabel':'करनको पिट वाइपर — Trimeresurus karanshahi',

    /* Species */
    'species.tag':    'नेपालका स्थानीय प्रजातिहरू',
    'species.title':  'सामान्य<br>प्रजातिहरू',
    'species.findBtn':'उद्धारकर्ता खोज्नुहोस् →',

    /* Card 1 */
    'card1.badge':   'मध्यम विषालु',
    'card1.name':    'करनको पिट वाइपर',
    'card1.hook':    '"गुप्त र मध्यम विषालु विशेषज्ञ"',
    'card1.desc':    'नेपालमा मात्र पाइने — <strong>पृथ्वीमा अन्त कतै छैन।</strong> हरियो पातपातमा सम्पूर्ण छद्मवेश, आक्रामकताको सट्टा अदृश्यतामा भर पर्छ। टोकाइले वयस्कलाई जीवन-घातक हुँदैन, तर चिकित्सकीय ध्यान चाहिन्छ।',
    'card1.quote':   'यो झगडा खोज्दैन; बस अदृश्य रहन चाहन्छ। यस विश्व-अनन्य प्रजातिको संरक्षण गर्न हामीलाई सहयोग गर्नुहोस्।',
    'card1.status':  'मध्यम विषालु',
    'card1.endemic': '🇳🇵 नेपालमा मात्र',

    /* Card 2 */
    'card2.badge':   'विषरहित',
    'card2.name':    'नेपाल कुकरी सर्प',
    'card2.hook':    '"पूर्णतः विषरहित बासिन्दा"',
    'card2.desc':    'प्रसिद्ध <strong>नेपाली खुकुरी ब्लेड</strong>को नाममा — तर आफ्नो विशेष दाँत चराको र सरीसृपको अण्डा काट्न मात्र प्रयोग गर्छ। शान्त, अक्रामक, र मानवलाई पूर्णतः हानिरहित। एक शान्तिपूर्ण छिमेकी।',
    'card2.quote':   'प्रसिद्ध नेपाली ब्लेडको नाममा, तर आफ्नो "औजार" बिहानको खाजाको लागि मात्र प्रयोग गर्छ।',
    'card2.status':  'पूर्णतः विषरहित',
    'card2.endemic': '🌿 नेपाल क्षेत्र',

    /* Card 3 */
    'card3.badge':   'विषरहित',
    'card3.name':    'हिमाली किलब्याक',
    'card3.hook':    '"अक्रामक उपयोगी सर्प"',
    'card3.desc':    '<strong>मध्य पहाड र काठमाडौं उपत्यका</strong>मा धेरै सामान्य। अत्यन्त शान्त — लगभग सधैं आक्रमणको सट्टा सरक्किन्छ। शारीरिक रूपमा समातिए वा टेकिएमा मात्र रक्षात्मक हुन्छ। पूर्णतः हानिरहित।',
    'card3.quote':   'पहाडको कोमल विचरणकर्ता। केवल ठाउँ दिनुहोस् र यो शान्तिपूर्वक आफ्नो बाटो जान्छ।',
    'card3.status':  'अक्रामक',
    'card3.endemic': '🏔 काठमाडौं पहाड',

    /* How it works */
    'how.tag':    'प्रक्रिया',
    'how.title':  'हामी कसरी उद्धार गर्छौं',
    'step1.title':'फोन / WhatsApp गर्नुहोस्',
    'step1.desc': 'सुरक्षित भए फोटो र आफ्नो स्थान पठाउनुहोस्। हाम्रो डिस्पाचरले मिनेटभित्र सूचना दर्ता गर्छ।',
    'step2.title':'टोली प्रेषित',
    'step2.desc': 'प्रशिक्षित उद्धारकर्ता बाटोमा छ। नेपालभर औसत प्रतिक्रिया समय: ४५ मिनेट।',
    'step3.title':'सुरक्षित समात',
    'step3.desc': 'व्यावसायिक उपकरण, जनावर वा ह्यान्डलरलाई शून्य हानि। प्रजाति स्थलमै पहिचान।',
    'step4.title':'जंगलमा मुक्ति',
    'step4.desc': 'उपयुक्त वन वासस्थानमा फिर्ता — मानव बस्तीबाट टाढा।',

    /* CTA */
    'cta.title':   'नमार्नुहोस् — <span class="cta-highlight">हामीलाई</span><br>फोन गर्नुहोस्।',
    'cta.sub':     'दिनको २४ घण्टा, हप्ताको ७ दिन। नि:शुल्क। कुनै प्रश्न छैन। बस एउटा सर्प जसले बाँच्न योग्य छ।',
    'cta.findBtn': 'नजिकको उद्धारकर्ता खोज्नुहोस्',
    'cta.treatBtn':'सर्पदंश उपचार',

    /* Footer */
    'footer.privacy':   'गोपनीयता',
    'footer.volunteer': 'स्वयंसेवक',
    'footer.rescuers':  'उद्धारकर्ताहरू',
    'footer.treatment': 'उपचार',
    'footer.copy':      'Credit by Raktapyas',

    /* Drawer */
    'drawer.eyebrow':     '⬡ नेपाल सर्प उद्धार नेटवर्क',
    'drawer.title':       'उद्धार सम्पर्कहरू',
    'drawer.search':      'नाम, क्षेत्र वा नम्बरले खोज्नुहोस्…',
    'drawer.countSingle': 'उद्धारकर्ता फेला परे',
    'drawer.countPlural': 'उद्धारकर्ताहरू फेला परे',
    'drawer.noResults':   'कोही उद्धारकर्ता फेला परेन।',

    /* Modal */
    'modal.eyebrow':    '🏥 आपतकालीन चिकित्सा नेटवर्क',
    'modal.title':      'सर्पदंश उपचार केन्द्रहरू',
    'modal.subtitle':   'एन्टि-भेनम सुविधाहरू — अस्पताल, ब्यारेक र नेपालभर ग्रामीण स्वास्थ्य चौकीहरू',
    'modal.emergency':  'सर्पदंशको अवस्थामा — शान्त रहनुहोस्, टोकिएको अंग स्थिर राख्नुहोस्, घाउ काट्नु वा चुस्नु नगर्नुहोस् — तुरुन्तै नजिकको केन्द्र पुग्नुहोस्',
    'modal.search':     'जिल्ला वा स्थानले खोज्नुहोस्…',
    'modal.footerNote': 'नेपाल सर्प उद्धार नेटवर्कको डेटा। एन्टि-भेनम उपलब्धता पुष्टि गर्न अगाडि फोन गर्नुहोस्।',
    'modal.noResults':  'कुनै परिणाम फेला परेन',
    'modal.countLabel': 'केन्द्र',
    'modal.countLabelPlural': 'केन्द्रहरू',
  }
};


/* ══════════════════════════════════════════
   LANGUAGE SYSTEM
══════════════════════════════════════════ */
const LANG_KEY = 'serpentguard-lang';
let currentLang = 'en';

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
         (TRANSLATIONS.en[key]) || key;
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.lang = lang === 'np' ? 'ne' : 'en';
  localStorage.setItem(LANG_KEY, lang);

  /* Update toggle label */
  const label = document.getElementById('langLabel');
  if (label) label.textContent = lang === 'np' ? 'English' : 'नेपाली';

  /* Apply text translations */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  /* Apply HTML translations (for elements with markup like <br>, <em>, <span>) */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    el.innerHTML = t(key);
  });

  /* Apply placeholder translations */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  /* Re-render dynamic lists with updated language strings */
  const rescueSearch = document.getElementById('rescueSearch');
  const locSearch    = document.getElementById('locationSearch');
  if (rescueSearch) filterContacts(rescueSearch.value);
  if (locSearch)    filterLocations(locSearch.value);
}

function toggleLang() {
  applyLang(currentLang === 'en' ? 'np' : 'en');
}

/* Restore saved language */
(function restoreLang() {
  const saved = localStorage.getItem(LANG_KEY);
  applyLang(saved === 'np' ? 'np' : 'en');
})();


/* ══════════════════════════════════════════
   RENDER — RESCUE CONTACTS
══════════════════════════════════════════ */
function renderContacts(data) {
  const list  = document.getElementById('rescueList');
  const count = document.getElementById('drawerCount');

  if (!data.length) {
    list.innerHTML = `<div class="no-results" style="display:block;">${t('drawer.noResults')}</div>`;
    count.textContent = `0 ${t('drawer.countPlural')}`;
    return;
  }

  const label = data.length === 1 ? t('drawer.countSingle') : t('drawer.countPlural');
  count.textContent = `${data.length} ${label}`;

  list.innerHTML = data.map((r, i) => {
    const phones = r.phone.split('/').map(p => p.trim());
    return `
      <div class="contact-item" style="animation-delay:${i * 0.03}s">
        <div class="contact-num-badge">${String(i + 1).padStart(2, '0')}</div>
        <div class="contact-info">
          <div class="contact-name">${r.name}</div>
          <div class="contact-area">${r.area}</div>
        </div>
        <div class="contact-phone">
          ${phones.map(p => `
            <a class="phone-link" href="tel:+977${p.replace(/\D/g, '')}">${p}</a>
          `).join('')}
        </div>
      </div>`;
  }).join('');
}


/* ══════════════════════════════════════════
   RENDER — TREATMENT CENTERS
══════════════════════════════════════════ */
function renderLocations(data) {
  const grid    = document.getElementById('locationGrid');
  const noRes   = document.getElementById('noLocResults');
  const counter = document.getElementById('locationCount');

  const label = data.length === 1 ? t('modal.countLabel') : t('modal.countLabelPlural');
  counter.textContent = `${data.length} ${label.toUpperCase()}`;

  if (!data.length) {
    grid.innerHTML      = '';
    noRes.style.display = 'block';
    noRes.textContent   = t('modal.noResults');
    return;
  }

  noRes.style.display = 'none';
  grid.innerHTML = data.map((c, i) => {
    const phones = c.phone.split('/').map(p => p.trim());
    return `
      <div class="location-card" style="animation-delay:${i * 0.025}s">
        <div class="location-district">${c.district}</div>
        <div class="location-name">${c.name}</div>
        <div class="location-phones">
          ${phones.map(p => `
            <a class="location-phone" href="tel:${p.replace(/[\s\-()]/g, '')}">${p}</a>
          `).join('')}
        </div>
      </div>`;
  }).join('');
}


/* ══════════════════════════════════════════
   FILTER FUNCTIONS
══════════════════════════════════════════ */
function filterContacts(query) {
  const q = query.toLowerCase().trim();
  renderContacts(
    q ? RESCUERS.filter(r =>
          r.name.toLowerCase().includes(q) ||
          r.area.toLowerCase().includes(q) ||
          r.phone.includes(q)
        )
      : RESCUERS
  );
}

function filterLocations(query) {
  const q = query.toLowerCase().trim();
  renderLocations(
    q ? TREATMENT_CENTERS.filter(c =>
          c.district.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q) ||
          c.phone.includes(q)
        )
      : TREATMENT_CENTERS
  );
}


/* ══════════════════════════════════════════
   DRAWER — open / close
══════════════════════════════════════════ */
function openDrawer() {
  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById('rescueDrawer').classList.add('open');
  document.getElementById('rescueSearch').value = '';
  renderContacts(RESCUERS);
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('rescueDrawer').classList.remove('open');
  document.body.style.overflow = '';
}


/* ══════════════════════════════════════════
   MODAL — open / close
══════════════════════════════════════════ */
function openModal() {
  document.getElementById('treatmentModal').classList.add('open');
  document.getElementById('locationSearch').value = '';
  renderLocations(TREATMENT_CENTERS);
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('treatmentModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* Close on Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeDrawer(); closeModal(); }
});


/* ══════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ══════════════════════════════════════════
   STAT COUNTERS
══════════════════════════════════════════ */
function animateCounter(el, target) {
  const duration = 1800;
  let startTime  = null;
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const num = parseInt(entry.target.textContent);
      if (!isNaN(num)) animateCounter(entry.target, num);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => statObserver.observe(el));


/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
renderContacts(RESCUERS);
renderLocations(TREATMENT_CENTERS);
