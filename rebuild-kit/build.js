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

// ---------- load questions ----------
const Q = [];
for (let n = 1; n <= 9; n++) {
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
const norm = s => String(s).toLowerCase().replace(/[\s"'\[\]]/g, "");
const matches = (res, opt) => {
  if (res === "INFINITE") return /infinite/i.test(opt);
  if (res.startsWith("ERROR")) return /error/i.test(opt) && !/then an error/i.test(opt);
  return norm(res) === norm(opt);
};

// ---------- verify answer keys ----------
let checked = 0; const problems = [];
Q.forEach((q, idx) => {
  const ans = Array.isArray(q.a) ? q.a : [q.a];
  if (q.nocheck) return; // hand-verified (output differs only by spacing, or answer is a count)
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

// ---------- build ----------
const slim = Q.map(q => { const o = { t: q.t, d: q.d, s: q.s, o: q.o, a: q.a, e: q.e }; if (q.q) o.q = q.q.replace(/<MISSING>/g, "&lt;MISSING&gt;"); if (q.c) o.c = q.c; if (q.out) o.out = 1; if (q.multi) o.multi = 1; if (q.codeOpts) o.codeOpts = 1; return o; });
const j = x => JSON.stringify(x).replace(/<\//g, "<\\/");
const html = read("template.html").replace("__QDATA__", () => j(slim)).replace("__LESSONS__", () => j(LESSONS)).replace("__MISTAKES__", () => j(MISTAKES));
fs.writeFileSync(path.join(D, "index.html"), html);

console.log(`Built index.html: ${slim.length} questions, ${LESSONS.length} lessons, ${MISTAKES.length} traps (${Math.round(html.length / 1024)} KB)`);
console.log(`Answer keys auto-checked: ${checked}`);
if (problems.length) { console.log("\nCHECK THESE (possible wrong answer keys):"); problems.forEach(p => console.log("  " + p)); }
else console.log("All checked answer keys are correct.");
