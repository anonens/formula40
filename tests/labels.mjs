/* Сурет белгілерінің қиылысуын тексеру (npm test-ке кірмейді — браузер керек).
   node tests/labels.mjs [тақырып|формула ...] [--quiz N] [--card-scale K] [--shot бума]
   --shot — ескерту шыққан суреттерді (белгінің қорабы қызыл) PNG етіп сақтайды.
   Әр формула үшін: шығарылу қадамдары, ағаштағы карта, N тест суреті (gen), интерактивтің әр сырғытпа мәні.
   Белгінің (<text>) қорабы сызықтармен (line, polygon, path, circle, ellipse, rect) және басқа белгілермен салыстырылады.
   Ескерту шықса — белгінің орнын түзет (core.js: placeLab, edgeLab, labAt …). Playwright керек: require("playwright"). */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2), only = [], opt = {quiz: 40, cardScale: 1.3, shot: ""};
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--quiz") opt.quiz = +args[++i];
  else if (args[i] === "--card-scale") opt.cardScale = +args[++i];
  else if (args[i] === "--shot") opt.shot = args[++i];
  else if (args[i] === "--why") opt.why = true;
  else only.push(args[i]);
}
const MIME = {".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".png": "image/png", ".webmanifest": "application/manifest+json"};
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {"content-type": MIME[path.extname(f)] || "application/octet-stream"});
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => srv.listen(0, "127.0.0.1", r));
const port = srv.address().port;

const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 1280, height: 900}});
const errs = [];
page.on("pageerror", e => errs.push(e.message));
await page.goto(`http://127.0.0.1:${port}/`);
await page.waitForFunction(() => typeof TOPICS !== "undefined" && TOPICS.length > 0);

const out = await page.evaluate(({only, opt}) => {
  const SKIP = /\b(grid|grid0|af|hh|hr|hc)\b/;
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:0;top:0;width:600px;height:400px;z-index:-1";
  document.body.appendChild(host);
  /* элементтің нақты көрінуі: өзінің және ата-бабаларының opacity, display */
  const shown = (el, svg) => { for (let e = el; e && e !== svg.parentNode; e = e.parentNode) { const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity < .05) return false; } return true; };
  function check(svg, scale = 1){
    host.appendChild(svg);
    svg.style.width = "600px"; svg.style.height = "400px";
    const inv = svg.getScreenCTM().inverse(), toU = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(inv); return [p.x, p.y]; };
    const conv = el => { const m = svg.getScreenCTM().inverse().multiply(el.getScreenCTM()); return (x, y) => { const p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; }; };
    const segs = [];
    for (const el of svg.querySelectorAll("line, polygon, polyline, path, circle, ellipse, rect")) {
      if (SKIP.test(el.getAttribute("class") || "") || !shown(el, svg)) continue;
      const cs = getComputedStyle(el);
      if (cs.stroke === "none" || +cs.strokeOpacity < .05 || parseFloat(cs.strokeWidth) === 0) continue;
      const T = conv(el), cl = el.getAttribute("class") || el.tagName, add = pts => { for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i], pts[i + 1], cl, el]); };
      const tag = el.tagName;
      if (tag === "line") add([T(+el.getAttribute("x1"), +el.getAttribute("y1")), T(+el.getAttribute("x2"), +el.getAttribute("y2"))]);
      else if (tag === "polygon" || tag === "polyline") { const pts = Array.from(el.points, p => T(p.x, p.y)); if (tag === "polygon") pts.push(pts[0]); add(pts); }
      else if (tag === "rect") { const x = +el.getAttribute("x"), y = +el.getAttribute("y"), w = +el.getAttribute("width"), h = +el.getAttribute("height"); add([T(x, y), T(x + w, y), T(x + w, y + h), T(x, y + h), T(x, y)]); }
      else { let L = 0; try { L = el.getTotalLength(); } catch (e) {} if (!L) continue; const n = Math.max(2, Math.ceil(L / 3)), st = L / n; let run = [], prev = null;
        /* «M» бойынша бөлек ішкі жолдар: олардың арасындағы секіріс — сызық емес */
        for (let i = 0; i <= n; i++) { const q = el.getPointAtLength(L * i / n); if (prev && Math.hypot(q.x - prev.x, q.y - prev.y) > 2 * st + 1) { add(run); run = []; } run.push(T(q.x, q.y)); prev = q; }
        add(run); }
    }
    const boxes = [];
    for (const t of svg.querySelectorAll("text")) {
      if (!shown(t, svg) || !t.textContent.trim()) continue;
      const r = t.getBoundingClientRect(), [x0, y0] = toU(r.left, r.top), [x1, y1] = toU(r.right, r.bottom), h = y1 - y0;
      /* шрифттің қорабы әріптен үлкен: жоғарыдан 22%, төменнен 18% қысқартамыз.
         Картада белгі үлкен (scale): мәтін бекітілген жағынан (text-anchor) өседі, тігінен — түбінен жоғары қарай */
      const an = t.getAttribute("text-anchor") || "start", w = (x1 - x0) * scale, hs = h * scale, yb = y1 - .18 * h;
      const L0 = an === "middle" ? (x0 + x1 - w) / 2 : an === "end" ? x1 - w : x0;
      boxes.push({t, s: t.textContent.trim(), b: [L0 + 1, yb - .6 * hs, L0 + w - 1, yb]});
    }
    const hit = (P, Q, b) => { let t0 = 0, t1 = 1; const dx = Q[0] - P[0], dy = Q[1] - P[1];
      for (const [p, q] of [[-dx, P[0] - b[0]], [dx, b[2] - P[0]], [-dy, P[1] - b[1]], [dy, b[3] - P[1]]]) { if (p === 0) { if (q < 0) return false; continue; } const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } } return true; };
    const res = [], bad = [];
    for (const B of boxes) {
      /* вектордың белгісінің үстіндегі жебе (vlb) — белгінің өз бөлігі */
      const own = B.t.closest(".an"), nx = B.t.nextElementSibling, over = nx && nx.tagName === "path" && /\bmk\b/.test(nx.getAttribute("class") || "") ? nx : null;
      for (const [P, Q, cl, el] of segs) if (el !== over && hit(P, Q, B.b) && !(own && own.contains(el) && /\baf\b/.test(cl))) { res.push(`«${B.s}» × ${cl}` + (opt.why ? ` ‹${el.outerHTML.slice(0, 90)}›` : "")); bad.push(B.b); break; }
      const out = B.b[0] < -2 || B.b[1] < -2 || B.b[2] > 302 || B.b[3] > 202;
      if (out) { res.push(`«${B.s}» кенептен шығады`); bad.push(B.b); }
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].b, b = boxes[j].b, w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
      if (w > 1 && h > 1) { res.push(`«${boxes[i].s}» × «${boxes[j].s}»`); bad.push(a, b); }
    }
    if (res.length && opt.shot && shots.length < 300) shots.push({html: svg.outerHTML, bad, name: cur});
    svg.remove();
    return res;
  }
  const mk = html => { const d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; };
  const report = {}, count = {figs: 0}, shots = [];
  let cur = "";
  const put = (id, ctx, list) => { count.figs++; for (const x of list) { (report[id] = report[id] || {})[x] = (report[id][x] || new Set()).add(ctx); } };
  for (const T of TOPICS) for (const f of T.F) {
    if (only.length && !only.includes(T.id) && !only.includes(f.id)) continue;
    for (let s = 1; s <= f.steps.length; s++) { cur = f.id + " қадам " + s; put(f.id, "қадам " + s, check(stillFig(f.kind, {}, s))); }
    cur = f.id + " карта"; put(f.id, "карта", check(stillFig(f.kind, f.cardLb || {}, f.cardStep), opt.cardScale));
    if (f.gen) for (let i = 0; i < opt.quiz; i++) { const g = f.gen(); cur = f.id + " тест " + i; put(f.id, "тест", check(stillFig(f.kind, g.labels, g.step))); }
    if (f.play) {
      const pl = f.play, base = JSON.parse(JSON.stringify(pl.p)), sv = p => mk(`<svg class="fig pfig" viewBox="0 0 300 200">${pl.draw(p)}</svg>`);
      cur = f.id + " play"; put(f.id, "play", check(sv(JSON.parse(JSON.stringify(base)))));
      for (const s of pl.sl || []) for (let x = s.min; x <= s.max + 1e-9; x += s.step || 1) { const q = JSON.parse(JSON.stringify(base)); q[s.k] = +x.toFixed(4); cur = f.id + ` play ${s.k}=${+x.toFixed(2)}`; put(f.id, `play ${s.k}=${+x.toFixed(2)}`, check(sv(q))); }
    }
  }
  const lines = [];
  for (const [id, m] of Object.entries(report)) for (const [k, ctx] of Object.entries(m)) lines.push(`${id}: ${k}  [${Array.from(ctx).slice(0, 4).join(", ")}${ctx.size > 4 ? ", …" : ""}]`);
  return {lines, figs: count.figs, shots};
}, {only, opt});

for (const l of out.lines) console.log(l);
if (opt.shot && out.shots.length) {
  fs.mkdirSync(opt.shot, {recursive: true});
  for (const [i, sh] of out.shots.entries()) {
    await page.evaluate(sh => {
      let d = document.getElementById("lbshot");
      if (!d) { d = document.createElement("div"); d.id = "lbshot"; d.style.cssText = "position:fixed;left:0;top:0;width:600px;height:400px;z-index:99;background:var(--card)"; document.body.appendChild(d); }
      d.innerHTML = sh.html;
      const svg = d.firstElementChild; svg.style.width = "600px"; svg.style.height = "400px";
      for (const b of sh.bad) svg.insertAdjacentHTML("beforeend", `<rect x="${b[0]}" y="${b[1]}" width="${b[2] - b[0]}" height="${b[3] - b[1]}" fill="none" stroke="red" stroke-width=".8"/>`);
    }, sh);
    await page.locator("#lbshot").screenshot({path: path.join(opt.shot, `${String(i).padStart(3, "0")} ${sh.name.replace(/[^\p{L}\p{N}=.-]+/gu, "_")}.png`)});
  }
  console.log(`суреттер: ${opt.shot} (${out.shots.length})`);
}
console.log(`${out.lines.length ? "⚠" : "✓"} ${out.figs} сурет, ${out.lines.length} ескерту` + (errs.length ? `; беттегі қателер: ${errs.join("; ")}` : ""));
await browser.close();
srv.close();
