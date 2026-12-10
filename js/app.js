"use strict";
/* =====================================================================
   FORMULA40 · app.js — прогресс, ағаш, жаттау, тест, навигация
   ===================================================================== */
const BY = Object.fromEntries(TOPICS.flatMap(t => t.F.map(f => [f.id, f])));
const TOPIC_OF = Object.fromEntries(TOPICS.flatMap(t => t.F.map(f => [f.id, t])));
const ABL = Object.assign({}, ...TOPICS.map(t => t.ABL || {}));
let T = TOPICS[0], F = T.F, LVL = T.LVL;
const kids = id => F.filter(f => f.parent === id);

/* =====================================================================
   ПРОГРЕСС (аралықпен еске түсіру)
   lvl: 0 → 1 күн, 1 → 3, 2 → 7, 3+ → 21. Үш түрлі күні бірден дұрыс — меңгерілді.
   ===================================================================== */
const GAPS = [1, 3, 7, 21];
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
/* прогресс осы браузерде сақталады (оқушы аккаунты жоқ) */
const KEY = "f40-progress-v1";
let ST = {v: 1, cards: {}, qz: {}};
try{ const raw = localStorage.getItem(KEY); if(raw){ const o = JSON.parse(raw); if(o && o.cards) ST = Object.assign(ST, o); } }catch(e){}
if(!ST.qz || typeof ST.qz !== "object") ST.qz = {};
/* бұрынғы нұсқада тест нәтижесі бір ғана еді (аудан) */
if(ST.quiz){ if(!ST.qz.area && (ST.quiz.runs || ST.quiz.best)) ST.qz.area = ST.quiz; delete ST.quiz; }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(ST)); }catch(e){} }
const qzStat = () => ST.qz[T.id] || (ST.qz[T.id] = {runs: 0, best: 0});
const inDeck = id => !!ST.cards[id];
const mastered = id => { const c = ST.cards[id]; return !!c && new Set(c.days || []).size >= 3; };
function addCard(id){
  if(ST.cards[id]) return false;
  ST.cards[id] = {lvl: 0, due: today(), days: [], added: Date.now()};
  PR = null;
  save(); return true;
}
const dueList = () => F.filter(f => ST.cards[f.id] && ST.cards[f.id].due <= today())
  .sort((a, b) => ST.cards[a.id].due - ST.cards[b.id].due || ST.cards[a.id].lvl - ST.cards[b.id].lvl);
function rate(id, r, firstTry){
  const c = ST.cards[id], t = today();
  if(!c) return;
  if(r === 0){ c.lvl = Math.max(0, c.lvl - 1); c.due = t; }
  else if(!firstTry){ c.due = t + 1; }
  else if(r === 1){ c.due = t + 1; if(!c.days.includes(t)) c.days.push(t); }
  else { c.due = t + GAPS[Math.min(c.lvl, GAPS.length - 1)]; c.lvl = Math.min(c.lvl + 1, GAPS.length); if(!c.days.includes(t)) c.days.push(t); }
  c.days = c.days.slice(-12);
  save();
}
function dayWord(n){ return n <= 0 ? "бүгін" : n === 1 ? "ертең" : n + " күннен кейін"; }

/* =====================================================================
   ЖАЛПЫ: хабар, қорытынды, бөлімдер
   ===================================================================== */
let toastT = 0;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2200);
}
/* ---------- тақырып ауыстыру ---------- */
function topicCount(t){
  const mm = t.F.filter(f => mastered(f.id)).length;
  return `${t.F.length} формула${mm ? ` · ${mm} меңгерілді` : ""}`;
}
function renderTopics(){
  $("#topics").innerHTML = TOPICS.map(t => `<button class="topic" type="button" aria-pressed="${t === T}" data-t="${t.id}">
      <span class="tic" aria-hidden="true">${t.icon}</span>
      <span class="tx"><span class="tn">${t.name}</span><span class="tc">${topicCount(t)}</span></span>
    </button>`).join("");
}
function setTopic(id, silent){
  T = TOPICS.find(t => t.id === id) || TOPICS[0];
  F = T.F; LVL = T.LVL;
  PR = null; QZ.active = false;
  $("#eyebrow").textContent = T.eyebrow;
  $("#lead").textContent = T.lead(F.length);
  renderTopics();
  try{ localStorage.setItem("f40-topic", T.id); }catch(e){}
  paintSummary();
  if(!silent) setView(VIEW);
}
$("#topics").addEventListener("click", e => {
  const b = e.target.closest(".topic");
  if(!b || b.dataset.t === T.id) return;
  setTopic(b.dataset.t);
  history.replaceState(null, "", location.pathname + location.search + "#t=" + T.id);
});

function paintSummary(){
  for(const b of $$("#topics .topic")){ const t = TOPICS.find(x => x.id === b.dataset.t); if(t) $(".tc", b).textContent = topicCount(t); }
  const n = F.filter(f => mastered(f.id)).length, deck = F.filter(f => inDeck(f.id)).length, due = dueList().length;
  const C = 169.6;
  $("#ringpr").style.strokeDashoffset = String(C - C * n / F.length);
  $("#ringtxt").textContent = n;
  $("#sumtitle").textContent = `Меңгерілді: ${n} / ${F.length}`;
  const b = $("#sumbtn");
  if(!deck){ $("#sumsub").textContent = "Формуланы ашып, шығарылуын соңына дейін көр — жаттауға қосылады."; b.textContent = "Бастау"; b.dataset.go = "open"; }
  else if(due){ $("#sumsub").textContent = `Бүгін қайталау: ${due} формула · жаттауда ${deck}`; b.textContent = "Қайталау"; b.dataset.go = "practice"; }
  else {
    const next = Math.min(...F.filter(f => inDeck(f.id)).map(f => ST.cards[f.id].due)) - today();
    $("#sumsub").textContent = `Бүгінге бітті. Келесі қайталау — ${dayWord(next)}. Жаттауда ${deck} формула.`;
    b.textContent = "Тест"; b.dataset.go = "quiz";
  }
}
$("#sumbtn").addEventListener("click", e => {
  const go = e.currentTarget.dataset.go;
  if(go === "open"){ const first = F.find(f => !inDeck(f.id)) || F[0]; openSheet(first.id); }
  else setView(go);
});

let VIEW = "tree";
function setView(vw, focus){
  VIEW = vw;
  const order = ["tree", "practice", "quiz"];
  $("#seg").style.setProperty("--i", order.indexOf(vw));
  for(const b of $$("#seg button")) b.setAttribute("aria-selected", String(b.dataset.v === vw));
  for(const id of order) $("#v-" + id).hidden = id !== vw;
  try{ sessionStorage.setItem("f40-view", vw); }catch(e){}
  if(vw === "tree") renderTree();
  if(vw === "practice") renderPractice();
  if(vw === "quiz" && !QZ.active) renderQuizStart();
  if(focus) $("#t-" + vw).focus();
  const y = $("#v-" + vw).offsetTop - 130;
  if(scrollY > y) scrollTo({top: Math.max(0, y), behavior: "smooth"});
}
$("#seg").addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if(b) setView(b.dataset.v); });
$("#seg").addEventListener("keydown", e => {
  if(e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const order = ["tree", "practice", "quiz"], i = order.indexOf(VIEW);
  setView(order[(i + (e.key === "ArrowRight" ? 1 : 2)) % 3], true);
});

/* =====================================================================
   1) АҒАШ
   ===================================================================== */
function badgeHTML(id){
  if(mastered(id)) return `<span class="badge done" title="Меңгерілді">✓ меңгерілді</span>`;
  const c = ST.cards[id];
  if(!c) return "";
  const n = new Set(c.days).size;
  return `<span class="badge" title="Дұрыс еске түскен күндер: ${n} / 3"><i class="${n > 0 ? "on" : ""}"></i><i class="${n > 1 ? "on" : ""}"></i><i class="${n > 2 ? "on" : ""}"></i></span>`;
}
function renderTree(){
  const t = $("#tree");
  let h = `<svg class="links" aria-hidden="true"></svg>`;
  for(let l = 0; l < LVL.length; l++){
    const row = F.filter(x => x.lvl === l);
    h += `<div class="lvl"><h3><span>${LVL[l]}</span></h3><div class="lvlrow${row.length === 1 ? " one" : ""}">`;
    for(const f of row){
      h += `<button class="fcard" type="button" data-id="${f.id}" aria-label="${esc(f.name)} — ашу">
        <span class="figslot"></span>${badgeHTML(f.id)}
        <span class="nm">${f.name}${f.sub ? ` <span style="color:var(--muted);font-weight:500">· ${f.sub}</span>` : ""}</span>
        <span class="ff">${m(f.cf || f.f)}</span>
        ${f.parent ? `<span class="from">← ${ABL[f.parent]}</span>` : ""}
      </button>`;
    }
    h += `</div></div>`;
  }
  t.innerHTML = h;
  for(const b of $$(".fcard", t)){
    const f = BY[b.dataset.id];
    $(".figslot", b).replaceWith(stillFig(f.kind, f.cardLb || {}, f.cardStep));
  }
  fitTree();
  drawLinks();
}
/* ағаштың әр деңгейі бір қатарға сыюы керек (әйтпесе сызықтар карталардың астынан өтеді):
   карталар біркелкі кішірейеді, тым тар болса — сызықсыз торға ауысамыз */
function fitTree(){
  const t = $("#tree");
  if(!t) return;
  const rows = $$(".lvlrow", t);
  if(!rows.length) return;
  const n = Math.max(...rows.map(r => r.children.length)), w = Math.min(236, Math.floor((t.clientWidth - (n - 1) * 16) / n));
  t.style.setProperty("--cw", w + "px");
  t.classList.toggle("compact", w < 186);
  /* ұзын формула картаға сыймаса, әрпін кішірейтеміз (ең кемі 70%) — карта шетінен шықпасын */
  for(const ff of $$(".fcard .ff", t)){
    ff.style.fontSize = "";
    const fm = ff.firstElementChild;
    if(!fm) continue;
    const k = ff.clientWidth / fm.getBoundingClientRect().width;
    if(k < 1) ff.style.fontSize = (Math.max(.7, k * .97) * parseFloat(getComputedStyle(ff).fontSize)).toFixed(1) + "px";
  }
}
function drawLinks(){
  const t = $("#tree"), svg = t && $(".links", t);
  if(!svg || getComputedStyle(svg).display === "none") return;
  const base = t.getBoundingClientRect();
  let d = "";
  for(const f of F){
    if(!f.parent) continue;
    const a = $(`.fcard[data-id="${f.parent}"]`, t), b = $(`.fcard[data-id="${f.id}"]`, t);
    if(!a || !b) continue;
    const ra_ = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    const x1 = ra_.left + ra_.width / 2 - base.left, y1 = ra_.bottom - base.top;
    const x2 = rb.left + rb.width / 2 - base.left, y2 = rb.top - base.top;
    const my = (y1 + y2) / 2;
    d += `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} `;
  }
  svg.innerHTML = `<path d="${d}"/>`;
}
$("#tree").addEventListener("click", e => { const b = e.target.closest(".fcard"); if(b) openSheet(b.dataset.id); });
let rzT = 0;
addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(() => { if(VIEW === "tree"){ fitTree(); drawLinks(); } }, 80); });
if(document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if(VIEW === "tree"){ fitTree(); drawLinks(); } });

/* =====================================================================
   ФОРМУЛА ПАРАҒЫ (шығарылуы, мысал, байланыс)
   ===================================================================== */
let SH = {id: null, step: 1, last: null};
function openSheet(id, fromHash){
  const f = BY[id]; if(!f) return;
  SH = {id, step: 1, last: document.activeElement};
  const sheet = $("#sheet"), scrim = $("#scrim");
  const kidsHTML = kids(id).map(k => `<button class="chip" type="button" data-id="${k.id}">${k.name}</button>`).join("");
  sheet.innerHTML = `
    <div class="grab" aria-hidden="true"></div>
    <div class="shead">
      <div class="t"><p class="eyebrow">${f.parent ? ABL[f.parent] + " шығады" : "Түбір формула"}</p><h2 id="sh-title">${f.name}${f.sub ? ` <span style="color:var(--muted);font-weight:500;font-size:.7em">· ${f.sub}</span>` : ""}</h2></div>
      <button class="iconbtn" type="button" id="sh-x" aria-label="Жабу"><svg viewBox="0 0 12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg></button>
    </div>
    <div class="fbig">${m(f.f)}${f.f2 ? `<span class="alt">${m(f.f2)}</span>` : ""}</div>
    <section class="card derive" aria-label="Шығарылуы">
      <div id="sh-fig">${figSVG(f.kind, {})}</div>
      <p class="stxt" id="sh-txt" aria-live="polite"></p>
      <div class="mline" id="sh-m"></div>
      <div class="stepper">
        <button class="btn plain" type="button" id="sh-prev" aria-label="Алдыңғы қадам">‹</button>
        <div class="dots" id="sh-dots" aria-hidden="true">${f.steps.map(() => "<i></i>").join("")}</div>
        <button class="btn" type="button" id="sh-next">Келесі</button>
      </div>
    </section>
    <section class="ssec"><h3>Мысал</h3>
      <div class="card exbox"><p>${f.ex.q}</p><p class="ans" id="sh-ans" hidden>${m(f.ex.a, "wrap")}</p>
      <button class="btn soft" type="button" id="sh-show" style="margin-top:10px">Жауабын көру</button></div>
    </section>
    <section class="ssec"><h3>Байланыс</h3>
      <div class="chips">
        ${f.parent ? `<button class="chip" type="button" data-id="${f.parent}"><small>қайдан:</small> ${BY[f.parent].name}</button>` : `<span class="chip"><small>түбір формула</small></span>`}
        ${kidsHTML ? `<small style="align-self:center;color:var(--muted);margin-left:4px">осыдан шығады:</small>${kidsHTML}` : ""}
      </div>
    </section>
    <a class="drawrow" href="${WORKSHOP_URL}" target="_blank" rel="noopener">
      <span class="dic" aria-hidden="true">${ICON_DRAW}</span>
      <span class="dt"><b>Фигураны өзің сыз</b><span>Геометрия шеберханасында</span></span>
      <span class="go" aria-hidden="true">↗</span>
    </a>
    <div class="sfoot"><button class="btn block" type="button" id="sh-add"></button></div>`;
  sheet.hidden = false; scrim.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { sheet.classList.add("on"); scrim.classList.add("on"); }));
  document.body.style.overflow = "hidden";
  sheet.scrollTop = 0;
  paintStep(true);
  paintAdd();
  $("#sh-x").addEventListener("click", closeSheet);
  $("#sh-prev").addEventListener("click", () => { if(SH.step > 1){ SH.step--; paintStep(); } });
  $("#sh-next").addEventListener("click", () => {
    if(SH.step < f.steps.length){ SH.step++; paintStep(); }
    else { SH.step = 1; paintStep(); }
  });
  $("#sh-show").addEventListener("click", e => { $("#sh-ans").hidden = false; e.currentTarget.hidden = true; });
  $("#sh-add").addEventListener("click", () => {
    if(addCard(id)){ toast("Жаттауға қосылды · бүгін қайталаймыз"); paintAdd(); paintSummary(); if(VIEW === "tree") renderTree(); }
    else { closeSheet(); setView("practice"); }
  });
  for(const c of $$(".chips .chip[data-id]", sheet)) c.addEventListener("click", () => openSheet(c.dataset.id));
  if(!fromHash) history.replaceState(null, "", "#f=" + id);
  setTimeout(() => sheet.focus({preventScroll: true}), 60);
}
function paintAdd(){
  const b = $("#sh-add"); if(!b) return;
  b.textContent = inDeck(SH.id) ? (mastered(SH.id) ? "Меңгерілді ✓ · Жаттауға өту" : "Жатталуда · Жаттауға өту") : "Жаттауға қосу";
  b.classList.toggle("soft", inDeck(SH.id));
}
function paintStep(first){
  const f = BY[SH.id], s = f.steps[SH.step - 1], svg = $("#sh-fig svg");
  if(first){ svg.classList.add("still"); applyStep(svg, SH.step); svg.getBoundingClientRect(); svg.classList.remove("still"); }
  else applyStep(svg, SH.step);
  $("#sh-txt").innerHTML = s.t;
  $("#sh-m").innerHTML = s.m ? m(s.m, "wrap") : "";
  $$("#sh-dots i").forEach((d, i) => d.classList.toggle("on", i === SH.step - 1));
  $("#sh-prev").disabled = SH.step === 1;
  const last = SH.step === f.steps.length;
  $("#sh-next").textContent = last ? "Қайтадан" : "Келесі";
  if(last && addCard(SH.id)){ toast("Шығарылуын көрдің — жаттауға қосылды"); paintAdd(); paintSummary(); if(VIEW === "tree") renderTree(); }
}
function closeSheet(){
  const sheet = $("#sheet"), scrim = $("#scrim");
  if(sheet.hidden) return;
  sheet.classList.remove("on"); scrim.classList.remove("on");
  document.body.style.overflow = "";
  setTimeout(() => { sheet.hidden = true; scrim.hidden = true; sheet.style.transform = ""; }, 420);
  if(location.hash) history.replaceState(null, "", location.pathname + location.search);
  if(SH.last && document.contains(SH.last)) SH.last.focus({preventScroll: true});
  SH.id = null;
}
$("#scrim").addEventListener("click", closeSheet);
/* телефонда парақты төмен сырғытып жабу */
(function(){
  const sheet = $("#sheet"); let y0 = null, dy = 0;
  sheet.addEventListener("pointerdown", e => {
    if(innerWidth >= 760) return;
    if(!e.target.closest(".grab,.shead") || e.target.closest("button")) return;
    y0 = e.clientY; dy = 0; sheet.classList.add("drag"); sheet.setPointerCapture(e.pointerId);
  });
  sheet.addEventListener("pointermove", e => { if(y0 == null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; });
  const end = () => { if(y0 == null) return; sheet.classList.remove("drag"); y0 = null; if(dy > 110) closeSheet(); else sheet.style.transform = ""; };
  sheet.addEventListener("pointerup", end); sheet.addEventListener("pointercancel", end);
})();

/* =====================================================================
   2) ЖАТТАУ
   ===================================================================== */
let PR = null; /* {queue:[id], done, total, shown, failed:Set} */
function startPractice(){
  const q = dueList().map(f => f.id);
  PR = {queue: q, done: 0, total: q.length, shown: false, failed: new Set()};
}
function renderPractice(){
  const box = $("#practice");
  const deck = F.filter(f => inDeck(f.id));
  if(!deck.length){
    box.innerHTML = `<div class="card empty">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 012-2h12v15H6a2 2 0 00-2 2zm0 0A2 2 0 006 22h12"/><path d="M9 8h6M9 12h4"/></svg></div>
      <h2>Жаттайтын формула әлі жоқ</h2>
      <p>Ағаштан формуланы ашып, шығарылуын соңына дейін көр — ол осында өзі қосылады. Шығарылуын білетін формула оңай есте қалады.</p>
      <div class="row"><button class="btn" type="button" id="p-open">${T.rootBtn}</button><button class="btn plain" type="button" id="p-all">Барлығын қосу</button></div>
    </div>`;
    $("#p-open").addEventListener("click", () => openSheet(T.root));
    $("#p-all").addEventListener("click", () => { F.forEach(f => addCard(f.id)); paintSummary(); PR = null; renderPractice(); toast(`${F.length} формула жаттауға қосылды`); });
    return;
  }
  if(!PR || (!PR.queue.length && PR.total === 0)) startPractice();
  if(!PR.queue.length){
    const next = Math.min(...deck.map(f => ST.cards[f.id].due)) - today();
    const soon = deck.filter(f => ST.cards[f.id].due - today() === next).length;
    const notIn = F.filter(f => !inDeck(f.id)).length;
    box.innerHTML = `<div class="card empty">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg></div>
      <h2>${PR.total ? "Бүгінгі қайталау бітті" : "Бүгін қайталайтын формула жоқ"}</h2>
      <p>Келесі қайталау — ${dayWord(next)} (${soon} формула). Аралықпен қайталағанда ми жақсы есте сақтайды, сондықтан бүгін қайталамаймыз.</p>
      <div class="row"><button class="btn" type="button" id="p-quiz">Аралас тест</button>${notIn ? `<button class="btn plain" type="button" id="p-tree">Жаңа формула ашу</button>` : ""}</div>
      ${planHTML(deck)}
      <button class="linkbtn" type="button" id="p-reset">Прогресті тазалау</button>
    </div>`;
    $("#p-quiz").addEventListener("click", () => setView("quiz"));
    const pt = $("#p-tree"); if(pt) pt.addEventListener("click", () => setView("tree"));
    $("#p-reset").addEventListener("click", () => {
      if(!confirm(`«${T.name}» тақырыбының прогресі өшеді. Жалғастырамыз ба?`)) return;
      for(const f of F) delete ST.cards[f.id];
      delete ST.qz[T.id];
      save(); PR = null; paintSummary(); renderPractice();
    });
    return;
  }
  const id = PR.queue[0], f = BY[id], c = ST.cards[id];
  const n = new Set(c.days).size;
  box.innerHTML = `
    <div class="pmeta"><span>${PR.done + 1}-формула · ${PR.total}-ден</span><span>дұрыс күндер: ${n} / 3</span></div>
    <div class="bar"><i style="width:${(PR.done / Math.max(1, PR.total) * 100).toFixed(1)}%"></i></div>
    <div class="card flash">
      <div id="p-fig"></div>
      <h2>${f.name}${f.sub ? ` <span style="color:var(--muted);font-weight:500;font-size:.75em">· ${f.sub}</span>` : ""}</h2>
      <p class="q">${T.ask}</p>
      <div class="reveal" id="p-rev">
        <span class="hint">Алдымен дәптерге жаз, сосын тексер.</span>
        <button class="btn" type="button" id="p-show">Жауабын көру</button>
      </div>
      <div class="rate" id="p-rate" hidden>
        <button class="r0" type="button" data-r="0">Білмедім<small>тағы көрсет</small></button>
        <button class="r1" type="button" data-r="1">Қиналдым<small>ертең</small></button>
        <button class="r2" type="button" data-r="2">Білдім<small>${dayWord(GAPS[Math.min(c.lvl, GAPS.length - 1)])}</small></button>
      </div>
      <p class="kbd">Бос орын — жауабын көру · 1, 2, 3 — баға</p>
    </div>`;
  $("#p-fig").replaceWith(stillFig(f.kind, f.cardLb || {}, f.cardStep));
  PR.shown = false;
  $("#p-show").addEventListener("click", showAnswer);
  for(const b of $$("#p-rate button")) b.addEventListener("click", () => onRate(+b.dataset.r));
}
function planHTML(deck){
  const rows = deck.slice().sort((a, b) => ST.cards[a.id].due - ST.cards[b.id].due).slice(0, 6)
    .map(f => `<li>${f.name} — ${mastered(f.id) ? "меңгерілді, " : ""}${dayWord(ST.cards[f.id].due - today())}</li>`).join("");
  return `<ul class="plan">${rows}</ul>`;
}
function showAnswer(){
  if(!PR || PR.shown || !PR.queue.length) return;
  PR.shown = true;
  const f = BY[PR.queue[0]];
  $("#p-rev").innerHTML = `<span class="big">${m(f.f)}</span>${f.f2 ? `<span class="alt">${m(f.f2)}</span>` : ""}<span class="why">${f.why}</span>`;
  $("#p-rate").hidden = false;
  $("#p-rate .r2").focus({preventScroll: true});
}
function onRate(r){
  if(!PR || !PR.shown) return;
  const id = PR.queue.shift(), first = !PR.failed.has(id);
  rate(id, r, first);
  if(r === 0){ PR.failed.add(id); PR.queue.push(id); }
  else PR.done++;
  paintSummary();
  renderPractice();
}

/* =====================================================================
   3) АРАЛАС ТЕСТ
   ===================================================================== */
const QZ = {active: false, items: [], i: 0, score: 0, answered: false, wrongIds: []};
const LETTERS = ["А", "Ә", "Б", "В"];
/* 10 сұрақ: формула 10-нан аз болса, кейбірі екі рет келеді (бірақ қатар емес) */
function quizIds(n = 10){
  let ids = shuffle(F.map(f => f.id));
  while(ids.length < n){
    const more = shuffle(F.map(f => f.id));
    if(more[0] === ids[ids.length - 1]) more.push(more.shift());
    ids = ids.concat(more);
  }
  return ids.slice(0, n);
}
function buildQuiz(){
  const ids = quizIds();
  return ids.map(id => {
    const f = BY[id];
    if(Math.random() < .4){
      /* қате нұсқалар: тақырыптың белгісі болса (S =, V =) алдына қосамыз, болмаса — нұсқа өзі толық формула */
      const sy = f.sym ?? T.sym, opts = shuffle([{h: f.qf || f.f, ok: true}, ...shuffle(f.wrongs).slice(0, 3).map(w => ({h: sy ? eq(sy, w) : w, ok: false}))]);
      return {id, type: "f", labels: Object.assign({}, f.qLabels || {}), step: f.cardStep,
        q: T.qPick, data: "", opts, work: f.qf || f.f, why: f.why};
    }
    const g = f.gen();
    const seen = new Set([keyAns(g.ans)]), wr = [];
    for(const w of g.wrong){ if(w.k > 0 && Number.isFinite(w.k) && !seen.has(keyAns(w))){ seen.add(keyAns(w)); wr.push(w); } }
    let bump = 1;
    while(wr.length < 3){ const w = {k: g.ans.k + bump * (bump % 2 ? 1 : -1) * Math.max(1, Math.round(g.ans.k / 6)), u: g.ans.u}; bump++; if(w.k > 0 && !seen.has(keyAns(w))){ seen.add(keyAns(w)); wr.push(w); } }
    const opts = shuffle([{h: fmtAns(g.ans), ok: true}, ...wr.slice(0, 3).map(w => ({h: fmtAns(w), ok: false}))]);
    return {id, type: "n", labels: g.labels, step: g.step, q: g.q || T.qFind, data: g.data, opts, work: g.work, why: f.why};
  });
}
function renderQuizStart(){
  const qs = qzStat(), best = qs.best || 0;
  $("#quiz").innerHTML = `<div class="card empty">
    <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg></div>
    <h2>Аралас тест · 10 сұрақ</h2>
    <p>Формулалар бір тақырыпқа топталмай, араласып келеді. Сонда қай формуланы қай кезде алу керегін үйренесің — ҰБТ-дағыдай.</p>
    <div class="row"><button class="btn" type="button" id="q-go">Бастау</button></div>
    ${qs.runs ? `<p style="margin-top:14px;font-size:14px">Ең жақсы нәтиже: ${best} / 10 · тапсырылды: ${qs.runs} рет</p>` : ""}
  </div>`;
  $("#q-go").addEventListener("click", startQuiz);
}
function toQuizTop(){ const y = $("#v-quiz").offsetTop - 130; if(Math.abs(scrollY - y) > 4) scrollTo({top: Math.max(0, y), behavior: "smooth"}); }
function startQuiz(){ QZ.active = true; QZ.items = buildQuiz(); QZ.i = 0; QZ.score = 0; QZ.wrongIds = []; renderQ(); toQuizTop(); }
function renderQ(){
  const it = QZ.items[QZ.i];
  QZ.answered = false;
  $("#quiz").innerHTML = `
    <div class="pmeta"><span>${QZ.i + 1} / ${QZ.items.length}</span><span>дұрыс: ${QZ.score}</span></div>
    <div class="bar"><i style="width:${(QZ.i / QZ.items.length * 100).toFixed(1)}%"></i></div>
    <div class="card qcard">
      <div id="q-fig"></div>
      <h2>${it.q}</h2>
      ${it.data ? `<p class="data">${m(it.data, "wrap")}</p>` : `<p class="data"></p>`}
      <div class="opts" role="group" aria-label="Жауаптар">
        ${it.opts.map((o, i) => `<button class="opt" type="button" data-i="${i}"><span class="ltr">${LETTERS[i]}</span>${m(o.h)}</button>`).join("")}
      </div>
      <div id="q-fb"></div>
    </div>`;
  $("#q-fig").replaceWith(stillFig(BY[it.id].kind, it.labels, it.step));
  for(const b of $$(".opt")) b.addEventListener("click", () => answerQ(+b.dataset.i));
}
function answerQ(i){
  if(QZ.answered) return;
  QZ.answered = true;
  const it = QZ.items[QZ.i], ok = it.opts[i].ok;
  $$(".opt").forEach((b, j) => { b.disabled = true; if(it.opts[j].ok) b.classList.add("ok"); else if(j === i) b.classList.add("bad"); });
  if(ok) QZ.score++;
  else if(!QZ.wrongIds.includes(it.id)) QZ.wrongIds.push(it.id);
  const last = QZ.i === QZ.items.length - 1;
  $("#q-fb").innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "Дұрыс" : "Қате"}</b>
    <div class="work">${m(it.work, "wrap")}</div><div class="why">${it.why}</div></div>
    <button class="btn block qnext" type="button" id="q-next">${last ? "Нәтиже" : "Келесі"}</button>`;
  $("#q-next").addEventListener("click", () => { if(last) finishQuiz(); else { QZ.i++; renderQ(); toQuizTop(); } });
  $("#q-next").focus({preventScroll: true});
  $("#q-next").scrollIntoView({block: "nearest", behavior: "smooth"});
}
function finishQuiz(){
  QZ.active = false;
  const qs = qzStat();
  qs.runs = (qs.runs || 0) + 1;
  qs.best = Math.max(qs.best || 0, QZ.score);
  /* қате кеткен формулалар бүгінгі қайталауға түседі */
  for(const id of QZ.wrongIds){ addCard(id); ST.cards[id].due = today(); }
  save(); PR = null; paintSummary();
  const n = QZ.items.length, C = 2 * Math.PI * 27;
  const msg = QZ.score === n ? "Керемет! Барлығы дұрыс." : QZ.score >= 7 ? "Жақсы нәтиже." : "Қате кеткен формулаларды бүгін қайталаймыз.";
  $("#quiz").innerHTML = `<div class="card res">
    <div class="ring"><svg viewBox="0 0 64 64"><circle class="tr" cx="32" cy="32" r="27"/><circle class="pr" cx="32" cy="32" r="27" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C - C * QZ.score / n).toFixed(1)}"/></svg><b>${QZ.score}/${n}</b></div>
    <h2>${msg}</h2>
    ${QZ.wrongIds.length ? `<p>Төмендегі формулалар «Жаттау» бөліміне бүгінге қосылды.</p><ul class="mist">${QZ.wrongIds.map(id => `<li><span>${BY[id].name}</span><button class="btn soft" type="button" data-id="${id}" style="padding:7px 14px;font-size:14px">Шығарылуы</button></li>`).join("")}</ul>` : ""}
    <div class="row" style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap">
      ${QZ.wrongIds.length ? `<button class="btn" type="button" id="r-pr">Қайталау</button>` : ""}
      <button class="btn ${QZ.wrongIds.length ? "plain" : ""}" type="button" id="r-again">Тағы тест</button>
    </div>
  </div>`;
  for(const b of $$(".mist .btn")) b.addEventListener("click", () => openSheet(b.dataset.id));
  const rp = $("#r-pr"); if(rp) rp.addEventListener("click", () => setView("practice"));
  $("#r-again").addEventListener("click", startQuiz);
}

/* =====================================================================
   ПЕРНЕТАҚТА, НАВИГАЦИЯ, БАСТАУ
   ===================================================================== */
addEventListener("keydown", e => {
  if(e.target.closest && e.target.closest("input,textarea")) return;
  if(!$("#sheet").hidden){
    if(e.key === "Escape"){ closeSheet(); return; }
    if(e.key === "ArrowRight" && SH.id){ const f = BY[SH.id]; if(SH.step < f.steps.length){ SH.step++; paintStep(); } return; }
    if(e.key === "ArrowLeft" && SH.id){ if(SH.step > 1){ SH.step--; paintStep(); } return; }
    if(e.key === "Tab"){
      const fs = $$("#sheet button:not([disabled]):not([hidden])").filter(b => b.offsetParent !== null);
      if(!fs.length) return;
      if(e.shiftKey && document.activeElement === fs[0]){ e.preventDefault(); fs[fs.length - 1].focus(); }
      else if(!e.shiftKey && document.activeElement === fs[fs.length - 1]){ e.preventDefault(); fs[0].focus(); }
    }
    return;
  }
  if(VIEW === "practice" && PR && PR.queue.length){
    if((e.key === " " || e.key === "Enter") && !PR.shown && !e.target.closest("button")){ e.preventDefault(); showAnswer(); }
    else if(PR.shown && ["1", "2", "3"].includes(e.key)) onRate(+e.key - 1);
  }
});
(function(){
  const nav = $("#nav"), big = $("#bigtitle");
  if("IntersectionObserver" in window){
    new IntersectionObserver(([en]) => nav.classList.toggle("scrolled", !en.isIntersecting), {rootMargin: "-52px 0px 0px 0px"}).observe(big);
  }
})();
/* #f=trap — формуланы ашу, #t=vol — тақырыпты ашу */
function fromHash(){
  const mf = /^#f=([a-z]+)$/.exec(location.hash);
  if(mf && BY[mf[1]]){
    if(TOPIC_OF[mf[1]] !== T) setTopic(TOPIC_OF[mf[1]].id);
    openSheet(mf[1], true);
    return;
  }
  const mt = /^#t=([a-z]+)$/.exec(location.hash);
  if(mt && mt[1] !== T.id && TOPICS.some(t => t.id === mt[1])) setTopic(mt[1]);
}
addEventListener("hashchange", fromHash);
(function init(){
  let vw = "tree", tp = "area";
  try{ const s = sessionStorage.getItem("f40-view"); if(s === "practice" || s === "quiz") vw = s; }catch(e){}
  try{ const s = localStorage.getItem("f40-topic"); if(s) tp = s; }catch(e){}
  const mt = /^#t=([a-z]+)$/.exec(location.hash), mf = /^#f=([a-z]+)$/.exec(location.hash);
  if(mt) tp = mt[1];
  if(mf && TOPIC_OF[mf[1]]) tp = TOPIC_OF[mf[1]].id;
  VIEW = vw;
  setTopic(tp, true);
  setView(vw);
  scrollTo(0, 0);
  fromHash();
})();
