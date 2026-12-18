/* Widgets interactivos de "Cómo funciona Git".
   El grafo de commits, las zonas, el SHA-1 y el simulador están extraídos de
   las diapositivas "Git por dentro" (C. Fernández del Pozo). */
(function () {
'use strict';
const SVGNS = 'http://www.w3.org/2000/svg';
function sv(tag, attrs = {}, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function kOfBranch(name) {
  if (/^(main|master)$/.test(name)) return 'main';
  if (/^origin\//.test(name)) return 'cyan';
  if (/^develop/.test(name)) return 'alt';
  if (/^hotfix/.test(name)) return 'hot';
  if (/^release/.test(name)) return 'purple';
  return 'feat';
}
const textW = (s, px = 8.7) => s.length * px + 22;

/* ---------- Escenarios (estados sucesivos) ---------- */
function newState() { return { commits: {}, branches: {}, head: null, notes: {} }; }
function cloneState(s) { return JSON.parse(JSON.stringify(s)); }
function gapi(s) {
  const a = {
    c(id, col, lane, parents = [], o = {}) { s.commits[id] = Object.assign({ id, col, lane, parents: [].concat(parents), k: 'main', label: id }, o); return a; },
    set(id, o) { Object.assign(s.commits[id], o); return a; },
    rm(id) { delete s.commits[id]; return a; },
    b(name, at, o = {}) { s.branches[name] = Object.assign({ name, at, k: kOfBranch(name) }, o); return a; },
    rmb(name) { delete s.branches[name]; return a; },
    head(t) { s.head = t; return a; },
    note(id, at, text, o = {}) { s.notes[id] = Object.assign({ at, text }, o); return a; },
    ghost(...ids) { ids.forEach(i => s.commits[i].ghost = true); return a; },
    unghost(...ids) { ids.forEach(i => delete s.commits[i].ghost); return a; },
    hl(...ids) { ids.forEach(i => s.commits[i].hl = true); return a; },
    bad(...ids) { ids.forEach(i => s.commits[i].bad = true); return a; },
    good(...ids) { ids.forEach(i => s.commits[i].good = true); return a; },
  };
  return a;
}
function buildStates(steps) {
  const out = []; let s = newState();
  for (const f of steps) {
    s = cloneState(s);
    for (const c of Object.values(s.commits)) { delete c.hl; delete c.bad; delete c.good; }
    s.notes = {};
    if (f) f(gapi(s), s);
    out.push(s);
  }
  return out;
}

/* ---------- Grafo de commits animado ---------- */
class GitGraph {
  constructor(svg, o = {}) {
    this.svg = svg;
    this.o = Object.assign({ dx: 100, dy: 96, ox: 60, oy: 200, r: 19, hashes: false, stagger: 0 }, o);
    svg.classList.add('gg');
    this.gE = sv('g', {}, svg); this.gC = sv('g', {}, svg); this.gL = sv('g', {}, svg); this.gN = sv('g', {}, svg);
    this.els = new Map();
  }
  xy(c) { return [this.o.ox + c.col * this.o.dx, this.o.oy + c.lane * this.o.dy]; }
  side(c) { if (c.side) return c.side; if (this.o.side) return this.o.side(c); return c.lane > 0 ? 'below' : 'above'; }
  el(key, make) {
    let e = this.els.get(key);
    if (!e) { e = make(); e.classList.add('gone'); e.__new = true; this.els.set(key, e); }
    return e;
  }
  render(st) {
    const seen = new Set(), fresh = [];
    const C = st.commits, o = this.o, r = o.r;
    const mark = (key, e, delay) => { seen.add(key); if (e.__new) { e.__new = false; fresh.push(e); if (o.stagger) e.style.transitionDelay = (delay || 0) + 's'; } else if (e.classList.contains('gone')) fresh.push(e); };
    // aristas
    for (const c of Object.values(C)) {
      for (const pid of c.parents || []) {
        const p = C[pid]; if (!p) continue;
        const key = 'e:' + c.id + '<' + pid;
        const e = this.el(key, () => sv('path', { pathLength: 1 }, this.gE));
        const [cx, cy] = this.xy(c), [px, py] = this.xy(p);
        let d;
        if (cy === py || cx <= px) d = `M${px},${py} L${cx},${cy}`;
        else { const m = Math.min(o.dx * .62, (cx - px) * .62); d = `M${px},${py} C${px + m},${py} ${cx - m},${cy} ${cx},${cy}`; }
        e.setAttribute('d', d);
        const kc = Math.abs(c.lane) >= Math.abs(p.lane) ? c : p;
        e.setAttribute('class', 'edge k-' + (kc.k || 'main') + ((c.ghost || p.ghost) ? ' ghost' : '') + (e.classList.contains('gone') ? ' gone' : ''));
        mark(key, e, c.col * o.stagger);
      }
    }
    // commits
    for (const c of Object.values(C)) {
      const key = 'c:' + c.id;
      const g = this.el(key, () => {
        const g = sv('g', {}, this.gC);
        const pop = sv('g', { class: 'pop' }, g);
        sv('circle', { class: 'ring', r: r + 6 }, pop);
        sv('circle', { class: 'dot', r }, pop);
        sv('text', { class: 'lbl' }, pop);
        sv('text', { class: 'hash' }, pop);
        return g;
      });
      const [x, y] = this.xy(c);
      g.style.transform = `translate(${x}px,${y}px)`;
      const cls = ['commit', 'k-' + (c.k || 'main')];
      ['ghost', 'hl', 'bad', 'good'].forEach(f => c[f] && cls.push(f));
      if (g.classList.contains('gone')) cls.push('gone');
      g.setAttribute('class', cls.join(' '));
      const t = g.querySelector('text.lbl'); t.textContent = c.label;
      t.style.fontSize = (c.label.length > 2 ? Math.max(10, r * .62) : r * .8) + 'px';
      const h = g.querySelector('text.hash');
      h.textContent = (o.hashes && c.hash) ? c.hash : '';
      const hs = this.side(c) === 'above' ? 1 : -1;
      h.setAttribute('y', hs > 0 ? r + 19 : -r - 9);
      mark(key, g, c.col * o.stagger);
    }
    // etiquetas de rama
    const stacks = {};
    const headTarget = st.head;
    const attached = headTarget && st.branches[headTarget];
    const blist = Object.values(st.branches).sort((x, y) => (x.name === headTarget) - (y.name === headTarget));
    for (const b of blist) {
      const c = C[b.at]; if (!c) continue;
      const k = (stacks[c.id] = (stacks[c.id] || 0) + 1) - 1;
      const key = 'b:' + b.name;
      const g = this.el(key, () => { const g = sv('g', {}, this.gL); sv('rect', {}, g); sv('text', {}, g); return g; });
      const w = textW(b.name);
      const rect = g.querySelector('rect'); rect.setAttribute('x', -w / 2); rect.setAttribute('y', -14); rect.setAttribute('width', w); rect.setAttribute('height', 28);
      const t = g.querySelector('text'); t.textContent = b.name; t.setAttribute('text-anchor', 'middle');
      const [x, y] = this.xy(c);
      const s = this.side(c) === 'above' ? -1 : 1;
      const ly = y + s * (r + 30 + k * 34);
      g.style.transform = `translate(${x}px,${ly}px)`;
      g.setAttribute('class', 'label branch k-' + (b.k || kOfBranch(b.name)) + (b.remote || /\//.test(b.name) && /^origin/.test(b.name) ? ' remote' : '') + (g.classList.contains('gone') ? ' gone' : ''));
      g.__pos = { x, y: ly, w };
      mark(key, g, c.col * o.stagger + .2);
    }
    // HEAD
    if (headTarget) {
      const g = this.el('head', () => { const g = sv('g', {}, this.gL); sv('line', {}, g); sv('rect', {}, g); sv('text', {}, g); return g; });
      const w = textW('HEAD');
      const rect = g.querySelector('rect'); rect.setAttribute('x', -w / 2); rect.setAttribute('y', -14); rect.setAttribute('width', w); rect.setAttribute('height', 28);
      const t = g.querySelector('text'); t.textContent = 'HEAD'; t.setAttribute('text-anchor', 'middle');
      const ln = g.querySelector('line');
      let x, y;
      if (attached) {
        const bl = this.els.get('b:' + headTarget).__pos, c = C[st.branches[headTarget].at];
        const s = this.side(c) === 'above' ? -1 : 1;
        x = bl.x; y = bl.y + s * 34;
        ln.setAttribute('x1', 0); ln.setAttribute('x2', 0); ln.setAttribute('y1', s < 0 ? 14 : -14); ln.setAttribute('y2', s < 0 ? 20 : -20);
      } else {
        const c = C[headTarget];
        const [cx, cy] = this.xy(c);
        const k = stacks[c.id] || 0;
        const s = this.side(c) === 'above' ? -1 : 1;
        x = cx; y = cy + s * (r + 30 + k * 34);
        ln.setAttribute('x1', 0); ln.setAttribute('x2', 0); ln.setAttribute('y1', s < 0 ? 14 : -14); ln.setAttribute('y2', s < 0 ? (r + 30 + k * 34) - r - 2 : -((r + 30 + k * 34) - r - 2));
      }
      g.style.transform = `translate(${x}px,${y}px)`;
      g.setAttribute('class', 'label head' + (attached ? '' : ' detached') + (g.classList.contains('gone') ? ' gone' : ''));
      mark('head', g, .3);
    }
    // notas
    for (const [id, n] of Object.entries(st.notes || {})) {
      const c = C[n.at]; if (!c) continue;
      const key = 'n:' + id + ':' + n.text;
      const g = this.el(key, () => { const g = sv('g', {}, this.gN); sv('rect', {}, g); sv('text', {}, g); return g; });
      const w = textW(n.text, 7.9);
      const rect = g.querySelector('rect'); rect.setAttribute('x', -w / 2); rect.setAttribute('y', -15); rect.setAttribute('width', w); rect.setAttribute('height', 30); rect.setAttribute('rx', 8);
      const t = g.querySelector('text'); t.textContent = n.text; t.setAttribute('text-anchor', 'middle'); t.setAttribute('dominant-baseline', 'central');
      const [x, y] = this.xy(c);
      g.style.transform = `translate(${x + (n.dx || 0)}px,${y + (n.dy === undefined ? -62 : n.dy)}px)`;
      g.setAttribute('class', 'note ' + (n.cls || 'acc') + (g.classList.contains('gone') ? ' gone' : ''));
      mark(key, g, 0);
    }
    for (const [k, e] of this.els) if (!seen.has(k)) e.classList.add('gone');
    if (fresh.length) { this.svg.getBoundingClientRect(); fresh.forEach(e => e.classList.remove('gone')); }
  }
}

/* ---------- Zonas de Git ---------- */
const ZDEF = {
  stash: ['Stash', 'cajón aparte'],
  ws: ['Directorio de trabajo', 'los archivos que editas'],
  idx: ['Índice', 'staging: el próximo commit'],
  local: ['Repositorio local', '.git: tu historia'],
  track: ['origin/*', 'lo último que sabes del remoto'],
  remote: ['Remoto', 'servidor compartido'],
};
class Zones {
  constructor(host, cols, o = {}) {
    this.host = host; this.cols = cols;
    this.o = Object.assign({ top: 92, gap: 46, arrowY: null, gapX: 14 }, o);
    host.classList.add('zones');
    const g = document.createElement('div'); g.className = 'zcols';
    g.style.gridTemplateColumns = `repeat(${cols.length},1fr)`; g.style.gap = this.o.gapX + 'px';
    this.colEls = {};
    cols.forEach(k => {
      const c = document.createElement('div'); c.className = 'zcol z-' + k;
      c.innerHTML = `<div class="zh"><div class="zn">${ZDEF[k][0]}</div><div class="zs">${ZDEF[k][1]}</div></div>`;
      g.appendChild(c); this.colEls[k] = c;
    });
    host.appendChild(g);
    this.toks = new Map(); this.arrows = new Map();
  }
  geom(k) {
    const n = this.cols.length, W = this.host.clientWidth, gx = this.o.gapX;
    const w = (W - gx * (n - 1)) / n, i = this.cols.indexOf(k);
    return { x: i * (w + gx), w };
  }
  render(st) {
    st = st || {};
    const show = st.show || this.cols, hl = st.hl || [];
    this.cols.forEach(k => { this.colEls[k].classList.toggle('hid', !show.includes(k)); this.colEls[k].classList.toggle('hl', hl.includes(k)); });
    const seen = new Set(), rows = {}, moves = [];
    for (const t of st.toks || []) {
      for (const at of [].concat(t.at)) {
        const key = t.id + '@' + at;
        const row = rows[at] = (rows[at] || 0) + 1;
        const G = this.geom(at);
        const left = G.x + 10, top = this.o.top + (row - 1) * this.o.gap, width = G.w - 20;
        let e = this.toks.get(key);
        if (!e) {
          e = document.createElement('div'); this.toks.set(key, e); this.host.appendChild(e);
          const from = t.from && (typeof t.from === 'string' ? t.from : t.from[at]);
          if (from && this.cols.includes(from)) { const F = this.geom(from); e.style.left = (F.x + 10) + 'px'; e.style.top = top + 'px'; e.style.width = (F.w - 20) + 'px'; e.className = 'ztok ' + (t.cls || 'file'); }
          else { e.style.left = left + 'px'; e.style.top = top + 'px'; e.style.width = width + 'px'; e.className = 'ztok out ' + (t.cls || 'file'); }
          moves.push(e);
        } else if (e.classList.contains('out')) {
          const from = t.from && (typeof t.from === 'string' ? t.from : t.from[at]);
          if (from && this.cols.includes(from)) { const F = this.geom(from); e.style.transition = 'none'; e.style.left = (F.x + 10) + 'px'; e.classList.remove('out'); e.getBoundingClientRect(); e.style.transition = ''; }
          moves.push(e);
        }
        e.textContent = t.label;
        e._target = { left, top, width, cls: 'ztok ' + (t.cls || 'file') };
        seen.add(key);
      }
    }
    for (const [k, e] of this.toks) if (!seen.has(k)) e.classList.add('out');
    this.host.getBoundingClientRect();
    for (const k of seen) { const e = this.toks.get(k), T = e._target; e.style.left = T.left + 'px'; e.style.top = T.top + 'px'; e.style.width = T.width + 'px'; e.className = T.cls; }
    // flechas
    const aseen = new Set();
    for (const a of st.arrows || []) {
      const key = a.from + '>' + a.to + ':' + a.label;
      let e = this.arrows.get(key);
      const A = this.geom(a.from), B = this.geom(a.to);
      const ax = A.x + A.w / 2, bx = B.x + B.w / 2;
      const y = a.y || this.o.arrowY || (this.host.clientHeight - 46);
      if (!e) { e = document.createElement('div'); e.className = 'zarrow out'; e.innerHTML = '<span></span>'; this.host.appendChild(e); this.arrows.set(key, e); }
      e.querySelector('span').textContent = a.label;
      e.style.left = Math.min(ax, bx) + 'px'; e.style.width = Math.abs(bx - ax) + 'px'; e.style.top = y + 'px';
      e._dir = bx > ax ? 'r' : 'l';
      aseen.add(key);
    }
    this.host.getBoundingClientRect();
    for (const [k, e] of this.arrows) e.className = 'zarrow ' + (e._dir || 'r') + (aseen.has(k) ? '' : ' out');
  }
}

/* ---------- SHA-1 (idéntico a git hash-object) ---------- */
function sha1(bytes) {
  const rotl = (x, n) => (x << n) | (x >>> (32 - n));
  const ml = bytes.length, withOne = ml + 1, padLen = ((withOne + 8 + 63) >> 6) << 6;
  const m = new Uint8Array(padLen); m.set(bytes); m[ml] = 0x80;
  const bits = ml * 8, dv = new DataView(m.buffer);
  dv.setUint32(padLen - 4, bits >>> 0); dv.setUint32(padLen - 8, Math.floor(bits / 2 ** 32));
  let h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
  const w = new Uint32Array(80);
  for (let i = 0; i < padLen; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4);
    for (let t = 16; t < 80; t++) w[t] = rotl(w[t - 3] ^ w[t - 8] ^ w[t - 14] ^ w[t - 16], 1);
    let a = h0, b = h1, c = h2, d = h3, e = h4;
    for (let t = 0; t < 80; t++) {
      let f, k;
      if (t < 20) { f = (b & c) | (~b & d); k = 0x5A827999; }
      else if (t < 40) { f = b ^ c ^ d; k = 0x6ED9EBA1; }
      else if (t < 60) { f = (b & c) | (b & d) | (c & d); k = 0x8F1BBCDC; }
      else { f = b ^ c ^ d; k = 0xCA62C1D6; }
      const tmp = (rotl(a, 5) + f + e + k + w[t]) >>> 0;
      e = d; d = c; c = rotl(b, 30) >>> 0; b = a; a = tmp;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0;
  }
  return [h0, h1, h2, h3, h4].map(x => x.toString(16).padStart(8, '0')).join('');
}
function gitBlobHash(str) {
  const enc = new TextEncoder(), body = enc.encode(str), head = enc.encode('blob ' + body.length + '\0');
  const all = new Uint8Array(head.length + body.length); all.set(head); all.set(body, head.length);
  return sha1(all);
}

/* ---------- Simulador de Git ---------- */
class GitSim {
  constructor(svg, out, opts = {}) {
    this.svg = svg; this.out = out;
    this.g = new GitGraph(svg, Object.assign({ dx: 64, dy: 74, ox: 50, oy: 90, r: 16, side: c => c.lane > 0 ? 'below' : 'above' }, opts));
    this.reset(true);
  }
  reset(silent) {
    this.n = 0; this.C = {}; this.B = {}; this.order = []; this.head = 'main'; this.det = null; this.extraLane = 0;
    this._commit('Primer commit');
    if (!silent) this.print('Repositorio reiniciado.', 'o');
    this.draw();
  }
  laneColors() { return ['main', 'feat', 'alt', 'purple', 'hot', 'cyan']; }
  laneOf(b) { let i = this.order.indexOf(b); if (i < 0) { this.order.push(b); i = this.order.length - 1; } return i; }
  cur() { return this.det || this.B[this.head]; }
  _commit(msg, parents) {
    const id = 'C' + (++this.n);
    const p = parents || (this.cur() ? [this.cur()] : []);
    let lane;
    if (this.det) lane = this.order.length + (this.extraLane || 0);
    else lane = this.laneOf(this.head);
    const k = this.det ? 'grey' : this.laneColors()[lane % 6];
    this.C[id] = { id, col: this.n - 1, lane, parents: p, k, label: id, msg };
    if (this.det) this.det = id; else this.B[this.head] = id;
    if (!this.det && !(this.head in this.B)) this.B[this.head] = id;
    return id;
  }
  resolve(ref) {
    if (!ref) return null;
    let m = /^(.+?)((?:~\d*|\^)*)$/.exec(ref); if (!m) return null;
    let base = m[1], id;
    if (base === 'HEAD') id = this.cur();
    else if (base in this.B) id = this.B[base];
    else { const u = base.toUpperCase(); if (this.C[u]) id = u; }
    if (!id) return null;
    const ops = m[2].match(/~\d*|\^/g) || [];
    for (const op of ops) {
      const n = op === '^' ? 1 : (op.length > 1 ? +op.slice(1) : 1);
      for (let i = 0; i < n; i++) { id = this.C[id].parents[0]; if (!id) return null; }
    }
    return id;
  }
  ancestors(id) { const s = new Set(), st = [id]; while (st.length) { const x = st.pop(); if (!x || s.has(x)) continue; s.add(x); st.push(...this.C[x].parents); } return s; }
  reachable() { const s = new Set(); [...Object.values(this.B), this.cur()].forEach(id => this.ancestors(id).forEach(x => s.add(x))); return s; }
  print(t, cls = 'o') { const d = document.createElement('div'); d.className = cls; d.textContent = t; this.out.appendChild(d); this.out.scrollTop = this.out.scrollHeight; }
  draw() {
    const reach = this.reachable();
    const st = newState();
    for (const c of Object.values(this.C)) st.commits[c.id] = Object.assign({}, c, { ghost: !reach.has(c.id) });
    for (const [b, at] of Object.entries(this.B)) st.branches[b] = { name: b, at, k: this.laneColors()[this.order.indexOf(b) % 6] };
    st.head = this.det ? this.det : this.head;
    const maxCol = Math.max(...Object.values(this.C).map(c => c.col));
    const maxLane = Math.max(...Object.values(this.C).map(c => c.lane), 1);
    const W = Math.max(720, this.g.o.ox + maxCol * this.g.o.dx + 170), H = Math.max(330, this.g.o.oy + maxLane * this.g.o.dy + 90);
    this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    this.g.render(st);
  }
  run(line) {
    line = line.trim(); if (!line) return;
    this.print('$ ' + line, 'c');
    const args = line.replace(/^git\s+/, '').match(/"[^"]*"|'[^']*'|\S+/g) || [];
    const cmd = args.shift();
    try { this.exec(cmd, args); } catch (e) { this.print(e.message, 'e'); }
    this.draw();
  }
  exec(cmd, a) {
    const need = (x, msg) => { if (!x) throw new Error(msg); return x; };
    switch (cmd) {
      case 'commit': {
        const id = this._commit('commit');
        this.print(`[${this.det ? 'HEAD desacoplado' : this.head} ${id}] nuevo commit`); break;
      }
      case 'branch': {
        if (!a.length) { this.print(Object.keys(this.B).map(b => (b === this.head && !this.det ? '* ' : '  ') + b).join('\n')); break; }
        if (a[0] === '-d' || a[0] === '-D') {
          const b = need(a[1], 'fatal: falta el nombre de la rama');
          if (!(b in this.B)) throw new Error(`error: la rama '${b}' no existe`);
          if (b === this.head && !this.det) throw new Error(`error: no puedes borrar la rama '${b}' en la que estás`);
          delete this.B[b]; this.print(`Rama ${b} eliminada.`); break;
        }
        const b = a[0]; if (b in this.B) throw new Error(`fatal: la rama '${b}' ya existe`);
        const at = a[1] ? need(this.resolve(a[1]), `fatal: '${a[1]}' no es un commit válido`) : this.cur();
        this.B[b] = at; this.laneOf(b); this.print(`Rama ${b} creada en ${at}.`); break;
      }
      case 'switch': case 'checkout': {
        if (a[0] === '-c' || a[0] === '-b') { const b = need(a[1], 'fatal: falta el nombre de la rama'); this.exec('branch', [b]); this.det = null; this.head = b; this.print(`Cambiado a nueva rama '${b}'`); break; }
        let t = a[0] === '--detach' ? a[1] : a[0]; need(t, 'fatal: indica una rama o commit');
        if (t in this.B && a[0] !== '--detach') { this.det = null; this.head = t; this.print(`Cambiado a rama '${t}'`); break; }
        const id = this.resolve(t);
        if (!id) throw new Error(`fatal: referencia inválida: ${t}`);
        if (cmd === 'switch' && a[0] !== '--detach') throw new Error(`fatal: se esperaba una rama, se recibió el commit '${t}'. Usa --detach`);
        this.det = id; this.extraLane = 0; this.print(`HEAD desacoplado en ${id}`); break;
      }
      case 'merge': {
        const t = need(this.resolve(a[0]), `merge: ${a[0] || ''} - no es algo que se pueda fusionar`);
        const c = this.cur();
        if (this.ancestors(c).has(t)) { this.print('Ya está actualizado.'); break; }
        if (this.ancestors(t).has(c)) { if (this.det) this.det = t; else this.B[this.head] = t; this.print(`Fast-forward → ${t}`, 'o'); break; }
        const id = this._commit('merge', [c, t]);
        this.C[id].label = id;
        this.print(`Merge hecho con la estrategia 'ort'. Nuevo commit ${id} con dos padres.`); break;
      }
      case 'rebase': {
        if (this.det) throw new Error('Este simulador solo hace rebase desde una rama.');
        const onto = need(this.resolve(a[0]), `fatal: referencia inválida: ${a[0] || ''}`);
        const cur = this.cur(), keep = this.ancestors(onto);
        const list = []; let x = cur;
        while (x && !keep.has(x)) { list.unshift(x); x = this.C[x].parents[0]; }
        if (!list.length) { this.print('La rama actual ya está al día.'); break; }
        if (list.some(id => this.C[id].parents.length > 1)) throw new Error('Este simulador no rebasa commits de merge.');
        let base = onto;
        for (const id of list) { const nid = 'C' + (++this.n); this.C[nid] = { id: nid, col: this.n - 1, lane: this.C[id].lane, parents: [base], k: this.C[id].k, label: this.C[id].label.replace(/′*$/, '') + '′' }; base = nid; }
        this.B[this.head] = base;
        this.print(`Rebase completado: ${list.length} commit(s) copiados encima de ${onto}.`); break;
      }
      case 'reset': {
        let mode = '--mixed', ref = a[0];
        if (/^--/.test(a[0] || '')) { mode = a[0]; ref = a[1]; }
        const id = need(this.resolve(ref || 'HEAD'), `fatal: referencia inválida: ${ref}`);
        if (this.det) this.det = id; else this.B[this.head] = id;
        this.print(`HEAD ahora en ${id} (${mode.replace('--', '')})`); break;
      }
      case 'log': {
        let x = this.cur(); const l = [];
        while (x) { l.push(x + (this.C[x].parents.length > 1 ? ' (merge)' : '')); x = this.C[x].parents[0]; }
        this.print(l.join('\n')); break;
      }
      case 'help': case 'ayuda':
        this.print('commit · branch <n> · branch -d <n> · switch <n> · switch -c <n> · checkout <C3> · merge <n> · rebase <n> · reset --hard HEAD~1 · log · clear'); break;
      case 'clear': case 'reiniciar': this.reset(); break;
      default: throw new Error(`git: '${cmd}' no está en este simulador. Escribe "help".`);
    }
  }
}


/* ---------- Controladores de la página ---------- */
function protegeTeclado(el) {
  // mdBook usa las flechas para cambiar de capítulo: que no salgan del widget
  el.addEventListener('keydown', e => e.stopPropagation());
}

// 1. Zonas: directorio de trabajo, índice, repositorio local y remoto
(function () {
  const raiz = document.getElementById('gpd-zonas'); if (!raiz) return;
  protegeTeclado(raiz);
  const COLS = ['ws', 'idx', 'local', 'remote'];
  const z = new Zones(raiz.querySelector('.zhost'), COLS, { top: 84, gap: 38, gapX: 10 });
  const pista = raiz.querySelector('.gpd-pista');
  let toks = [], n = 0, ultimo = { arrows: [], hl: [] };
  const say = t => pista.innerHTML = t;
  const draw = (arrows = [], hl = []) => {
    ultimo = { arrows, hl };
    const view = toks.map(t => ({ ...t, at: t.at.slice() }));
    COLS.forEach(col => {   // como mucho 5 elementos visibles por zona
      const inCol = view.filter(t => t.at.includes(col));
      inCol.slice(0, Math.max(0, inCol.length - 5)).forEach(t => t.at = t.at.filter(c => c !== col));
    });
    z.render({ toks: view, arrows, hl });
    toks.forEach(t => t.from = null);
  };
  const move = (from, to) => { let m = 0; toks.forEach(t => { if (t.at.includes(from)) { t.at = t.at.filter(c => c !== from).concat(to); t.from = from; m++; } }); return m; };
  const copy = (from, to) => { let m = 0; toks.forEach(t => { if (t.at.includes(from) && !t.at.includes(to)) { t.at.push(to); t.from = from; m++; } }); return m; };
  const ficheros = ['index.html', 'estilos.css', 'app.js', 'README.md'];
  const C = {
    edit() { toks.push({ id: 'f' + (++n), label: '✏️ ' + ficheros[n % ficheros.length], at: ['ws'], cls: 'file' }); say('Has cambiado un fichero: el cambio está solo en el <b>directorio de trabajo</b>.'); draw([], ['ws']); },
    add() { if (!move('ws', 'idx')) return say('No hay cambios en el directorio de trabajo.'); say('<code>git add</code>: los cambios pasan al <b>índice</b>, que es el borrador del próximo commit.'); draw([{ from: 'ws', to: 'idx', label: 'git add' }], ['idx']); },
    commit() {
      if (!toks.some(t => t.at.includes('idx'))) return say('No hay nada en el índice: haz antes <code>git add</code>.');
      toks = toks.filter(t => !t.at.includes('idx'));
      toks.push({ id: 'c' + (++n), label: 'commit ' + Math.random().toString(16).slice(2, 9), at: ['local'], cls: 'commit', from: 'idx' });
      say('<code>git commit</code>: el índice se guarda como un commit en tu <b>repositorio local</b>. Todavía nadie más lo tiene.'); draw([{ from: 'idx', to: 'local', label: 'git commit' }], ['local']);
    },
    push() {
      if (toks.some(t => t.at.includes('remote') && !t.at.includes('local'))) { say('<span class="no">Rechazado</span>: el remoto tiene commits que tú no tienes. Haz antes <code>git pull</code>.'); return draw([], ['remote']); }
      if (!copy('local', 'remote')) return say('No hay commits nuevos que subir.');
      say('<code>git push</code>: tus commits llegan al <b>remoto</b>, y ya los puede descargar el resto del equipo.'); draw([{ from: 'local', to: 'remote', label: 'git push' }], ['remote']);
    },
    other() { toks.push({ id: 'o' + (++n), label: 'commit de Ana', at: ['remote'], cls: 'other' }); say('Una compañera ha hecho <code>push</code>. <b>Tu repositorio no se entera</b> hasta que hablas con el remoto.'); draw([], ['remote']); },
    pull() { if (!copy('remote', 'local')) return say('Ya estás al día con el remoto.'); say('<code>git pull</code>: descarga los commits del remoto y los integra en tu rama y en tus ficheros.'); draw([{ from: 'remote', to: 'local', label: 'git pull' }], ['local', 'ws']); },
    reset() { toks = []; n = 0; draw(); say('Pulsa los botones: cada comando mueve los cambios entre zonas.'); },
  };
  raiz.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => C[b.dataset.c]()));
  addEventListener('resize', () => draw(ultimo.arrows, ultimo.hl));
  C.reset();
})();

// 2. Huella SHA-1, igual que `git hash-object`
(function () {
  const raiz = document.getElementById('gpd-huella'); if (!raiz) return;
  protegeTeclado(raiz);
  const inp = raiz.querySelector('input'), live = raiz.querySelector('.hashout.live'), ref = raiz.querySelector('.hashout.ref');
  const R = gitBlobHash('hola mundo');
  ref.textContent = R;
  const upd = () => { const h = gitBlobHash(inp.value); live.innerHTML = [...h].map((ch, i) => ch !== R[i] ? `<span class="d">${ch}</span>` : ch).join(''); };
  inp.addEventListener('input', upd); upd();
})();

// 3. Simulador de ramas
(function () {
  const raiz = document.getElementById('gpd-simulador'); if (!raiz) return;
  protegeTeclado(raiz);
  const sim = new GitSim(raiz.querySelector('.gsim'), raiz.querySelector('.playcon'), { oy: 130 });
  sim.print('Escribe un comando o pulsa un botón. "help" muestra la lista.', 'o');
  const inp = raiz.querySelector('input');
  const run = v => { sim.run(v); inp.value = ''; };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') run(inp.value); });
  raiz.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => run(b.dataset.q)));
})();
})();
