// Script delle pagine secondarie (chiesa, cosa vedere, arrivare): lingua IT/EN + piccoli link.
(function(){
  const S = window.SITE, EN = window.EN;
  const IT = {};
  document.querySelectorAll("[data-i18n]").forEach(n=>{ IT[n.dataset.i18n] = n.innerHTML; });
  IT["title"] = document.title;
  const TITLES = { it: document.title, en: null };
  const enTitles = {
    "arrivare.html": "Getting there and parking · Luca & Claudia",
    "chiesa.html": "The church · Luca & Claudia",
    "cosa-vedere.html": "What to see nearby · Luca & Claudia",
  };
  const file = location.pathname.split("/").pop() || "";
  let lang = "it";

  function render(){
    document.documentElement.lang = lang;
    document.title = lang==="en" ? (enTitles[file] || TITLES.it) : TITLES.it;
    document.querySelectorAll("[data-i18n]").forEach(n=>{ n.innerHTML = (lang==="en" ? EN[n.dataset.i18n] : IT[n.dataset.i18n]) ?? IT[n.dataset.i18n]; });
    document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.lang===lang));
  }

  const q = encodeURIComponent(S.cerimonia.nome+", "+S.cerimonia.indirizzo);
  document.querySelectorAll("#maps-chiesa").forEach(a=>a.href = "https://www.google.com/maps/search/?api=1&query="+q);
  const f = document.getElementById("fonte-chiesa"); if(f) f.href = S.fonteChiesa;

  let saved=null; try{ saved=localStorage.getItem("lang"); }catch(e){}
  const qp=new URLSearchParams(location.search).get("lang");
  lang = (qp==="en"||qp==="it") ? qp : saved || ((navigator.language||"it").toLowerCase().startsWith("it") ? "it" : "en");
  document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>{
    lang=b.dataset.lang; try{ localStorage.setItem("lang",lang); }catch(e){}
    render();
  }));
  render();
})();
