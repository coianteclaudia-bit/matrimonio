# Sito matrimonio Luca & Claudia

Sito statico (HTML, CSS, JavaScript semplice), in italiano e inglese. Nessuna installazione: basta caricare la cartella su GitHub e collegarla a Vercel.

## Dove si modificano le cose
- **Testi, orari, link, IBAN, palette colori**: `content.js` (è il file più importante).
- **Testi fissi in italiano**: nei file `.html` (`index.html`, `chiesa.html`, `cosa-vedere.html`, `arrivare.html`).
- **Testi fissi in inglese**: `i18n.js`. Ogni testo ha una chiave (es. `"w-h2"`) uguale a quella scritta nell'HTML in `data-i18n="w-h2"`.
- **Foto**: cartella `assets/img/`. Per cambiare una foto, sostituire il file mantenendo lo stesso nome.
- **Stile**: `style.css`.

## Cose da fare prima / dopo la pubblicazione
1. **IBAN**: in `content.js` scrivere l'IBAN vero in `iban: ""`. Finché è vuoto il sito mostra "IBAN in arrivo".
2. **Orario pullman**: in `content.js`, `pullmanOra` e `pullmanNota`.
3. **Orari della festa**: in `content.js`, lista `programma` (le righe "Da definire").
4. **Parcheggio alla villa**: quando lo sapete, aggiornare il testo "In auto" (`i-car-p` in `index.html` e in `i18n.js`).
5. **Parcheggi alla chiesa (maggio 2027)**: ricontrollare la pagina ZTL di Roma Mobilità e, se serve, aggiornare `arrivare.html` e `i18n.js` (chiavi `ar-...`).
6. **Meteo**: a ridosso del matrimonio mettere `mostraMeteo: true` in `content.js`.
7. **Form RSVP**: i due link (italiano e inglese) sono in `content.js`. Il sito apre quello giusto in base alla lingua, in una nuova scheda. Prima di pubblicare, cancellare le risposte di prova dai form.

## Pagine
- `index.html`: home.
- `chiesa.html`: storia della chiesa (testo riscritto dalla scheda di Turismo Roma, con link alla fonte).
- `cosa-vedere.html`: cosa vedere vicino alla chiesa.
- `arrivare.html`: ZTL, strisce blu e parcheggi (verificato a dicembre 2026).

Le pagine sono impostate `noindex`: non compaiono sui motori di ricerca, ma chi ha il link le vede.

## Pubblicare con Vercel (gratis, indirizzo `*.vercel.app`)
1. Creare un repository su GitHub e caricare **il contenuto** della cartella (non la cartella stessa).
2. Su vercel.com: Add New → Project → importare il repository → Deploy (nessuna impostazione).
3. Per cambiare il nome dell'indirizzo: Project → Settings → Domains / General.
4. Ogni modifica salvata su GitHub (anche con la matita ✏️ dal browser) ripubblica il sito in circa un minuto.

## Da aggiungere dopo la pubblicazione
- Gioco/quiz "Quanto conosci Luca e Claudia?" come pagina secondaria.
