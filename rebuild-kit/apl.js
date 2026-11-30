// AP CSP pseudocode interpreter + block renderer + robot world.
// Works in the browser (inlined into index.html) and in Node (build.js).
var APL = (function () {
  var KW = { IF: 1, ELSE: 1, REPEAT: 1, TIMES: 1, UNTIL: 1, FOR: 1, EACH: 1, IN: 1, PROCEDURE: 1, RETURN: 1, AND: 1, OR: 1, NOT: 1, MOD: 1 };
  function tokenize(src) {
    var t = [], i = 0, n = src.length;
    while (i < n) {
      var ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === "/" && src[i + 1] === "/") { while (i < n && src[i] !== "\n") i++; continue; }
      if (src.slice(i, i + 8) === "<MISSING") { var jm = src.indexOf(">", i); if (jm < 0) jm = n - 1; t.push({ k: "miss", v: src.slice(i + 1, jm) }); i = jm + 1; continue; }
      if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(src[i + 1]))) { var j = i; while (j < n && /[0-9.]/.test(src[j])) j++; t.push({ k: "num", v: parseFloat(src.slice(i, j)) }); i = j; continue; }
      if (/[A-Za-z_]/.test(ch)) { var j2 = i; while (j2 < n && /[A-Za-z0-9_]/.test(src[j2])) j2++; var w = src.slice(i, j2); if (KW[w]) t.push({ k: "kw", v: w }); else if (w === "true" || w === "false") t.push({ k: "bool", v: w === "true" }); else t.push({ k: "id", v: w }); i = j2; continue; }
      if (ch === '"' || ch === "\u201c" || ch === "\u201d") { var j3 = i + 1, s = ""; while (j3 < n && src[j3] !== '"' && src[j3] !== "\u201d" && src[j3] !== "\u201c") { s += src[j3]; j3++; } t.push({ k: "str", v: s }); i = j3 + 1; continue; }
      var two = src.slice(i, i + 2);
      if (two === "<-") { t.push({ k: "op", v: "\u2190" }); i += 2; continue; }
      if (two === "!=" ) { t.push({ k: "op", v: "\u2260" }); i += 2; continue; }
      if (two === ">=") { t.push({ k: "op", v: "\u2265" }); i += 2; continue; }
      if (two === "<=") { t.push({ k: "op", v: "\u2264" }); i += 2; continue; }
      if ("\u2190=\u2260<>\u2264\u2265+-*/()[]{},\u2212\u00d7".indexOf(ch) >= 0) {
        var v = ch; if (v === "\u2212") v = "-"; if (v === "\u00d7") v = "*";
        t.push({ k: "op", v: v }); i++; continue;
      }
      throw new Error("Unexpected character '" + ch + "'");
    }
    t.push({ k: "eof" });
    return t;
  }
  function parse(src) {
    var T = tokenize(src), p = 0;
    function pk(o) { return T[p + (o || 0)]; }
    function is(k, v, o) { var x = T[p + (o || 0)]; return x.k === k && (v === undefined || x.v === v); }
    function eat(k, v) { if (!is(k, v)) throw new Error("Expected " + (v || k) + " but found " + (pk().v !== undefined ? pk().v : pk().k)); return T[p++]; }
    function block() { eat("op", "{"); var b = []; while (!is("op", "}")) { if (is("eof")) throw new Error("Missing }"); b.push(stmt()); } eat("op", "}"); return b; }
    function cond() { return expr(); }
    function stmt() {
      if (is("miss")) { return { t: "miss", v: T[p++].v }; }
      if (is("kw", "IF")) { p++; var c = cond(); var th = block(), el = null; if (is("kw", "ELSE")) { p++; if (is("kw", "IF")) el = [stmt()]; else el = block(); } return { t: "if", c: c, th: th, el: el }; }
      if (is("kw", "REPEAT")) { p++; if (is("kw", "UNTIL")) { p++; var c2 = cond(); return { t: "until", c: c2, b: block() }; } var nE = expr(); eat("kw", "TIMES"); return { t: "times", n: nE, b: block() }; }
      if (is("kw", "FOR")) { p++; eat("kw", "EACH"); var v = eat("id").v; eat("kw", "IN"); var l = expr(); return { t: "each", v: v, l: l, b: block() }; }
      if (is("kw", "PROCEDURE")) { p++; var nm = eat("id").v; eat("op", "("); var ps = []; while (!is("op", ")")) { ps.push(eat("id").v); if (is("op", ",")) p++; } eat("op", ")"); return { t: "proc", name: nm, ps: ps, b: block() }; }
      if (is("kw", "RETURN")) { p++; var e = expr(); return { t: "ret", e: e }; }
      // assignment or expression statement
      var save = p;
      if (is("id")) {
        var target = { t: "var", n: T[p].v }; p++;
        var idx = null;
        if (is("op", "[")) { p++; idx = expr(); eat("op", "]"); }
        if (is("op", "\u2190")) { p++; var val = expr(); return idx ? { t: "setidx", n: target.n, i: idx, e: val } : { t: "set", n: target.n, e: val }; }
        p = save;
      }
      var ex = expr();
      return { t: "expr", e: ex };
    }
    function expr() { return orE(); }
    function orE() { var l = andE(); while (is("kw", "OR")) { p++; l = { t: "bin", o: "OR", l: l, r: andE() }; } return l; }
    function andE() { var l = notE(); while (is("kw", "AND")) { p++; l = { t: "bin", o: "AND", l: l, r: notE() }; } return l; }
    function notE() { if (is("kw", "NOT")) { p++; return { t: "not", e: notE() }; } return rel(); }
    function rel() { var l = add(); while (is("op") && ["=", "\u2260", "<", ">", "\u2264", "\u2265"].indexOf(pk().v) >= 0) { var o = T[p++].v; l = { t: "bin", o: o, l: l, r: add() }; } return l; }
    function add() { var l = mul(); while (is("op", "+") || is("op", "-")) { var o = T[p++].v; l = { t: "bin", o: o, l: l, r: mul() }; } return l; }
    function mul() { var l = una(); while (is("op", "*") || is("op", "/") || is("kw", "MOD")) { var o = T[p++].v; l = { t: "bin", o: o, l: l, r: una() }; } return l; }
    function una() { if (is("op", "-")) { p++; return { t: "neg", e: una() }; } return post(); }
    function post() {
      var e = prim();
      while (true) {
        if (is("op", "[")) { p++; var i = expr(); eat("op", "]"); e = { t: "idx", l: e, i: i }; continue; }
        break;
      }
      return e;
    }
    function prim() {
      var x = pk();
      if (x.k === "num") { p++; return { t: "lit", v: x.v }; }
      if (x.k === "str") { p++; return { t: "lit", v: x.v }; }
      if (x.k === "bool") { p++; return { t: "lit", v: x.v }; }
      if (x.k === "miss") { p++; return { t: "miss", v: x.v }; }
      if (is("op", "(")) { p++; var e = expr(); eat("op", ")"); return { t: "paren", e: e }; }
      if (is("op", "[")) { p++; var items = []; while (!is("op", "]")) { items.push(expr()); if (is("op", ",")) p++; } eat("op", "]"); return { t: "list", items: items }; }
      if (x.k === "id") {
        p++;
        if (is("op", "(")) { p++; var args = []; while (!is("op", ")")) { args.push(expr()); if (is("op", ",")) p++; } eat("op", ")"); return { t: "call", n: x.v, a: args }; }
        return { t: "var", n: x.v };
      }
      throw new Error("Unexpected " + (x.v !== undefined ? x.v : x.k));
    }
    var prog = [];
    while (!is("eof")) prog.push(stmt());
    return prog;
  }

  // ---------- robot world ----------
  var DIRS = ["N", "E", "S", "W"], DR = { N: -1, E: 0, S: 1, W: 0 }, DC = { N: 0, E: 1, S: 0, W: -1 };
  function makeWorld(g) {
    if (!g) return null;
    var w = { rows: g.r, cols: g.c, r: g.bot[0], c: g.bot[1], d: g.bot[2], walls: {}, moves: [[g.bot[0], g.bot[1], g.bot[2]]] };
    (g.walls || []).forEach(function (x) { w.walls[x[0] + "," + x[1]] = 1; });
    return w;
  }
  function open(w, r, c) { return r >= 0 && c >= 0 && r < w.rows && c < w.cols && !w.walls[r + "," + c]; }
  function relDir(w, rel) {
    var i = DIRS.indexOf(w.d);
    if (rel === "forward") return w.d;
    if (rel === "right") return DIRS[(i + 1) % 4];
    if (rel === "backward") return DIRS[(i + 2) % 4];
    if (rel === "left") return DIRS[(i + 3) % 4];
    throw new Error("CAN_MOVE needs left, right, forward, or backward");
  }

  function fmt(v) {
    if (Array.isArray(v)) return "[" + v.map(function (x) { return typeof x === "string" ? '"' + x + '"' : fmt(x); }).join(", ") + "]";
    if (typeof v === "number") return String(Math.round(v * 1e9) / 1e9);
    return String(v);
  }
  function Ret(v) { this.v = v; }

  function run(src, opt) {
    opt = opt || {};
    var out = [], steps = 0, LIMIT = opt.limit || 200000;
    var world = makeWorld(opt.grid);
    var procs = {};
    var globals = {};
    if (opt.vars) for (var k in opt.vars) globals[k] = opt.vars[k];
    function tick() { if (++steps > LIMIT) throw new Error("__INF__"); }
    function lookup(env, n) {
      if (n in env.v) return env.v[n];
      if (env.g && n in env.g) return env.g[n];
      if (n === "left" || n === "right" || n === "forward" || n === "backward") return n;
      throw new Error("Variable " + n + " used before it was given a value");
    }
    function assign(env, n, val) { if (env.g && !(n in env.v) && (n in env.g)) env.g[n] = val; else env.v[n] = val; }
    function idxCheck(l, i) {
      if (!Array.isArray(l)) throw new Error("Not a list");
      if (typeof i !== "number" || i !== Math.floor(i) || i < 1 || i > l.length) throw new Error("__IDX__ index " + fmt(i) + " is out of range for a list of length " + l.length);
    }
    function ev(e, env) {
      switch (e.t) {
        case "lit": return e.v;
        case "paren": return ev(e.e, env);
        case "list": return e.items.map(function (x) { return ev(x, env); });
        case "var": return lookup(env, e.n);
        case "neg": return -ev(e.e, env);
        case "not": return !truthy(ev(e.e, env));
        case "idx": { var l = ev(e.l, env), i = ev(e.i, env); idxCheck(l, i); return l[i - 1]; }
        case "bin": {
          if (e.o === "AND") { return truthy(ev(e.l, env)) && truthy(ev(e.r, env)); }
          if (e.o === "OR") { return truthy(ev(e.l, env)) || truthy(ev(e.r, env)); }
          var a = ev(e.l, env), b = ev(e.r, env);
          switch (e.o) {
            case "+": return a + b; case "-": return a - b; case "*": return a * b;
            case "/": if (b === 0) throw new Error("Division by zero"); return a / b;
            case "MOD": if (b === 0) throw new Error("MOD by zero"); return ((a % b) + b) % b;
            case "=": return eq(a, b); case "\u2260": return !eq(a, b);
            case "<": return a < b; case ">": return a > b; case "\u2264": return a <= b; case "\u2265": return a >= b;
          }
          throw new Error("bad op " + e.o);
        }
        case "call": return call(e, env);
        case "miss": throw new Error("Fill in the missing code first");
      }
      throw new Error("bad expr " + e.t);
    }
    function eq(a, b) { if (Array.isArray(a) && Array.isArray(b)) return fmt(a) === fmt(b); return a === b; }
    function truthy(v) { if (typeof v !== "boolean") throw new Error("Condition must be true or false, got " + fmt(v)); return v; }
    function call(e, env) {
      var n = e.n, A = e.a;
      var args = function () { return A.map(function (x) { return ev(x, env); }); };
      switch (n) {
        case "DISPLAY": { var vs = args(); out.push(vs.map(fmt).join(" ")); return undefined; }
        case "APPEND": { var a = args(); if (!Array.isArray(a[0])) throw new Error("APPEND needs a list"); a[0].push(a[1]); return undefined; }
        case "INSERT": { var a2 = args(); var L = a2[0]; if (!(a2[1] >= 1 && a2[1] <= L.length + 1 && a2[1] === Math.floor(a2[1]))) throw new Error("__IDX__ index " + a2[1] + " is out of range"); L.splice(a2[1] - 1, 0, a2[2]); return undefined; }
        case "REMOVE": { var a3 = args(); idxCheck(a3[0], a3[1]); a3[0].splice(a3[1] - 1, 1); return undefined; }
        case "LENGTH": { var a4 = args(); if (!Array.isArray(a4[0]) && typeof a4[0] !== "string") throw new Error("LENGTH needs a list"); return a4[0].length; }
        case "RANDOM": { var a5 = args(); if (opt.random) return opt.random(a5[0], a5[1]); return a5[0] + Math.floor(Math.random() * (a5[1] - a5[0] + 1)); }
        case "INPUT": { return opt.input ? opt.input() : 0; }
        case "MOVE_FORWARD": {
          if (!world) throw new Error("No robot grid for MOVE_FORWARD");
          var nr = world.r + DR[world.d], nc = world.c + DC[world.d];
          if (!open(world, nr, nc)) throw new Error("__ROBOT__ The robot tried to move off the grid or into a blocked square at step " + world.moves.length);
          world.r = nr; world.c = nc; world.moves.push([nr, nc, world.d]); tick(); return undefined;
        }
        case "ROTATE_LEFT": { if (!world) throw new Error("No robot grid"); world.d = DIRS[(DIRS.indexOf(world.d) + 3) % 4]; world.moves.push([world.r, world.c, world.d]); return undefined; }
        case "ROTATE_RIGHT": { if (!world) throw new Error("No robot grid"); world.d = DIRS[(DIRS.indexOf(world.d) + 1) % 4]; world.moves.push([world.r, world.c, world.d]); return undefined; }
        case "CAN_MOVE": { if (!world) throw new Error("No robot grid"); var dir = relDir(world, ev(A[0], env)); return open(world, world.r + DR[dir], world.c + DC[dir]); }
      }
      if (opt.procs && opt.procs[n]) return opt.procs[n].apply(null, args());
      var P = procs[n];
      if (!P) throw new Error("Unknown procedure " + n);
      var av = args();
      var local = { v: {}, g: env.g || env.v };
      P.ps.forEach(function (pn, i) { local.v[pn] = av[i]; });
      try { exec(P.b, local); } catch (x) { if (x instanceof Ret) return x.v; throw x; }
      return undefined;
    }
    function exec(stmts, env) {
      for (var i = 0; i < stmts.length; i++) {
        var s = stmts[i]; tick();
        switch (s.t) {
          case "set": { var v = ev(s.e, env); if (Array.isArray(v) && s.e.t === "var") v = v.slice(); assign(env, s.n, v); break; }
          case "setidx": { var L = lookup(env, s.n), ix = ev(s.i, env); idxCheck(L, ix); L[ix - 1] = ev(s.e, env); break; }
          case "expr": ev(s.e, env); break;
          case "if": if (truthy(ev(s.c, env))) exec(s.th, env); else if (s.el) exec(s.el, env); break;
          case "times": { var n = ev(s.n, env); for (var k = 0; k < n; k++) { tick(); exec(s.b, env); } break; }
          case "until": { while (!truthy(ev(s.c, env))) { tick(); exec(s.b, env); } break; }
          case "each": { var lst = ev(s.l, env); if (!Array.isArray(lst)) throw new Error("FOR EACH needs a list"); for (var q = 0; q < lst.length; q++) { tick(); assign(env, s.v, lst[q]); exec(s.b, env); } break; }
          case "proc": procs[s.name] = s; break;
          case "ret": throw new Ret(ev(s.e, env));
          case "miss": throw new Error("Fill in the missing code first");
        }
      }
    }
    var res = { out: out, err: null, kind: null, world: world, vars: globals };
    try {
      var prog = parse(src);
      // hoist procedures
      prog.forEach(function (s) { if (s.t === "proc") procs[s.name] = s; });
      exec(prog, { v: globals, g: null });
    } catch (x) {
      if (x instanceof Ret) { /* top-level return ignored */ }
      else {
        var m = String(x && x.message || x);
        if (m.indexOf("__INF__") >= 0) { res.kind = "INFINITE"; res.err = "Infinite loop (stopped after " + LIMIT + " steps)"; }
        else if (m.indexOf("__ROBOT__") >= 0) { res.kind = "ROBOT"; res.err = m.replace("__ROBOT__ ", ""); }
        else if (m.indexOf("__IDX__") >= 0) { res.kind = "ERROR"; res.err = "Error: " + m.replace("__IDX__ ", ""); }
        else { res.kind = "ERROR"; res.err = "Error: " + m; }
      }
    }
    res.text = out.join(" ");
    return res;
  }

  // ---------- block renderer (College Board block style) ----------
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function ex(e) {
    switch (e.t) {
      case "lit": return typeof e.v === "string" ? '"' + esc(e.v) + '"' : String(e.v);
      case "miss": return '<span class="bmiss">&lt;' + esc(e.v) + '&gt;</span>';
      case "paren": return "(" + ex(e.e) + ")";
      case "list": return '<span class="bslot">' + e.items.map(ex).join(", ") + "</span>";
      case "var": return esc(e.n);
      case "neg": return "-" + ex(e.e);
      case "not": return "NOT " + ex(e.e);
      case "idx": return ex(e.l) + ' <span class="bslot">' + ex(e.i) + "</span>";
      case "bin": return ex(e.l) + " " + esc(e.o) + " " + ex(e.r);
      case "call": {
        if (e.n === "DISPLAY" || e.n === "RETURN") return e.n + " " + e.a.map(function (a) { return '<span class="bslot">' + ex(a) + "</span>"; }).join(" ");
        if (["MOVE_FORWARD", "ROTATE_LEFT", "ROTATE_RIGHT"].indexOf(e.n) >= 0 && !e.a.length) return e.n;
        return esc(e.n) + " " + e.a.map(function (a) { return '<span class="bslot">' + ex(a) + "</span>"; }).join(" ");
      }
    }
    return "?";
  }
  function cx(c) { return c && c.t === "paren" ? ex(c.e) : ex(c); }
  function bl(stmts) {
    return stmts.map(function (s) {
      switch (s.t) {
        case "miss": return '<div class="bk"><span class="bmiss">&lt;' + esc(s.v) + '&gt;</span></div>';
        case "set": return '<div class="bk">' + esc(s.n) + " \u2190 " + ex(s.e) + "</div>";
        case "setidx": return '<div class="bk">' + esc(s.n) + ' <span class="bslot">' + ex(s.i) + "</span> \u2190 " + ex(s.e) + "</div>";
        case "expr": return '<div class="bk">' + ex(s.e) + "</div>";
        case "ret": return '<div class="bk">RETURN <span class="bslot">' + ex(s.e) + "</span></div>";
        case "if": return '<div class="bk cmp"><div class="bh">IF <span class="bcond">' + cx(s.c) + '</span></div><div class="bin">' + bl(s.th) + "</div>" + (s.el ? '<div class="bh">ELSE</div><div class="bin">' + bl(s.el) + "</div>" : "") + "</div>";
        case "times": return '<div class="bk cmp"><div class="bh">REPEAT ' + ex(s.n) + ' TIMES</div><div class="bin">' + bl(s.b) + "</div></div>";
        case "until": return '<div class="bk cmp"><div class="bh">REPEAT UNTIL <span class="bcond">' + cx(s.c) + '</span></div><div class="bin">' + bl(s.b) + "</div></div>";
        case "each": return '<div class="bk cmp"><div class="bh">FOR EACH ' + esc(s.v) + " IN " + ex(s.l) + '</div><div class="bin">' + bl(s.b) + "</div></div>";
        case "proc": return '<div class="bk cmp"><div class="bh">PROCEDURE ' + esc(s.name) + " " + s.ps.map(function (x) { return '<span class="bslot">' + esc(x) + "</span>"; }).join(" ") + '</div><div class="bin">' + bl(s.b) + "</div></div>";
      }
      return "";
    }).join("");
  }
  function blocks(src) { try { return '<div class="blocks">' + bl(parse(src)) + "</div>"; } catch (e) { return null; } }

  return { tokenize: tokenize, parse: parse, run: run, blocks: blocks, fmt: fmt, makeWorld: makeWorld };
})();
if (typeof module !== "undefined") module.exports = APL;
