/* ============================================================
   giuseppenapoletano.dev — comportamenti di pagina
   Nessun tracciamento, nessuna dipendenza esterna.
   ============================================================ */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAIL = 'me@giuseppenapoletano.dev';

  /* ----------------------------------------------------------
     1. Testi
     L'italiano vive nell'HTML (indicizzabile e visibile senza JS);
     qui ci sono la versione inglese e i testi generati dallo script.
     ---------------------------------------------------------- */
  const EN = {
    'meta.title': 'Giuseppe Napoletano — Software Engineer & Cloud Engineer',
    'meta.description': 'Software engineer and cloud engineer based in Bari, Italy. Web applications, business software, integrations and cloud architectures, from process analysis to production.',
    'a11y.skip': 'Skip to content',
    'a11y.nav': 'Main menu',
    'a11y.board': 'Replay the move on the chessboard',
    'a11y.langs': 'Languages spoken',
    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'chess.credit': 'Morphy vs. Brunswick and Isouard, Paris 1858',
    'about.lead': 'Software engineer and cloud engineer. I build applications and the infrastructure that runs them.',
    'about.more': 'I come from the backend and have moved towards the cloud. I start from the process of the people who will use the software and follow it to production, and beyond. Away from the screen, I play chess.',
    'about.write': 'Write to me',
    'about.see': 'See a project',
    'work.intro': 'At this fitness and athletics centre the owner used to record sign-ups by hand and juggle shifts over WhatsApp and text messages. Absences and make-up sessions were passed on by word of mouth. I built the platform that keeps it all in one place.',
    'work.visit': 'Visit oadfitness.it ↗',
    'sol.title': 'Sound familiar?',
    'sol.1.q': 'No off-the-shelf software works the way we do.',
    'sol.1.t': 'Web applications',
    'sol.1.d': 'I design and build portals and private areas around your process.',
    'sol.2.q': 'Orders, shifts and stock live in three different spreadsheets.',
    'sol.2.t': 'Business software',
    'sol.2.d': 'I bring them into one application, with consistent data across departments.',
    'sol.3.q': 'We spend all day on the phone booking appointments.',
    'sol.3.t': 'Booking systems',
    'sol.3.d': 'Calendars, availability and automatic confirmations.',
    'sol.4.q': 'I keep copying the same data from one program to another.',
    'sol.4.t': 'Integrations and APIs',
    'sol.4.d': 'I connect payments, invoicing, CRM and e-commerce.',
    'sol.5.q': 'Every release is done by hand, fingers crossed.',
    'sol.5.t': 'Cloud and DevOps',
    'sol.5.d': 'Release pipelines and environments that can be rebuilt from code.',
    'exp.title': 'Experience',
    'exp.job': 'Edilportale.com (Mondadori Digital), Bari. Since December 2021 on Archiproducts.com, handling backend, APIs and releases.',
    'edu.title': 'BSc in Computer Science',
    'edu.note': 'University of Bari Aldo Moro, with a study period in Spain.',
    'cert.verify': 'Verify the badge ↗',
    'cert.note': 'Certification by Amazon Web Services.',
    'lang.it': 'Italian',
    'lang.en': 'English',
    'lang.es': 'Spanish',
    'tech.title': 'What I work on every day',
    'tech.lead': 'Mostly distributed systems, release pipelines and cloud environments. It is the part of the job I enjoy most.',
    'tech.1.t': 'Application',
    'tech.1.d': "I work with C# and Java day to day, and I'm happy to try new environments.",
    'tech.micro': 'Microservices',
    'tech.2.t': 'Data and access',
    'tech.2.d': "I pick the database to suit the data.",
    'tech.3.t': 'Releases',
    'tech.3.d': "I take code to production with containers and pipelines.",
    'tech.4.d': "I build architectures and describe them as code.",
    'contact.title': 'Make your move',
    'contact.why': 'Why you are writing',
    'contact.send': 'Open email',
    'contact.wa': 'Send on WhatsApp',
    'footer.privacy': 'No cookies, no tracking.'
  };

  /* testi che nascono dallo script, nelle due lingue */
  const UI = {
    it: {
      why: [
        "Quando si arrocca, Re e Torre si muovono insieme. Io faccio così con il codice e i server su cui gira.",
        'La Donna arriva ovunque, e su OAD mi è toccato fare lo stesso, dalla progettazione fino ai server.',
        'Il Cavallo apre le linee. Qui sblocco quello che oggi ti rallenta.',
        "L'Alfiere va lontano restando sempre sul suo colore. Anch'io posso cambiare strumenti senza perdere la strada.",
        "L'ultima mossa chiude la partita. La prossima è la tua."
      ],
      pieces: { N: 'C', B: 'A', R: 'T', Q: 'D', K: 'R' },
      work: [
        ['Area iscritti', 'oadfitness-area', "Nell'area riservata ogni iscritto trova il prossimo allenamento, le scadenze, i progressi, le assenze e i recuperi."],
        ['Gestione interna', ['Iscritti', 'Turni', 'Sale'], "Ho costruito gli strumenti con cui la direzione segue l'attività di ogni giorno."],
        ['Sito pubblico', 'oadfitness-orari', 'Ho realizzato le pagine pubbliche, con gli orari di apertura calcolati dinamicamente.'],
        ['Rilascio e cloud', ['Progettazione', 'Sviluppo', 'Infrastruttura', 'Rilascio'], "Ho seguito tutto il percorso, e gestisco l'infrastruttura su cui gira."]
      ],
      contact: [
        ['Ho un progetto', 'Un progetto da realizzare', 'Ciao Giuseppe, ho un progetto in mente e vorrei capire se puoi aiutarmi.'],
        ['Cerco una persona per il team', "Un'opportunità di lavoro", 'Ciao Giuseppe, ho visto il tuo profilo e vorrei parlarti di una posizione.']
      ],
      boss: 'Direzione', copy: "Copia l'email", copied: 'Email copiata', failed: 'Copia non riuscita'
    },
    en: {
      why: [
        'When you castle, King and Rook move together. I do the same with code and the servers it runs on.',
        'The Queen can reach anywhere, and on OAD I had to do the same, from the first sketch of the project to the servers.',
        'The Knight opens up the lines. Here I unblock what is slowing you down.',
        'The Bishop travels far while staying on its own colour. I can switch tools and still know where I am going.',
        'The last move ends the game. The next one is yours.'
      ],
      pieces: {},
      work: [
        ['Members area', 'oadfitness-area', 'In the members area people find their next session, expiry dates, progress, absences and make-up sessions.'],
        ['Management tools', ['Members', 'Shifts', 'Rooms'], 'I built the tools the management uses to follow daily activity.'],
        ['Public website', 'oadfitness-orari', 'I made the public pages, with opening hours calculated dynamically.'],
        ['Release and cloud', ['Design', 'Development', 'Infrastructure', 'Release'], 'I followed the whole journey, and I run the infrastructure it lives on.']
      ],
      contact: [
        ['I have a project', 'A project to build', 'Hi Giuseppe, I have a project in mind and would like to know if you can help.'],
        ['I am hiring', 'A job opportunity', 'Hi Giuseppe, I saw your profile and would like to talk to you about a position.']
      ],
      boss: 'Management', copy: 'Copy email', copied: 'Email copied', failed: 'Could not copy'
    }
  };

  let lang = 'it';

  /* ----------------------------------------------------------
     2. Pezzi (quadrato 100x100)
     ---------------------------------------------------------- */
  const BASE = 'M20 82H80V94H20Z M27 72H73V80H27Z';
  const SHAPE = {
    N: 'M32 72C32 56 46 52 50 42L30 52L18 44L36 20L46 18L48 6L58 16C76 22 80 44 70 72Z',
    Q: 'M30 72L16 28L35 48L40 16L50 46L60 16L65 48L84 28L70 72Z M10 22a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M33 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M53 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M76 22a7 7 0 1 0 14 0a7 7 0 1 0-14 0',
    B: 'M38 72C22 54 32 34 50 18C68 34 78 54 62 72Z M42 10a8 8 0 1 0 16 0a8 8 0 1 0-16 0',
    R: 'M32 72L35 36H27V12H39V22H45V12H55V22H61V12H73V36H65L68 72Z',
    K: 'M32 72C16 54 18 36 34 34C42 33 48 38 50 42C52 38 58 33 66 34C82 36 84 54 68 72Z M45 4H55V12H64V22H55V36H45V22H36V12H45Z',
    P: 'M36 72C40 60 44 54 44 46H36V40H42C30 30 36 14 50 14C64 14 70 30 58 40H64V46H56C56 54 60 60 64 72Z'
  };
  const svg = (t, cls) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"${cls ? ` class="${cls}"` : ''}><path d="${SHAPE[t]}"/><path d="${BASE}"/></svg>`;

  /* ply = semimossa della partita mostrata in quella sezione */
  const SEC = [
    { id: 'chi-sono', p: 'K', ply: 23 },
    { id: 'lavori', p: 'Q', ply: 31 },
    { id: 'servizi', p: 'N', ply: 19 },
    { id: 'esperienza', p: 'B', ply: 29 },
    { id: 'contatti', p: 'R', ply: 33 }
  ];
  const links = [...$('nav').querySelectorAll('a')];
  links.forEach(a => a.insertAdjacentHTML('afterbegin', svg(a.dataset.piece)));
  SEC.forEach(s => $(s.id).querySelector('h1,h2').insertAdjacentHTML('afterbegin', svg(s.p, 'piece')));
  /* il pezzo della sezione, grande e appena visibile, nello spazio libero (solo desktop) */
  SEC.forEach(s => $(s.id).insertAdjacentHTML('beforeend', svg(s.p, 'big')));

  /* ----------------------------------------------------------
     3. La partita: Morphy – Brunswick e Isouard, 1858
     ---------------------------------------------------------- */
  const MOVES = 'e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8'.split(' ');
  const SAN = 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#'.split(' ');

  const start = {};
  'RNBQKBNR'.split('').forEach((t, i) => {
    const f = 'abcdefgh'[i];
    start[f + 1] = ['w', t]; start[f + 2] = ['w', 'P'];
    start[f + 7] = ['b', 'P']; start[f + 8] = ['b', t];
  });
  const ids = Object.keys(start);
  const pos = [Object.fromEntries(ids.map(k => [k, k]))];   // casella -> pezzo, dopo ogni semimossa
  MOVES.forEach((m, i) => {
    const p = { ...pos[i] }, a = m.slice(0, 2), b = m.slice(2), id = p[a];
    delete p[a]; p[b] = id;
    if (m === 'e1c1') { p.d1 = p.a1; delete p.a1; }          // arrocco lungo
    pos.push(p);
  });

  const board = $('board');
  const marks = [0, 1].map(() => { const d = document.createElement('i'); d.className = 'mark'; board.appendChild(d); return d; });
  const el = {};
  ids.forEach(id => {
    const d = document.createElement('div');
    d.className = 'pc ' + start[id][0];
    d.innerHTML = svg(start[id][1]);
    board.appendChild(d);
    el[id] = d;
  });
  const put = (e, s) => { e.style.left = (s.charCodeAt(0) - 97) * 12.5 + '%'; e.style.top = (8 - s[1]) * 12.5 + '%'; };

  function show(n) {
    const alive = new Set();
    for (const [square, id] of Object.entries(pos[n])) { put(el[id], square); el[id].style.opacity = 1; alive.add(id); }
    ids.forEach(id => { if (!alive.has(id)) el[id].style.opacity = 0; });
  }

  let on = -1, timer = 0;

  function caption() {
    const n = SEC[on].ply, map = UI[lang].pieces;
    $('move').textContent = `${Math.ceil(n / 2)}. ${SAN[n - 1].replace(/[KQRBN]/g, c => map[c] || c)}`;
    $('why-move').textContent = UI[lang].why[on];
  }

  /* il blocco della frase occupa sempre lo spazio di quella più lunga: così il riquadro non cambia altezza
     e la scacchiera resta ferma passando da una sezione all'altra */
  function reserve() {
    const p = $('why-move'), note = p.parentElement, now = p.textContent;
    note.style.minHeight = '';
    const tallest = Math.max(...UI[lang].why.map(text => { p.textContent = text; return note.offsetHeight; }));
    p.textContent = now;
    note.style.minHeight = tallest + 'px';
  }

  /* su telefono la scacchiera grande non c'e': sotto ogni titolo stanno la frase
     e un riquadro 3x3 intorno alla mossa. Per ogni sezione, prima colonna (0 = a)
     e traversa piu' alta del riquadro */
  const VIEW = [[2, 3], [0, 8], [0, 5], [1, 7], [2, 8]];

  function closeUp(i) {
    const [file, rank] = VIEW[i], n = SEC[i].ply, m = MOVES[n - 1];
    const box = document.createElement('div');
    box.className = 'strip';
    box.setAttribute('aria-hidden', 'true');
    const add = cls => { const d = document.createElement('div'); d.className = cls; box.appendChild(d); return d; };
    const place = (e, s) => {
      e.style.left = (s.charCodeAt(0) - 97 - file) * 100 / 3 + '%';
      e.style.top = (rank - s[1]) * 100 / 3 + '%';
    };
    for (let k = 0; k < 9; k++) {
      const f = file + k % 3, r = rank - (k / 3 | 0);
      place(add((f + r) % 2 ? 'sq dark' : 'sq'), String.fromCharCode(97 + f) + r);
    }
    [m.slice(0, 2), m.slice(2)].forEach(s => place(add('mark'), s));
    const own = {};
    ids.forEach(id => { own[id] = add('pc ' + start[id][0]); own[id].innerHTML = svg(start[id][1]); });
    const set = ply => {
      ids.forEach(id => { own[id].style.opacity = 0; });
      for (const [s, id] of Object.entries(pos[ply])) { place(own[id], s); own[id].style.opacity = 1; }
    };
    let wait = 0;
    const run = () => {
      clearTimeout(wait);
      box.classList.add('still');
      set(n - 1);
      void box.offsetWidth;
      box.classList.remove('still');
      wait = setTimeout(() => set(n), 600);
    };
    set(n - 1);
    box.addEventListener('click', run);
    if (window.IntersectionObserver) {
      new IntersectionObserver(([entry]) => { if (entry.isIntersecting) run(); }, { threshold: .8 }).observe(box);
    } else set(n);
    return box;
  }

  const said = SEC.map((s, i) => {
    const row = document.createElement('div'), p = document.createElement('p');
    row.className = 'moverow';
    p.className = 'said';
    row.append(p, closeUp(i));
    $(s.id).querySelector('h1,h2').after(row);
    return p;
  });
  function renderSaid() {
    said.forEach((p, j) => { p.textContent = UI[lang].why[j]; });
  }

  /* una sola mossa per sezione: prepara la posizione, poi muove */
  function play() {
    clearTimeout(timer);
    const n = SEC[on].ply, m = MOVES[n - 1];
    board.classList.add('still');
    show(n - 1);
    marks.forEach((k, j) => put(k, m.slice(j * 2, j * 2 + 2)));
    void board.offsetWidth;
    board.classList.remove('still');
    Object.values(el).forEach(e => e.classList.remove('moved'));
    el[pos[n - 1][m.slice(0, 2)]].classList.add('moved');
    caption();
    timer = setTimeout(() => show(n), 650);
  }
  board.addEventListener('click', play);
  board.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    play();
  });

  /* ----------------------------------------------------------
     4. Lavori e contatti
     ---------------------------------------------------------- */
  const chosen = { tabs: 0, why: 0 };

  function choices(box, labels, pick) {
    const host = $(box);
    host.textContent = '';
    const select = i => {
      chosen[box] = i;
      [...host.children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      pick(i);
    };
    labels.forEach((label, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', () => select(i));
      host.appendChild(b);
    });
    select(chosen[box]);
  }

  function renderWork() {
    const work = UI[lang].work;
    choices('tabs', work.map(w => w[0]), i => {
      const [label, view, text] = work[i], image = typeof view === 'string';
      $('shot').hidden = !image;
      $('panel').hidden = image;
      if (image) { $('shot').src = `/images/projects/${view}.jpg`; $('shot').alt = `OAD Fitness: ${label}`; }
      else {
        /* tre voci: la direzione e cio' che segue. quattro: un percorso */
        const hub = view.length === 3;
        $('panel').className = hub ? 'panel hub' : 'panel path-line';
        $('panel').innerHTML = (hub ? `<b>${UI[lang].boss}</b>` : '') + view.map(v => `<span>${v}</span>`).join('');
      }
      $('cap').textContent = text;
    });
  }

  function renderContact() {
    const list = UI[lang].contact;
    choices('why', list.map(c => c[0]), i => {
      const [, subject, text] = list[i];
      $('draft').textContent = text;
      $('send').href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      $('wa').href = `https://wa.me/naporwave?text=${encodeURIComponent(text)}`;
    });
    $('copy').textContent = UI[lang].copy;
  }

  $('copy').addEventListener('click', () => {
    const done = key => { $('copy').textContent = UI[lang][key]; };
    if (!navigator.clipboard) return done('failed');
    navigator.clipboard.writeText(MAIL).then(() => done('copied'), () => done('failed'));
  });

  /* ----------------------------------------------------------
     5. Lingua
     ---------------------------------------------------------- */
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const read = e => e.dataset.i18nAttr ? e.getAttribute(e.dataset.i18nAttr) : e.innerHTML;
  const italian = new Map(nodes.map(e => [e, read(e)]));   // per tornare a IT senza perdite

  function applyLang(next, remember) {
    lang = next;
    nodes.forEach(e => {
      const value = next === 'en' ? EN[e.dataset.i18n] : italian.get(e);
      if (typeof value !== 'string') return;
      if (e.dataset.i18nAttr) e.setAttribute(e.dataset.i18nAttr, value);
      else e.innerHTML = value;
    });
    root.lang = next;
    document.querySelector('meta[property="og:locale"]').content = next === 'en' ? 'en_GB' : 'it_IT';
    document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
    renderWork();
    renderContact();
    renderSaid();
    if (on >= 0) caption();
    reserve();
    if (remember) { try { localStorage.setItem('gn-lang', next); } catch (e) { /* modalità privata */ } }
  }

  function initialLang() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'it') return fromUrl;
    try {
      const saved = localStorage.getItem('gn-lang');
      if (saved === 'en' || saved === 'it') return saved;
    } catch (e) { /* ignora */ }
    return (navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en';
  }

  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang, true)));

  /* ----------------------------------------------------------
     6. Sezione attiva e passaggio fra sezioni
     ---------------------------------------------------------- */
  const side = document.querySelector('.side');

  /* la linea accanto alla scacchiera. Ripete il menu, quindi resta fuori da tastiera e lettori di schermo */
  const rail = document.createElement('div');
  rail.className = 'rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = '<span class="track"></span><span class="fill"></span>' +
    SEC.map((s, i) => `<a href="#${s.id}" tabindex="-1" style="top:${i * 100 / (SEC.length - 1)}%">${svg(s.p)}</a>`).join('');
  side.prepend(rail);
  const track = rail.querySelector('.track'), fill = rail.querySelector('.fill');
  const stops = [...rail.querySelectorAll('a')];

  /* ogni tappa si accende quando la sua sezione arriva sotto il menu */
  function advance(boxes) {
    const line = rail.getBoundingClientRect();
    if (!line.height) return;
    const bar = document.querySelector('.top').offsetHeight;
    const max = root.scrollHeight - innerHeight;
    const at = boxes.map(r => Math.min(max, Math.max(0, scrollY + r.top - bar)));
    let i = 0;
    at.forEach((y, j) => { if (scrollY >= y - 2) i = j; });
    const next = at[i + 1];
    const part = next > at[i] ? Math.max(0, (scrollY - at[i]) / (next - at[i])) : 0;
    fill.style.setProperty('--p', (i + part) / (SEC.length - 1) * 100 + '%');
    /* chiaro o scuro in base a ciò che ha dietro */
    track.style.background = `linear-gradient(${boxes.map((r, k) => {
      const ink = inkOn(colorOf(boxes, k, r.top));
      return `${ink} ${r.top - line.top}px ${r.bottom - line.top}px`;
    })})`;
    stops.forEach((a, j) => {
      const r = a.getBoundingClientRect();
      const c = colorAt(boxes, r.top + r.height / 2);
      a.style.setProperty('--face', css(c));
      a.style.setProperty('--ink', inkOn(c));
      a.classList.toggle('done', j <= i);
    });
  }

  function select(i) {
    if (i === on) return;
    on = i;
    links.forEach((a, j) => a.setAttribute('aria-current', String(i === j)));
    $(SEC[i].id).classList.add('in');
    play();
  }

  function spy() {
    const limit = innerHeight * (innerWidth <= 900 ? .5 : .4);
    let i = 0;
    SEC.forEach((s, j) => { if ($(s.id).getBoundingClientRect().top < limit) i = j; });
    select(i);
    tint();
  }

  /* linguetta e biglietto hanno sempre il colore dello sfondo che toccano */
  const TONE = {
    'chi-sono': ['#0b1634', '#1e3c6e'], lavori: ['#f5eee5', '#f5eee5'], servizi: ['#1e3c6e', '#1e3c6e'],
    esperienza: ['#101f47', '#0b1634'], contatti: ['#ebae7f', '#ebae7f']
  };
  const rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
  const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * Math.min(1, Math.max(0, t)));

  const lightness = c => c[0] * .299 + c[1] * .587 + c[2] * .114;
  const inkOn = c => lightness(c) > 140 ? '#0b1634' : '#f5eee5';
  const css = c => `rgb(${c.map(Math.round)})`;
  const measure = () => SEC.map(s => $(s.id).getBoundingClientRect());

  /* colore della sezione i all'altezza y */
  function colorOf(boxes, i, y) {
    const [from, to] = TONE[SEC[i].id].map(rgb);
    return mix(from, to, (y - boxes[i].top) / boxes[i].height);
  }
  const colorAt = (boxes, y) => colorOf(boxes, boxes.reduce((last, r, k) => r.top <= y ? k : last, 0), y);

  /* il riquadro segue le sezioni che ha dietro, confine compreso */
  /* sempre più chiaro di ciò che ha dietro: quasi un foglio sulle sezioni chiare, un velo sul blu */
  const face = c => css(mix(c, rgb('#ffffff'), lightness(c) > 220 ? .35 : lightness(c) > 140 ? .75 : .1));
  function band(boxes, y0, y1) {
    const stops = [];
    boxes.forEach((r, i) => {
      const a = Math.max(y0, r.top), b = Math.min(y1, r.bottom);
      if (b > a) stops.push(`${face(colorOf(boxes, i, a))} ${a - y0}px`, `${face(colorOf(boxes, i, b))} ${b - y0}px`);
    });
    return stops.length ? `linear-gradient(${stops})` : face(colorAt(boxes, y0));
  }

  function tint() {
    const boxes = measure();
    const link = links[on];
    const bar = $('nav').getBoundingClientRect();
    /* il colore sta sulla singola voce: quella che si sta spegnendo tiene il suo */
    const c = colorAt(boxes, innerWidth > 900 ? bar.bottom + 1 : bar.top - 1);
    link.style.setProperty('--tint', css(c));
    link.style.setProperty('--ink', inkOn(c));
    advance(boxes);

    const tab = side.querySelector('.tabbox');
    const box = tab.getBoundingClientRect();
    if (!box.height) return;
    tab.style.setProperty('--face', band(boxes, box.top, box.bottom));
    /* ogni scritta sceglie chiaro o scuro in base a ciò che ha sotto */
    tab.querySelectorAll('.note, .credit').forEach(e => {
      const r = e.getBoundingClientRect();
      e.style.setProperty('--ink', inkOn(colorAt(boxes, r.top + r.height / 2)));
    });
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const target = $(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();

    const bar = innerWidth > 900 ? document.querySelector('.top').offsetHeight : 0;
    const rect = target.getBoundingClientRect();
    const done = () => { history.replaceState(null, '', a.hash); target.focus({ preventScroll: true }); };
    const jump = () => { target.scrollIntoView({ behavior: 'instant' }); done(); spy(); };

    /* già sullo schermo, anche solo in parte: si scorre fin lì, senza transizione */
    if (rect.top < innerHeight - 2 && rect.bottom > bar + 2) {
      if (Math.abs(rect.top - bar) > 2) target.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
      done();
      return;
    }
    /* avanti: entra dal basso; indietro: dall'alto */
    root.style.setProperty('--dir', rect.top < bar ? -1 : 1);
    if (document.startViewTransition) document.startViewTransition(jump).ready.catch(() => { /* transizione saltata: la pagina si sposta comunque */ });
    else jump();
  });

  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', reserve);
  if (document.fonts) document.fonts.ready.then(reserve);
  addEventListener('resize', spy);
  addEventListener('load', spy);
  if (window.ResizeObserver) new ResizeObserver(() => on >= 0 && tint()).observe(side.querySelector('.tabbox'));

  applyLang(initialLang(), false);
  $('year').textContent = new Date().getFullYear();
  spy();

  /* ----------------------------------------------------------
     7. Pulizia del vecchio service worker VuePress
     Chi ha visitato il sito precedente ha ancora una cache attiva
     che servirebbe la vecchia pagina: qui la smontiamo.
     ---------------------------------------------------------- */
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations()
      .then(regs => regs.forEach(r => r.unregister()))
      .catch(() => { /* ignora */ });
  }
  if (window.caches && caches.keys) {
    caches.keys().then(keys => keys.forEach(k => caches.delete(k))).catch(() => { /* ignora */ });
  }
})();
