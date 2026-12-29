(function(){
  const S = window.SITE, EN = window.EN;
  const $ = (s, r=document) => r.querySelector(s);
  const enc = encodeURIComponent;

  // ---------- lingua ----------
  // I testi italiani sono quelli scritti in index.html: li memorizziamo, poi sostituiamo con l'inglese.
  const IT = {};
  document.querySelectorAll("[data-i18n]").forEach(n=>{ IT[n.dataset.i18n] = n.innerHTML; });
  IT["title"] = "Luca & Claudia · 6 giugno 2027";
  IT["ui-dir"]="Percorso Google Maps"; IT["ui-apple"]="Apple Maps";
  IT["ui-tag1"]="Partenza · Cerimonia"; IT["ui-tag2"]="Destinazione · Ricevimento";
  IT["ui-rsvp-lead"]="Rispondi entro il <b>{d}</b>. Nel modulo trovi anche allergie e intolleranze, accompagnatori e prenotazione del pullman da Raiano.";
  IT["ui-rsvp-closed-lead"]="Le conferme online sono chiuse. Scrivici su WhatsApp e troviamo una soluzione.";
  IT["ui-closed-pill"]="Chiuso"; IT["ui-closed-h"]="Le conferme sono chiuse"; IT["ui-closed-p"]="Scrivici su WhatsApp qui sotto.";
  IT["ui-soon-pill"]="In arrivo"; IT["ui-soon-h"]="Il modulo di conferma arriva presto"; IT["ui-soon-p"]="Nel frattempo puoi già scriverci su WhatsApp.";
  IT["ui-rsvp-btn"]="Conferma la tua presenza";
  IT["ui-rsvp-note"]="Richiede solo un paio di minuti.";
  IT["ui-iban-soon"]="IBAN in arrivo";
  IT["ui-visit"]="Passa da {n}";
  IT["ui-visit-msg"]="Ciao {n}! Vorrei passare a trovarti prima della cerimonia. Dove e quando?";
  IT["ui-wa-hello"]="Ciao {n}! ";
  IT["ui-wa-btn"]="Scrivi su WhatsApp";
  IT["ui-copied"]="Copiato!"; IT["ui-copy-manual"]="Selezionato: copia a mano";
  IT["ui-meteo-max"]="Max {a}° · Min {b}°"; IT["ui-meteo-rain"]="Probabilità di pioggia: {p}%";
  IT["ui-ics-desc"]="Cerimonia alle 11:00 poi ricevimento a {v}";
  IT["ui-ics-sum"]="Matrimonio di Luca e Claudia";

  let lang = "it";
  const t = (k, v={}) => {
    let s = (lang==="en" ? EN[k] : IT[k]) ?? IT[k] ?? k;
    for(const x in v) s = s.replaceAll("{"+x+"}", v[x]);
    return s;
  };
  const pick = (o) => (o && typeof o==="object" && ("it" in o)) ? o[lang] : o;

  // ---------- icone programma ----------
  const icons={
    chiesa:'<path d="M12 3v4M10 5h4M6 21V12l6-5 6 5v9M10 21v-5h4v5"/>',
    auto:'<path d="M3 16v-4l2-5h14l2 5v4M3 16h18M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>',
    brindisi:'<path d="M7 3h5l-.5 6a2.5 2.5 0 01-5 0zM9.5 11v9M7 20h5M15 8l3-5M13 21h8"/>',
    cena:'<path d="M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/>',
    festa:'<path d="M9 18V5l10-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM19 16a3 3 0 11-6 0 3 3 0 016 0z"/>',
  };

  const scaduta = () => Date.now() > new Date(S.rsvpScadenza).getTime();

  // ---------- parti che dipendono dalla lingua ----------
  function render(){
    document.documentElement.lang = lang;
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(n=>{ n.innerHTML = t(n.dataset.i18n); });
    document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.lang===lang));

    // Google Calendar
    const gc = "https://calendar.google.com/calendar/render?action=TEMPLATE"
      + "&text=" + enc(t("ui-ics-sum"))
      + "&dates=" + S.gcalInizio + "/" + S.gcalFine
      + "&details=" + enc(t("ui-ics-desc",{v:S.ricevimento.nome}))
      + "&location=" + enc(S.cerimonia.nome+", "+S.cerimonia.indirizzo)
      + "&ctz=Europe/Rome";
    $("#gcal").href = gc;

    // programma
    $("#timeline").innerHTML = S.programma.map(p=>{ const x=p[lang]; return `
      <li><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[p.icona]||icons.festa}</svg></div>
      <div><small>${x.ora}</small><h3>${x.titolo}</h3><p>${x.testo}</p></div></li>`; }).join("");

    // luoghi (la mappa si ricarica solo se cambia la lingua: va bene)
    place("#place-1", t("ui-tag1"), S.cerimonia);
    place("#place-2", t("ui-tag2"), S.ricevimento);

    // palette dress code
    $("#palette").innerHTML = S.palette.map(c=>`
      <li><span class="sw${c.oro?" oro":""}" style="background:${c.hex}"></span><em>${c[lang]}</em></li>`).join("");

    // pullman
    $("#pullman-ora").textContent = pick(S.pullmanOra);
    $("#pullman-nota").textContent = pick(S.pullmanNota);

    // RSVP: un solo pulsante che apre il Google Form in una nuova scheda
    const sc = scaduta();
    $("#rsvp-lead").innerHTML = sc ? t("ui-rsvp-closed-lead") : t("ui-rsvp-lead",{d:pick(S.rsvpScadenzaTesto)});
    const box=$("#rsvp-box");
    const base = (lang==="en" && S.rsvpFormUrlEn) ? S.rsvpFormUrlEn : S.rsvpFormUrl;
    if(sc){
      box.innerHTML=`<div class="placeholder"><span class="pill">${t("ui-closed-pill")}</span><h3>${t("ui-closed-h")}</h3><p>${t("ui-closed-p")}</p></div>`;
    } else if(base){
      box.innerHTML=`<div class="placeholder rsvp-cta"><a class="btn big-btn" target="_blank" rel="noopener" href="${base}">${t("ui-rsvp-btn")}</a><p class="small">${t("ui-rsvp-note")}</p></div>`;
    } else {
      box.innerHTML=`<div class="placeholder"><span class="pill">${t("ui-soon-pill")}</span><h3>${t("ui-soon-h")}</h3><p>${t("ui-soon-p")}</p></div>`;
    }

    // IBAN (se vuoto: "IBAN in arrivo")
    const ib = (S.iban||"").trim();
    $("#iban").textContent = ib || t("ui-iban-soon");
    $("#intestato").textContent = S.sposi.cognomi;
    $("#iban-holder").style.display = ib ? "" : "none";
    $("#copy-iban").style.display = ib ? "" : "none";
    $("#iban-box").classList.toggle("soon", !ib);

    // contatti
    $("#contacts").innerHTML = S.contatti.map(c=>`
      <div class="contact"><h3>${c.nome}</h3><p>${c.mostra}</p>
      <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${c.numero}?text=${enc(t("ui-wa-hello",{n:c.nome}))}">${t("ui-wa-btn")}</a></div>`).join("");

    // passa a trovarci (indirizzi solo su richiesta, via WhatsApp)
    $("#visit-btns").innerHTML = S.contatti.map(c=>`
      <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${c.numero}?text=${enc(t("ui-visit-msg",{n:c.nome}))}">${t("ui-visit",{n:c.nome})}</a>`).join("");

    // pulsanti pullman verso form dedicato (se presente)
    if(S.pullmanFormUrl){
      $("#pullman-yes").href=S.pullmanFormUrl; $("#pullman-yes").target="_blank"; $("#pullman-yes").rel="noopener";
      $("#pullman-no").style.display="none";
    }

    meteo();
  }

  function place(id, tag, p){
    const q = enc(p.nome+", "+p.indirizzo);
    const node = $(id);
    const iframe = node.querySelector("iframe");
    const src = `https://www.google.com/maps?q=${q}&hl=${lang}&output=embed`;
    node.innerHTML = `
      <iframe loading="lazy" title="${p.nome}" src="${iframe?iframe.src:src}" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <div class="pt"><span class="tag">${tag}</span><h3>${p.nome}</h3><p>${p.indirizzo}</p>
      <p><b>${pick(p.ora)}</b></p>
      <div class="btns">
        <a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">${t("ui-dir")}</a>
        <a class="btn" target="_blank" rel="noopener" href="https://maps.apple.com/?daddr=${q}">${t("ui-apple")}</a>
      </div></div>`;
  }

  function meteo(){
    if(!S.mostraMeteo) return;
    $("#meteo").hidden=false;
    const day=S.dataISO.slice(0,10);
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${S.meteoLat}&longitude=${S.meteoLon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FRome&start_date=${day}&end_date=${day}`)
      .then(r=>r.json()).then(j=>{
        const d=j.daily;
        $("#meteo-box").innerHTML=`<p class="big">${t("ui-meteo-max",{a:Math.round(d.temperature_2m_max[0]),b:Math.round(d.temperature_2m_min[0])})}</p><p>${t("ui-meteo-rain",{p:d.precipitation_probability_max[0]})}</p>`;
      }).catch(()=>{$("#meteo").hidden=true});
  }

  // ---------- scelta lingua ----------
  let saved=null; try{ saved=localStorage.getItem("lang"); }catch(e){}
  const qp=new URLSearchParams(location.search).get("lang");
  lang = (qp==="en"||qp==="it") ? qp : saved || ((navigator.language||"it").toLowerCase().startsWith("it") ? "it" : "en");
  document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>{
    lang=b.dataset.lang; try{ localStorage.setItem("lang",lang); }catch(e){}
    render();
  }));
  render();

  // ---------- menu mobile ----------
  const burger=$("#burger"), menu=$("#menu");
  burger.addEventListener("click",()=>{const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
  menu.addEventListener("click",e=>{if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded",false)}});

  // ---------- countdown ----------
  const target = new Date(S.dataISO).getTime();
  function tick(){
    let d = target - Date.now(); if(d<0) d=0;
    const s=Math.floor(d/1000);
    $("#cd-d").textContent = Math.floor(s/86400);
    $("#cd-h").textContent = String(Math.floor(s%86400/3600)).padStart(2,"0");
    $("#cd-m").textContent = String(Math.floor(s%3600/60)).padStart(2,"0");
    $("#cd-s").textContent = String(s%60).padStart(2,"0");
  }
  tick(); setInterval(tick,1000);

  // ---------- calendario .ics (Apple / Outlook) ----------
  $("#ics").addEventListener("click",()=>{
    const f=d=>d.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
    const start=new Date(S.dataISO), end=new Date(start.getTime()+10*3600e3);
    const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Luca e Claudia//IT","BEGIN:VEVENT",
      "UID:matrimonio-luca-claudia-2027@vercel","DTSTAMP:"+f(new Date()),"DTSTART:"+f(start),"DTEND:"+f(end),
      "SUMMARY:"+t("ui-ics-sum"),
      "LOCATION:"+S.cerimonia.nome+"\\, "+S.cerimonia.indirizzo,
      "DESCRIPTION:"+t("ui-ics-desc",{v:S.ricevimento.nome}),
      "END:VEVENT","END:VCALENDAR"].join("\r\n");
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));
    a.download="matrimonio-luca-claudia.ics"; a.click();
  });

  // ---------- IBAN ----------
  $("#copy-iban").addEventListener("click",async e=>{
    const b=e.target;
    try{ await navigator.clipboard.writeText(S.iban.replace(/\s/g,"")); b.textContent=t("ui-copied"); }
    catch{ const r=document.createRange(); r.selectNode($("#iban")); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent=t("ui-copy-manual"); }
    setTimeout(()=>b.textContent=t("g-copy"),2200);
  });

  // ---------- reveal ----------
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(n=>io.observe(n));
})();
