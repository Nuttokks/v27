const restaurants = [
  { id:"waldschenke", name:"Waldschenke", cuisine:"Griechisch", phone:"07361 / 74203", address:"Mönchsbuchstraße 2, 73433 Aalen", restDay:"Montag", info:"", lunchType:"pdf", lunchURL:"assets/pdfs/Waldschenke Mittag.pdf", menuType:"pdf", menuURL:"assets/pdfs/Waldschenke Speisekarte.pdf" },
  { id:"labussola", name:"La Bussola", cuisine:"Italienisch", phone:"07361 / 62205", address:"Schafgasse 34, 73433 Aalen", restDay:"Dienstag", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/La Bussola Speisekarte .pdf" },
  { id:"lotus", name:"Lotus Ekelasiate", cuisine:"Asiatisch", phone:"07361 / 9757667", address:"Wilhelmstraße 3, 73433 Aalen", restDay:"Mittwoch", info:"", lunchType:"link", lunchURL:"https://www.lotusviet.de/mittagskarte/", menuType:"link", menuURL:"https://www.lotusviet.de/hauptspeisen/" },
  { id:"dafernando", name:"Da Fernando", cuisine:"Italienisch", phone:"0176 / 41357303", address:"Heinrich-Rieger-Straße 22, 73430 Aalen", restDay:"Sonntag", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Da fernando.pdf" },
  { id:"anh", name:"ANH Asia Imbiss", cuisine:"Asiatisch", phone:"07361 / 9751779", address:"Heinrich-Rieger-Straße 20, 73430 Aalen", restDay:"Sonntag", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/ANH Asia.pdf" },
  { id:"niyo", name:"Niyo Kebab", cuisine:"Döner", phone:"07361 / 5568266", address:"Wilhelmstraße 13, 73433 Aalen", restDay:"", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Niyo.pdf" },
  { id:"soulbowl", name:"Soul Bowl", cuisine:"Bowls", phone:"07361 / 5558141", address:"Reichstädter Straße 6, 73430 Aalen", restDay:"", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Soul-Bowl2.pdf" },
  { id:"burgeria", name:"Burgeria", cuisine:"Burger", phone:"07361 / 8898829", address:"Friedrichstraße 79, 73430 Aalen", restDay:"", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Burgeria.pdf" },
  { id:"koenigkebab", name:"König Kebab", cuisine:"Döner", phone:"07361 / 9249614", address:"Schlossstraße 13, 73433 Aalen", restDay:"", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/könig.pdf" },
  { id:"lepalme", name:"Pizzahaus Le Palme", cuisine:"Italiener", phone:"07361 / 61556", address:"Radgasse 10, 73430 Aalen", restDay:"", info:"", lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Le Palme.pdf" },
  { id:"bierhalle", name:"Bierhalle", cuisine:"Deutsch", phone:"07361 / 9994730", address:"An der Stadtkirche 3, 73430 Aalen", restDay:"", info:"", lunchType:"link", lunchURL:"https://www.bierhalle-aalen.de/#Tagesessen", menuType:"link", menuURL:"https://www.bierhalle-aalen.de/#Speisekarte" },
  { id:"barfuesser", name:"Barfüßer", cuisine:"Deutsch", phone:"07361 / 8049974", address:"An der Helferstraße 12, 73430 Aalen", restDay:"", info:"", lunchType:"link", lunchURL:"https://www.barfuesser-aalen.de/mittagstisch/", menuType:"pdf", menuURL:"assets/pdfs/barfuss.pdf" },
  { id:"schwabenstube", name:"Schwabenstube", cuisine:"Deutsch", phone:"07361 / 42200", address:"An der Stadionweg 11, 73430 Aalen", restDay:"Montag", info:"", lunchType:"link", lunchURL:"https://www.schwabenstube-aalen.de/", menuType:"link", menuURL:"https://www.schwabenstube-aalen.de/speisekarte" },
  { id:"rambazamba", name:"Rambazamba", cuisine:"Deutsch", phone:"07361 / 969627", address:"An der Stadtkirche 4, 73430 Aalen", restDay:"", info:"", lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://rambazamba-aalen.de/speise-getraenkekarte/" },
  { id:"aposto", name:"Aposto", cuisine:"Italiener", phone:"07361 / 5006262", address:"Marktplatz 26, 73430 Aalen", restDay:"", info:"", lunchType:"link", lunchURL:"https://www.amadeusgo.de/selfordering/index/Qrl59o/?table=TtCuNU5tEIOkzeiSqyUUReRxykP%2FFsLk6Kx1Sjn5CKwUIM3uhlTJc2Io%2Bz0%2BlApoL3pBdPoq", menuType:"link", menuURL:"https://www.amadeusgo.de/selfordering/index/Qrl59o/?table=TtCuNU5tEIOkzeiSqyUUReRxykP%2FFsLk6Kx1Sjn5CKwUIM3uhlTJc2Io%2Bz0%2BlApoL3pBdPoq" },
  { id:"split", name:"Split", cuisine:"Kroatisch", phone:"07361 / 9141450", address:"An der Radgasse 6, 73430 Aalen", restDay:"Sonntag", info:"", lunchType:"link", lunchURL:"https://split-aalen.de/mittagstisch/", menuType:"pdf", menuURL:"assets/pdfs/Split.pdf" },
  { id:"gourmetexpress", name:"Gourmet-Express", cuisine:"Lieferung", phone:"07361 / 975412", address:"Kantstraße 15, 73431 Aalen", restDay:"", info:"",
    lunchType:"link", lunchURL:"https://www.g-e-s.org/mittagsmen%C3%BCs-mo-fr/",
    menuType:"link", menuURL:"https://www.g-e-s.org/speisekarten-angebote/speisekarten/"
  }
];

const weekdayDE = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
const todayName = () => weekdayDE[new Date().getDay()];

const elGrid = document.getElementById("grid");
const elSearch = document.getElementById("search");
const elOpenToday = document.getElementById("openToday");
const elCuisine = document.getElementById("cuisineFilter");
const elHasLunch = document.getElementById("hasLunch");
const elDelivery = document.getElementById("deliveryOnly");
const toast = document.getElementById("toast");

function isOpenToday(r){ return !r.restDay || r.restDay !== todayName(); }
function escapeHTML(s){ return (s||"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"); }
function digitsOnlyPhone(raw){ return (raw||"").replaceAll(" ","").replaceAll("/",""); }
function domainOf(url){ try { return new URL(url).hostname.replace(/^www\./,""); } catch { return ""; } }
function splitAddress(addr){
  if(!addr) return {street:"", city:""};
  const parts = addr.split(",");
  const street = (parts[0]||"").trim();
  const city = parts.slice(1).join(",").trim();
  return {street, city};
}

/* Toast */
let toastTimer=null;
function showToast(text, buttonText, onClick, ms=5200){
  if(!toast) return;
  toast.innerHTML = `<div class="toast__text">${escapeHTML(text)}</div>${buttonText?`<button class="toast__btn" id="toastBtn">${escapeHTML(buttonText)}</button>`:""}`;
  toast.classList.add("toast--show");
  const btn=document.getElementById("toastBtn");
  if(btn && onClick){ btn.onclick=()=>{ try{ onClick(); } finally{ hideToast(); } }; }
  clearTimeout(toastTimer);
  toastTimer=setTimeout(hideToast, ms);
}
function hideToast(){ if(!toast) return; toast.classList.remove("toast--show"); toast.innerHTML=""; }

/* Brand click = Startseite (Reset) */
document.querySelector(".brand")?.addEventListener("click", ()=>{
  if(elSearch) elSearch.value="";
  if(elOpenToday) elOpenToday.checked=false;
  if(elHasLunch) elHasLunch.checked=false;
  if(elCuisine) elCuisine.value="";
  if(elDelivery) elDelivery.checked=false;
  window.scrollTo({top:0, behavior:"smooth"});
  render();
});

/* Cuisine options with special groups */
const CUISINE_OPTIONS = ["", "Döner", "Bowls", "Burger", "Griechisch", "Italienisch", "Italiener", "Asiatisch", "Deutsch", "Kroatisch", "Lieferung"];
function initCuisineFilter(){
  if(!elCuisine) return;
  while(elCuisine.options.length>1) elCuisine.remove(1);
  CUISINE_OPTIONS.slice(1).forEach(c=>{
    const opt=document.createElement("option");
    opt.value=c; opt.textContent=c;
    elCuisine.appendChild(opt);
  });
}

function cuisineMatches(r, selected){
  if(!selected) return true;

  // Gourmet-Express soll immer sichtbar sein
  if(r.id==="gourmetexpress") return true;

  // Döner: Niyo + König Kebab
  if(selected==="Döner") return (r.id==="niyo" || r.id==="koenigkebab");

  // Italienisch: Gourmet-Express + Da Fernando + La Bussola
  if(selected==="Italienisch") return (r.id==="gourmetexpress" || r.id==="dafernando" || r.id==="labussola");

  // Italiener: Pizzahaus Le Palme + Aposto
  if(selected==="Italiener") return (r.id==="lepalme" || r.id==="aposto");

  // Deutsch: Bierhalle + Barfüßer + Schwabenstube + Rambazamba
  if(selected==="Deutsch") return (r.id==="bierhalle" || r.id==="barfuesser" || r.id==="schwabenstube" || r.id==="rambazamba");

  // Kroatisch: Split
  if(selected==="Kroatisch") return (r.id==="split");

  return (r.cuisine||"")===selected;
}

function hasLunch(r){
  // Filter "Hat Mittagstisch": include Gourmet Express as requested
  if(r.id==="gourmetexpress") return true;
  return r.lunchType==="pdf" || r.lunchType==="link";
}

function render(){
  const q=(elSearch?.value||"").trim().toLowerCase();
  const onlyOpen=!!elOpenToday?.checked;
  const cuisine=elCuisine?.value||"";
  const filterLunch=!!elHasLunch?.checked;
  const onlyDelivery=!!elDelivery?.checked;

  const filtered = restaurants.filter(r=>{
    const matches=!q || r.name.toLowerCase().includes(q) || (r.info||"").toLowerCase().includes(q) || (r.cuisine||"").toLowerCase().includes(q);
    const open=!onlyOpen || isOpenToday(r);
    const matchCuisine=cuisineMatches(r,cuisine);
    const matchLunch=!filterLunch || hasLunch(r);
    const matchDelivery = !onlyDelivery || r.cuisine==="Lieferung" || r.id==="gourmetexpress";
    return matches && open && matchCuisine && matchLunch && matchDelivery;
  });

  filtered.sort((a,b)=>{
    const ao=isOpenToday(a)?0:1, bo=isOpenToday(b)?0:1;
    if(ao!==bo) return ao-bo;
    return a.name.localeCompare(b.name,"de");
  });

  elGrid.innerHTML = filtered.map(r=>tileHTML(r)).join("");

  document.querySelectorAll("[data-open]").forEach(tile=>{
    tile.addEventListener("click",(e)=>{
      if(e.target.closest("[data-action]")) return;
      openModal(tile.dataset.open);
    });
  });
}

function tileHTML(r){
  const open=isOpenToday(r);
  const pillOpen = open?`<span class="pill pill--open">Heute geöffnet</span>`:`<span class="pill pill--closed">Heute geschlossen</span>`;
  const restPill = `<span class="pill pill--restday">Ruhetag: ${escapeHTML(r.restDay||"—")}</span>`;
  const pill = `<div class="pillcol">${pillOpen}${restPill}</div>`;
  const infoLine=r.info?`<div class="tile__info">${escapeHTML(r.info)}</div>`:`<div class="tile__info"> </div>`;
  const rest=r.restDay?`Ruhetag: ${r.restDay}`:"Ruhetag: —";

  return `<article class="tile ${open?"":"tile--closed"}" data-open="${r.id}">
    <div class="tile__top">
      <div>
        <div class="tile__name">${r.name}</div>
        <div class="tile__cuisine">${escapeHTML(r.cuisine||"")}</div>
        ${infoLine}
      </div>
      ${pill}
    </div>
    <div class="tile__meta">
      <div>
        <div>☎ ${escapeHTML(r.phone)}</div>
        ${(()=>{ const a=splitAddress(r.address); return a.street?`<div>⌂ ${escapeHTML(a.street)}</div>${a.city?`<div>${escapeHTML(a.city)}</div>`:""}`:""; })()}
      </div>
    </div>
    ${buildActions(r)}
  </article>`;
}

function actionLink(label, href, icon, disabled=false, attrs=""){
  if(disabled || !href){
    return `<span data-action="disabled" class="action action--disabled">${icon} ${label}</span>`;
  }
  return `<a data-action="link" class="action" href="${href}" ${attrs}>${icon} ${label}</a>`;
}

function buildActions(r){
  const tel=digitsOnlyPhone(r.phone);
  const call = actionLink("Anrufen", tel ? `tel:${tel}` : "", "☎", !tel);

  // These have no PDFs yet -> keep visible but disabled
  const forceDisabled = (false);

  // Remove lunch button entirely for La Bussola and Niyo
  const hideLunch = (r.id === "labussola" || r.id === "niyo" || r.id === "anh" || r.id === "soulbowl" || r.id === "dafernando" || r.id === "burgeria" || r.id === "koenigkebab" || r.id === "lepalme");

  const lunchHref = (r.lunchType==="pdf"||r.lunchType==="link") ? r.lunchURL : "";
  const menuHref  = (r.menuType==="pdf"||r.menuType==="link") ? r.menuURL  : "";

  const lunch = hideLunch ? "" : actionLink("Mittagstisch", lunchHref, "🥗", forceDisabled || !lunchHref, 'target="_blank" rel="noopener"');
  const menu  = actionLink("Speisekarte",  menuHref,  "📋", forceDisabled || !menuHref,  'target="_blank" rel="noopener"');

  return `<div class="tile__actions">${call}${lunch}${menu}</div>`;
}

/* Modal */
const modal=document.getElementById("modal");
const mTitle=document.getElementById("mTitle");
const mMeta=document.getElementById("mMeta");
const mPills=document.getElementById("mPills");
const mContact=document.getElementById("mContact");
const mLunch=document.getElementById("mLunch");
const mMenu=document.getElementById("mMenu");
const lunchCard=document.getElementById("lunchCard");

function openModal(id){
  const r=restaurants.find(x=>x.id===id);
  if(!r) return;

  const open=isOpenToday(r);
  mTitle.textContent=r.name;
  mMeta.textContent=open?"Heute geöffnet":`Heute geschlossen (Ruhetag: ${r.restDay||"—"})`;
  mPills.innerHTML=[
    `<span class="pill ${open?"pill--open":"pill--closed"}">${open?"Heute geöffnet":"Heute geschlossen"}</span>`,
    r.cuisine?`<span class="pill pill--neutral">${escapeHTML(r.cuisine)}</span>`:"",
    `<span class="pill pill--neutral">Ruhetag: ${r.restDay||"—"}</span>`,
    r.info?`<span class="pill pill--neutral">${escapeHTML(r.info)}</span>`:""
  ].filter(Boolean).join("");

  const tel=digitsOnlyPhone(r.phone);
  mContact.innerHTML = `
    <div><b>Telefon:</b> <a href="tel:${tel}">${escapeHTML(r.phone)}</a></div>
    
    ${r.address?(()=>{const a=splitAddress(r.address); const txt = a.city?`⌂ ${escapeHTML(a.street)}<br>${escapeHTML(a.city)}`:`⌂ ${escapeHTML(a.street)}`; return `<div style="margin-top:8px"><b>Adresse:</b> <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.address)}" target="_blank" rel="noopener">${txt}</a></div>`;})():""}
    <div class="smallhint">Tipp: Safari → Teilen → „Zum Dock hinzufügen“ (wie eine App).</div>
  `;

  // Lunch card hidden for La Bussola and Niyo
  if(r.id === "labussola" || r.id === "niyo" || r.id === "anh" || r.id === "dafernando" || r.id === "burgeria" || r.id === "koenigkebab"){
    lunchCard.style.display="none";
  } else {
    lunchCard.style.display="";
    if(r.lunchType==="pdf" && r.lunchURL){
      mLunch.innerHTML = `<div class="embed"><iframe src="${r.lunchURL}"></iframe></div>
        <div class="smallhint"><a href="${r.lunchURL}" target="_blank" rel="noopener">Mittagstisch in neuem Tab öffnen</a></div>`;
    } else if(r.lunchType==="link" && r.lunchURL){
      mLunch.innerHTML = `<a href="${r.lunchURL}" target="_blank" rel="noopener">Mittagstisch</a>
        <div class="smallhint">${escapeHTML(domainOf(r.lunchURL))}</div>`;
    } else {
      lunchCard.style.display="none";
    }
  }

  if(r.menuType==="pdf" && r.menuURL){
    mMenu.innerHTML = `<div class="embed"><iframe src="${r.menuURL}"></iframe></div>
      <div class="smallhint"><a href="${r.menuURL}" target="_blank" rel="noopener">Speisekarte in neuem Tab öffnen</a></div>`;
  } else if(r.menuType==="link" && r.menuURL){
    mMenu.innerHTML = `<a href="${r.menuURL}" target="_blank" rel="noopener">Speisekarte</a>
      <div class="smallhint">${escapeHTML(domainOf(r.menuURL))}</div>`;
  } else {
    mMenu.innerHTML = `<span>Wird nachgereicht.</span>`;
  }

  modal.showModal();
}

/* Events */
elSearch?.addEventListener("input", render);
elOpenToday?.addEventListener("change", render);
elCuisine?.addEventListener("change", render);
elHasLunch?.addEventListener("change", render);
elDelivery?.addEventListener("change", render);

initCuisineFilter();
render();

/* First-run hint */
const HINT_KEY="kks_dock_hint_v1";
if(!localStorage.getItem(HINT_KEY)){
  localStorage.setItem(HINT_KEY,"1");
  showToast("Tipp: Safari → Teilen → „Zum Dock hinzufügen“ (wie eine App).","Ok",null,8000);
}

/* Back to top */
const toTop=document.getElementById("toTop");
function updateToTop(){
  if(!toTop) return;
  const y=window.scrollY||document.documentElement.scrollTop||0;
  if(y>520) toTop.classList.add("toTop--show");
  else toTop.classList.remove("toTop--show");
}
toTop?.addEventListener("click",()=>window.scrollTo({top:0, behavior:"smooth"}));
window.addEventListener("scroll", updateToTop, {passive:true});
updateToTop();

/* PWA update notice */
if("serviceWorker" in navigator){
  window.addEventListener("load", async ()=>{
    try{
      const reg=await navigator.serviceWorker.register("sw.js");
      reg.addEventListener("updatefound", ()=>{
        const sw=reg.installing;
        if(!sw) return;
        sw.addEventListener("statechange", ()=>{
          if(sw.state==="installed" && navigator.serviceWorker.controller){
            showToast("Neue Version verfügbar.","Neu laden",()=>window.location.reload(),12000);
          }
        });
      });
    }catch(_){}
  });
}
