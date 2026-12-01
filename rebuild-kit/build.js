// CSP Study Site builder
// Usage:  node build.js
// Reads: template.html, q1.js..q9.js (questions), learn.js (lessons), mistakes.js (traps)
// Writes: index.html (upload this to GitHub Pages)
// It also VERIFIES every question's answer key by actually running the code.

const fs = require("fs");
const path = require("path");
const D = __dirname;
const read = f => fs.readFileSync(path.join(D, f), "utf8");
const exists = f => fs.existsSync(path.join(D, f));

// ---------- AP pseudocode interpreter ----------
const APL = new Function(read("apl.js") + "; return APL;")();

// ---------- load questions ----------
const Q = [];
for (let n = 1; n <= 12; n++) {
  const f = "q" + n + ".js";
  if (exists(f)) new Function("Q", read(f))(Q);
}

// ---------- run code safely (App Lab + AP helpers) ----------
function runCode(code) {
  const logs = [];
  const fmt = v => Array.isArray(v) ? JSON.stringify(v) : String(v);
  const guarded = code.replace(/(while\s*\([^{]*\)\s*\{|for\s*\([^{]*\)\s*\{)/g, '$1 if(++__g>200000) throw new Error("INF");');
  const pre = `var __g=0;
  function appendItem(l,v){l.push(v);} function insertItem(l,i,v){l.splice(i,0,v);} function removeItem(l,i){l.splice(i,1);}
  function G(l,i){ if(!(Number.isInteger(i)) || i<1 || i>l.length) throw new Error("APERR"); return l[i-1]; }
  function S(l,i,v){ if(i<1||i>l.length) throw new Error("APERR"); l[i-1]=v; }
  function INSERT(l,i,v){ if(i<1||i>l.length) throw new Error("APERR"); l.splice(i-1,0,v); }
  function REMOVE(l,i){ if(i<1||i>l.length) throw new Error("APERR"); l.splice(i-1,1); }
  function APPEND(l,v){ l.push(v);} function LENGTH(l){ return l.length; }
  function DISPLAY(v){ __log(v); } var console={log:function(v){__log(v);}};
  function setText(){} function setProperty(){} function onEvent(){} function randomNumber(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  `;
  try { new Function("__log", pre + guarded)(v => logs.push(fmt(v))); }
  catch (e) { return String(e.message).includes("INF") ? "INFINITE" : "ERROR:" + e.message; }
  return logs.join(" ");
}
function runApp(code, opt) {
  opt = opt || {};
  const lines = [], el = {}, handlers = [];
  const fmt = v => Array.isArray(v) ? JSON.stringify(v).replace(/,/g, ", ") : String(v);
  const guarded = code.replace(/(while\s*\([^{]*\)\s*\{|for\s*\([^{]*\)\s*\{)/g, '$1 if(++__g>200000) throw new Error("INF");');
  const api = {
    __log: (...a) => lines.push(a.map(fmt).join(" ")),
    setText: (id, v) => { el[id] = String(v); }, getText: id => (id in el ? el[id] : ""), getNumber: id => Number(id in el ? el[id] : 0),
    setProperty: (id, p, v) => { el[id + "." + p] = v; }, onEvent: (id, ev, fn) => handlers.push({ id, ev, fn }),
    setScreen: id => { el.__screen = id; }, appendItem: (l, v) => l.push(v), insertItem: (l, i, v) => l.splice(i, 0, v), removeItem: (l, i) => l.splice(i, 1),
    randomNumber: (a, b) => (opt.rand ? opt.rand(a, b) : a + Math.floor(Math.random() * (b - a + 1))),
    getColumn: (t, c) => ((opt.tables || {})[t + "." + c] || []).slice()
  };
  Object.assign(el, opt.init || {});
  const pre = "var __g=0; var console={log:function(){__log.apply(null,arguments);}};";
  const names = Object.keys(api);
  let err = null;
  try {
    new Function(...names, pre + guarded).apply(null, names.map(n => api[n]));
    for (const c of (opt.clicks || [])) { const h = handlers.filter(x => x.id === c); if (!h.length) throw new Error("no handler for " + c); h.forEach(x => x.fn()); }
  } catch (e) { err = String(e.message).includes("INF") ? "INFINITE" : "ERROR: " + e.message; }
  return { lines, el, err, text: err ? (lines.length ? lines.join("\n") + "\n" : "") + err : lines.join("\n") };
}
const norm = s => String(s).toLowerCase().replace(/[\s"'\[\]]/g, "");
const matches = (res, opt) => {
  if (res === "INFINITE") return /infinite/i.test(opt);
  if (res.startsWith("ERROR")) return /error/i.test(opt) && !/then an error/i.test(opt);
  return norm(res) === norm(opt);
};

// ---------- AP-style checker (runs the AP code that is SHOWN to the student) ----------
function apResultText(r) { if (r.kind === "INFINITE") return "INFINITE"; if (r.kind) return "ERROR"; return r.text; }
function subMissing(code, opt) { return code.replace(/<MISSING[^>]*>/, opt); }
function atGoal(r, q) { if (r.kind) return false; const w = r.world; const g = q.goal || q.grid.goal; if (!g) return false; if (w.r !== g[0] || w.c !== g[1]) return false; if (g[2] && w.d !== g[2]) return false; return true; }
function apCheck(q, idx) {
  const ans = (Array.isArray(q.a) ? q.a : [q.a]).slice().sort();
  let good = null, detail = "";
  const hasMissing = q.c && /<MISSING/.test(q.c);
  const codeFor = opt => hasMissing ? subMissing(q.c, opt) : opt;
  if (q.og) { // stem code, options are robot end positions
    const r = APL.run(q.c, { grid: q.grid, vars: q.vars });
    if (r.kind) { good = []; detail = r.err; }
    else { const w = r.world; good = q.og.map((g, k) => (g[0] === w.r && g[1] === w.c && (!g[2] || g[2] === w.d)) ? k : -1).filter(k => k >= 0); detail = `robot ends at row ${w.r}, col ${w.c}, facing ${w.d}`; }
  } else if (q.grid && (q.codeOpts || hasMissing)) { // options are code; which reach the goal
    good = []; q.o.forEach((o, k) => { const r = APL.run(codeFor(q.ocode ? q.ocode[k] : o), { grid: q.grid, vars: q.vars }); if (atGoal(r, q)) good.push(k); detail += `[${k}: ${r.kind ? r.kind : r.world.r + "," + r.world.c + r.world.d}] `; });
  } else if (q.cases) { // options are code (or fill MISSING); must pass every case
    good = []; q.o.forEach((o, k) => { const src = codeFor(q.ocode ? q.ocode[k] : o); const ok = q.cases.every(cs => { const r = APL.run(src, { vars: JSON.parse(JSON.stringify(cs.vars || {})) }); const got = apResultText(r); return got === cs.expect || norm(got) === norm(cs.expect); }); if (ok) good.push(k); });
  } else if (q.out && q.c) {
    const r = APL.run(q.c, { vars: q.vars });
    const res = apResultText(r);
    good = q.o.map((o, k) => matches(res, o) ? k : -1).filter(k => k >= 0); detail = `printed "${res}" ${r.err || ""}`;
  } else return false;
  if (JSON.stringify(good.sort()) !== JSON.stringify(ans)) problems.push(`#${idx} (${q.t}): working options = ${JSON.stringify(good)}, answer key = ${JSON.stringify(ans)}  ${detail}`);
  return true;
}

// ---------- verify answer keys ----------
let checked = 0; const problems = [];
Q.forEach((q, idx) => {
  const ans = Array.isArray(q.a) ? q.a : [q.a];
  if (q.nocheck) return;
  if (q.ap && q.s === "ap" && !q.js) { if (apCheck(q, idx)) checked++; return; }
  if (q.s === "js" && q.c && (q.xo !== undefined || q.lines || q.screen)) {
    checked++;
    const r = runApp(q.c, { clicks: q.clicks, init: q.init, tables: q.tables, rand: q.randv ? (() => { let k = 0; return () => q.randv[k++ % q.randv.length]; })() : null });
    const actual = q.screen ? (r.err ? r.err : (r.el[q.screen] !== undefined ? r.el[q.screen] : "")) : r.text;
    if (q.xo !== undefined) { if (String(q.xo).trim() !== String(actual).trim() && !(String(q.xo).startsWith("ERROR") && String(actual).startsWith("ERROR"))) problems.push(`#${idx} (${q.t}): xo says ${JSON.stringify(q.xo)} but the code actually gives ${JSON.stringify(actual)}`); return; }
    const good = q.o.map((o, k) => String(o).trim() === String(actual).trim() ? k : -1).filter(k => k >= 0);
    if (JSON.stringify(good) !== JSON.stringify(ans)) problems.push(`#${idx} (${q.t}): exact output ${JSON.stringify(actual)} matches options ${JSON.stringify(good)}, key ${JSON.stringify(ans)}`);
    return;
  } // hand-verified (output differs only by spacing, or answer is a count)
  if (q.vo && q.vo.custom) { checked++; const r = runCode(q.vo.custom); if (norm(r) !== norm(q.vo.expect)) problems.push(`#${idx}: custom check got "${r}", expected "${q.vo.expect}"`); return; }
  if (q.vo && q.vo.setup !== undefined && !q.vo.expr) {
    checked++; const good = [];
    q.o.forEach((opt, k) => { const r = runCode(q.vo.setup + "\n" + opt + "\n" + (q.vo.after || "")); if (r === q.vo.expect || norm(r) === norm(q.vo.expect)) good.push(k); });
    if (JSON.stringify(good) !== JSON.stringify(ans)) problems.push(`#${idx}: options that work = ${JSON.stringify(good)}, answer key = ${JSON.stringify(ans)}`);
    return;
  }
  let code = null;
  if (q.s === "js" && q.out && q.c) code = q.c;
  if (q.s === "ap" && q.js) code = q.js;
  if (!code) return;
  checked++;
  const r = runCode(code);
  const good = q.o.map((o, k) => matches(r, o) ? k : -1).filter(k => k >= 0);
  if (JSON.stringify(good) !== JSON.stringify(ans)) problems.push(`#${idx}: code printed "${r}" -> matching options ${JSON.stringify(good)}, answer key ${JSON.stringify(ans)}  (spacing-only differences like "45" vs "4 5" are OK)`);
});

// ---------- convert old questions: separate console.logs become separate LINES ----------
let converted = 0;
Q.forEach(q => {
  if (q.s !== "js" || !q.out || !q.c || q.lines || q.xo !== undefined || q.multi) return;
  const r = runApp(q.c, {});
  if (r.err || r.lines.length < 2) return;
  if (!r.lines.every(l => l.length && !/\s/.test(l))) { q.sp = 1; return; }
  const tok = String(q.o[q.a]).trim().split(/\s+/);
  if (tok.join("\n") !== r.lines.join("\n")) { q.sp = 1; return; }
  q.o = q.o.map(o => /infinite|error|nothing|undefined is|loop/i.test(o) ? o : String(o).trim().split(/\s+/).join("\n"));
  q.lines = 1; converted++;
});
console.log("Old questions converted to line-by-line output: " + converted);

// ---------- step-through traces for lessons ----------
function fmtV(v) { if (Array.isArray(v)) return "[" + v.map(x => typeof x === "string" ? '"' + x + '"' : fmtV(x)).join(", ") + "]"; if (typeof v === "string") return '"' + v + '"'; return String(v); }
function makeTrace(code, vars) {
  const L = code.split("\n");
  const inst = L.map((ln, i) => {
    const t = ln.trim();
    if (/^(while|for)\s*\(.*\)\s*\{\s*$/.test(t)) return ln + ` __t(${i});`;
    if (/^if\s*\(.*\)\s*\{/.test(t)) return `__t(${i}); ` + ln;
    if (/^\}?\s*else/.test(t)) return ln;
    if (/;\s*$/.test(t) && !/^function/.test(t)) return ln + ` __t(${i});`;
    return ln;
  }).join("\n");
  const snap = "function __snap(){return {" + vars.map((v, k) => `"${k}": (function(){try{var __v=(${v}); return __v===undefined?${/^\w+$/.test(v) ? '"—"' : '"undefined"'}:__fmt(__v);}catch(e){return "—";}})()`).join(",") + "};}";
  const pre = `var __steps=[];var __out=[];var __g=0;
  function appendItem(l,v){l.push(v);} function insertItem(l,i,v){l.splice(i,0,v);} function removeItem(l,i){l.splice(i,1);}
  var console={log:function(v){__out.push(typeof v==='string'?v:__fmt(v));}};
  function setText(){}
  ${snap}
  function __t(l){ if(++__g>500) throw new Error("too many steps"); var s=__snap(); __steps.push({l:l, v:s, o:__out.slice()}); }
  `;
  const f = new Function("__fmt", pre + inst + "\n;return __steps;");
  return f(fmtV).map(s => ({ l: s.l, v: vars.map((_, k) => s.v[k]), o: s.o }));
}
const LESSONS = new Function(read("learn.js") + "; return LESSONS;")();
for (const les of LESSONS) for (const b of les.blocks) if (b.type === "trace") b.steps = makeTrace(b.code, b.vars);
const MISTAKES = new Function(read("mistakes.js") + "; return MISTAKES;")();
MISTAKES.forEach(m => { if (m.qfind) { const f = m.qfind; const re = f.re ? new RegExp(f.re, "i") : null; m.qids = []; Q.forEach((q, i) => { if (f.t && !f.t.includes(q.t)) return; if (f.multi && !q.multi) return; if (re && !re.test([q.q, q.c, (q.o || []).join(" "), q.e].join(" "))) return; m.qids.push(i); }); m.qids = m.qids.slice(0, 25); delete m.qfind; } });
const emptyTraps = MISTAKES.filter(m => !m.qids.length).map(m => m.id); if (emptyTraps.length) console.log("Traps with no questions yet: " + emptyTraps.join(", "));

// ---------- build ----------
const slim = Q.map(q => { const o = { t: q.t, d: q.d, s: q.s, o: q.o, a: q.a, e: q.e }; if (q.q) o.q = q.q.replace(/<MISSING>/g, "&lt;MISSING&gt;"); if (q.c) o.c = q.c; if (q.out) o.out = 1; if (q.multi) o.multi = 1; if (q.codeOpts) o.codeOpts = 1;
  ["ap", "pre", "grid", "og", "fig", "ofig", "blk", "fixed", "vars", "lines", "sp", "fmt", "screen", "clicks", "init"].forEach(k => { if (q[k] !== undefined) o[k] = q[k]; });
  if (q.ap && q.grid && q.goal) o.grid = Object.assign({}, q.grid, { goal: q.goal });
  return o; });
const j = x => JSON.stringify(x).replace(/<\//g, "<\\/");
const html = read("template.html").replace("__APL__", () => read("apl.js")).replace("__QDATA__", () => j(slim)).replace("__LESSONS__", () => j(LESSONS)).replace("__MISTAKES__", () => j(MISTAKES));
fs.writeFileSync(path.join(D, "index.html"), html);

console.log(`Built index.html: ${slim.length} questions, ${LESSONS.length} lessons, ${MISTAKES.length} traps (${Math.round(html.length / 1024)} KB)`);
console.log(`Answer keys auto-checked: ${checked}`);
const apN = Q.filter(q => q.ap).length; console.log(`AP-style questions: ${apN}`);
const miss = []; Q.forEach((q, i) => { if (!q.o || q.a === undefined || !q.e || !q.t || !q.d || !q.s) miss.push(i); if (q.multi && (!Array.isArray(q.a) || q.a.length !== 2)) miss.push(i + "(multi)"); }); if (miss.length) console.log("MALFORMED questions: " + miss.join(", "));
if (problems.length) { console.log("\nCHECK THESE (possible wrong answer keys):"); problems.forEach(p => console.log("  " + p)); }
else console.log("All checked answer keys are correct.");
