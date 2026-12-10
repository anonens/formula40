"use strict";
/* =====================================================================
   FORMULA40 · mascot.js — геометрия кейіпкері (JUZ40)
   Бір бетте бірнеше данасы бола алады: басты беттегі үлкені (курсорға қарайды)
   және нәтиже карталарындағы кішісі. Түстері — css/app.css-тегі --m1 … --m-bubble.
   window.f40Mascot = {mount(el, {mood, follow}), react(mood)}
     mount  — el ішіне кейіпкерді салады; mood берілсе, бірден сол көңіл күйін көрсетеді
     react  — курсорға қарайтын (follow) даналардың бәрі: happy, think, surprise
   Анимация: бет жасырын болса немесе кейіпкер экранда көрінбесе — тоқтайды;
   prefers-reduced-motion кезінде қозғалмайды (тек көзі мен көңіл күйі өзгереді).
   ===================================================================== */
(function(){
  if(typeof document === "undefined" || typeof window === "undefined") return;
  const NS = "http://www.w3.org/2000/svg";
  /* көңіл күйінің ұзақтығы, секунд; сосын қалыпты күйге (idle) оралады */
  const DUR = {idle: Infinity, happy: 3.1, think: 5, surprise: 2.3};
  const MOUTH = {
    idle: "M233 247Q241 252 249 246",
    happy: "M226 243Q241 253 256 241Q253 267 239 265Q228 264 226 243Z",
    think: "M233 252Q244 245 251 251",
    surprise: "M239 244C227 244 227 266 239 266C251 266 251 244 239 244Z"
  };
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = media.matches, pointer = null, uid = 0, raf = 0, last = null;
  const LIVE = new Set();

  /* SVG: id-лер әр данада бөлек (p — алдынғы жұрнақ), түстер — CSS кластары арқылы */
  const markup = p => `<svg class="msc" viewBox="96 76 320 360" aria-hidden="true" focusable="false"><defs>
<linearGradient id="${p}lf" x1="0" y1="0" x2="1" y2="1"><stop class="ms3"/><stop offset=".45" class="ms2"/><stop offset="1" class="ms1"/></linearGradient>
<linearGradient id="${p}rf" x1="0" y1="0" x2="1" y2="1"><stop class="ms2"/><stop offset="1" class="ms1"/></linearGradient>
<linearGradient id="${p}bf" x1="0" y1="0" x2="0" y2="1"><stop class="ms3"/><stop offset="1" class="ms2"/></linearGradient>
<linearGradient id="${p}vi" x1="0" y1="0" x2="0" y2="1"><stop class="msw"/><stop offset="1" class="ms3"/></linearGradient>
<linearGradient id="${p}pu" x1="0" y1="0" x2=".1" y2="1"><stop class="msk"/><stop offset="1" class="msk2"/></linearGradient>
<radialGradient id="${p}gl"><stop class="ms3" stop-opacity=".4"/><stop offset=".4" class="ms2" stop-opacity=".18"/><stop offset="1" class="ms1" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}pl"><stop class="ms3" stop-opacity=".62"/><stop offset=".4" class="ms2" stop-opacity=".33"/><stop offset=".8" class="ms1" stop-opacity=".13"/><stop offset="1" class="ms1" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}ri"><stop class="ms1"/><stop offset=".45" class="ms3"/><stop offset="1" class="ms2"/></linearGradient>
<radialGradient id="${p}or"><stop offset="0" class="ms3"/><stop offset=".45" class="ms2"/><stop offset="1" class="ms1"/></radialGradient>
</defs>
<ellipse cx="256" cy="348" rx="187" ry="89" fill="url(#${p}gl)"/>
<ellipse cx="256" cy="354" rx="135" ry="55" fill="none" class="mt2" stroke-opacity=".15" stroke-width="1"/>
<ellipse cx="256" cy="356" rx="119" ry="47" class="mfb"/>
<ellipse cx="256" cy="356" rx="119" ry="47" fill="none" stroke="url(#${p}ri)" stroke-width="8"/>
<ellipse cx="256" cy="356" rx="101" ry="37" fill="url(#${p}pl)"/>
<ellipse cx="256" cy="354" rx="76" ry="25" class="mf2" fill-opacity=".12"/>
<ellipse cx="256" cy="354" rx="59" ry="18" class="mf3" fill-opacity=".13"/>
<path d="M162 346C173 319 188 296 196 280L319 277C326 298 341 325 351 346Z" fill="url(#${p}pl)" opacity=".25"/>
<ellipse cx="256" cy="356" rx="52" ry="11" class="mfs" opacity=".27" data-k="shadow"/>
<ellipse cx="256" cy="226" rx="116" ry="23" fill="none" class="mt2" stroke-width="1" stroke-opacity=".17" stroke-dasharray="2 8"/>
<g data-k="float"><g data-k="sway"><g data-k="body">
<path d="M245 110Q255 93 266 111L352 241Q361 255 345 265L274 309Q261 317 248 310L157 268Q140 260 151 243Z" fill="url(#${p}lf)"/>
<path d="M258 105Q261 104 266 111L352 241Q361 255 345 265L274 309Q268 313 262 313L258 236Z" fill="url(#${p}rf)"/>
<path d="M147 257Q147 263 157 268L248 310Q261 317 274 309L345 265Q353 260 354 254L259 236Z" fill="url(#${p}bf)"/>
<path d="M251 111 158 250" class="mt3" stroke-width="2" stroke-opacity=".56" stroke-linecap="round"/>
<path d="M259 236 261 304" class="mt3" stroke-opacity=".3" stroke-width="1.5"/>
<g transform="rotate(-4 237 201)"><rect x="204" y="165" width="62" height="72" rx="18" class="mf1" opacity=".12" transform="translate(0 4)"/><rect x="204" y="165" width="62" height="72" rx="17" fill="url(#${p}vi)"/>
<g transform="translate(235 201)"><g data-k="eye"><g data-k="iris"><rect x="-12" y="-15" width="26" height="32" rx="6" fill="url(#${p}pu)"/><rect x="-7" y="-10" width="7" height="7" rx="2" class="mfw" opacity=".85"/></g>
<path data-k="joy" d="M-13 4Q0-15 13 4" fill="none" class="mtk" stroke-width="5.5" stroke-linecap="round" opacity="0"/></g></g></g>
<path d="${MOUTH.idle}" fill="none" class="mtm" stroke-width="2.8" stroke-linecap="round" data-k="mouth"/>
<g fill="none" class="mt3" stroke-width="1.3" opacity=".55"><path d="m283 166 13 20-19 1Z"/><path d="m283 166 1 12 12 8M284 178l-7 9"/></g>
<path data-k="teeth" d="M231 248Q242 253 252 247" fill="none" class="mt3" stroke-width="3" stroke-linecap="round" opacity="0"/></g></g></g>
<circle cx="352" cy="237" r="9" fill="url(#${p}or)" data-k="orb"/>
<path d="m151 172 0 10m-5-5h10" fill="none" class="mt2" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
<circle cx="343" cy="133" r="2.4" class="mf3" opacity=".7"/>
<circle cx="186" cy="308" r="2" class="mf2" opacity=".6"/>
<path d="M143 394q20 10 43 13" fill="none" class="mt2" opacity=".35" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="385" cy="370" r="2.5" class="mf3" opacity=".7" data-k="scanner"/>
<g data-k="fx"/></svg>`;

  function node(tag, a){ const el = document.createElementNS(NS, tag); for(const k in a) el.setAttribute(k, a[k]); return el; }

  /* көз курсорға қарайды: курсордың көз орталығына қатысты бағыты */
  function gazeTo(I, cx, cy){
    const k = I.anchor.getScreenCTM();
    if(!k) return {x: 0, y: 0};
    let q;
    try{ q = new DOMPoint(cx, cy).matrixTransform(k.inverse()); }catch(e){ return {x: 0, y: 0}; }
    const d = Math.hypot(q.x, q.y);
    if(d < .001) return {x: 0, y: 0};
    const s = Math.tanh(d / 105);
    return {x: q.x / d * 10.5 * s, y: q.y / d * 12 * s};
  }

  /* көңіл күйінің әсерлері: қуанғанда — ұшқындар, ойланғанда — үш нүкте, таңғалғанда — «!» */
  function effects(I){
    const fx = I.k.fx, mood = I.mood, age = I.age;
    if(mood === "idle"){ if(fx.firstChild) fx.replaceChildren(); return; }
    fx.replaceChildren();
    if(mood === "happy"){
      for(let i = 0; i < 16; i++){
        const a = i * 2.399963229728653, u = (reduced ? .65 : age) - (i % 4) * .07;
        if(u < 0 || u > 2.8) continue;
        const r = 24 + u * (45 + i % 3 * 14), x = 256 + Math.cos(a) * r, y = 202 + Math.sin(a) * r * .65 - 60 * u + 40 * u * u;
        const op = Math.max(0, Math.min(1, u * 6, (2.8 - u) / .6)), s = 3 + i % 3;
        fx.appendChild(node("path", {d: `M0 ${-s} ${s} ${s} ${-s} ${s}Z`, class: ["mf1", "mf2", "mf3"][i % 3], opacity: op.toFixed(2),
          transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i * 35 + (reduced ? 0 : age * 100)).toFixed(1)})`}));
      }
      return;
    }
    const g = node("g", {transform: "translate(331 115)"});
    g.appendChild(node("path", {d: "M17 0H63Q78 0 78 15V37Q78 51 63 51H21L5 62 10 48Q0 46 0 35V15Q0 0 17 0Z", class: "mfbb mt2", "stroke-width": 1.4}));
    if(mood === "think") for(let i = 0; i < 3; i++) g.appendChild(node("circle", {cx: 24 + i * 15, cy: 26, r: 3.4, class: "mf3", opacity: (reduced ? .7 : .3 + .7 * (.5 + .5 * Math.sin(age * 4 - i * 1.3))).toFixed(2)}));
    else g.appendChild(node("path", {d: "M39 14V29M39 38V39", class: "mt3", "stroke-width": 4.5, "stroke-linecap": "round"}));
    fx.appendChild(g);
  }

  function draw(I, dt){
    const {k, mood, age} = I, w = reduced ? 0 : 2 * Math.PI * I.clock / 8, am = reduced ? 0 : 1;
    let x = (12 * Math.sin(w) + 3 * Math.sin(2 * w)) * am, y = (-13 * Math.sin(2 * w) + 3 * (1 - Math.cos(w))) * am;
    let tilt = (5 * Math.sin(w) + 1.6 * Math.sin(2 * w)) * am, sx = 1, sy = 1;
    if(!reduced){
      if(mood === "happy"){ const st = Math.min(1, age / .16, Math.max(0, (3.1 - age) / .4)); y -= 30 * Math.abs(Math.sin(age * Math.PI * 1.5)) * st; tilt += 14 * Math.sin(age * 8) * st; sy = 1 + .055 * Math.sin(age * 12) * st; sx = 1 / sy; }
      else if(mood === "think"){ tilt -= 7; y -= 3 * Math.sin(age * 1.4); }
      else if(mood === "surprise"){ const st = Math.min(1, age / .12, Math.max(0, (2.3 - age) / .4)); y -= 24 * st; tilt += 6 * Math.sin(age * 13) * Math.exp(-age * 2); sx = 1 - .04 * st; sy = 1 + .08 * st; }
    }
    if(I.follow && pointer){
      const r = I.svg.getBoundingClientRect(), t = (pointer.x - (r.left + r.width / 2)) / Math.max(1, r.width) * 4;
      I.lean += (Math.max(-3, Math.min(3, t)) - I.lean) * (1 - Math.exp(-dt * 6));
    } else I.lean += (0 - I.lean) * (1 - Math.exp(-dt * 6));
    k.float.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    k.sway.setAttribute("transform", `rotate(${(tilt + I.lean).toFixed(2)} 256 220)`);
    k.body.setAttribute("transform", `translate(256 220) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-256 -220)`);
    k.shadow.setAttribute("rx", (52 + 3.5 * Math.sin(2 * w) * am).toFixed(2));
    k.orb.setAttribute("cx", (256 + 116 * Math.cos(w + .6)).toFixed(1)); k.orb.setAttribute("cy", (224 + 23 * Math.sin(w + .6)).toFixed(1));
    k.scanner.setAttribute("cx", (256 + 135 * Math.cos(-w + .3)).toFixed(1)); k.scanner.setAttribute("cy", (354 + 55 * Math.sin(-w + .3)).toFixed(1));
    let blink = 1;
    if(!reduced && mood !== "happy" && mood !== "surprise") for(const t of [2.15, 5.62]) blink = Math.min(blink, 1 - .94 * Math.max(0, 1 - Math.abs(I.blink % 8 - t) / .105));
    k.eye.setAttribute("transform", `scale(1 ${blink.toFixed(3)})`);
    const tg = I.follow && pointer ? gazeTo(I, pointer.x, pointer.y) : {x: 0, y: 0};
    if(mood === "think"){ tg.x = Math.min(10.5, tg.x * .4 + 5); tg.y = Math.max(-12, tg.y * .4 - 8); }
    const rs = reduced ? 1 : 1 - Math.exp(-dt * 10);
    I.gaze.x += (tg.x - I.gaze.x) * rs; I.gaze.y += (tg.y - I.gaze.y) * rs;
    k.iris.setAttribute("transform", `translate(${I.gaze.x.toFixed(2)} ${I.gaze.y.toFixed(2)}) scale(${mood === "surprise" ? .7 : 1})`);
    k.iris.setAttribute("opacity", mood === "happy" ? 0 : 1);
    k.joy.setAttribute("opacity", mood === "happy" ? 1 : 0);
    k.mouth.setAttribute("d", MOUTH[mood]);
    k.mouth.classList.toggle("mfm", mood === "happy" || mood === "surprise");
    k.teeth.setAttribute("opacity", mood === "happy" ? 1 : 0);
    effects(I);
  }

  function setMood(I, mood){
    if(!(mood in DUR)) return;
    I.mood = mood; I.age = 0; I.dirty = true;
    kick();
  }

  /* бір ортақ цикл: көрінбейтін даналар сызылмайды, беттен алынғандары тізімнен шығады */
  function tick(now){
    raf = 0;
    if(last === null) last = now;
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000));
    last = now;
    for(const I of LIVE){
      if(!I.svg.isConnected){ drop(I); continue; }
      if(document.hidden || !I.vis) continue;
      I.clock += dt; I.blink += dt; I.age += dt;
      if(I.age >= DUR[I.mood]){ I.mood = "idle"; I.age = 0; I.dirty = true; }
      /* қозғалыс азайтылған: тек бірдеңе өзгергенде ғана қайта сызамыз */
      if(reduced && !I.dirty) continue;
      I.dirty = false;
      draw(I, dt);
    }
    if(LIVE.size && !document.hidden) raf = requestAnimationFrame(tick);
    else last = null;
  }
  function kick(){ if(!raf && LIVE.size && !document.hidden) raf = requestAnimationFrame(tick); }
  function drop(I){ LIVE.delete(I); if(I.io) I.io.disconnect(); }

  function mount(el, o = {}){
    if(!el) return null;
    const p = "msc" + (++uid);
    el.innerHTML = markup(p);
    const svg = el.firstElementChild, k = {};
    for(const n of svg.querySelectorAll("[data-k]")) k[n.getAttribute("data-k")] = n;
    const I = {svg, k, anchor: k.eye.parentNode, mood: "idle", age: 0, clock: Math.random() * 8, blink: Math.random() * 8,
      gaze: {x: 0, y: 0}, lean: 0, follow: !!o.follow, vis: true, dirty: true};
    if("IntersectionObserver" in window){
      I.io = new IntersectionObserver(es => { I.vis = es[es.length - 1].isIntersecting; if(I.vis){ I.dirty = true; kick(); } });
      I.io.observe(svg);
    }
    LIVE.add(I);
    draw(I, .016);
    if(o.mood) setMood(I, o.mood);
    kick();
    return {react: m => setMood(I, m), get mood(){ return I.mood; }};
  }

  function react(mood){ for(const I of LIVE) if(I.follow) setMood(I, mood); }

  addEventListener("pointermove", e => { pointer = {x: e.clientX, y: e.clientY}; if(reduced) for(const I of LIVE) if(I.follow) I.dirty = true; kick(); }, {passive: true});
  addEventListener("pointerdown", e => { pointer = {x: e.clientX, y: e.clientY}; }, {passive: true});
  addEventListener("blur", () => { pointer = null; });
  document.addEventListener("pointerout", e => { if(!e.relatedTarget) pointer = null; });
  document.addEventListener("visibilitychange", () => { last = null; if(!document.hidden){ for(const I of LIVE) I.dirty = true; kick(); } });
  const onMedia = e => { reduced = e.matches; for(const I of LIVE) I.dirty = true; kick(); };
  if(media.addEventListener) media.addEventListener("change", onMedia); else if(media.addListener) media.addListener(onMedia);

  window.f40Mascot = Object.freeze({mount, react});
})();
