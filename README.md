# giuseppenapoletano.dev

Sito vetrina dell'attività freelance di **Giuseppe Napoletano** — Software Engineer & Cloud Engineer.
Ospitato su GitHub Pages, dominio [giuseppenapoletano.dev](https://giuseppenapoletano.dev).

## Com'è fatto

Sito statico scritto a mano: nessun build step, nessuna dipendenza, nessun tracciamento.
Basta fare push su `main` e GitHub Pages pubblica.

```
index.html            pagina unica: chi sono, lavori, servizi, esperienza, contatti
404.html              pagina di errore
assets/css/style.css  stile (palette "crepuscolo", Fraunces + Inter Tight)
assets/js/main.js     lingua IT/EN, scacchiera, passaggi fra sezioni, contatti
images/               foto, loghi e screenshot dei progetti (quelli di Lavori in formato 2:1)
service-worker.js     kill switch del service worker VuePress precedente
sitemap.xml           sitemap
CNAME                 dominio personalizzato
```

## La scacchiera

La partita e' Morphy contro il duca di Brunswick e il conte Isouard (Parigi, 1858).
Ogni sezione mostra una sola mossa del proprio pezzo: Re (Chi sono), Donna (Lavori),
Cavallo (Servizi), Alfiere (Esperienza), Torre (Contatti, matto).
La semimossa di ogni sezione e' in `SEC`, le frasi in `UI.it.why` / `UI.en.why`.
Su telefono la scacchiera grande non compare e ogni sezione mostra un riquadro 3x3
intorno alla mossa (`VIEW` in `main.js`).

## Bilingue

L'italiano è scritto direttamente nell'HTML (indicizzabile e leggibile anche senza JavaScript).
L'inglese sta nel dizionario `EN` in `assets/js/main.js`: ogni elemento traducibile porta un
attributo `data-i18n="chiave"` e la chiave corrispondente nel dizionario.

Per aggiungere un testo tradotto:

1. nell'HTML: `<p data-i18n="sezione.chiave">Testo italiano</p>`
2. in `main.js`: `'sezione.chiave': 'English text',`

I testi generati dallo script (schede di Lavori, messaggi dei Contatti, frasi della
scacchiera) stanno nell'oggetto `UI`, in italiano e inglese.

La lingua si sceglie con i pulsanti IT/EN, si può forzare con `?lang=en` e viene ricordata
nel `localStorage`.

## Lavori

Le quattro schede di OAD Fitness sono in `UI.it.work` e `UI.en.work` (`main.js`).
Ogni sezione e' pensata per stare in una schermata su desktop: dopo aver aggiunto
contenuti, controllare a 1366x768.

## Anteprima in locale

```bash
python -m http.server 8080
```

Poi apri <http://localhost:8080>.

## Da aggiornare quando serve

- Telefono ed email: `index.html` (JSON-LD e contatti) e `main.js`.
- Immagine di anteprima per i social: `images/og-cover.jpg` (1200x630).
- `sitemap.xml`: aggiorna `lastmod` a ogni revisione importante.
- Il sito non parla di prezzi, preventivi o tariffe.
