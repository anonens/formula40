"use strict";
/* =====================================================================
   FORMULA40 · app.js — прогресс, ағаш, жаттау, тест, навигация
   ===================================================================== */
const BY = Object.fromEntries(TOPICS.flatMap(t => t.F.map(f => [f.id, f])));
const TOPIC_OF = Object.fromEntries(TOPICS.flatMap(t => t.F.map(f => [f.id, t])));
const ABL = Object.assign({}, ...TOPICS.map(t => t.ABL || {}));
let T = TOPICS[0], F = T.F, LVL = T.LVL;
const kids = id => TOPIC_OF[id].F.filter(f => f.parent === id);

/* =====================================================================
   ПРОГРЕСС (аралықпен еске түсіру)
   lvl: 0 → 1 күн, 1 → 3, 2 → 7, 3+ → 21. Үш түрлі күні бірден дұрыс — меңгерілді.
   ===================================================================== */
const GAPS = [1, 3, 7, 21];
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
/* прогресс осы браузерде сақталады (оқушы аккаунты жоқ) */
const KEY = "f40-progress-v1";
/* ST: cards — жаттаудағы формулалар; qz — тест нәтижелері ("area", аралас тест — "area-mix");
   pre — алдын ала сынақ (1 — тапты, 0 — қателесті, −1 — өткізіп жіберді); ak — Ақ парақтың соңғы нәтижесі */
let ST = {v: 1, cards: {}, qz: {}, pre: {}, ak: {}, streak: null, mistakes: {}, mission: null, sound: true};
try{ const raw = localStorage.getItem(KEY); if(raw){ const o = JSON.parse(raw); if(o && o.cards) ST = Object.assign(ST, o); } }catch(e){}
/* ескі сақталымда жаңа өрістер жоқ — бос нысанмен толтырамыз (форматы сол күйі, v: 1) */
for(const k of ["cards", "qz", "pre", "ak", "mistakes"]) if(!ST[k] || typeof ST[k] !== "object") ST[k] = {};
if(typeof ST.sound !== "boolean") ST.sound = true;
{
  const ms = ST.mission && typeof ST.mission === "object" ? ST.mission : {};
  ST.mission = {d: Number.isFinite(ms.d) ? ms.d : -1, open: Number.isFinite(ms.open) ? ms.open : 0, cards: Number.isFinite(ms.cards) ? ms.cards : 0, quiz: Number.isFinite(ms.quiz) ? ms.quiz : 0};
}
/* «От» (streak) — кейін қосылған өріс: ескі сақталымда жоқ, бұзылған мәндерін де бастапқы күйге келтіреміз */
{
  const s = ST.streak && typeof ST.streak === "object" ? ST.streak : {}, num = (x, d) => Number.isFinite(x) ? x : d, arr = x => Array.isArray(x) ? x.filter(Number.isFinite) : [];
  ST.streak = {n: num(s.n, 0), last: num(s.last, -1), best: num(s.best, 0), fz: num(s.fz, 0), days: arr(s.days), fzd: arr(s.fzd), d: num(s.d, -1), c: num(s.c, 0), q: num(s.q, 0)};
}
/* бұрынғы нұсқада тест нәтижесі бір ғана еді (аудан) */
if(ST.quiz){ if(!ST.qz.area && (ST.quiz.runs || ST.quiz.best)) ST.qz.area = ST.quiz; delete ST.quiz; }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(ST)); }catch(e){} }
const inDeck = id => !!ST.cards[id];
const mastered = id => { const c = ST.cards[id]; return !!c && new Set(c.days || []).size >= 3; };
function addCard(id){
  if(ST.cards[id]) return false;
  ST.cards[id] = {lvl: 0, due: today(), days: [], added: Date.now()};
  PR = null;
  save(); return true;
}
const isDue = id => !!ST.cards[id] && !!BY[id] && ST.cards[id].due <= today();
const byDue = (a, b) => ST.cards[a].due - ST.cards[b].due || ST.cards[a].lvl - ST.cards[b].lvl;
const dueList = () => F.filter(f => isDue(f.id)).sort((a, b) => byDue(a.id, b.id));
/* басқа тақырыптардың бүгін қайталанатын формулалары (аралас қайталау үшін) */
const dueOther = () => Object.keys(ST.cards).filter(id => isDue(id) && TOPIC_OF[id] !== T).sort(byDue);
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
   «ОТ» — күн сайынғы серия (streak).
   ST.streak = {n, last, best, fz, days, fzd, d, c, q}:
     n — қатарынан белсенді күндер саны, last — соңғы белсенді күн (today() нөмірі), best — ең ұзын серия;
     fz — мұздату (бір өткізілген күнді кешіреді): 7 күн сайын +1, ең көбі 2; days — белсенді күндер, fzd — мұздатылған күндер;
     d, c, q — бүгінгі есеп: d күні қайталанған карталар (c) мен тест сұрақтары (q).
   Күн «белсенді»: кемі 1 карта қайталау, не тестте 5 сұрақ, не Ақ парақ. Жылдамдыққа қысым жоқ (low-stakes).
   ===================================================================== */
const STK_Q = 5, STK_FZ = 2;
function stkDay(){ const s = ST.streak, t = today(); if(s.d !== t){ s.d = t; s.c = 0; s.q = 0; } return s; }
const stkDone = () => ST.streak.last === today();
/* қазір көрсетілетін серия: бүгін не кеше белсенді болса — сақталады; бір күн өткізілсе, мұздату бар болса — сақталады */
function stkCur(){ const s = ST.streak, t = today(); return s.last >= t - 1 || (s.last === t - 2 && s.fz > 0) ? s.n : 0; }
function missionDay(){
  const m = ST.mission, t = today();
  if(m.d !== t){ m.d = t; m.open = 0; m.cards = 0; m.quiz = 0; }
  return m;
}
function missionStats(){
  const m = missionDay();
  const tasks = [
    {label: "1 формула ашып, шығарылуын көр", cur: Math.min(1, m.open), goal: 1},
    {label: "3 карта немесе формула құрастыр", cur: Math.min(3, m.cards), goal: 3},
    {label: "5 тест сұрағына жауап бер", cur: Math.min(5, m.quiz), goal: 5}
  ];
  return {tasks, done: tasks.filter(x => x.cur >= x.goal).length};
}
const vaultIds = () => Object.keys(ST.mistakes).filter(id => !!BY[id]);
function recordMistake(id){
  if(!BY[id]) return;
  const prev = ST.mistakes[id];
  ST.mistakes[id] = {hits: 0, misses: (prev && prev.misses ? prev.misses : 0) + 1, last: today()};
}
function recordVaultHit(id){
  const v = ST.mistakes[id];
  if(!v) return null;
  v.hits = (v.hits || 0) + 1;
  if(v.hits >= 2){ delete ST.mistakes[id]; return "cleared"; }
  return "progress";
}
function activity(kind){
  const s = stkDay(), ms = missionDay();
  if(kind === "open") ms.open++;
  else if(kind === "card"){ s.c++; ms.cards++; }
  else if(kind === "quiz"){ s.q++; ms.quiz++; }
  else if(kind === "ak"){ ms.cards++; }
  if(!stkDone() && (kind === "ak" || s.c >= 1 || s.q >= STK_Q)) closeDay();
  save(); paintStreak(); paintSummary();
}
/* бүгінгі от жанды */
function closeDay(){
  const s = ST.streak, t = today();
  let froze = false;
  if(s.last === t - 1) s.n++;
  else if(s.last === t - 2 && s.fz > 0){ s.fz--; s.n++; s.fzd.push(t - 1); froze = true; }
  else s.n = 1;
  s.last = t; s.best = Math.max(s.best, s.n);
  const gift = s.n % 7 === 0 && s.fz < STK_FZ;
  if(gift) s.fz++;
  s.days = s.days.concat(t).filter(d => d > t - 28); s.fzd = s.fzd.filter(d => d > t - 28);
  coach("happy");
  toast(froze ? `Кеше өткізіп алдың — мұздату сақтап қалды. Серия: ${s.n} күн` : gift ? `${s.n} күн қатарынан! +1 мұздату` : s.n === 1 ? "От жанды! Ертең де келсең, серия басталады" : `От жанды · ${s.n} күн қатарынан`);
  const b = $("#stk"); if(b){ b.classList.remove("pop"); b.getBoundingClientRect(); b.classList.add("pop"); }
}
const ICON_FLAME = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.6 2.2c.3 2.6 1.9 4.3 3.4 6 1.5 1.7 2.9 3.4 2.9 6.2a6.9 6.9 0 0 1-13.8 0c0-2.6 1.2-4.6 3-6.1.1 1.6.8 2.9 2 3.6-.2-3.5.6-6.6 2.5-9.7z"/></svg>`;
const ICON_SNOW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>`;
const WDAYS = ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"];
/* today() — 1970-01-01-ден (бейсенбі) бергі күн: дүйсенбі — 0 */
const wday = d => ((d + 3) % 7 + 7) % 7;
function paintStreak(){
  const b = $("#stk"); if(!b) return;
  const n = stkCur(), on = stkDone();
  b.classList.toggle("on", on);
  $("b", b).textContent = n;
  b.setAttribute("aria-label", `Күн сайынғы от: ${n} күн қатарынан. ${on ? "Бүгін жанды." : "Бүгін әлі жанбады."}`);
  if(!$("#stkpop").hidden) paintStkPop();
}
function paintStkPop(){
  const s = stkDay(), t = today(), n = stkCur(), on = stkDone(), w0 = t - wday(t), days = new Set(s.days), fzd = new Set(s.fzd);
  const week = WDAYS.map((w, i) => {
    const d = w0 + i, c = days.has(d) ? "y" : fzd.has(d) ? "f" : d > t ? "x" : d === t ? "t" : "";
    const lbl = c === "y" ? "оқыдың" : c === "f" ? "мұздатылды" : c === "x" ? "алда" : d === t ? "бүгін, әлі жанбады" : "өткізілді";
    return `<li class="${c}${d === t ? " now" : ""}"><small>${w}</small><i title="${lbl}">${c === "y" ? ICON_FLAME : c === "f" ? ICON_SNOW : ""}</i><span class="sr">${w}: ${lbl}</span></li>`;
  }).join("");
  const goal = on ? "Бүгінгі от жанды. Ертең тағы кездесейік!"
    : `От жағу үшін бүгін бір карта қайтала немесе тестте ${STK_Q} сұраққа жауап бер${s.q ? ` (қазір ${s.q} / ${STK_Q})` : ""}. Ақ парақ та есептеледі.`;
  const ms = missionStats();
  const totalAll = Object.keys(BY).length, masteredAll = Object.keys(BY).filter(mastered).length;
  $("#stkpop").innerHTML = `<div class="sth"><span class="fl${on ? " on" : ""}" aria-hidden="true">${ICON_FLAME}</span>
      <div><h2 id="stk-h">${n ? `${n} күн қатарынан` : "От әлі жанбады"}</h2><span>${s.best ? `Ең ұзын серия: ${s.best} күн` : "Күн сайын аздап оқысаң, от жанып тұрады"}</span></div></div>
    <ul class="week" aria-label="Осы апта">${week}</ul>
    <div class="mission">
      <h3><span>Бүгінгі миссия</span><small>${ms.done} / 3</small></h3>
      <ul>${ms.tasks.map(t => `<li class="${t.cur >= t.goal ? "on" : ""}"><i>${t.cur >= t.goal ? "✓" : ""}</i><span>${t.label}</span><small>${t.cur}/${t.goal}</small></li>`).join("")}</ul>
      <div class="overall-bar"><span>Жалпы ҰБТ дайындығы</span><b>${masteredAll} / ${totalAll} формула</b></div>
    </div>
    <p>${goal}</p>
    <p class="fz"><span class="fzi" aria-hidden="true">${ICON_SNOW}</span><span>Мұздату: <b>${s.fz}</b> / ${STK_FZ}. Бір күн өткізіп алсаң, серия үзілмейді. 7 күн қатарынан оқысаң, тағы біреу беріледі.</span></p>`;
}
function toggleStk(open){
  const pop = $("#stkpop"), b = $("#stk");
  open = open ?? pop.hidden;
  if(open) paintStkPop();
  pop.hidden = !open;
  b.setAttribute("aria-expanded", String(open));
}
$("#stk").addEventListener("click", e => { e.stopPropagation(); toggleStk(); });
document.addEventListener("click", e => { if(!$("#stkpop").hidden && !e.target.closest("#stkpop")) toggleStk(false); });

/* =====================================================================
   ЖАЛПЫ: хабар, қорытынды, бөлімдер
   ===================================================================== */
let toastT = 0;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2200);
}
/* маскот (js/mascot.js): жауапқа қарай көңіл күйі — happy, think, surprise. Файл жоқ болса, ештеңе істемейді. */
const coach = mood => { try{ if(window.f40Mascot) window.f40Mascot.react(mood); }catch(e){} };
/* карта ішіндегі кейіпкер: el ішіне салады, бірден mood көңіл күйін көрсетеді */
const mascotIn = (el, mood) => { try{ if(el && window.f40Mascot) window.f40Mascot.mount(el, {mood}); }catch(e){} };
/* формуланы таңдау: дұрысы + үш қате нұсқа. Тақырыптың белгісі болса (S =, V =), қате нұсқаның алдына қосамыз. */
function fOpts(f){
  const sy = f.sym ?? TOPIC_OF[f.id].sym;
  return shuffle([{h: f.qf || f.f, ok: true}, ...shuffle(f.wrongs).slice(0, 3).map(w => ({h: sy ? eq(sy, w) : w, ok: false}))]);
}
const LETTERS = ["А", "Ә", "Б", "В"];
const optsHTML = (opts, label) => `<div class="opts" role="group" aria-label="${label}">
  ${opts.map((o, i) => `<button class="opt" type="button" data-i="${i}"><span class="ltr">${LETTERS[i]}</span>${m(o.h)}</button>`).join("")}</div>`;
/* жауапты белгілеу: дұрысы — жасыл, таңдалған қате — қызыл */
function markOpts(box, opts, i){
  $$(".opt", box).forEach((b, j) => { b.disabled = true; if(opts[j].ok) b.classList.add("ok"); else if(j === i) b.classList.add("bad"); });
}
/* формула (.m) берілген енге (px) сыймаса, әрпін кішірейтеміз (ең кемі min есе) — телефонда шетінен шықпасын */
function fitTo(el, avail, min = .6){
  if(!el || !(avail > 0)) return;
  el.style.fontSize = "";
  const k = avail / Math.max(1, el.offsetWidth);
  if(k < 1) el.style.fontSize = (Math.max(min, k * .97) * parseFloat(getComputedStyle(el).fontSize)).toFixed(1) + "px";
}
/* жауап нұсқалары: батырманың ішкі ені − әріп белгісі (26 px) − аралық (12 px) */
function fitOpts(root){
  for(const b of $$(".opt", root)){ const cs = getComputedStyle(b); fitTo($(".m", b), b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 38); }
}
const topicTag = id => TOPIC_OF[id] !== T ? `<span class="ttag">${TOPIC_OF[id].name}</span>` : "";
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
  PR = null; BD = null; QZ.active = false; stopQzTimer(); stopAk();
  $("#eyebrow").textContent = T.eyebrow;
  $(".navtitle").textContent = T.name;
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
  const b = $("#sumbtn"), oth = dueOther().length;
  if(due){ $("#sumsub").textContent = `Бүгін қайталау: ${due} формула${oth ? ` · басқа тақырыптардан тағы ${oth}` : ""} · жаттауда ${deck}`; b.textContent = "Қайталау"; b.dataset.go = "practice"; }
  else if(oth){ $("#sumsub").textContent = `Бұл тақырыпқа бүгін қайталау жоқ. Басқа тақырыптарда ${oth} формула күтіп тұр.`; b.textContent = "Қайталау"; b.dataset.go = "other"; }
  else if(!deck){ $("#sumsub").textContent = "Формуланы ашып, шығарылуын соңына дейін көр — жаттауға қосылады."; b.textContent = "Бастау"; b.dataset.go = "open"; }
  else {
    const next = Math.min(...F.filter(f => inDeck(f.id)).map(f => ST.cards[f.id].due)) - today();
    $("#sumsub").textContent = `Бүгінге бітті. Келесі қайталау — ${dayWord(next)}. Жаттауда ${deck} формула.`;
    b.textContent = "Тест"; b.dataset.go = "quiz";
  }
  const sm = $("#summission");
  if(sm){
    const ms = missionStats(), totalAll = Object.keys(BY).length, masteredAll = Object.keys(BY).filter(mastered).length, vk = vaultIds().length;
    sm.innerHTML = `<span class="mpill${ms.done === 3 ? " done" : ""}">Миссия: ${ms.done}/3</span>` +
      `<span class="mpill">Барлығы: ${masteredAll}/${totalAll}</span>` +
      (vk ? `<button type="button" class="mpill warn" id="sm-vault" style="border:0">Қателер: ${vk}</button>` : "");
    const sv = $("#sm-vault", sm);
    if(sv) sv.addEventListener("click", () => { setView("quiz"); startQuiz("mistakes"); });
  }
}
$("#sumbtn").addEventListener("click", e => {
  const go = e.currentTarget.dataset.go;
  if(go === "open"){ const first = F.find(f => !inDeck(f.id)) || F[0]; openSheet(first.id); }
  else if(go === "other"){ PMODE = "cards"; startPractice(true); setView("practice"); }
  else { if(go === "practice") PMODE = "cards"; setView(go); }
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
addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(() => { if(VIEW === "tree"){ fitTree(); drawLinks(); } if(SH.id) fitSheet(); if(VIEW === "quiz") fitOpts($("#quiz")); }, 80); });
if(document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if(VIEW === "tree"){ fitTree(); drawLinks(); } });

/* =====================================================================
   ФОРМУЛА ПАРАҒЫ (шығарылуы, мысал, байланыс)
   ===================================================================== */
let SH = {id: null, step: 1, last: null, why: {}};
let SH_T = 0;   /* парақты жасыратын таймер (closeSheet) */
function openSheet(id, fromHash){
  const f = BY[id]; if(!f) return;
  SH = {id, step: 1, last: SH.id ? SH.last : document.activeElement, why: {}};
  const sheet = $("#sheet"), scrim = $("#scrim");
  const kidsHTML = kids(id).map(k => `<button class="chip" type="button" data-id="${k.id}">${k.name}</button>`).join("");
  /* алдын ала сынақ: формуланы әлі көрмеген оқушы алдымен болжайды (pretesting effect) */
  const pre = !inDeck(id) && !(id in ST.pre), popts = pre ? fOpts(f) : null;
  sheet.innerHTML = `
    <div class="grab" aria-hidden="true"></div>
    <div class="shead">
      <div class="t"><p class="eyebrow">${f.parent ? ABL[f.parent] + " шығады" : "Түбір формула"}</p><h2 id="sh-title">${f.name}${f.sub ? ` <span style="color:var(--muted);font-weight:500;font-size:.7em">· ${f.sub}</span>` : ""}</h2></div>
      <button class="iconbtn" type="button" id="sh-x" aria-label="Жабу"><svg viewBox="0 0 12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg></button>
    </div>
    ${pre ? `<section class="card pre" id="sh-pre" aria-labelledby="pre-h">
      <h3 id="pre-h"><span class="pq" aria-hidden="true">?</span>Алдымен болжап көр</h3>
      <p>Шығарылуын көрмес бұрын формуласын таңдап көр. Қателессең де пайдалы: ми жауапты іздеп, кейін жақсы есте сақтайды.</p>
      ${optsHTML(popts, "Болжам")}
      <button class="linkbtn" type="button" id="pre-skip">Білмеймін — бірден көрсет</button>
    </section>` : ""}
    <div class="fbig" id="sh-f"${pre ? " hidden" : ""}>${m(f.f)}${f.f2 ? `<span class="alt">${m(f.f2, "wrap")}</span>` : ""}</div>
    <section class="card derive" aria-label="Шығарылуы">
      <div id="sh-fig">${figSVG(f.kind, {})}</div>
      <p class="stxt" id="sh-txt" aria-live="polite"></p>
      <div class="mline" id="sh-m"></div>
      <div class="stepper">
        <button class="btn plain" type="button" id="sh-prev" aria-label="Алдыңғы қадам">‹</button>
        <div class="dots" id="sh-dots" aria-hidden="true">${f.steps.map(() => "<i></i>").join("")}</div>
        <button class="btn" type="button" id="sh-next">Келесі</button>
      </div>
      <div class="whyq" id="sh-why" hidden></div>
    </section>
    ${f.play ? `<section class="ssec"><h3>Өзің байқап көр</h3><div class="card play" id="sh-play"></div></section>` : ""}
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
  clearTimeout(SH_T); sheet.hidden = false; scrim.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { sheet.classList.add("on"); scrim.classList.add("on"); }));
  document.body.style.overflow = "hidden";
  sheet.scrollTop = 0;
  activity("open");
  paintStep(true);
  fitSheet();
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
  if(pre){
    for(const b of $$("#sh-pre .opt")) b.addEventListener("click", () => answerPre(id, popts, +b.dataset.i));
    $("#pre-skip").addEventListener("click", () => answerPre(id, popts, -1));
  }
  if(f.play) mountPlay($("#sh-play"), f.play);
  if(!fromHash) history.replaceState(null, "", "#f=" + id);
  setTimeout(() => sheet.focus({preventScroll: true}), 60);
}
/* алдын ала сынақтың жауабы: белгілеп, сосын формуланың өзін көрсетеміз */
function answerPre(id, opts, i){
  if(SH.id !== id || id in ST.pre) return;
  const box = $("#sh-pre"), ok = i >= 0 && opts[i].ok;
  ST.pre[id] = i < 0 ? -1 : ok ? 1 : 0;
  save();
  if(i >= 0){ markOpts(box, opts, i); coach(ok ? "happy" : "think"); }
  const note = i < 0 ? "" : ok ? "Дұрыс болжадың! Енді неге солай екенін көрейік." : "Болжам қате болды — бұл қалыпты. Дұрысы жасылмен белгіленді; шығарылуын көрсең, есте қалады.";
  $("#pre-skip").hidden = true;
  if(note) box.insertAdjacentHTML("beforeend", `<p class="prefb ${ok ? "ok" : "bad"}" role="status">${note}</p>`);
  const show = () => {
    if(SH.id !== id) return;
    const fb = $("#sh-f");
    box.classList.add("gone");
    setTimeout(() => { if(SH.id !== id) return; box.remove(); fb.hidden = false; fb.classList.add("pop"); fitSheet(); }, i < 0 ? 0 : 260);
  };
  if(i < 0) show(); else setTimeout(show, ok ? 1500 : 2600);
}
/* парақтағы үлкен формула мен болжам нұсқалары телефонда сыйсын */
function fitSheet(){
  const fb = $("#sh-f");
  if(fb && !fb.hidden){ const w = fb.clientWidth - 32; for(const x of $$(":scope > .m, .alt > .m", fb)) fitTo(x, w); }
  if($("#sh-pre")) fitOpts($("#sh-pre"));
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
  paintWhy();
  if(last && addCard(SH.id)){ toast("Шығарылуын көрдің — жаттауға қосылды"); paintAdd(); paintSummary(); if(VIEW === "tree") renderTree(); }
}
/* «Неге?»: қадам қай ережеге сүйенеді — үш нұсқадан таңдау (өзіне түсіндіру). Міндетті емес: «Келесі» әрдайым жұмыс істейді.
   Қате нұсқалар — осы тақырыптың басқа қадамдарындағы ережелер, сондықтан бәрі де таныс көрінеді. */
function whyKeys(th){
  const own = TOPIC_OF[SH.id].F.flatMap(f => f.steps.map(s => s.th));
  const ok = k => k && k !== th && WHY[k] && WHY[k] !== WHY[th];
  let others = shuffle([...new Set(own.filter(ok))]).slice(0, 2);
  if(others.length < 2) others = others.concat(shuffle(Object.keys(WHY).filter(k => ok(k) && !others.includes(k))).slice(0, 2 - others.length));
  return shuffle([th, ...others]);
}
function paintWhy(){
  const box = $("#sh-why"), s = BY[SH.id].steps[SH.step - 1];
  if(!box) return;
  if(!s.th || !WHY[s.th]){ box.hidden = true; box.innerHTML = ""; return; }
  const st = SH.why[SH.step] || (SH.why[SH.step] = {keys: whyKeys(s.th), pick: null});
  const done = st.pick != null, ok = st.pick === s.th;
  box.hidden = false;
  box.innerHTML = `<p class="wq"><b>Неге?</b> ${done ? (ok ? `<span class="wr ok">Дұрыс — дәл осы ереже.</span>` : `<span class="wr bad">Бұл жерде басқа ереже — жасылмен белгіленді.</span>`) : "Бұл қадам қай ережеге сүйенеді?"}</p>
    <div class="wopts">${st.keys.map(k => `<button type="button" class="wopt${done ? (k === s.th ? " ok" : k === st.pick ? " bad" : "") : ""}" data-k="${k}"${done ? " disabled" : ""}>${WHY[k]}</button>`).join("")}</div>`;
  if(!done) for(const b of $$(".wopt", box)) b.addEventListener("click", () => {
    st.pick = b.dataset.k;
    coach(st.pick === s.th ? "happy" : "think");
    paintWhy();
    $("#sh-next").focus({preventScroll: true});
  });
}

/* «Өзің байқап көр»: нүктені сүйреп немесе сырғытпаны жылжытып, формуланың кез келген жағдайда орындалатынын көру.
   play = {hint, p, sl: [{k, min, max, step, lab}], drag: [{at: p → [x, y], set: (p, x, y)}], draw: p → svg, out: p → html} */
const isDeg = lab => /^[α-ω]/.test(lab);
function mountPlay(box, pl){
  const p = JSON.parse(JSON.stringify(pl.p)), drags = pl.drag || [], sls = pl.sl || [];
  box.innerHTML = `<p class="phint">${pl.hint}</p>
    <svg class="fig pfig" viewBox="0 0 300 200" focusable="false"><g class="pd"></g>
      <g class="hdls">${drags.map((d, i) => `<g class="hdl" data-i="${i}" tabindex="0" role="button" aria-label="${drags.length > 1 ? i + 1 + "-нүкте" : "Нүкте"}: сүйре немесе бағыттауыш пернелермен жылжыт"><circle class="hh" r="22"/><circle class="hr" r="12"/><circle class="hc" r="6.5"/></g>`).join("")}</g></svg>
    ${sls.length ? `<div class="sls">${sls.map((s, i) => `<label class="sl"><span class="sll">${m(v(s.lab))} = <b data-i="${i}"></b></span><input type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${p[s.k]}" data-i="${i}"></label>`).join("")}</div>` : ""}
    <div class="pout" aria-live="polite"></div>`;
  const svg = $("svg", box), g = $(".pd", svg), out = $(".pout", box), H = $$(".hdl", svg);
  let raf = 0, act = null;
  const paint = () => {
    raf = 0;
    g.innerHTML = pl.draw(p);
    H.forEach((h, i) => { const [x, y] = drags[i].at(p); h.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); });
    sls.forEach((s, i) => {
      const inp = $(`input[data-i="${i}"]`, box);
      if(+inp.value !== p[s.k]) inp.value = p[s.k];
      $(`b[data-i="${i}"]`, box).textContent = fnum(p[s.k]).replace("-", "−") + (isDeg(s.lab) ? "°" : "");
    });
    out.innerHTML = m(pl.out(p), "wrap");
  };
  const req = () => { if(!raf) raf = requestAnimationFrame(paint); };
  paint();
  /* экрандағы нүкте → суреттің координаталары (viewBox 300×200) */
  const toSvg = e => { const k = svg.getScreenCTM(); if(!k) return [0, 0]; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(k.inverse()); return [q.x, q.y]; };
  const move = e => { const [x, y] = toSvg(e); drags[act.i].set(p, x + act.dx, y + act.dy); req(); };
  svg.addEventListener("pointerdown", e => {
    if(!drags.length || e.button > 0) return;
    let h = e.target.closest(".hdl"), dx = 0, dy = 0;
    const [x, y] = toSvg(e);
    if(h){ const a = drags[+h.dataset.i].at(p); dx = a[0] - x; dy = a[1] - y; }
    else {
      /* тышқанмен суреттің кез келген жерін басса — ең жақын нүкте сол жерге көшеді (саусақпен бет айналады) */
      if(e.pointerType !== "mouse") return;
      let bi = 0, bd = Infinity;
      drags.forEach((d, i) => { const a = d.at(p), dd = Math.hypot(a[0] - x, a[1] - y); if(dd < bd){ bd = dd; bi = i; } });
      h = H[bi];
    }
    act = {i: +h.dataset.i, id: e.pointerId, dx, dy};
    try{ svg.setPointerCapture(e.pointerId); }catch(er){}
    h.classList.add("on"); box.classList.add("touched");
    e.preventDefault();
    move(e);
  });
  svg.addEventListener("pointermove", e => { if(act && e.pointerId === act.id) move(e); });
  const end = e => { if(!act || e.pointerId !== act.id) return; H[act.i].classList.remove("on"); act = null; };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);
  /* пернетақта: нүкте бағыттауыш пернелермен жылжиды (торға тартылатын нүкте үшін қадамды үлкейтеміз) */
  svg.addEventListener("keydown", e => {
    const h = e.target.closest(".hdl"), dir = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key];
    if(!h || !dir) return;
    e.preventDefault(); e.stopPropagation();
    const d = drags[+h.dataset.i], [x, y] = d.at(p), was = JSON.stringify(p);
    for(const st of [4, 8, 14, 22, 34, 50]){
      const q = JSON.parse(was);
      d.set(q, x + dir[0] * st, y + dir[1] * st);
      if(JSON.stringify(q) !== was){ Object.assign(p, q); break; }
    }
    box.classList.add("touched");
    req();
  });
  for(const inp of $$("input[type=range]", box)) inp.addEventListener("input", () => { p[sls[+inp.dataset.i].k] = +inp.value; box.classList.add("touched"); req(); });
}
function closeSheet(){
  const sheet = $("#sheet"), scrim = $("#scrim");
  if(sheet.hidden) return;
  sheet.classList.remove("on"); scrim.classList.remove("on");
  document.body.style.overflow = "";
  /* жабылу анимациясынан кейін жасырамыз; осы кезде жаңа парақ ашылса — openSheet таймерді тоқтатады */
  clearTimeout(SH_T); SH_T = setTimeout(() => { sheet.hidden = true; scrim.hidden = true; sheet.style.transform = ""; }, 420);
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
let PR = null; /* {queue:[id], done, total, shown, failed:Set, other} */
let PMODE = "cards"; /* "cards" — карталар (аралықпен қайталау), "blank" — Ақ парақ */
/* екінші тізімді біріншінің арасына біркелкі таратамыз: а а б а а б … */
function interleave(a, b){
  const out = [], n = a.length, k = b.length; let j = 0;
  for(let i = 0; i < n; i++){ out.push(a[i]); while(j < k && (j + 1) * n / (k + 1) <= i + 1) out.push(b[j++]); }
  return out.concat(b.slice(j));
}
/* бүгінгі кезек: осы тақырыптың формулалары + басқа тақырыптардан шамамен 30% (аралас қайталау — ескі тақырып ұмытылмайды).
   onlyOther — тек басқа тақырыптардың бүгінгі формулалары */
function startPractice(onlyOther){
  const cur = dueList().map(f => f.id), oth = dueOther();
  const q = onlyOther ? oth : interleave(cur, cur.length ? oth.slice(0, Math.max(1, Math.round(cur.length * 3 / 7))) : []);
  PR = {queue: q, done: 0, total: q.length, shown: false, failed: new Set(), other: !!onlyOther};
}
const modeRow = () => `<div class="pmode" role="group" aria-label="Жаттау түрі">
  <button type="button" data-m="cards" aria-pressed="${PMODE === "cards"}">Карталар</button>
  <button type="button" data-m="build" aria-pressed="${PMODE === "build"}">Құрастыр</button>
  <button type="button" data-m="blank" aria-pressed="${PMODE === "blank"}">Ақ парақ · 3 мин</button></div>`;
function bindMode(box){
  for(const b of $$(".pmode button", box)) b.addEventListener("click", () => { if(PMODE !== b.dataset.m){ PMODE = b.dataset.m; renderPractice(); } });
}
/* басқа тақырыптарда бүгін қайталайтын формулалар бар болса — хабар мен батырма */
function otherHTML(){
  const ids = dueOther();
  if(!ids.length) return "";
  const by = new Map();
  for(const id of ids){ const t = TOPIC_OF[id].name; by.set(t, (by.get(t) || 0) + 1); }
  return `<div class="other"><p>Басқа тақырыптарда бүгін қайталау бар: ${[...by].map(([t, n]) => `${t} — ${n}`).join(", ")}.</p>
    <button class="btn soft" type="button" id="p-other">Соларды қайталау</button></div>`;
}
function bindOther(box){ const b = $("#p-other", box); if(b) b.addEventListener("click", () => { startPractice(true); renderPractice(); }); }
let BD = null; /* Формула құрастыру күйі: {queue, idx, picked, puzzle, checked, ok} */
function renderBuild(box){
  if(!BD || BD.topic !== T.id){
    const pool = dueList().length ? dueList().map(f => f.id) : F.map(f => f.id);
    BD = {topic: T.id, queue: shuffle(pool), idx: 0, picked: [], puzzle: null, checked: false, ok: false};
  }
  if(BD.idx >= BD.queue.length){
    box.innerHTML = `${modeRow()}<div class="card res"><div class="res-m" aria-hidden="true"></div>
      <h2>Барлық формула құрастырылды!</h2>
      <p>«${T.name}» тақырыбы бойынша ${BD.queue.length} формуланы бөлшектерден жинап шықтың.</p>
      <div class="row" style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap">
        <button class="btn" type="button" id="bd-again">Тағы құрастыру</button>
        <button class="btn plain" type="button" id="bd-quiz">Тестке өту</button>
      </div></div>`;
    bindMode(box);
    mascotIn($(".res-m", box), "happy");
    if(window.f40SFX) window.f40SFX.win();
    $("#bd-again").addEventListener("click", () => { BD = null; renderPractice(); });
    $("#bd-quiz").addEventListener("click", () => setView("quiz"));
    return;
  }
  const id = BD.queue[BD.idx], f = BY[id];
  if(!BD.puzzle || BD.puzzleId !== id){
    BD.puzzleId = id;
    BD.puzzle = window.f40Builder.buildPuzzle(f);
    BD.picked = [];
    BD.checked = false;
    BD.ok = false;
  }
  const pz = BD.puzzle, usedIdx = new Set(BD.picked.map(x => x.ci));
  box.innerHTML = `${modeRow()}
    <div class="pmeta"><span>${BD.idx + 1}-формула · ${BD.queue.length}-ден</span><span>Бөлшектерден құрастыр</span></div>
    <div class="bar"><i style="width:${(BD.idx / Math.max(1, BD.queue.length) * 100).toFixed(1)}%"></i></div>
    <div class="card flash">
      <div id="bd-fig"></div>
      <h2>${f.name}${f.sub ? ` <span style="color:var(--muted);font-weight:500;font-size:.75em">· ${f.sub}</span>` : ""}</h2>
      <p class="q">${T.ask}</p>
      <div class="bzone${BD.checked ? (BD.ok ? " ok" : " bad") : ""}" id="bd-zone">
        ${pz.prefixHtml ? `<span class="bpref">${pz.prefixHtml}</span>` : ""}
        ${BD.picked.length ? BD.picked.map((x, k) => `<button type="button" class="bchip picked" data-k="${k}"${BD.ok ? " disabled" : ""}>${x.h}</button>`).join("") : `<span class="bph">Төмендегі бөлшектерді ретімен бас</span>`}
      </div>
      <div class="bpool" id="bd-pool">
        ${pz.chips.map((c, ci) => `<button type="button" class="bchip${usedIdx.has(ci) ? " used" : ""}" data-ci="${ci}"${usedIdx.has(ci) || BD.ok ? " disabled" : ""}>${c.h}</button>`).join("")}
      </div>
      <div class="bacts">
        ${!BD.ok ? `<button type="button" class="btn" id="bd-chk"${BD.picked.length ? "" : " disabled"}>Тексеру</button>
          <button type="button" class="btn plain" id="bd-clr"${BD.picked.length ? "" : " disabled"}>Тазалау</button>
          <button type="button" class="btn soft" id="bd-ans">Жауабы</button>`
        : `<button type="button" class="btn" id="bd-next">${BD.idx === BD.queue.length - 1 ? "Аяқтау" : "Келесі"}</button>`}
      </div>
      ${BD.checked ? `<p class="bnote ${BD.ok ? "ok" : "bad"}">${BD.ok ? "Дұрыс! Формула дәл жиналды." : "Реті немесе бөлшек сәйкес келмеді — тағы байқап көр."}</p>` : ""}
    </div>`;
  bindMode(box);
  $("#bd-fig").replaceWith(stillFig(f.kind, f.cardLb || {}, f.cardStep));
  for(const b of $$("#bd-pool .bchip")) b.addEventListener("click", () => {
    const ci = +b.dataset.ci;
    if(window.f40SFX) window.f40SFX.click();
    BD.picked.push({ci, h: pz.chips[ci].h});
    BD.checked = false;
    renderBuild(box);
  });
  for(const b of $$("#bd-zone .bchip")) b.addEventListener("click", () => {
    BD.picked.splice(+b.dataset.k, 1);
    BD.checked = false;
    renderBuild(box);
  });
  const clr = $("#bd-clr"); if(clr) clr.addEventListener("click", () => { BD.picked = []; BD.checked = false; renderBuild(box); });
  const ans = $("#bd-ans"); if(ans) ans.addEventListener("click", () => {
    BD.picked = pz.answer.map((h, i) => ({ci: -1 - i, h}));
    BD.checked = true; BD.ok = true;
    renderBuild(box);
  });
  const chk = $("#bd-chk"); if(chk) chk.addEventListener("click", () => {
    BD.checked = true;
    BD.ok = window.f40Builder.isMatch(BD.picked.map(x => x.h), pz.answer);
    if(BD.ok){
      if(window.f40SFX) window.f40SFX.ok();
      coach("happy");
      addCard(id);
      activity("card");
    } else {
      if(window.f40SFX) window.f40SFX.bad();
      coach("think");
    }
    renderBuild(box);
  });
  const nxt = $("#bd-next"); if(nxt) nxt.addEventListener("click", () => { BD.idx++; renderBuild(box); });
}
function renderPractice(){
  const box = $("#practice");
  const deck = F.filter(f => inDeck(f.id));
  if(PMODE === "build"){ renderBuild(box); return; }
  if(PMODE === "blank" && deck.length){ renderBlank(box, deck); bindMode(box); return; }
  PMODE = "cards";
  if(!PR || (!PR.queue.length && PR.total === 0)) startPractice();
  if(!PR.queue.length && !deck.length){
    box.innerHTML = `<div class="card empty">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 012-2h12v15H6a2 2 0 00-2 2zm0 0A2 2 0 006 22h12"/><path d="M9 8h6M9 12h4"/></svg></div>
      <h2>Жаттайтын формула әлі жоқ</h2>
      <p>Ағаштан формуланы ашып, шығарылуын соңына дейін көр — ол осында өзі қосылады. Шығарылуын білетін формула оңай есте қалады.</p>
      <div class="row"><button class="btn" type="button" id="p-open">${T.rootBtn}</button><button class="btn plain" type="button" id="p-all">Барлығын қосу</button></div>
      ${otherHTML()}
    </div>`;
    $("#p-open").addEventListener("click", () => openSheet(T.root));
    $("#p-all").addEventListener("click", () => { F.forEach(f => addCard(f.id)); paintSummary(); PR = null; renderPractice(); toast(`${F.length} формула жаттауға қосылды`); });
    bindOther(box);
    return;
  }
  if(!PR.queue.length){
    const next = Math.min(...deck.map(f => ST.cards[f.id].due)) - today();
    const soon = deck.filter(f => ST.cards[f.id].due - today() === next).length;
    const notIn = F.filter(f => !inDeck(f.id)).length;
    box.innerHTML = `${modeRow()}<div class="card empty">
      <div class="ico-m" aria-hidden="true"></div>
      <h2>${PR.total ? "Бүгінгі қайталау бітті" : "Бүгін қайталайтын формула жоқ"}</h2>
      <p>Келесі қайталау — ${dayWord(next)} (${soon} формула). Аралықпен қайталағанда ми жақсы есте сақтайды, сондықтан бүгін қайталамаймыз.</p>
      <div class="row"><button class="btn" type="button" id="p-quiz">Тест</button><button class="btn plain" type="button" id="p-blank">Ақ парақ</button>${notIn ? `<button class="btn plain" type="button" id="p-tree">Жаңа формула ашу</button>` : ""}</div>
      ${otherHTML()}
      ${planHTML(deck)}
      <button class="linkbtn" type="button" id="p-reset">Прогресті тазалау</button>
    </div>`;
    bindMode(box); bindOther(box);
    mascotIn($(".ico-m", box), PR.total ? "happy" : null);
    $("#p-quiz").addEventListener("click", () => setView("quiz"));
    $("#p-blank").addEventListener("click", () => { PMODE = "blank"; renderPractice(); });
    const pt = $("#p-tree"); if(pt) pt.addEventListener("click", () => setView("tree"));
    $("#p-reset").addEventListener("click", () => {
      if(!confirm(`«${T.name}» тақырыбының прогресі өшеді. Жалғастырамыз ба?`)) return;
      for(const f of F){ delete ST.cards[f.id]; delete ST.pre[f.id]; }
      delete ST.qz[T.id]; delete ST.qz[T.id + "-mix"]; delete ST.ak[T.id];
      save(); PR = null; paintSummary(); renderPractice();
    });
    return;
  }
  const id = PR.queue[0], f = BY[id], c = ST.cards[id];
  const n = new Set(c.days).size;
  box.innerHTML = `${deck.length ? modeRow() : ""}
    <div class="pmeta"><span>${PR.done + 1}-формула · ${PR.total}-ден</span><span>дұрыс күндер: ${n} / 3</span></div>
    <div class="bar"><i style="width:${(PR.done / Math.max(1, PR.total) * 100).toFixed(1)}%"></i></div>
    <div class="card flash">
      ${topicTag(id)}
      <div id="p-fig"></div>
      <h2>${f.name}${f.sub ? ` <span style="color:var(--muted);font-weight:500;font-size:.75em">· ${f.sub}</span>` : ""}</h2>
      <p class="q">${TOPIC_OF[id].ask}</p>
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
  bindMode(box);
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
  $("#p-rev").innerHTML = `<span class="big">${m(f.f)}</span>${f.f2 ? `<span class="alt">${m(f.f2, "wrap")}</span>` : ""}<span class="why">${f.why}</span>`;
  fitTo($("#p-rev .big .m"), $("#p-rev").clientWidth - 28);
  $("#p-rate").hidden = false;
  $("#p-rate .r2").focus({preventScroll: true});
}
function onRate(r){
  if(!PR || !PR.shown) return;
  const id = PR.queue.shift(), first = !PR.failed.has(id);
  rate(id, r, first);
  activity("card");
  if(r === 0){ PR.failed.add(id); PR.queue.push(id); }
  else PR.done++;
  if(!PR.queue.length) coach("happy");
  paintSummary();
  renderPractice();
}

/* =====================================================================
   АҚ ПАРАҚ: 3 минут ішінде тақырыптан есте қалғанның бәрін қағазға жазу (еркін еске түсіру),
   сосын карталарды аударып салыстыру. Жазылмағандары бүгінгі қайталауға түседі.
   ===================================================================== */
const AK_C = 2 * Math.PI * 52;
let AK = null; /* {phase: "intro" | "run" | "check" | "done", end, total, ids, marks: {id: 1 | 0}, flip: Set, miss} */
let akTimer = 0;
function stopAk(){ clearInterval(akTimer); akTimer = 0; AK = null; }
const dayAgo = d => { const n = today() - d; return n <= 0 ? "бүгін" : n === 1 ? "кеше" : n + " күн бұрын"; };
const ICON_PAGE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>`;
function renderBlank(box, deck){
  if(!AK || (AK.ids && AK.ids.some(id => !inDeck(id)))) AK = {phase: "intro"};
  if(AK.phase === "run" && Date.now() >= AK.end){ clearInterval(akTimer); akTimer = 0; AK.phase = "check"; }
  const last = ST.ak[T.id];
  if(AK.phase === "intro"){
    box.innerHTML = `${modeRow()}<div class="card empty ak">
      <div class="ico">${ICON_PAGE}</div>
      <h2>Ақ парақ · 3 минут</h2>
      <p>Таза парақ пен қалам ал. 3 минут ішінде «${T.name}» тақырыбынан есіңде қалғанның бәрін жаз: формулаларды, суреттерін, қайсысы қайдан шығатынын. Ешқайда қарама — ми өзі іздеп тапқанда жақсы бекиді. Сосын жаттаудағы ${deck.length} формуламен салыстырамыз.</p>
      <div class="row"><button class="btn" type="button" id="ak-go">Бастау</button></div>
      ${last ? `<p class="aklast">Өткен жолы: ${last.n} / ${last.of} · ${dayAgo(last.d)}</p>` : ""}
    </div>`;
    $("#ak-go").addEventListener("click", () => {
      AK = {phase: "run", end: Date.now() + 180e3, total: 180, ids: deck.map(f => f.id), marks: {}, flip: new Set()};
      renderPractice(); coach("think");
    });
    return;
  }
  if(AK.phase === "run"){
    box.innerHTML = `${modeRow()}<div class="card akrun">
      <div class="ring timer" role="timer" aria-label="Қалған уақыт"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="52"/><circle class="pr" id="ak-ring" cx="60" cy="60" r="52" stroke-dasharray="${AK_C.toFixed(1)}" stroke-dashoffset="0"/></svg><b id="ak-t"></b></div>
      <p>Жаз! Формула есіңе түспесе — суретін сал, неден шығатынын еске түсір. Ағашқа қарама.</p>
      <div class="row"><button class="btn" type="button" id="ak-stop">Бітірдім · тексеру</button><button class="btn plain" type="button" id="ak-more">+1 минут</button></div>
    </div>`;
    $("#ak-stop").addEventListener("click", () => akExpire(false));
    $("#ak-more").addEventListener("click", () => { AK.end += 60e3; AK.total += 60; akTick(); });
    akTick();
    clearInterval(akTimer); akTimer = setInterval(akTick, 250);
    return;
  }
  if(AK.phase === "check"){
    box.innerHTML = `${modeRow()}<div class="akhead"><h2>Енді салыстыр</h2>
      <p>Картаны бас — формуласы ашылады. Парағыңда дұрыс жазылса — «Жаздым», жоқ немесе қате болса — «Жоқ».</p></div>
      <div class="akg">${AK.ids.map(id => { const f = BY[id], mk = AK.marks[id];
        return `<div class="akc${AK.flip.has(id) ? " flip" : ""}${mk === 1 ? " y" : mk === 0 ? " n" : ""}" data-id="${id}"><div class="in">
          <button class="fa" type="button" aria-label="${esc(f.name)}: формуласын ашу"><span class="fslot"></span><span class="nm">${f.name}${f.sub ? ` <small>· ${f.sub}</small>` : ""}</span><span class="tap">ашу ↻</span></button>
          <div class="ba"><span class="nm">${f.name}</span><span class="ff">${m(f.f)}</span>
            <span class="yn"><button type="button" class="y1" data-y="1" aria-pressed="${mk === 1}">Жаздым</button><button type="button" class="y0" data-y="0" aria-pressed="${mk === 0}">Жоқ</button></span></div>
        </div></div>`; }).join("")}</div>
      <button class="btn block" type="button" id="ak-fin"></button>`;
    for(const el of $$(".akc", box)){
      const f = BY[el.dataset.id];
      $(".fslot", el).replaceWith(stillFig(f.kind, f.cardLb || {}, f.cardStep));
      $(".fa", el).addEventListener("click", () => {
        AK.flip.add(f.id); el.classList.add("flip");
        setTimeout(() => { const y = $(".y1", el); if(el.classList.contains("flip") && document.activeElement === $(".fa", el)) y.focus({preventScroll: true}); }, 350);
      });
      for(const b of $$(".yn button", el)) b.addEventListener("click", () => {
        const y = +b.dataset.y;
        AK.marks[f.id] = y;
        el.classList.toggle("y", y === 1); el.classList.toggle("n", y === 0);
        for(const x of $$(".yn button", el)) x.setAttribute("aria-pressed", String(x === b));
        akFinLabel();
      });
    }
    for(const ff of $$(".akc .ff", box)) fitTo(ff.firstElementChild, ff.clientWidth);
    akFinLabel();
    $("#ak-fin").addEventListener("click", akFinish);
    return;
  }
  /* done */
  const n = AK.ids.length - AK.miss.length, of = AK.ids.length, C = 2 * Math.PI * 27;
  box.innerHTML = `${modeRow()}<div class="card res"><div class="res-m" aria-hidden="true"></div>
    <div class="ring"><svg viewBox="0 0 64 64"><circle class="tr" cx="32" cy="32" r="27"/><circle class="pr" cx="32" cy="32" r="27" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C - C * n / of).toFixed(1)}"/></svg><b>${n}/${of}</b></div>
    <h2>${n === of ? "Барлығын жаздың — керемет!" : n >= of * .7 ? "Жақсы есте сақтапсың." : "Есте қалмағандарын бүгін қайталаймыз."}</h2>
    ${AK.miss.length ? `<p>Жазылмаған формулалар бүгінгі қайталауға қосылды.</p><ul class="mist">${AK.miss.map(id => `<li><span>${BY[id].name}</span><button class="btn soft" type="button" data-id="${id}" style="padding:7px 14px;font-size:14px">Шығарылуы</button></li>`).join("")}</ul>` : `<p>Ақ парақты бірнеше күннен кейін қайталап көр — сонда формулалар ұзақ есте қалады.</p>`}
    <div class="row" style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap">
      ${AK.miss.length ? `<button class="btn" type="button" id="ak-cards">Қайталауға өту</button>` : ""}
      <button class="btn ${AK.miss.length ? "plain" : ""}" type="button" id="ak-again">Қайтадан</button>
    </div>
  </div>`;
  for(const b of $$(".mist .btn", box)) b.addEventListener("click", () => openSheet(b.dataset.id));
  const bc = $("#ak-cards"); if(bc) bc.addEventListener("click", () => { PMODE = "cards"; AK = null; renderPractice(); });
  $("#ak-again").addEventListener("click", () => { AK = {phase: "intro"}; renderPractice(); });
  mascotIn($(".res-m", box), n >= of * .7 ? "happy" : "think");
}
function akTick(){
  if(!AK || AK.phase !== "run"){ clearInterval(akTimer); akTimer = 0; return; }
  const left = Math.max(0, Math.ceil((AK.end - Date.now()) / 1000)), t = $("#ak-t"), r = $("#ak-ring");
  if(t){ t.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); r.style.strokeDashoffset = (AK_C * (1 - left / AK.total)).toFixed(1); }
  if(left <= 0) akExpire(true);
}
/* уақыт бітті (немесе оқушы өзі тоқтатты) — салыстыруға көшеміз */
function akExpire(timeout){
  clearInterval(akTimer); akTimer = 0;
  if(!AK || AK.phase !== "run") return;
  AK.phase = "check";
  if(timeout){ toast("Уақыт бітті — енді салыстырайық"); coach("surprise"); }
  if(VIEW === "practice" && PMODE === "blank") renderPractice();
}
function akFinLabel(){
  const b = $("#ak-fin"); if(!b) return;
  const left = AK.ids.filter(id => AK.marks[id] == null).length;
  b.disabled = left > 0;
  b.textContent = left ? `Тағы ${left} карта қалды` : "Аяқтау";
}
function akFinish(){
  if(!AK || AK.ids.some(id => AK.marks[id] == null)) return;
  AK.miss = AK.ids.filter(id => AK.marks[id] === 0);
  for(const id of AK.miss) if(ST.cards[id]) ST.cards[id].due = today();
  ST.ak[T.id] = {d: today(), n: AK.ids.length - AK.miss.length, of: AK.ids.length};
  save(); PR = null; paintSummary();
  activity("ak");
  AK.phase = "done";
  coach(AK.miss.length ? "think" : "happy");
  renderPractice();
  const y = $("#v-practice").offsetTop - 130; if(scrollY > y) scrollTo({top: Math.max(0, y), behavior: "smooth"});
}

/* =====================================================================
   3) ТЕСТ: «Осы тақырып» немесе «Аралас ҰБТ» (7 — осы тақырыптан, 3 — басқаларынан).
   Сұрақтың үш түрі: формуланы таңдау (f), есеп шығару (n), есепке керек формуланы табу (c — ConcepTest).
   Уақыт шектелмейді: қате — үйренудің бір бөлігі (low-stakes).
   ===================================================================== */
const QZ = {active: false, mode: "topic", items: [], i: 0, score: 0, combo: 0, bestCombo: 0, answered: false, wrongIds: [], t0: 0, timer: 0, tool: null};
function stopQzTimer(){ clearInterval(QZ.timer); QZ.timer = 0; }
const qzKey = mode => mode === "mix" ? T.id + "-mix" : mode === "boss" ? "all-boss" : mode === "mistakes" ? "mistakes" : T.id;
const qzStat = mode => ST.qz[qzKey(mode)] || (ST.qz[qzKey(mode)] = {runs: 0, best: 0});
/* n формула: тізім қысқа болса, кейбірі екі рет келеді (бірақ қатар емес) */
function takeIds(pool, n){
  let ids = shuffle(pool);
  while(ids.length < n){
    const more = shuffle(pool);
    if(more[0] === ids[ids.length - 1]) more.push(more.shift());
    ids = ids.concat(more);
  }
  return ids.slice(0, n);
}
function quizIds(mode){
  if(mode === "mistakes") return shuffle(vaultIds()).slice(0, 10);
  if(mode === "boss") return takeIds(Object.keys(BY), 15);
  const own = F.map(f => f.id);
  if(mode !== "mix") return takeIds(own, 10);
  /* басқа тақырыптардан: алдымен жаттаудағылар, жетпесе — кез келгені (ҰБТ-да бәрі келеді) */
  const rest = TOPICS.filter(t => t !== T).flatMap(t => t.F.map(f => f.id));
  const oth = shuffle(rest.filter(inDeck)).concat(shuffle(rest.filter(id => !inDeck(id)))).slice(0, 3);
  return shuffle(takeIds(own, 7).concat(oth));
}
/* ConcepTest: формуланың аталары мен ұрпақтары да сол есепті шығара алады — оларды қате нұсқа етпейміз */
function lineage(id){
  const fs = TOPIC_OF[id].F, s = new Set([id]);
  for(let q = BY[id].parent; q && BY[q] && !s.has(q); q = BY[q].parent) s.add(q);
  const down = x => { for(const f of fs) if(f.parent === x && !s.has(f.id)){ s.add(f.id); down(f.id); } };
  down(id);
  return s;
}
/* нұсқада формуланың екі жолы да (f және f2) тұрады: есеп кейде екінші түрін (мысалы, сыртқы бұрышты) сұрайды */
function conceptOpts(f){
  const fh = x => x.f2 ? x.f + "<br>" + x.f2 : x.f, ban = lineage(f.id), picks = [];
  for(const x of shuffle(TOPIC_OF[f.id].F)){
    if(picks.length === 3) break;
    if(!ban.has(x.id) && fh(x) !== fh(f) && !picks.some(y => fh(y) === fh(x))) picks.push(x);
  }
  return picks.length < 3 ? null : shuffle([{h: fh(f), ok: true}, ...picks.map(x => ({h: fh(x), ok: false}))]);
}
function numItem(f){
  const g = f.gen(), t = TOPIC_OF[f.id];
  const seen = new Set([keyAns(g.ans)]), wr = [];
  for(const w of g.wrong){ if(w.k > 0 && Number.isFinite(w.k) && !seen.has(keyAns(w))){ seen.add(keyAns(w)); wr.push(w); } }
  let bump = 1;
  while(wr.length < 3){ const w = {k: g.ans.k + bump * (bump % 2 ? 1 : -1) * Math.max(1, Math.round(g.ans.k / 6)), u: g.ans.u}; bump++; if(w.k > 0 && !seen.has(keyAns(w))){ seen.add(keyAns(w)); wr.push(w); } }
  const opts = shuffle([{h: fmtAns(g.ans), ok: true}, ...wr.slice(0, 3).map(w => ({h: fmtAns(w), ok: false}))]);
  return {id: f.id, type: "n", labels: g.labels, step: g.step, q: g.q || t.qFind, data: g.data, opts, work: g.work, why: f.why};
}
function conceptItem(f){
  const opts = conceptOpts(f);
  if(!opts) return null;
  const g = f.gen();
  return {id: f.id, type: "c", labels: g.labels, step: g.step, q: g.q || TOPIC_OF[f.id].qFind, data: g.data, opts, work: g.work,
    why: `Керек формула — «${f.name}»${f.sub ? " (" + f.sub + ")" : ""}.`};
}
function buildQuiz(mode){
  return quizIds(mode).map(id => {
    const f = BY[id], t = TOPIC_OF[id], r = Math.random();
    if(r < .3) return {id, type: "f", labels: Object.assign({}, f.qLabels || {}), step: f.cardStep, q: t.qPick, data: "", opts: fOpts(f), work: f.qf || f.f, why: f.why};
    if(r < .5){ const c = conceptItem(f); if(c) return c; }
    return numItem(f);
  });
}
const ICON_QUIZ = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`;
function renderQuizStart(){
  stopQzTimer();
  const res = (s, tot = 10) => s.runs ? `Ең жақсы: ${s.best} / ${tot} · ${s.runs} рет` : "Әлі тапсырылмаған";
  const vk = vaultIds().length;
  $("#quiz").innerHTML = `<div class="card empty">
    <div class="ico">${ICON_QUIZ}</div>
    <h2>Тест · ҰБТ дайындығы</h2>
    <p>Формула таңдайсың, есеп шығарасың, кейде қай формула керек екенін табасың. Қате кеткен формула «Қателер қоймасына» түседі — 2 рет дұрыс шешсең босатылады.</p>
    <div class="qmodes">
      <button class="qmode" type="button" data-m="topic"><b>Осы тақырып</b><span>10 сұрақ · ${T.name}</span><small>${res(qzStat("topic"))}</small></button>
      <button class="qmode" type="button" data-m="mix"><b>Аралас ҰБТ</b><span>7 — осы тақырыптан, 3 — басқаларынан</span><small>${res(qzStat("mix"))}</small></button>
      <button class="qmode boss" type="button" data-m="boss"><b>Босс-сынақ · 15</b><span>Барлық 8 тақырып · секундомер</span><small>${res(qzStat("boss"), 15)}</small></button>
      ${vk ? `<button class="qmode vault" type="button" data-m="mistakes"><b>Қателермен жұмыс</b><span>${vk} формула қоймада</span><small>2 рет дұрыс шешіп шығар</small></button>` : ""}
    </div>
    <div class="wu-row"><button type="button" class="btn soft" id="q-warmup">Зейін жаттығуы · 15 сек</button></div>
  </div>`;
  for(const b of $$("#quiz .qmode")) b.addEventListener("click", () => startQuiz(b.dataset.m));
  $("#q-warmup").addEventListener("click", () => {
    if(window.f40Warmup) window.f40Warmup.mount($("#quiz"), renderQuizStart);
  });
}
function toQuizTop(){ const y = $("#v-quiz").offsetTop - 130; if(Math.abs(scrollY - y) > 4) scrollTo({top: Math.max(0, y), behavior: "smooth"}); }
function fmtClock(sec){ return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0"); }
function startQuiz(mode = QZ.mode){
  if(mode === "mistakes" && !vaultIds().length){ toast("Қателер қоймасы бос!"); renderQuizStart(); return; }
  QZ.active = true; QZ.mode = mode; QZ.items = buildQuiz(mode); QZ.i = 0; QZ.score = 0; QZ.combo = 0; QZ.bestCombo = 0; QZ.wrongIds = []; QZ.tool = null; QZ.t0 = Date.now();
  stopQzTimer();
  if(mode === "boss"){
    QZ.timer = setInterval(() => { const el = $("#q-time"); if(el) el.textContent = fmtClock(Math.floor((Date.now() - QZ.t0) / 1000)); }, 1000);
  }
  renderQ(); toQuizTop();
}
function renderQ(){
  const it = QZ.items[QZ.i];
  QZ.answered = false;
  const modeLbl = QZ.mode === "mix" ? " · аралас" : QZ.mode === "boss" ? " · Босс" : QZ.mode === "mistakes" ? " · қателер" : "";
  $("#quiz").innerHTML = `
    <div class="pmeta"><span>${QZ.i + 1} / ${QZ.items.length}${modeLbl}</span><span>дұрыс: ${QZ.score}</span></div>
    <div class="bar"><i style="width:${(QZ.i / QZ.items.length * 100).toFixed(1)}%"></i></div>
    <div class="qbar">
      <div class="qtools">
        <button type="button" class="qtool" id="qt-pad" aria-expanded="${QZ.tool === "pad"}">Қаралама</button>
        <button type="button" class="qtool" id="qt-calc" aria-expanded="${QZ.tool === "calc"}">Калькулятор</button>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        ${QZ.combo >= 2 ? `<span class="qcombo">×${QZ.combo} комбо</span>` : ""}
        ${QZ.mode === "boss" ? `<span class="qtime" id="q-time">${fmtClock(Math.floor((Date.now() - QZ.t0) / 1000))}</span>` : ""}
      </div>
    </div>
    <div class="qdrawer" id="q-drawer" hidden></div>
    <div class="card qcard">
      ${topicTag(it.id)}
      <div id="q-fig"></div>
      <h2>${it.q}</h2>
      ${it.data ? `<p class="data">${m(it.data, "wrap")}</p>` : `<p class="data"></p>`}
      ${it.type === "c" ? `<p class="cq">Есептеме, тек таңда: қай формула керек?</p>` : ""}
      ${optsHTML(it.opts, "Жауаптар")}
      <div id="q-fb"></div>
    </div>`;
  $("#q-fig").replaceWith(stillFig(BY[it.id].kind, it.labels, it.step));
  for(const b of $$("#quiz .opt")) b.addEventListener("click", () => answerQ(+b.dataset.i));
  const toggleTool = kind => {
    QZ.tool = QZ.tool === kind ? null : kind;
    $("#qt-pad").setAttribute("aria-expanded", String(QZ.tool === "pad"));
    $("#qt-calc").setAttribute("aria-expanded", String(QZ.tool === "calc"));
    const dr = $("#q-drawer");
    if(!QZ.tool){ dr.hidden = true; dr.innerHTML = ""; return; }
    dr.hidden = false;
    if(QZ.tool === "pad" && window.f40Tools) window.f40Tools.mountScratchpad(dr);
    if(QZ.tool === "calc" && window.f40Tools) window.f40Tools.mountCalc(dr);
  };
  $("#qt-pad").addEventListener("click", () => toggleTool("pad"));
  $("#qt-calc").addEventListener("click", () => toggleTool("calc"));
  if(QZ.tool){
    const dr = $("#q-drawer"); dr.hidden = false;
    if(QZ.tool === "pad" && window.f40Tools) window.f40Tools.mountScratchpad(dr);
    if(QZ.tool === "calc" && window.f40Tools) window.f40Tools.mountCalc(dr);
  }
  fitOpts($("#quiz"));
}
function answerQ(i){
  if(QZ.answered) return;
  QZ.answered = true;
  const it = QZ.items[QZ.i], ok = it.opts[i].ok;
  markOpts($("#quiz"), it.opts, i);
  let vaultNote = "";
  if(ok){
    QZ.score++;
    QZ.combo++;
    QZ.bestCombo = Math.max(QZ.bestCombo, QZ.combo);
    if(window.f40SFX) window.f40SFX.ok();
    const vh = recordVaultHit(it.id);
    if(vh === "cleared") vaultNote = `<span class="vbadge">Қателер қоймасынан босатылды ✓</span>`;
    else if(vh === "progress") vaultNote = `<span class="vbadge">Қателер қоймасы: 1 / 2 · тағы 1 рет</span>`;
  } else {
    QZ.combo = 0;
    if(window.f40SFX) window.f40SFX.bad();
    if(!QZ.wrongIds.includes(it.id)) QZ.wrongIds.push(it.id);
    recordMistake(it.id);
  }
  coach(ok ? "happy" : "think");
  activity("quiz");
  const last = QZ.i === QZ.items.length - 1;
  $("#q-fb").innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b><span class="fb-m" aria-hidden="true"></span>${ok ? (QZ.combo >= 2 ? `Дұрыс · ×${QZ.combo}` : "Дұрыс") : "Қате"}</b>
    <div class="work">${m(it.work, "wrap")}</div><div class="why">${it.why}</div>${vaultNote}</div>
    <button class="btn block qnext" type="button" id="q-next">${last ? "Нәтиже" : "Келесі"}</button>`;
  mascotIn($("#q-fb .fb-m"), ok ? "happy" : "think");
  $("#q-next").addEventListener("click", () => { if(last) finishQuiz(); else { QZ.i++; renderQ(); toQuizTop(); } });
  $("#q-next").focus({preventScroll: true});
  $("#q-next").scrollIntoView({block: "nearest", behavior: "smooth"});
}
function finishQuiz(){
  QZ.active = false;
  stopQzTimer();
  const elapsed = Math.floor((Date.now() - QZ.t0) / 1000);
  const qs = qzStat(QZ.mode);
  qs.runs = (qs.runs || 0) + 1;
  qs.best = Math.max(qs.best || 0, QZ.score);
  /* қате кеткен формулалар бүгінгі қайталауға түседі */
  for(const id of QZ.wrongIds){ addCard(id); ST.cards[id].due = today(); }
  save(); PR = null; paintSummary();
  const n = QZ.items.length, C = 2 * Math.PI * 27, ratio = QZ.score / Math.max(1, n);
  const msg = QZ.score === n ? "Керемет! Барлығы дұрыс." : ratio >= 0.7 ? "Жақсы нәтиже." : "Қате кеткен формулаларды бүгін қайталаймыз.";
  coach(ratio >= 0.7 ? "happy" : "think");
  if(window.f40SFX && ratio >= 0.7) window.f40SFX.win();
  const extraStats = (QZ.mode === "boss" ? `Уақыт: ${fmtClock(elapsed)}` : "") + (QZ.bestCombo >= 2 ? `${QZ.mode === "boss" ? " · " : ""}Ең ұзын комбо: ×${QZ.bestCombo}` : "");
  $("#quiz").innerHTML = `<div class="card res"><div class="res-m" aria-hidden="true"></div>
    <div class="ring"><svg viewBox="0 0 64 64"><circle class="tr" cx="32" cy="32" r="27"/><circle class="pr" cx="32" cy="32" r="27" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C - C * QZ.score / n).toFixed(1)}"/></svg><b>${QZ.score}/${n}</b></div>
    <h2>${msg}</h2>
    ${extraStats ? `<p style="margin-top:-4px;font-weight:600;color:var(--accent-ink)">${extraStats}</p>` : ""}
    ${QZ.wrongIds.length ? `<p>Төмендегі формулалар «Жаттау» бөліміне бүгінге қосылды.</p><ul class="mist">${QZ.wrongIds.map(id => `<li><span>${BY[id].name}${TOPIC_OF[id] !== T ? `<small class="tt">${TOPIC_OF[id].name}</small>` : ""}</span><button class="btn soft" type="button" data-id="${id}" style="padding:7px 14px;font-size:14px">Шығарылуы</button></li>`).join("")}</ul>` : ""}
    <div class="row" style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap">
      ${QZ.wrongIds.length ? `<button class="btn" type="button" id="r-pr">Қайталау</button>` : ""}
      <button class="btn ${QZ.wrongIds.length ? "plain" : ""}" type="button" id="r-again">Тағы тест</button>
    </div>
    <button class="linkbtn" type="button" id="r-modes">Тест түрін ауыстыру</button>
  </div>`;
  for(const b of $$(".mist .btn")) b.addEventListener("click", () => openSheet(b.dataset.id));
  const rp = $("#r-pr"); if(rp) rp.addEventListener("click", () => { PMODE = "cards"; setView("practice"); });
  $("#r-again").addEventListener("click", () => startQuiz(QZ.mode));
  $("#r-modes").addEventListener("click", renderQuizStart);
  mascotIn($("#quiz .res-m"), QZ.score >= 7 ? "happy" : "think");
}

/* =====================================================================
   ПЕРНЕТАҚТА, НАВИГАЦИЯ, БАСТАУ
   ===================================================================== */
addEventListener("keydown", e => {
  if(e.target.closest && e.target.closest("input,textarea")) return;
  if(e.key === "Escape" && !$("#stkpop").hidden){ toggleStk(false); $("#stk").focus(); return; }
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
  if(VIEW === "practice" && PMODE === "cards" && PR && PR.queue.length){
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
/* басты беттегі кейіпкер: курсорға қарайды, түртсең қуанады, жауапқа қарай көңіл күйі өзгереді */
(function(){
  const el = $("#hero-m");
  if(!el || !window.f40Mascot) return;
  const h = window.f40Mascot.mount(el, {follow: true});
  el.addEventListener("click", () => h.react("happy"));
})();
(function init(){
  let vw = "tree", tp = "area";
  try{ const s = sessionStorage.getItem("f40-view"); if(s === "practice" || s === "quiz") vw = s; }catch(e){}
  try{ const s = localStorage.getItem("f40-topic"); if(s) tp = s; }catch(e){}
  const mt = /^#t=([a-z]+)$/.exec(location.hash), mf = /^#f=([a-z]+)$/.exec(location.hash);
  if(mt) tp = mt[1];
  if(mf && TOPIC_OF[mf[1]]) tp = TOPIC_OF[mf[1]].id;
  VIEW = vw;
  if(window.f40SFX) window.f40SFX.setMuted(!ST.sound);
  const sndBtn = $("#snd");
  if(sndBtn){
    const syncSnd = () => {
      sndBtn.setAttribute("aria-pressed", String(ST.sound));
      sndBtn.setAttribute("aria-label", ST.sound ? "Дыбысты өшіру" : "Дыбысты қосу");
    };
    syncSnd();
    sndBtn.addEventListener("click", () => {
      ST.sound = !ST.sound;
      if(window.f40SFX){ window.f40SFX.setMuted(!ST.sound); if(ST.sound) window.f40SFX.click(); }
      save(); syncSnd();
    });
  }
  paintStreak();
  setTopic(tp, true);
  setView(vw);
  scrollTo(0, 0);
  fromHash();
})();
