"use strict";
/* =====================================================================
   FORMULA40 · extras.js — TENEASY шабыттандырған қосымша құралдар:
   1) f40SFX — WebAudio дыбыс әсерлері (сыртқы файлсыз, CSP 'self')
   2) f40Builder — «Құрастыр» формула конструкторы
   3) f40Tools — «Қаралама» (сызу тақтасы) және «Калькулятор»
   4) f40Warmup — «Зейін жаттығуы» (15 сек фокус-ойын)
   ===================================================================== */

/* ---------- 1) ДЫБЫС (WebAudio) ---------- */
window.f40SFX = (function(){
  let ctx = null, muted = false;
  function ac(){
    if(muted) return null;
    if(!ctx){
      const C = window.AudioContext || window.webkitAudioContext;
      if(C) try{ ctx = new C(); }catch(e){}
    }
    if(ctx && ctx.state === "suspended") try{ ctx.resume(); }catch(e){}
    return ctx;
  }
  function tone(freq, dur, type = "sine", vol = 0.08, delay = 0){
    const c = ac(); if(!c) return;
    try{
      const t0 = c.currentTime + delay;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    }catch(e){}
  }
  return {
    setMuted(m){ muted = !!m; },
    isMuted(){ return muted; },
    click(){ tone(540, 0.045, "sine", 0.04); },
    ok(){ tone(523.25, 0.11, "triangle", 0.08, 0); tone(659.25, 0.14, "triangle", 0.08, 0.07); },
    bad(){ tone(220, 0.12, "sawtooth", 0.045, 0); tone(185, 0.16, "sawtooth", 0.04, 0.08); },
    win(){ tone(523.25, 0.11, "triangle", 0.08, 0); tone(659.25, 0.11, "triangle", 0.08, 0.09); tone(783.99, 0.18, "triangle", 0.09, 0.18); }
  };
})();

/* ---------- 2) ФОРМУЛА ҚҰРАСТЫРУШЫ («Құрастыр») ---------- */
window.f40Builder = (function(){
  function readBalancedSpan(str, start){
    let depth = 0, j = start;
    while(j < str.length){
      if(str.startsWith("<span", j)) depth++;
      else if(str.startsWith("</span>", j)){
        depth--; j += 7;
        if(depth === 0) return j;
        continue;
      }
      j++;
    }
    return j;
  }
  function tokenize(html){
    const tokens = [];
    let i = 0;
    while(i < html.length){
      if(html[i] === " " || html[i] === "\u00a0"){ i++; continue; }
      if(html.startsWith("<span", i)){
        let end = readBalancedSpan(html, i);
        while(html.startsWith("<sub>", end) || html.startsWith("<sup>", end)){
          const tag = html.startsWith("<sub>", end) ? "</sub>" : "</sup>";
          const k = html.indexOf(tag, end);
          end = k >= 0 ? k + tag.length : end;
        }
        tokens.push(html.slice(i, end));
        i = end;
        continue;
      }
      if(html.startsWith("<i>", i)){
        let end = html.indexOf("</i>", i);
        end = end >= 0 ? end + 4 : i + 3;
        while(html.startsWith("<sub>", end) || html.startsWith("<sup>", end)){
          const tag = html.startsWith("<sub>", end) ? "</sub>" : "</sup>";
          const k = html.indexOf(tag, end);
          end = k >= 0 ? k + tag.length : end;
        }
        tokens.push(html.slice(i, end));
        i = end;
        continue;
      }
      if("+−=·(),/".includes(html[i])){
        tokens.push(html[i]);
        i++;
        continue;
      }
      let j = i;
      while(j < html.length && !(" +−=·(),/<".includes(html[j]))) j++;
      let tok = html.slice(i, j);
      while(html.startsWith("<sup>", j) || html.startsWith("<sub>", j)){
        const tag = html.startsWith("<sub>", j) ? "</sub>" : "</sup>";
        const k = html.indexOf(tag, j);
        if(k >= 0){ tok += html.slice(j, k + tag.length); j = k + tag.length; } else break;
      }
      if(tok) tokens.push(tok);
      i = j;
    }
    return tokens;
  }
  const plain = h => String(h).replace(/<[^>]+>/g, "").replace(/\s+/g, "");
  function buildPuzzle(f){
    const all = tokenize(f.f);
    const eqIdx = all.indexOf("=");
    let prefixHtml = "", answer = all;
    if(eqIdx === 1 && all.length - eqIdx - 1 >= 2){
      prefixHtml = all[0] + " = ";
      answer = all.slice(2);
    }
    const ansSet = new Set(answer.map(plain));
    const pool = [];
    for(const w of (f.wrongs || [])){
      for(const tk of tokenize(w)){
        const p = plain(tk);
        if(p && !ansSet.has(p) && !pool.some(x => plain(x) === p)) pool.push(tk);
      }
    }
    const fallbacks = ["2", "π", "<i>h</i>", "<i>r</i>", '<span class="fr"><span>1</span><span>3</span></span>', '<span class="fn">cos</span>'];
    for(const fb of fallbacks){
      if(pool.length >= 4) break;
      const p = plain(fb);
      if(!ansSet.has(p) && !pool.some(x => plain(x) === p)) pool.push(fb);
    }
    const distractors = shuffle(pool).slice(0, Math.min(3, Math.max(2, Math.floor(answer.length / 2))));
    const chips = shuffle(answer.map((h, i) => ({id: i, h, ok: true})).concat(distractors.map((h, i) => ({id: 100 + i, h, ok: false}))));
    return {prefixHtml, answer, chips};
  }
  /* Қатардағы дәл сәйкестік немесе таза көбейтінді/қосынды ауыстырымдылығы (мыс. a·b == b·a) */
  function isMatch(picked, answer){
    if(picked.length !== answer.length) return false;
    const a = picked.map(plain), b = answer.map(plain);
    if(a.join("") === b.join("")) return true;
    /* Егер тек '·' немесе тек '+' болса (минус, бөлу, жақша, '=' жоқ), мультижиынтықты тексереміз */
    const ops = b.filter(x => "+−=·(),/".includes(x));
    if(ops.length && (ops.every(x => x === "·") || ops.every(x => x === "+"))){
      return a.slice().sort().join("|") === b.slice().sort().join("|");
    }
    return false;
  }
  return {tokenize, buildPuzzle, isMatch};
})();

/* ---------- 3) ҚАРАЛАМА ЖӘНЕ КАЛЬКУЛЯТОР ---------- */
window.f40Tools = (function(){
  /* Қауіпсіз математикалық өрнек есептегіш (eval/Function жоқ — CSP толық сақталады) */
  function evalMath(expr){
    const s = String(expr).replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, String(Math.PI));
    let pos = 0;
    const peek = () => { while(s[pos] === " ") pos++; return s[pos] || ""; };
    function parseExpr(){
      let v = parseTerm();
      while(peek() === "+" || peek() === "-"){
        const op = s[pos++];
        const r = parseTerm();
        v = op === "+" ? v + r : v - r;
      }
      return v;
    }
    function parseTerm(){
      let v = parseFactor();
      while(peek() === "*" || peek() === "/"){
        const op = s[pos++];
        const r = parseFactor();
        v = op === "*" ? v * r : v / r;
      }
      return v;
    }
    function parseFactor(){
      const c = peek();
      if(c === "+"){ pos++; return parseFactor(); }
      if(c === "-"){ pos++; return -parseFactor(); }
      if(c === "√"){ pos++; return Math.sqrt(parseFactor()); }
      let v;
      if(c === "("){
        pos++;
        v = parseExpr();
        if(peek() === ")") pos++;
      } else {
        const m = /^\d+(?:\.\d+)?/.exec(s.slice(pos));
        if(!m) throw new Error("NaN");
        v = parseFloat(m[0]);
        pos += m[0].length;
      }
      if(peek() === "²"){ pos++; v = v * v; }
      return v;
    }
    const res = parseExpr();
    if(!Number.isFinite(res)) throw new Error("NaN");
    return Math.round(res * 1e8) / 1e8;
  }

  function mountCalc(box){
    let expr = "";
    box.innerHTML = `<div class="tcalc">
      <div class="tc-disp" id="tc-disp" aria-live="polite">0</div>
      <div class="tc-grid">
        <button type="button" class="fn" data-k="C">C</button>
        <button type="button" class="fn" data-k="(">(</button>
        <button type="button" class="fn" data-k=")">)</button>
        <button type="button" class="op" data-k="÷">÷</button>
        <button type="button" data-k="7">7</button>
        <button type="button" data-k="8">8</button>
        <button type="button" data-k="9">9</button>
        <button type="button" class="op" data-k="×">×</button>
        <button type="button" data-k="4">4</button>
        <button type="button" data-k="5">5</button>
        <button type="button" data-k="6">6</button>
        <button type="button" class="op" data-k="−">−</button>
        <button type="button" data-k="1">1</button>
        <button type="button" data-k="2">2</button>
        <button type="button" data-k="3">3</button>
        <button type="button" class="op" data-k="+">+</button>
        <button type="button" class="fn" data-k="√(">√</button>
        <button type="button" data-k="0">0</button>
        <button type="button" data-k=".">.</button>
        <button type="button" class="eq" data-k="=">=</button>
        <button type="button" class="fn" data-k="π">π</button>
        <button type="button" class="fn" data-k="²">x²</button>
        <button type="button" class="fn" data-k="⌫" style="grid-column:span 2">⌫ Өшіру</button>
      </div>
    </div>`;
    const disp = $("#tc-disp", box);
    const paint = v => { disp.textContent = v || "0"; };
    for(const b of $$("button", box)) b.addEventListener("click", () => {
      const k = b.dataset.k;
      if(k === "C"){ expr = ""; paint("0"); return; }
      if(k === "⌫"){ expr = expr.slice(0, -1); paint(expr); return; }
      if(k === "="){
        if(!expr) return;
        try{ const r = evalMath(expr); expr = String(r).replace("-", "−"); paint(expr); }
        catch(e){ paint("Қате"); expr = ""; }
        return;
      }
      expr += k;
      paint(expr);
    });
  }

  function mountScratchpad(box){
    box.innerHTML = `<div class="tpad">
      <div class="tp-bar">
        <div class="tp-cols" role="group" aria-label="Қалам түсі">
          <button type="button" class="tp-col on" data-c="ink" title="Негізгі" style="background:var(--ink)"></button>
          <button type="button" class="tp-col" data-c="accent" title="Жасыл" style="background:var(--accent)"></button>
          <button type="button" class="tp-col" data-c="orange" title="Қызғылт сары" style="background:var(--orange)"></button>
        </div>
        <div class="tp-acts">
          <button type="button" class="btn plain tp-btn" id="tp-undo">Артқа</button>
          <button type="button" class="btn plain tp-btn" id="tp-clr">Тазалау</button>
        </div>
      </div>
      <canvas class="tp-cv" width="600" height="240" aria-label="Қаралама сызу тақтасы"></canvas>
    </div>`;
    const cv = $(".tp-cv", box), g = cv.getContext("2d");
    const getColor = key => {
      const cs = getComputedStyle(document.documentElement);
      return key === "accent" ? cs.getPropertyValue("--accent").trim()
        : key === "orange" ? cs.getPropertyValue("--orange").trim()
        : cs.getPropertyValue("--ink").trim();
    };
    let colorKey = "ink", drawing = false, strokes = [], cur = null;
    const pt = e => {
      const r = cv.getBoundingClientRect();
      return [(e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height)];
    };
    function redraw(){
      g.clearRect(0, 0, cv.width, cv.height);
      for(const st of strokes){
        if(st.pts.length < 2) continue;
        g.strokeStyle = getColor(st.c);
        g.lineWidth = 3;
        g.lineCap = "round";
        g.lineJoin = "round";
        g.beginPath();
        g.moveTo(st.pts[0][0], st.pts[0][1]);
        for(let i = 1; i < st.pts.length; i++) g.lineTo(st.pts[i][0], st.pts[i][1]);
        g.stroke();
      }
    }
    cv.addEventListener("pointerdown", e => {
      if(e.button > 0) return;
      drawing = true;
      cv.setPointerCapture(e.pointerId);
      cur = {c: colorKey, pts: [pt(e)]};
      strokes.push(cur);
      if(strokes.length > 25) strokes.shift();
    });
    cv.addEventListener("pointermove", e => {
      if(!drawing || !cur) return;
      cur.pts.push(pt(e));
      redraw();
    });
    const stop = () => { drawing = false; cur = null; };
    cv.addEventListener("pointerup", stop);
    cv.addEventListener("pointercancel", stop);
    for(const b of $$(".tp-col", box)) b.addEventListener("click", () => {
      colorKey = b.dataset.c;
      for(const x of $$(".tp-col", box)) x.classList.toggle("on", x === b);
    });
    $("#tp-undo", box).addEventListener("click", () => { strokes.pop(); redraw(); });
    $("#tp-clr", box).addEventListener("click", () => { strokes = []; redraw(); });
  }

  return {mountCalc, mountScratchpad};
})();

/* ---------- 4) ЗЕЙІН ЖАТТЫҒУЫ (15 сек Струп-ойын) ---------- */
window.f40Warmup = (function(){
  const COLORS = [
    {name: "Жасыл", css: "var(--accent)"},
    {name: "Сары", css: "var(--orange)"},
    {name: "Күлгін", css: "var(--indigo)"},
    {name: "Қызыл", css: "var(--red)"}
  ];
  function mount(box, onClose){
    let score = 0, total = 0, left = 15, timer = 0, cur = null;
    function next(){
      const word = pick(COLORS), ink = pick(COLORS);
      cur = {word, ink};
      const wEl = $("#wu-word", box);
      if(wEl){ wEl.textContent = word.name; wEl.style.color = ink.css; }
      const scEl = $("#wu-sc", box);
      if(scEl) scEl.textContent = `${score} / ${total}`;
    }
    function stop(){ clearInterval(timer); timer = 0; }
    box.innerHTML = `<div class="card warmup">
      <div class="wu-top"><span>Зейін жаттығуы</span><b id="wu-t">15с</b><span id="wu-sc">0 / 0</span></div>
      <p class="wu-hint">Сөзге емес, <b>әріптің түсіне</b> бас!</p>
      <div class="wu-word" id="wu-word"></div>
      <div class="wu-btns">${COLORS.map((c, i) => `<button type="button" class="wu-btn" data-i="${i}" style="--wc:${c.css}">${c.name}</button>`).join("")}</div>
      <button type="button" class="linkbtn" id="wu-exit">Тестке қайту</button>
    </div>`;
    next();
    timer = setInterval(() => {
      left--;
      const tEl = $("#wu-t", box);
      if(tEl) tEl.textContent = left + "с";
      if(left <= 0){
        stop();
        if(window.f40SFX) window.f40SFX.win();
        box.innerHTML = `<div class="card res">
          <h2>Зейін қызды!</h2>
          <p>15 секундта <b>${total}</b> жауаптан <b>${score}</b> дұрыс. Ми тестке дайын.</p>
          <div class="row" style="display:flex;gap:8px;justify-content:center;margin-top:14px">
            <button type="button" class="btn" id="wu-done">Тестке өту</button>
            <button type="button" class="btn plain" id="wu-again">Тағы 15с</button>
          </div>
        </div>`;
        $("#wu-done", box).addEventListener("click", onClose);
        $("#wu-again", box).addEventListener("click", () => mount(box, onClose));
      }
    }, 1000);
    for(const b of $$(".wu-btn", box)) b.addEventListener("click", () => {
      const picked = COLORS[+b.dataset.i];
      total++;
      if(picked === cur.ink){ score++; if(window.f40SFX) window.f40SFX.ok(); }
      else if(window.f40SFX) window.f40SFX.bad();
      next();
    });
    $("#wu-exit", box).addEventListener("click", () => { stop(); onClose(); });
    return stop;
  }
  return {mount};
})();
