// ============================================================
//  TUTTI I TESTI E I LINK DEL SITO STANNO QUI.
//  Modificate questo file: non serve toccare altro.
//  I testi fissi della pagina in italiano sono in index.html (e nelle altre pagine .html),
//  in inglese in i18n.js.
// ============================================================
window.SITE = {
  sposi: { lui: "Luca", lei: "Claudia", cognomi: "Luca Ginnetti e Claudia Coiante" },

  // Data e ora della cerimonia (fuso Europe/Rome, giugno = +02:00)
  dataISO: "2027-06-06T11:00:00+02:00",
  // Per il pulsante Google Calendar: stesso orario in UTC (11:00 ora legale = 09:00 UTC), fine alle 21:00 locali
  gcalInizio: "20270606T090000Z",
  gcalFine:   "20270606T190000Z",

  cerimonia: {
    nome: "Chiesa di San Eligio de' Ferrari",
    indirizzo: "Via San Giovanni Decollato 9, Roma",
    ora: { it: "11:00", en: "11 a.m." },
  },
  ricevimento: {
    nome: "Villa Fonte Nuova",
    indirizzo: "Via Valle dei Corsi 1, 00013 Fonte Nuova (RM)",
    ora: { it: "Orario in arrivo", en: "Time TBC" },
  },

  // Programma (aggiungete o togliete righe quando sapete gli orari)
  programma: [
    { icona: "chiesa",
      it: { ora: "11:00", titolo: "Cerimonia", testo: "Ci diciamo di sì in chiesa. Ti chiediamo di arrivare in orario." },
      en: { ora: "11 a.m.", titolo: "Ceremony", testo: "We say \"I do\" in church. Please be on time!" } },
    { icona: "auto",
      it: { ora: "Dopo la cerimonia", titolo: "Trasferimento", testo: "Tutti in viaggio verso Villa Fonte Nuova." },
      en: { ora: "After the ceremony", titolo: "On to the venue", testo: "We all head over to Villa Fonte Nuova." } },
    { icona: "brindisi",
      it: { ora: "Da definire", titolo: "Aperitivo di benvenuto", testo: "Si brinda, si chiacchiera, si fanno le prime foto." },
      en: { ora: "Time TBC", titolo: "Welcome drinks", testo: "Raise a glass, catch up with everyone and strike a pose for the first photos." } },
    { icona: "cena",
      it: { ora: "Da definire", titolo: "Pranzo", testo: "Un giro del mondo a tavola." },
      en: { ora: "Time TBC", titolo: "Lunch", testo: "A round-the-world trip, served at the table." } },
    { icona: "festa",
      it: { ora: "Da definire", titolo: "Festa", testo: "Si balla fino a quando le gambe reggono." },
      en: { ora: "Time TBC", titolo: "Party", testo: "We dance until our feet give up!" } },
  ],

  // WhatsApp (solo cifre, con prefisso 39). Il numero non compare scritto sul sito: serve solo ai bottoni WhatsApp.
  contatti: [
    { nome: "Claudia", numero: "393809093954" },
    { nome: "Luca", numero: "393663223435" },
  ],

  // Google Form: uno italiano e uno inglese. Il sito apre quello giusto in base alla lingua.
  rsvpFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdZRJhsr0bZYlHGcv57DfN2ZH48yvDugAJyoXBuby2Jd-nf-g/viewform",
  rsvpFormUrlEn: "https://docs.google.com/forms/d/e/1FAIpQLSdfHAnFNVv2eOTrQjZRqUCMsRPfzlED0eecTtYBCRQzrkfRYw/viewform",
  rsvpScadenza: "2027-05-01T23:59:59+02:00",
  rsvpScadenzaTesto: { it: "1° maggio 2027", en: "1 May 2027" },

  // Pullman da Raiano (se usate un form separato, incollatelo qui)
  pullmanFormUrl: "",
  pullmanOra: { it: "tra le 8:00 e le 8:30 circa", en: "around 8 to 8:30 a.m." },
  pullmanNota: { it: "Ti scriveremo l'orario preciso non appena sarà definito.", en: "We'll send you the exact time as soon as it's confirmed." },

  // Regalo. Quando avete l'IBAN vero scrivetelo qui tra le virgolette (es. "IT60 X054 2811 1010 0000 0123 456").
  // Finché resta vuoto, il sito mostra "IBAN in arrivo".
  iban: "",

  // Meteo: portatelo a true a ridosso del matrimonio
  mostraMeteo: false,
  meteoLat: 41.9,   // circa Fonte Nuova
  meteoLon: 12.62,

  // Palette consigliata per l'abbigliamento (solo un'indicazione)
  palette: [
    { hex: "#314b64", it: "Blu notte",   en: "Navy" },
    { hex: "#a8b9cc", it: "Azzurro",     en: "Light blue" },
    { hex: "#5e7053", it: "Verde bosco", en: "Forest green" },
    { hex: "#a7ae9e", it: "Salvia",      en: "Sage" },
    { hex: "#f7c1ad", it: "Pesca",       en: "Peach" },
    { hex: "#f0a997", it: "Salmone",     en: "Salmon" },
    { hex: "#f9f1ea", it: "Panna",       en: "Cream" },
    { hex: "#e0ca8d", it: "Oro",         en: "Gold", oro: true },
  ],

  // Link della pagina di Turismo Roma sulla chiesa (fonte della pagina "La chiesa")
  fonteChiesa: "https://www.turismoroma.it/it/luoghi/chiesa-di-santeligio-dei-ferrari",
};
