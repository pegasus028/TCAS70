/* ===========================================================================
   TCAS70 LAUNCHPAD — 6-Step Solver tab  (six/app.js)
   TYPE → QUESTIONS (ASK) → LOOK → THINK → DO → CHECK
   Data globals (each optional): TREE, CARDS, W69, P70, P70MAP.
   Plain ES2017, no libraries, no build step.
   =========================================================================== */
(function () {
  'use strict';

  var STORE_KEY = 'six-progress-v1';
  var STEP_IDS = ['TYPE', 'ASK', 'LOOK', 'THINK', 'DO', 'CHECK'];
  var DEFAULT_PARTS = [
    { id: 'T1', name: 'Short conversations', section: 'I', items: '1-12' },
    { id: 'T2', name: 'Long conversation', section: 'I', items: '13-20' },
    { id: 'T3', name: 'Advertisements', section: 'II', items: '21-26' },
    { id: 'T4', name: 'Review', section: 'II', items: '27-32' },
    { id: 'T5', name: 'News report', section: 'II', items: '33-38' },
    { id: 'T6', name: 'Visuals', section: 'II', items: '39-44' },
    { id: 'T7', name: 'General articles', section: 'II', items: '45-60' },
    { id: 'T8', name: 'Text completion', section: 'III', items: '61-75' },
    { id: 'T9', name: 'Paragraph order', section: 'III', items: '76-80' }
  ];
  var SECTION_NAMES = { I: 'Section I · Listening & Speaking', II: 'Section II · Reading', III: 'Section III · Writing' };

  /* ------------------------------------------------------------ helpers */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' '); }
  function blanks(htmlText) { return htmlText.replace(/_{2,}\s*\((\d+)\)\s*_{2,}/g, '<span class="blank">___($1)___</span>'); }
  function safeTags(h) { return h.replace(/&lt;(\/?)(em|i|b|strong|u)&gt;/g, '<$1$2>').replace(/&lt;br\s*\/?&gt;/g, '<br>'); }
  function textBlock(s) { return safeTags(blanks(esc(s))).replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>'); }
  function seeded(seed) { var x = seed % 2147483647; if (x <= 0) x += 2147483646; return function () { x = x * 16807 % 2147483647; return (x - 1) / 2147483646; }; }
  function shuffle(arr, seed) { var r = seeded(seed), a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hashStr(s) { var h = 7; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; return h + 1; }
  function parseRange(r) { var m = String(r || '').match(/(\d+)\s*[-–]\s*(\d+)/); return m ? [+m[1], +m[2]] : null; }
  function soon(what) {
    return '<section class="card soon"><h2>Coming soon</h2><p>' + esc(what) + ': not loaded yet. Your teacher will add it shortly &mdash; try the other views for now.</p></section>';
  }

  /* ------------------------------------------------------------ data */
  var D = { tree: null, cards: null, w69: null, p70: null, p70map: null };
  var IDX = { type: {}, sub: {}, subType: {}, card: {}, gateSubs: {}, cardGates: {}, trap: {} };

  function loadData() {
    var T = window.TREE;
    D.tree = (T && Array.isArray(T.types) && T.types.length) ? T : null;
    var C = window.CARDS;
    D.cards = (C && (Array.isArray(C.grammar) || Array.isArray(C.vocab))) ? { grammar: C.grammar || [], vocab: C.vocab || [] } : null;
    var W = window.W69;
    var wi = W && (Array.isArray(W.items) ? W.items : (Array.isArray(W) ? W : null));
    D.w69 = wi && wi.length ? wi.filter(function (x) { return x && x.n != null; }) : null;
    var P = window.P70;
    if (P && Array.isArray(P)) P = P[0];
    var secs = P && (P.sections || P.parts);
    D.p70 = secs && secs.length ? { name: P.name || 'Predicted TCAS70', sections: secs } : null;
    D.p70map = window.P70MAP && typeof window.P70MAP === 'object' ? window.P70MAP : null;

    if (D.tree) {
      D.tree.gates = D.tree.gates || {};
      D.tree.types.forEach(function (t) {
        IDX.type[t.id] = t;
        (t.subtypes || []).forEach(function (s) {
          IDX.sub[s.id] = s; IDX.subType[s.id] = t;
          (s.path || []).forEach(function (g) { (IDX.gateSubs[g] = IDX.gateSubs[g] || []).push(s.id); });
          (s.traps || []).forEach(function (tr) { if (tr && tr.id && !IDX.trap[tr.id]) IDX.trap[tr.id] = tr; });
        });
      });
      Object.keys(D.tree.gates).forEach(function (gid) {
        (D.tree.gates[gid].cards || []).forEach(function (cid) { (IDX.cardGates[cid] = IDX.cardGates[cid] || []).push(gid); });
      });
    }
    if (D.cards) {
      D.cards.grammar.concat(D.cards.vocab).forEach(function (c) {
        if (!c || !c.id) return;
        IDX.card[c.id] = c;
        (c.gates || []).forEach(function (g) { var a = IDX.cardGates[c.id] = IDX.cardGates[c.id] || []; if (a.indexOf(g) < 0) a.push(g); });
      });
    }
  }
  function types() { return D.tree ? D.tree.types : []; }
  function gate(id) { return (D.tree && D.tree.gates[id]) || null; }
  function partList() { return D.tree ? D.tree.types : DEFAULT_PARTS; }
  function w69Item(n) { if (!D.w69) return null; for (var i = 0; i < D.w69.length; i++) if (+D.w69[i].n === +n) return D.w69[i]; return null; }
  function p70Items() { var out = []; if (!D.p70) return out; D.p70.sections.forEach(function (s) { (s.items || []).forEach(function (it) { out.push({ sec: s, it: it }); }); }); return out; }
  function p70Find(id) { var all = p70Items(); for (var i = 0; i < all.length; i++) if (String(all[i].it.id) === String(id)) return all[i]; return null; }
  function itemNum(id) { var m = String(id).match(/(\d+)\s*$/); return m ? +m[1] : null; }

  /* ------------------------------------------------------------ progress */
  function loadProg() { try { var p = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); p.sub = p.sub || {}; p.items = p.items || {}; return p; } catch (e) { return { sub: {}, items: {} }; } }
  function saveProg(p) { try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) { /* private mode */ } }
  function record(subId, itemKey, firstOk, hints) {
    var p = loadProg();
    var s = p.sub[subId || '?'] = p.sub[subId || '?'] || { att: 0, first: 0, hints: 0 };
    s.att++; if (firstOk) s.first++; s.hints += hints;
    p.items[itemKey] = { ok: !!firstOk, hints: hints, at: Date.now() };
    saveProg(p);
  }

  /* ------------------------------------------------------------ chrome */
  var main;
  function setStep(stepId) {
    $all('#stepChips .chip').forEach(function (c) {
      var on = c.getAttribute('data-step') === stepId;
      c.classList.toggle('on', on);
      if (on) c.setAttribute('aria-current', 'step'); else c.removeAttribute('aria-current');
    });
  }
  function setTab(view) {
    $all('.sx-tabs a').forEach(function (a) {
      var on = a.getAttribute('data-view') === view;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  function stepChip(id, text) {
    var cls = { TYPE: 's-type', ASK: 's-ask', LOOK: 's-look', THINK: 's-think', DO: 's-do', CHECK: 's-check' }[id] || '';
    return '<span class="chip sm ' + cls + '">' + esc(text || id) + '</span>';
  }
  function crumbs(parts) {
    return '<nav class="crumbs" aria-label="Breadcrumb">' + parts.map(function (p, i) {
      var last = i === parts.length - 1;
      return last ? '<span aria-current="location">' + esc(p[0]) + '</span>' : '<a href="' + p[1] + '">' + esc(p[0]) + '</a><span class="sep" aria-hidden="true">›</span>';
    }).join('') + '</nav>';
  }
  function qChain(path) {
    var s = (path || []).map(function (g, i) { return 'Q' + (i + 1); });
    s.push('✓');
    return s.join('›');
  }

  /* ================================================================ MAP */
  var SECCOL = { I: '#1e40af', II: '#15803d', III: '#c2410c' };
  function mapLabel(x) { return x.map_label || x.name || x.id; }
  /* Same logic as the deck's master_map (build/layouts.py v2): types → shared router (path[0]) → de-duplicated sub-type chips */
  function mapModel() {
    var ts = types(), order = ts.map(function (t) { return t.id; });
    var groups = {}, fam = {}, famOrder = [];
    ts.forEach(function (t) {
      var r0 = ((t.subtypes || [])[0] || {}).path; r0 = r0 && r0[0];
      if (!r0) r0 = '_' + t.id;
      if (!fam[r0]) { fam[r0] = []; famOrder.push(r0); }
      fam[r0].push(t.id);
      (t.subtypes || []).forEach(function (s) {
        var path = s.path || [], r = path[0] || r0, key = path.slice(1).join('>');
        var g = groups[r] = groups[r] || { keys: [], map: {} };
        if (!g.map[key]) { g.map[key] = { key: key, n: path.length, labels: [], types: [], subs: [] }; g.keys.push(key); }
        var c = g.map[key];
        c.labels.push(mapLabel(s));
        if (c.types.indexOf(t.id) < 0) c.types.push(t.id);
        c.subs.push({ t: t.id, s: s.id });
      });
    });
    var chips = {};
    Object.keys(groups).forEach(function (r) {
      chips[r] = groups[r].keys.map(function (k) {
        var c = groups[r].map[k];
        var labs = c.labels.map(function (l) { l = String(l).replace(/^(Ad|Ads|Review|News|Article|Reviewer's|Author's|Writer's)\s+/, '').trim(); return l.charAt(0).toUpperCase() + l.slice(1); });
        c.label = labs.reduce(function (a, b) { return b.length < a.length ? b : a; });
        return c;
      });
    });
    var runs = [];
    famOrder.forEach(function (r) {
      var cur = [], rs = [];
      fam[r].forEach(function (tid) {
        if (cur.length && order.indexOf(tid) !== order.indexOf(cur[cur.length - 1]) + 1) { rs.push(cur); cur = []; }
        cur.push(tid);
      });
      rs.push(cur);
      var main = rs.reduce(function (a, b) { return b.length > a.length ? b : a; });
      rs.forEach(function (run, k) { runs.push({ r: r, types: run, first: k === 0, main: run === main, row: order.indexOf(run[0]) + 1 }); });
    });
    runs.sort(function (a, b) { return a.row - b.row; });
    return { order: order, runs: runs, chips: chips };
  }

  function masterMap(litType, litSub, compact) {
    var M = mapModel(), lit = !!litType;
    var html = '<div class="mmap' + (compact ? ' compact' : '') + (lit ? ' has-lit' : '') + '" role="group" aria-label="Master map">' +
      '<p class="mh mh1">STEP 1 · TYPE (the part)</p><p class="mh mh2">ROUTER · first gate</p><p class="mh mh3">SUB-TYPE · then 1–4 more gates, then CHECK</p>';
    M.runs.forEach(function (run) {
      var G = gate(run.r) || { ask: run.r }, litR = lit && run.types.indexOf(litType) >= 0;
      var r0 = run.row + 1, span = run.types.length; // +1 for the header row
      html += '<div class="mfam">';
      run.types.forEach(function (tid) {
        var t = IDX.type[tid], on = tid === litType, row = M.order.indexOf(tid) + 2;
        html += '<a class="mt' + (on ? ' lit' : lit ? ' dim' : '') + '" style="grid-row:' + row + ';--sec:' + (SECCOL[t.section] || '#475569') + '" href="#map/' + esc(tid) + '"' + (on ? ' aria-current="true"' : '') + '><b>' + esc(mapLabel(t)) + '</b> <span>' + esc(t.items || '') + '</span></a>';
      });
      html += '<a class="mr' + (litR ? ' lit' : lit ? ' dim' : '') + '" style="grid-row:' + r0 + ' / span ' + span + '" href="#map/' + esc(run.types[0]) + '">' +
        (run.first ? '<span class="q1">Q1</span> <b>' + esc(G.ask) + '</b>' : '<i>same router as above:</i> <b>' + esc(G.ask) + '</b>') + '</a>';
      if (run.main) {
        var cs = M.chips[run.r] || [], nrow = Math.max(1, run.types.length), ncol = Math.max(1, Math.ceil(cs.length / nrow));
        html += '<div class="mc' + (ncol >= 6 ? ' many' : '') + '" style="grid-row:' + r0 + ' / span ' + span + ';--ncol:' + ncol + ';--nrow:' + nrow + '">' + cs.map(function (c) {
          var tid = litType && c.types.indexOf(litType) >= 0 ? litType : c.types[0];
          var sub = c.subs.filter(function (x) { return x.t === tid; })[0] || c.subs[0];
          var subsOf = c.subs.map(function (x) { return x.s; });
          var on = lit && c.types.indexOf(litType) >= 0 && (!litSub || subsOf.indexOf(litSub) >= 0);
          var dim = lit && c.types.indexOf(litType) < 0;
          var q = []; for (var i = 1; i <= c.n; i++) q.push('Q' + i);
          return '<a class="mchip' + (on ? ' lit' : dim ? ' dim' : '') + '" href="#map/' + esc(sub.t) + '/' + esc(sub.s) + '"' + (litSub && subsOf.indexOf(litSub) >= 0 ? ' aria-current="true"' : '') + ' title="' + esc(subsOf.join(', ')) + '"><b>' + esc(c.label) + '</b><span>' + q.join('›') + '›✓</span></a>';
        }).join('') + '</div>';
      } else {
        html += '<div class="mc same' + (litR ? '' : lit ? ' dim' : '') + '" style="grid-row:' + r0 + ' / span ' + span + '"><i>↑ the same sub-types and gates as the reading types above</i></div>';
      }
      html += '</div>';
    });
    return html + '</div>';
  }
  function mapLegend() {
    return '<p class="mlegend">' + stepChip('TYPE', '1 TYPE') + ' → ' + stepChip('ASK', '2 QUESTIONS') + ' (at every gate: ' + stepChip('LOOK', '3 LOOK') + ' → ' + stepChip('THINK', '4 THINK') + ' → ' + stepChip('DO', '5 DO') + ') → ' + stepChip('CHECK', '6 CHECK') + ' <i>Stop as soon as one option is left.</i></p>';
  }
  function miniMap(curType, curSub) {
    var open = window.innerWidth >= 700 ? ' open' : '';
    return '<details class="mapwrap"' + open + '><summary>Where am I on the master map?</summary>' + masterMap(curType, curSub, true) + '</details>';
  }

  function viewMap(typeId, subId) {
    setStep(subId ? 'ASK' : 'TYPE');
    if (!D.tree) { main.innerHTML = soon('The decision tree'); return; }
    if (subId && IDX.sub[subId]) return viewSub(IDX.sub[subId]);
    if (typeId && IDX.type[typeId]) return viewType(IDX.type[typeId]);
    main.innerHTML = '<div class="maphead"><h2 class="maptitle">The master map: every question starts here</h2>' + mapLegend() + '</div>' + masterMap(null, null, false) +
      '<p class="tiny mfoot">Q = decision gate. ✓ = CHECK against the traps. Tap a type, a router or a sub-type to zoom into its branch.</p>';
  }

  function viewType(t) {
    var html = crumbs([['Map', '#map'], [t.name, '#map/' + t.id]]) + miniMap(t.id, null) +
      '<section class="card"><h2>' + stepChip('TYPE') + ' ' + esc(t.id) + ' · ' + esc(t.name) + '</h2>' +
      '<p><b>Spot it:</b> ' + esc(t.identify || '') + '</p>' +
      (t.direction ? '<p class="direction">' + esc(t.direction) + '</p>' : '') +
      '<p class="tiny">Items ' + esc(t.items || '') + (t.part ? ' · ' + esc(t.part) : '') + '</p></section>' +
      '<div class="subgrid">' + (t.subtypes || []).map(function (s) {
        return '<a class="card subcard" href="#map/' + esc(t.id) + '/' + esc(s.id) + '"><h3>' + esc(s.id) + ' · ' + esc(s.name) + '</h3><p>' + esc(s.spot || '') + '</p><p class="qc">' +
          (s.path || []).map(function (g, i) { var G = gate(g); return '<span class="qpill">Q' + (i + 1) + ' ' + esc(G ? G.ask : g) + '</span>'; }).join('') + '<span class="qpill end">✓ CHECK</span></p></a>';
      }).join('') + '</div>';
    main.innerHTML = html;
  }

  function nextLabel(next, path) {
    if (!next || String(next).toUpperCase() === 'ANSWER') return 'ANSWER → CHECK';
    var i = (path || []).indexOf(next);
    var G = gate(next);
    return (i >= 0 ? 'Q' + (i + 1) : next) + (G ? ': ' + G.ask : '');
  }

  function gateBlock(gid, qn, path, opts) {
    opts = opts || {};
    var G = gate(gid) || { ask: gid, answers: [] };
    var lk = G.look || {}, th = G.think || {};
    var html = '<article class="gate" id="gate-' + esc(gid) + '">' +
      '<h3 class="gate-h">' + stepChip('ASK', 'Q' + qn) + ' <span>' + esc(G.ask) + '</span> <span class="gid">' + esc(gid) + '</span></h3>';
    if ((G.answers || []).length) html += '<p class="labels">' + G.answers.map(function (a) { return '<span class="lbl">' + esc(a) + '</span>'; }).join('') + '</p>';
    if (lk.what || lk.where || lk.technique) html += '<div class="row r-look">' + stepChip('LOOK') + '<div>' + (lk.what ? '<b>What:</b> ' + esc(lk.what) + ' ' : '') + (lk.where ? '<b>Where:</b> ' + esc(lk.where) + ' ' : '') + (lk.technique ? '<b>How:</b> ' + esc(lk.technique) : '') + '</div></div>';
    if (th.meaning || th.usage || th.form) html += '<div class="row r-think">' + stepChip('THINK') + '<div>' + (th.meaning ? '<span class="tm"><b>1 Meaning</b> ' + esc(th.meaning) + '</span>' : '') + (th.usage ? '<span class="tm"><b>2 Usage</b> ' + esc(th.usage) + '</span>' : '') + (th.form ? '<span class="tm"><b>3 Form</b> ' + esc(th.form) + '</span>' : '') +
      ((G.cards || []).length ? '<span class="tm cardrefs">' + G.cards.map(function (c) { var C = IDX.card[c]; return '<a href="#cards/' + esc(c) + '">' + esc(C ? C.title || C.term : c) + '</a>'; }).join(' · ') + '</span>' : '') + '</div></div>';
    if ((G.exits || []).length) html += '<div class="row r-do">' + stepChip('DO') + '<ul class="exits">' + G.exits.map(function (e) {
      return '<li><b>If “' + esc(e.if) + '”</b> → ' + esc(e.do || '') + ' <span class="nx">→ ' + esc(nextLabel(e.next, path)) + '</span></li>';
    }).join('') + '</ul></div>';
    if (!opts.noUsed && (G.used_by || []).length) html += '<p class="tiny">Used on TCAS69 items ' + G.used_by.map(function (n) { return w69Item(n) ? '<a href="#walk/' + n + '">' + n + '</a>' : esc(n); }).join(', ') + '</p>';
    return html + '</article>';
  }

  function trapsBlock(s) {
    if (!(s.traps || []).length) return '';
    return '<section class="card check-card"><h3>' + stepChip('CHECK') + ' Traps for this branch</h3><ul class="traps">' + s.traps.map(function (tr) {
      return '<li><b>' + esc(tr.trap) + '</b><br><span class="ck">Check: ' + esc(tr.check || '') + '</span></li>';
    }).join('') + '</ul></section>';
  }

  function viewSub(s) {
    var t = IDX.subType[s.id];
    var html = crumbs([['Map', '#map'], [t.name, '#map/' + t.id], [s.name, '#map/' + t.id + '/' + s.id]]) + miniMap(t.id, s.id) +
      '<section class="card"><h2>' + esc(s.id) + ' · ' + esc(s.name) + '</h2><p><b>Spot it:</b> ' + esc(s.spot || '') + '</p>' +
      '<p class="pathline">' + stepChip('TYPE') + (s.path || []).map(function (g, i) { return '<a class="chip sm s-ask" href="#gate-' + esc(g) + '">Q' + (i + 1) + '</a>'; }).join('<span aria-hidden="true">›</span>') + '<span aria-hidden="true">›</span>' + stepChip('CHECK') + '</p></section>';
    html += '<div class="gates">' + (s.path || []).map(function (g, i) { return gateBlock(g, i + 1, s.path); }).join('') + '</div>';
    html += trapsBlock(s);
    if (s.not_covered) html += '<p class="note"><b>Not decided by the tree:</b> ' + esc(s.not_covered) + '</p>';
    if (s.transfer_note) html += '<p class="note"><b>Also works on:</b> ' + esc(s.transfer_note) + '</p>';
    main.innerHTML = html;
  }

  /* ================================================================ WALK TCAS69 */
  var W = null; // walk state

  function viewWalkGrid() {
    setStep(null);
    if (!D.w69) { main.innerHTML = crumbs([['Walk TCAS69', '#walk']]) + soon('The TCAS69 walkthroughs'); return; }
    var prog = loadProg();
    var html = crumbs([['Walk TCAS69', '#walk']]) + '<p class="lede">Pick a question. You decide every step yourself; <b>Show me</b> reveals a step (it counts as a hint). The answer key stays hidden until CHECK.</p>';
    partList().forEach(function (t) {
      var r = parseRange(t.items); if (!r) return;
      html += '<section class="part"><h2 class="part-h"><span class="tid">' + esc(t.id) + '</span> ' + esc(t.name) + ' <span class="tiny">' + esc(t.items) + '</span></h2><div class="ngrid">';
      for (var n = r[0]; n <= r[1]; n++) {
        var has = !!w69Item(n), done = prog.items['w69-' + n];
        html += has ? '<a class="nbtn' + (done ? (done.ok ? ' done' : ' tried') : '') + '" href="#walk/' + n + '" aria-label="Item ' + n + (done ? (done.ok ? ', solved first time' : ', attempted') : '') + '">' + n + (done ? '<span class="tick" aria-hidden="true">' + (done.ok ? '✓' : '•') + '</span>' : '') + '</a>'
          : '<span class="nbtn off" aria-label="Item ' + n + ' coming soon" title="Coming soon">' + n + '</span>';
      }
      html += '</div></section>';
    });
    main.innerHTML = html;
  }

  function startWalk(n) {
    var it = w69Item(n);
    if (!it) { main.innerHTML = crumbs([['Walk TCAS69', '#walk'], ['Item ' + n, '#walk/' + n]]) + soon('The walkthrough for item ' + n); setStep(null); return; }
    W = { it: it, pos: -1, sub: 'type', hints: 0, struck: {}, typeOk: false, subOk: false, typeWrong: [], subWrong: [], typeMsg: '', recs: [], check: { tries: 0, done: false, ok: false, wrong: [] } };
    (it.gates || []).forEach(function (g, i) {
      W.recs.push({ ask: { ok: false, wrong: [], msg: '' }, look: { found: false, wrong: [] }, think: { ok: false, wrong: [], opts: thinkOptions(g, it.n * 10 + i) }, do: { marks: {}, revealed: false } });
    });
    renderWalk();
  }

  function gateLabels(ig) {
    var G = gate(ig.gate) || {};
    var labels = (G.answers || []).slice();
    var a = norm(ig.answer);
    if (a && !labels.some(function (l) { return norm(l) === a; })) labels.push(ig.answer);
    return labels;
  }
  function labelOk(ig, label) {
    if (norm(label) === norm(ig.answer)) return true;
    var G = gate(ig.gate) || {};
    var idx = (G.answers || []).map(norm).indexOf(norm(label));
    return typeof ig.answer === 'number' && idx === ig.answer;
  }
  function gateCardId(ig) {
    var G = gate(ig.gate) || {};
    var c = ig.card || (G.cards || [])[0];
    return c && IDX.card[c] ? c : null;
  }
  function thinkOptions(ig, seed) {
    var right = gateCardId(ig);
    if (!right || !D.cards) return null;
    var rc = IDX.card[right], pick;
    var isVocab = D.cards.vocab.some(function (c) { return c && c.id === right; });
    if (isVocab) {
      var vpool = D.cards.vocab.filter(function (c) { return c && c.id && c.id !== right; });
      var same = shuffle(vpool.filter(function (c) { return c.family && c.family === rc.family; }), seed);
      var rest = shuffle(vpool.filter(function (c) { return !(c.family && c.family === rc.family); }), seed + 1);
      pick = same.concat(rest).slice(0, 2).map(function (c) { return c.id; });
    } else {
      var pool = D.cards.grammar.filter(function (c) { return c && c.id && c.id !== right; });
      var diff = pool.filter(function (c) { return c.topic !== rc.topic; });
      pick = shuffle(diff.length >= 2 ? diff : pool, seed).slice(0, 2).map(function (c) { return c.id; });
    }
    if (pick.length < 2) return null;
    return shuffle([right].concat(pick), seed + 3);
  }

  /* highlight ranges within the context string */
  function hlRanges(ctx, list) {
    var rs = [];
    (list || []).forEach(function (h) {
      if (!h) return;
      var i = ctx.indexOf(h);
      if (i < 0) { var lc = ctx.toLowerCase(); i = lc.indexOf(String(h).toLowerCase()); }
      if (i >= 0) rs.push([i, i + h.length]);
    });
    rs.sort(function (a, b) { return a[0] - b[0]; });
    var m = [];
    rs.forEach(function (r) { if (m.length && r[0] <= m[m.length - 1][1]) m[m.length - 1][1] = Math.max(m[m.length - 1][1], r[1]); else m.push(r.slice()); });
    return m;
  }
  function markedContext(ctx, ranges) {
    var out = '', p = 0;
    ranges.forEach(function (r) { out += textBlock(ctx.slice(p, r[0])) + '<mark>' + textBlock(ctx.slice(r[0], r[1])) + '</mark>'; p = r[1]; });
    return out + textBlock(ctx.slice(p));
  }
  /* split into tappable chunks: each highlight is its own chunk; other text is cut into <=8-word chunks at punctuation */
  function chunks(ctx, ranges) {
    var segs = [], p = 0;
    function plain(txt) {
      var lead = txt.match(/^[.,;:!?)\u201d'"]+/);
      if (lead && segs.length) { segs[segs.length - 1].t += lead[0]; txt = txt.slice(lead[0].length); }
      var words = txt.match(/\S+\s*/g) || [];
      var cur = '', cnt = 0;
      words.forEach(function (w) {
        cur += w; cnt++;
        if (cnt >= 5 || (cnt >= 2 && /[.;:!?,]\s*$/.test(w))) { segs.push({ t: cur, hit: false }); cur = ''; cnt = 0; }
      });
      if (cur) segs.push({ t: cur, hit: false });
    }
    ranges.forEach(function (r) { if (r[0] > p) plain(ctx.slice(p, r[0])); segs.push({ t: ctx.slice(r[0], r[1]), hit: true }); p = r[1]; });
    if (p < ctx.length) plain(ctx.slice(p));
    return segs.filter(function (s) { return s.t.trim(); });
  }

  function walkSteps() { var s = ['TYPE']; (W.it.gates || []).forEach(function (g, i) { s.push('Q' + (i + 1)); }); s.push('CHECK'); return s; }
  function pathBar() {
    var steps = walkSteps(), cur = W.pos + 1; // index: 0 TYPE, 1..n gates, n+1 check
    if (W.sub === 'check') cur = steps.length - 1;
    return '<ol class="pathbar" aria-label="Your path through this question">' + steps.map(function (s, i) {
      var st = i < cur || (W.check.done && i === cur) ? 'done' : (i === cur ? 'cur' : 'todo');
      var sym = st === 'done' ? '✓ ' : (st === 'cur' ? '▶ ' : '');
      return '<li class="pb ' + st + '"' + (st === 'cur' ? ' aria-current="step"' : '') + '>' + sym + esc(s) + '<span class="sr"> (' + (st === 'done' ? 'done' : st === 'cur' ? 'now' : 'to do') + ')</span></li>';
    }).join('<li class="pbsep" aria-hidden="true">›</li>') + '</ol>';
  }
  function substeps() {
    if (W.pos < 0 || W.sub === 'check') return '';
    var order = ['ask', 'look', 'think', 'do'], ci = order.indexOf(W.sub);
    return '<ol class="substeps" aria-label="Steps inside this question">' + order.map(function (o, i) {
      var id = o.toUpperCase();
      return '<li class="' + (i < ci ? 'done' : i === ci ? 'cur' : 'todo') + '">' + stepChip(id, (i < ci ? '✓ ' : '') + id) + '</li>';
    }).join('') + '</ol>';
  }

  function optionList(opts, keyShown, pickedWrong) {
    return '<ol class="opts">' + (opts || []).map(function (o, i) {
      var n = i + 1, cls = W.struck[n] ? ' struck' : '';
      if (keyShown && n === +W.it.key) cls += ' key';
      if (pickedWrong && pickedWrong.indexOf(n) >= 0) cls += ' wrong';
      return '<li class="opt' + cls + '"><span class="on">' + n + '</span><span class="ot">' + esc(o) + '</span>' + (W.struck[n] ? '<span class="sr"> (eliminated)</span>' : '') + '</li>';
    }).join('') + '</ol>';
  }

  function itemCard() {
    var it = W.it, ctx = it.context || '';
    var g = W.pos >= 0 && it.gates ? it.gates[W.pos] : null;
    var ctxHtml;
    if (g && W.sub === 'look' && !W.recs[W.pos].look.found) {
      var rs = hlRanges(ctx, g.look && g.look.highlight);
      if (rs.length) {
        ctxHtml = '<p class="ctx tapmode">' + chunks(ctx, rs).map(function (c, i) {
          var wrong = W.recs[W.pos].look.wrong.indexOf(i) >= 0;
          return '<button type="button" class="chunk' + (wrong ? ' miss' : '') + '" data-chunk="' + i + '" data-hit="' + (c.hit ? 1 : 0) + '"' + (wrong ? ' aria-label="' + esc(c.t.trim()) + ' (not here)"' : '') + '>' + blanks(esc(c.t)) + '</button>';
        }).join(' ') + '</p>';
      }
    }
    if (!ctxHtml) {
      var showHl = g && (W.sub !== 'ask' && W.sub !== 'look' || (W.sub === 'look' && W.recs[W.pos].look.found));
      ctxHtml = '<div class="ctx"><p>' + (showHl ? markedContext(ctx, hlRanges(ctx, g.look && g.look.highlight)) : textBlock(ctx)) + '</p></div>';
    }
    return '<section class="card itemcard" aria-label="Item ' + esc(it.n) + '"><h2>Item ' + esc(it.n) + '</h2>' +
      (it.stem ? '<p class="stem">' + textBlock(it.stem) + '</p>' : '') + ctxHtml + optionList(it.options, W.check.done, W.check.wrong) + '</section>';
  }

  function showMe(label) { return '<button type="button" class="btn ghost showme" data-act="showme">' + esc(label || 'Show me') + '</button>'; }
  function nextBtn(text) { return '<button type="button" class="btn primary" data-act="next">' + esc(text) + ' ›</button>'; }
  function nextStepName() {
    if (W.sub === 'type') return (W.it.gates || []).length ? 'Q1: ASK' : 'CHECK';
    if (W.sub === 'ask') return 'LOOK';
    if (W.sub === 'look') return 'THINK';
    if (W.sub === 'think') return 'DO';
    if (W.sub === 'do') return W.pos + 1 < W.it.gates.length ? 'Q' + (W.pos + 2) + ': ASK' : 'CHECK';
    return '';
  }

  function panelType() {
    var it = W.it, html = '<section class="card panel p-type"><h3>' + stepChip('TYPE') + ' What type of question is this?</h3>';
    if (!D.tree) return html + '<p>The tree is not loaded yet.</p>' + nextBtn(nextStepName()) + '</section>';
    html += '<p class="hintline">Read the section, part and direction line, then the stem keywords.</p><div class="choices c-types">';
    types().forEach(function (t) {
      var cls = W.typeOk && t.id === it.type ? ' ok' : (W.typeWrong.indexOf(t.id) >= 0 ? ' no' : '');
      html += '<button type="button" class="choice' + cls + '" data-type="' + esc(t.id) + '"' + (W.typeOk ? ' disabled' : '') + '><b>' + esc(t.id) + '</b> ' + esc(t.name) + (cls === ' no' ? ' <span class="mk">✗</span>' : cls === ' ok' ? ' <span class="mk">✓</span>' : '') + '</button>';
    });
    html += '</div>';
    if (W.typeOk) {
      var t = IDX.type[it.type];
      html += '<p class="hintline">Now the sub-type. Compare the four options and the stem.</p><div class="choices c-subs">';
      (t ? t.subtypes || [] : []).forEach(function (s) {
        var cls = W.subOk && s.id === it.subtype ? ' ok' : (W.subWrong.indexOf(s.id) >= 0 ? ' no' : '');
        html += '<button type="button" class="choice' + cls + '" data-sub="' + esc(s.id) + '"' + (W.subOk ? ' disabled' : '') + '><b>' + esc(s.name) + '</b><span class="spot">' + esc(s.spot || '') + '</span>' + (cls === ' no' ? ' <span class="mk">✗</span>' : cls === ' ok' ? ' <span class="mk">✓</span>' : '') + '</button>';
      });
      html += '</div>';
    }
    if (W.typeMsg) html += '<p class="fb ' + (W.subOk ? 'good' : 'warn') + '" role="status">' + W.typeMsg + '</p>';
    if (W.subOk) {
      var s = IDX.sub[it.subtype];
      html += '<p class="fb good" role="status"><b>✓ ' + esc(it.type) + ' › ' + esc(s ? s.name : it.subtype) + '.</b> ' + esc((it.type_step && it.type_step.reason) || '') + '</p>' +
        (s ? '<p class="tiny">Branch: ' + esc(qChain(s.path)) + ' · <a href="#map/' + esc(it.type) + '/' + esc(it.subtype) + '">open on the map</a></p>' : '') +
        '<div class="actions">' + nextBtn(nextStepName()) + '</div>';
    } else html += '<div class="actions">' + showMe() + '</div>';
    return html + '</section>';
  }

  function gateHead(ig) {
    var G = gate(ig.gate) || {};
    return '<p class="q-ask"><span class="qn">Q' + (W.pos + 1) + '</span> ' + esc(G.ask || ig.gate) + '</p>';
  }

  function panelAsk() {
    var ig = W.it.gates[W.pos], r = W.recs[W.pos].ask;
    var html = '<section class="card panel p-ask"><h3>' + stepChip('ASK', 'QUESTION ' + (W.pos + 1)) + ' Ask yourself</h3>' + gateHead(ig);
    if (ig.sonia) html += '<p class="voice sonia"><b>Sonia:</b> ' + esc(ig.sonia) + '</p>';
    html += '<div class="choices c-labels">' + gateLabels(ig).map(function (l) {
      var ok = r.ok && labelOk(ig, l), no = r.wrong.indexOf(l) >= 0;
      return '<button type="button" class="choice' + (ok ? ' ok' : no ? ' no' : '') + '" data-label="' + esc(l) + '"' + (r.ok ? ' disabled' : '') + '>' + esc(l) + (ok ? ' <span class="mk">✓</span>' : no ? ' <span class="mk">✗</span>' : '') + '</button>';
    }).join('') + '</div>';
    if (r.msg) html += '<p class="fb ' + (r.ok ? 'good' : 'warn') + '" role="status">' + r.msg + '</p>';
    html += '<div class="actions">' + (r.ok ? nextBtn(nextStepName()) : showMe()) + '</div>';
    return html + '</section>';
  }

  function panelLook() {
    var ig = W.it.gates[W.pos], r = W.recs[W.pos].look, G = gate(ig.gate) || {}, lk = G.look || {};
    var hasHl = hlRanges(W.it.context || '', ig.look && ig.look.highlight).length > 0;
    var html = '<section class="card panel p-look"><h3>' + stepChip('LOOK') + ' Where is the information?</h3>' + gateHead(ig) + '<p class="q-ans">Your answer: <b>' + esc(ig.answer) + '</b></p>';
    if (lk.what || lk.where || lk.technique) html += '<p>' + (lk.what ? '<b>What:</b> ' + esc(lk.what) + '. ' : '') + (lk.where ? '<b>Where:</b> ' + esc(lk.where) + '. ' : '') + (lk.technique ? '<b>How:</b> ' + esc(lk.technique) + '.' : '') + '</p>';
    if (hasHl && !r.found) html += '<p class="hintline"><b>Tap the words you would look at</b> in the item' + (window.innerWidth < 900 ? ' above' : ' on the left') + '.</p>';
    if (r.wrong.length && !r.found) html += '<p class="fb warn" role="status">Not there. Hint: look at ' + esc((ig.look && ig.look.where) || lk.where || 'the words around the blank') + '.</p>';
    if (r.found || !hasHl) {
      html += '<p class="fb good" role="status">' + (hasHl ? '<b>✓ Found it.</b> ' : '') + 'Look at: ' + esc((ig.look && ig.look.where) || lk.where || '') + '</p>';
      html += '<div class="actions">' + nextBtn(nextStepName()) + '</div>';
    } else html += '<div class="actions">' + showMe() + '</div>';
    return html + '</section>';
  }

  function cardMini(c) {
    return '<span class="cm-topic">' + esc(c.topic || c.family || '') + '</span><b>' + esc(c.title || c.term) + '</b>';
  }
  function thinkReveal(ig) {
    var G = gate(ig.gate) || {}, th = G.think || {}, cid = gateCardId(ig), C = cid ? IDX.card[cid] : null;
    var html = '<div class="reveal r-think">';
    if (C) html += '<p class="rule"><b>' + esc(C.title || C.term) + ':</b> ' + esc(C.rule || C.meaning || '') + (C.example ? ' <i>e.g. ' + esc(C.example) + '</i>' : '') + '</p>';
    if (th.meaning || th.usage || th.form) html += '<p class="mu">' + (th.meaning ? '<span><b>1 Meaning</b> ' + esc(th.meaning) + '</span>' : '') + (th.usage ? '<span><b>2 Usage</b> ' + esc(th.usage) + '</span>' : '') + (th.form ? '<span><b>3 Form</b> ' + esc(th.form) + '</span>' : '') + '</p>';
    if (ig.think) html += '<p class="applied"><b>Here:</b> ' + esc(ig.think) + '</p>';
    if (ig.ploy) html += '<p class="voice ploy"><b>Ploy thinks:</b> ' + esc(ig.ploy) + '</p>';
    return html + '</div>';
  }
  function panelThink() {
    var ig = W.it.gates[W.pos], r = W.recs[W.pos].think;
    var html = '<section class="card panel p-think"><h3>' + stepChip('THINK') + ' Which rule applies?</h3>' + gateHead(ig);
    if (r.opts) {
      html += '<p class="hintline">Pick the knowledge card you need (meaning → usage → form).</p><div class="choices c-cards">' + r.opts.map(function (cid) {
        var C = IDX.card[cid], right = cid === gateCardId(ig), ok = r.ok && right, no = r.wrong.indexOf(cid) >= 0;
        return '<button type="button" class="choice cardpick' + (ok ? ' ok' : no ? ' no' : '') + '" data-card="' + esc(cid) + '"' + (r.ok ? ' disabled' : '') + '>' + cardMini(C) + (ok ? ' <span class="mk">✓</span>' : no ? ' <span class="mk">✗</span>' : '') + '</button>';
      }).join('') + '</div>';
      if (r.wrong.length && !r.ok) html += '<p class="fb warn" role="status">That card does not decide this question. What exactly are you testing: ' + esc(ig.answer) + '?</p>';
    } else if (!r.ok) {
      html += '<p class="hintline">Say the rule to yourself first, then reveal it.</p>';
    }
    if (r.ok) html += thinkReveal(ig) + '<div class="actions">' + nextBtn(nextStepName()) + '</div>';
    else html += '<div class="actions">' + (r.opts ? showMe() : '<button type="button" class="btn primary" data-act="reveal-think">Reveal the rule</button>') + '</div>';
    return html + '</section>';
  }

  function panelDo() {
    var ig = W.it.gates[W.pos], r = W.recs[W.pos].do, d = ig.do || {}, elim = d.eliminate || [];
    var html = '<section class="card panel p-do"><h3>' + stepChip('DO') + ' Act on your answer</h3>' + gateHead(ig);
    if (!r.revealed) {
      html += '<p class="hintline">Using the rule, <b>cross out</b> any option this question rules out' + (elim.length ? '' : ' (there may be none)') + '. Then check.</p><ol class="opts doopts">' + W.it.options.map(function (o, i) {
        var n = i + 1, gone = W.struck[n], m = r.marks[n];
        return '<li class="opt' + (gone ? ' struck' : '') + (m ? ' marked' : '') + '"><span class="on">' + n + '</span><span class="ot">' + esc(o) + '</span>' +
          (gone ? '<span class="tiny">already out</span>' : '<button type="button" class="btn sm xbtn" data-x="' + n + '" aria-pressed="' + (m ? 'true' : 'false') + '">' + (m ? '✗ Crossed out' : 'Cross out') + '</button>') + '</li>';
      }).join('') + '</ol><div class="actions"><button type="button" class="btn primary" data-act="do-check">Check my moves</button>' + showMe() + '</div>';
    } else {
      var mine = Object.keys(r.marks).filter(function (k) { return r.marks[k]; }).map(Number);
      var gateOut = elim.map(function (e) { return +e.opt; });
      var hit = mine.filter(function (n) { return gateOut.indexOf(n) >= 0; }).length;
      var extra = mine.filter(function (n) { return gateOut.indexOf(n) < 0; });
      html += '<ul class="elims">' + (elim.length ? elim.map(function (e) {
        return '<li><span class="strike">' + esc(e.opt) + '. ' + esc(W.it.options[e.opt - 1] || '') + '</span> — ' + esc(e.reason || '') + '</li>';
      }).join('') : '<li>No option is ruled out at this question.</li>') + '</ul>';
      if (!r.shown) html += '<p class="fb ' + (extra.length ? 'warn' : 'good') + '" role="status">' + (elim.length ? 'You matched ' + hit + ' of ' + elim.length + '.' : (mine.length ? '' : '✓ Right: nothing goes yet.')) + (extra.length ? ' Option ' + extra.join(', ') + ' is not ruled out by this question, so keep it for now.' : '') + '</p>';
      html += '<p class="result"><b>Next:</b> ' + esc(d.result || '') + '</p><div class="actions">' + nextBtn(nextStepName()) + '</div>';
    }
    return html + '</section>';
  }

  function panelCheck() {
    var it = W.it, c = it.check || {}, s = IDX.sub[it.subtype], tr = null;
    if (c.trap) tr = (s && (s.traps || []).filter(function (x) { return x.id === c.trap; })[0]) || IDX.trap[c.trap] || null;
    var html = '<section class="card panel p-check"><h3>' + stepChip('CHECK') + ' Checksum before you commit</h3>';
    html += '<p class="trap"><b>Trap:</b> ' + esc(tr ? tr.trap : (c.trap || '—')) + (tr && tr.check ? '<br><b>Check:</b> ' + esc(tr.check) : '') + '</p>';
    if (W.check.done) {
      html += '<p class="fb ' + (W.check.ok ? 'good' : 'warn') + '" role="status"><b>' + (W.check.ok ? '✓ Correct first time!' : 'Answer: ' + esc(it.key) + ' —') + '</b> ' + esc(it.answer_line || '') + '</p>' +
        (c.line ? '<p class="applied"><b>Checksum:</b> ' + esc(c.line) + '</p>' : '') +
        '<p class="tiny">Hints used: ' + W.hints + '</p><div class="actions">' + nextItemBtn() + '<a class="btn ghost" href="#walk">All items</a></div>';
    } else {
      html += '<p class="hintline">Run the check, then choose your final answer.</p><div class="choices c-final">' + it.options.map(function (o, i) {
        var n = i + 1, no = W.check.wrong.indexOf(n) >= 0;
        return '<button type="button" class="choice final' + (W.struck[n] ? ' dim' : '') + (no ? ' no' : '') + '" data-final="' + n + '"><span class="on">' + n + '</span> ' + esc(o) + (no ? ' <span class="mk">✗</span>' : '') + '</button>';
      }).join('') + '</div>';
      if (W.check.wrong.length) html += '<p class="fb warn" role="status">Not this one. Test it against the trap again.</p>';
      html += '<div class="actions">' + showMe('Show me the answer') + '</div>';
    }
    return html + '</section>';
  }
  function nextItemBtn() {
    if (!D.w69) return '';
    var ns = D.w69.map(function (x) { return +x.n; }).sort(function (a, b) { return a - b; });
    var nx = ns.filter(function (n) { return n > +W.it.n; })[0];
    return nx ? '<a class="btn primary" href="#walk/' + nx + '">Next item (' + nx + ') ›</a>' : '';
  }

  function renderWalk() {
    var it = W.it;
    var stepId = { type: 'TYPE', ask: 'ASK', look: 'LOOK', think: 'THINK', do: 'DO', check: 'CHECK' }[W.sub];
    setStep(stepId);
    var t = IDX.type[it.type], s = IDX.sub[it.subtype];
    var cr = [['Walk TCAS69', '#walk'], ['Item ' + it.n, '#walk/' + it.n]];
    if (W.typeOk && t) cr.push([t.name, '#map/' + t.id]);
    if (W.subOk && s) cr.push([s.name, '#map/' + t.id + '/' + s.id]);
    var panel = { type: panelType, ask: panelAsk, look: panelLook, think: panelThink, do: panelDo, check: panelCheck }[W.sub]();
    main.innerHTML = crumbs(cr) + pathBar() + '<div class="walk">' + '<div class="w-item">' + itemCard() + '</div><div class="w-panel">' + substeps() + panel + '</div></div>';
    var f = $('.w-panel .panel h3'); if (f) { f.setAttribute('tabindex', '-1'); }
  }

  function advance() {
    var n = (W.it.gates || []).length;
    if (W.sub === 'type') { if (n) { W.pos = 0; W.sub = 'ask'; } else W.sub = 'check'; }
    else if (W.sub === 'ask') W.sub = 'look';
    else if (W.sub === 'look') W.sub = 'think';
    else if (W.sub === 'think') W.sub = 'do';
    else if (W.sub === 'do') { if (W.pos + 1 < n) { W.pos++; W.sub = 'ask'; } else { W.pos = n; W.sub = 'check'; } }
    renderWalk();
    var h = $('.w-panel .panel h3'); if (h) { h.focus({ preventScroll: true }); }
    if (window.innerWidth < 900) { var tgt = W.sub === 'look' ? $('.itemcard .ctx') : $('.w-panel'); if (tgt) tgt.scrollIntoView({ block: 'start' }); }
  }

  function walkClick(e) {
    var b = e.target.closest('button'); if (!b || !W) return;
    var it = W.it;
    if (b.hasAttribute('data-type')) {
      var tid = b.getAttribute('data-type');
      if (tid === it.type) { W.typeOk = true; W.typeMsg = ''; }
      else {
        W.hints++; if (W.typeWrong.indexOf(tid) < 0) W.typeWrong.push(tid);
        var T = IDX.type[tid];
        W.typeMsg = 'Not ' + esc(T ? T.name : tid) + '. That type is spotted by: <i>' + esc(T ? T.identify : '') + '</i>' + (it.type_step && it.type_step.look ? '<br><b>Look again:</b> ' + esc(it.type_step.look) : '');
      }
      return renderWalk();
    }
    if (b.hasAttribute('data-sub')) {
      var sid = b.getAttribute('data-sub');
      if (sid === it.subtype) { W.subOk = true; W.typeMsg = ''; }
      else {
        W.hints++; if (W.subWrong.indexOf(sid) < 0) W.subWrong.push(sid);
        var S = IDX.sub[sid];
        W.typeMsg = 'Not ' + esc(S ? S.name : sid) + ' — that one is spotted by: <i>' + esc(S ? S.spot : '') + '</i>. Compare how the four options differ.';
      }
      return renderWalk();
    }
    var ig = W.pos >= 0 && it.gates ? it.gates[W.pos] : null, rec = W.pos >= 0 ? W.recs[W.pos] : null;
    if (b.hasAttribute('data-label')) {
      var l = b.getAttribute('data-label');
      if (labelOk(ig, l)) { rec.ask.ok = true; rec.ask.msg = '✓ Yes: <b>' + esc(ig.answer) + '</b>.'; }
      else {
        W.hints++; if (rec.ask.wrong.indexOf(l) < 0) rec.ask.wrong.push(l);
        var G = gate(ig.gate) || {}, lk = G.look || {};
        rec.ask.msg = 'Not quite. Check ' + esc(lk.where || (ig.look && ig.look.where) || 'the words around the blank') + ' again.';
      }
      return renderWalk();
    }
    if (b.hasAttribute('data-chunk')) {
      if (b.getAttribute('data-hit') === '1') rec.look.found = true;
      else { var ci = +b.getAttribute('data-chunk'); if (rec.look.wrong.indexOf(ci) < 0) rec.look.wrong.push(ci); }
      return renderWalk();
    }
    if (b.hasAttribute('data-card')) {
      var cid = b.getAttribute('data-card');
      if (cid === gateCardId(ig)) rec.think.ok = true; else { W.hints++; if (rec.think.wrong.indexOf(cid) < 0) rec.think.wrong.push(cid); }
      return renderWalk();
    }
    if (b.hasAttribute('data-x')) { var xn = +b.getAttribute('data-x'); rec.do.marks[xn] = !rec.do.marks[xn]; return renderWalk(); }
    if (b.hasAttribute('data-final')) {
      var fn = +b.getAttribute('data-final');
      if (fn === +it.key) { finishWalk(W.check.tries === 0); }
      else { W.check.tries++; if (W.check.wrong.indexOf(fn) < 0) W.check.wrong.push(fn); renderWalk(); }
      return;
    }
    var act = b.getAttribute('data-act');
    if (act === 'next') return advance();
    if (act === 'reveal-think') { rec.think.ok = true; return renderWalk(); }
    if (act === 'do-check') { revealDo(rec, ig); return renderWalk(); }
    if (act === 'showme') {
      W.hints++;
      if (W.sub === 'type') { W.typeOk = true; W.subOk = true; W.typeMsg = ''; }
      else if (W.sub === 'ask') { rec.ask.ok = true; rec.ask.msg = 'The answer here is <b>' + esc(ig.answer) + '</b>.'; }
      else if (W.sub === 'look') rec.look.found = true;
      else if (W.sub === 'think') rec.think.ok = true;
      else if (W.sub === 'do') { rec.do.shown = true; revealDo(rec, ig); }
      else if (W.sub === 'check') { W.check.tries++; finishWalk(false); return; }
      return renderWalk();
    }
  }
  function revealDo(rec, ig) {
    rec.do.revealed = true;
    ((ig.do && ig.do.eliminate) || []).forEach(function (e) { if (+e.opt !== +W.it.key) W.struck[+e.opt] = true; });
  }
  function finishWalk(firstOk) {
    W.check.done = true; W.check.ok = firstOk;
    record(W.it.subtype, 'w69-' + W.it.n, firstOk, W.hints);
    renderWalk();
  }

  /* ================================================================ PRACTISE TCAS70 */
  var P = null;

  function viewP70List() {
    setStep(null);
    if (!D.p70) { main.innerHTML = crumbs([['Practise TCAS70', '#p70']]) + soon('The predicted TCAS70 paper'); return; }
    var prog = loadProg();
    var html = crumbs([['Practise TCAS70', '#p70']]) + '<p class="lede">A predicted TCAS70 paper. Use the tree on your own: choose the type, ask the branch questions, then answer. Only the final answer is marked.</p>';
    D.p70.sections.forEach(function (s) {
      html += '<section class="part"><h2 class="part-h">' + esc(s.title || s.part || s.code || '') + '</h2><div class="ngrid">';
      (s.items || []).forEach(function (it) {
        var n = itemNum(it.id), done = prog.items['p70-' + it.id];
        html += '<a class="nbtn' + (done ? (done.ok ? ' done' : ' tried') : '') + '" href="#p70/' + encodeURIComponent(it.id) + '" aria-label="Item ' + esc(n) + (done ? (done.ok ? ', correct' : ', attempted') : '') + '">' + esc(n != null ? n : it.id) + (done ? '<span class="tick" aria-hidden="true">' + (done.ok ? '✓' : '•') + '</span>' : '') + '</a>';
      });
      html += '</div></section>';
    });
    main.innerHTML = html;
  }

  function renderAd(ad) {
    if (!ad) return '';
    if (Array.isArray(ad)) return '<div class="ads">' + ad.map(renderAd).join('') + '</div>';
    if (typeof ad === 'string') return '<div class="ad">' + textBlock(ad) + '</div>';
    var h = '<div class="ad">';
    if (ad.brand) h += '<p class="ad-brand">' + esc(ad.brand) + '</p>';
    if (ad.headline) h += '<p class="ad-head">' + esc(ad.headline) + '</p>';
    (ad.body || []).forEach(function (b) { h += '<p>' + esc(b) + '</p>'; });
    if ((ad.bullets || []).length) h += '<ul>' + ad.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>';
    ['price', 'cta', 'fine', 'source'].forEach(function (k) { if (ad[k]) h += '<p class="ad-' + k + '">' + esc(ad[k]) + '</p>'; });
    return h + '</div>';
  }
  function renderVisual(v) {
    if (!v) return '';
    if (typeof v === 'string') return '<div class="visual">' + textBlock(v) + '</div>';
    var h = '<div class="visual">' + (v.title ? '<p class="vis-title">' + esc(v.title) + (v.unit ? ' (' + esc(v.unit) + ')' : '') + '</p>' : '');
    if (v.labels && v.series) {
      h += '<div class="tblwrap"><table><thead><tr><th scope="col"></th>' + v.labels.map(function (l) { return '<th scope="col">' + esc(l) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        v.series.map(function (s) { return '<tr><th scope="row">' + esc(s.name) + '</th>' + (s.values || []).map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    } else if (v.rows) {
      h += '<div class="tblwrap"><table><tbody>' + v.rows.map(function (r) { return '<tr>' + (Array.isArray(r) ? r : [r]).map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    } else if (v.steps) {
      h += '<ol class="flow">' + v.steps.map(function (st) {
        if (typeof st === 'string') return '<li>' + esc(st) + '</li>';
        return '<li><b>' + esc(st.q || '') + '</b>' + (st.yes ? '<br>YES: ' + esc([].concat(st.yes).join(' / ')) : '') + (st.no ? '<br>NO: ' + esc([].concat(st.no).join(' / ')) : '') + '</li>';
      }).join('') + '</ol>';
    } else if (v.items) {
      h += '<ul>' + v.items.map(function (x) { return '<li>' + esc(typeof x === 'string' ? x : JSON.stringify(x)) + '</li>'; }).join('') + '</ul>';
    }
    ['note', 'source'].forEach(function (k) { if (v[k]) h += '<p class="tiny">' + esc(v[k]) + '</p>'; });
    return h + '</div>';
  }
  function renderLines(lines, blank) {
    return '<div class="dialogue">' + lines.map(function (l) {
      var isBlank = blank && String(l.text || '').indexOf(blank) >= 0;
      return '<p class="dl' + (isBlank ? ' here' : '') + '"><b>' + esc(l.who || '') + ':</b> ' + blanks(esc(l.text || '')) + '</p>';
    }).join('') + '</div>';
  }
  function p70Material(it) {
    var h = '';
    if (it.lines && it.lines.length) h += renderLines(it.lines, it.blank);
    if (it.ad) h += renderAd(it.ad);
    if (it.visual) h += renderVisual(it.visual);
    if (it.passage) h += '<div class="passage"><p>' + textBlock(it.passage) + '</p></div>';
    var bn = String(it.blank || '').replace(/\D/g, '');
    if (bn) h = h.split('<span class="blank">___(' + bn + ')___</span>').join('<span class="blank here">___(' + bn + ')___</span>');
    return h ? '<div class="material">' + h + '</div>' : '';
  }

  function startP70(id) {
    var f = p70Find(id);
    if (!f) { main.innerHTML = crumbs([['Practise TCAS70', '#p70']]) + soon('That item'); return; }
    P = { f: f, it: f.it, phase: 'type', typePick: null, subPick: null, typeWrong: [], subWrong: [], msg: '', seq: [], gi: 0, picks: {}, revealed: {}, final: { wrong: [], done: false, ok: false }, hints: 0 };
    renderP70();
    var b = $('.material .blank.here'), box = $('.material');
    if (b && box) box.scrollTop = Math.max(0, b.getBoundingClientRect().top - box.getBoundingClientRect().top - 60);
  }
  function p70Key() { return P.it.answer != null ? (+P.it.answer + 1) : null; } // P70 answers are 0-based
  function p70Map() { return D.p70map && D.p70map[P.it.id] ? D.p70map[P.it.id] : null; }

  function renderP70() {
    var it = P.it, map = p70Map(), n = itemNum(it.id);
    var stepId = P.phase === 'type' ? 'TYPE' : P.phase === 'gate' ? (P.revealed[P.gi] ? 'THINK' : 'ASK') : 'CHECK';
    setStep(stepId);
    var sub = P.subPick ? IDX.sub[P.subPick] : null, typ = P.typePick ? IDX.type[P.typePick] : null;
    var cr = [['Practise TCAS70', '#p70'], ['Item ' + (n != null ? n : it.id), '#p70/' + encodeURIComponent(it.id)]];
    if (typ && P.phase !== 'type') cr.push([typ.name, '#map/' + typ.id]);
    if (sub && P.phase !== 'type') cr.push([sub.name, '#map/' + typ.id + '/' + sub.id]);
    // path bar
    var steps = ['TYPE'].concat(P.phase === 'type' ? ['Q…'] : P.seq.map(function (g, i) { return 'Q' + (i + 1); })).concat(['CHECK']);
    var cur = P.phase === 'type' ? 0 : P.phase === 'gate' ? 1 + P.gi : steps.length - 1;
    var bar = '<ol class="pathbar" aria-label="Your path">' + steps.map(function (s, i) {
      var st = i < cur || (P.final.done && i === cur) ? 'done' : i === cur ? 'cur' : 'todo';
      return '<li class="pb ' + st + '"' + (st === 'cur' ? ' aria-current="step"' : '') + '>' + (st === 'done' ? '✓ ' : st === 'cur' ? '▶ ' : '') + esc(s) + '</li>';
    }).join('<li class="pbsep" aria-hidden="true">›</li>') + '</ol>';

    var key = p70Key();
    var opts = '<ol class="opts">' + (it.options || []).map(function (o, i) {
      var k = i + 1, cls = (P.final.done && k === key ? ' key' : '') + (P.final.wrong.indexOf(k) >= 0 ? ' wrong' : '');
      return '<li class="opt' + cls + '"><span class="on">' + k + '</span><span class="ot">' + esc(o) + '</span></li>';
    }).join('') + '</ol>';
    var card = '<section class="card itemcard"><h2>Item ' + esc(n != null ? n : it.id) + ' <span class="tiny">' + esc(P.f.sec.title || '') + '</span></h2>' +
      (P.f.sec.instructions ? '<p class="direction">' + esc(P.f.sec.instructions) + '</p>' : '') + p70Material(it) +
      (it.stem ? '<div class="stem">' + it.stem + '</div>' : '') + opts + '</section>';

    var panel = '';
    if (P.phase === 'type') {
      panel = '<section class="card panel p-type"><h3>' + stepChip('TYPE') + ' What type of question is this?</h3>';
      if (!D.tree) panel += '<p>The tree is not loaded yet, so go straight to your answer.</p><div class="actions"><button type="button" class="btn primary" data-p="skip">Answer ›</button></div>';
      else {
        panel += '<div class="choices c-types">' + types().map(function (t) {
          var cls = P.typePick === t.id ? ' ok' : P.typeWrong.indexOf(t.id) >= 0 ? ' no' : '';
          return '<button type="button" class="choice' + cls + '" data-ptype="' + esc(t.id) + '"><b>' + esc(t.id) + '</b> ' + esc(t.name) + (cls === ' no' ? ' <span class="mk">✗</span>' : cls ? ' <span class="mk">✓</span>' : '') + '</button>';
        }).join('') + '</div>';
        if (typ) panel += '<div class="choices c-subs">' + (typ.subtypes || []).map(function (s) {
          var cls = P.subPick === s.id ? ' ok' : P.subWrong.indexOf(s.id) >= 0 ? ' no' : '';
          return '<button type="button" class="choice' + cls + '" data-psub="' + esc(s.id) + '"><b>' + esc(s.name) + '</b><span class="spot">' + esc(s.spot || '') + '</span>' + (cls === ' no' ? ' <span class="mk">✗</span>' : '') + '</button>';
        }).join('') + '</div>';
        if (P.msg) panel += '<p class="fb warn" role="status">' + P.msg + '</p>';
        if (!map) panel += '<p class="tiny">No type key for this item: decide for yourself and explain why.</p>';
        panel += '<div class="actions">' + (map ? '<button type="button" class="btn ghost" data-p="showtype">Show me</button>' : '') + '</div>';
      }
      panel += '</section>';
    } else if (P.phase === 'gate') {
      var gid = P.seq[P.gi], G = gate(gid) || { ask: gid, answers: [] }, picked = P.picks[P.gi];
      panel = '<ol class="substeps">' + ['ASK', 'LOOK', 'THINK', 'DO'].map(function (x, i) { var rv = P.revealed[P.gi], st = rv ? (i === 0 ? 'done' : 'cur') : (i === 0 ? 'cur' : 'todo'); return '<li class="' + st + '">' + stepChip(x, (st === 'done' ? '✓ ' : '') + x) + '</li>'; }).join('') + '</ol>';
      panel += '<section class="card panel p-ask"><h3>' + stepChip('ASK', 'QUESTION ' + (P.gi + 1)) + ' Ask yourself</h3><p class="q-ask"><span class="qn">Q' + (P.gi + 1) + '</span> ' + esc(G.ask) + '</p>';
      panel += '<div class="choices c-labels">' + (G.answers || []).map(function (l) {
        return '<button type="button" class="choice' + (picked === l ? ' sel' : '') + '" data-plabel="' + esc(l) + '"' + (P.revealed[P.gi] ? ' disabled' : '') + '>' + esc(l) + (picked === l ? ' <span class="mk">●</span>' : '') + '</button>';
      }).join('') + '</div>';
      if (!(G.answers || []).length && !P.revealed[P.gi]) panel += '<div class="actions"><button type="button" class="btn primary" data-plabel="">I have my answer</button></div>';
      if (P.revealed[P.gi]) {
        var lk = G.look || {}, th = G.think || {};
        var ex = (G.exits || []).filter(function (e) { return norm(e.if) === norm(picked); })[0];
        panel += '<p class="tiny">Self-check: say <i>why</i> in one sentence. This step is not marked.</p>';
        if (lk.what || lk.where || lk.technique) panel += '<div class="row r-look">' + stepChip('LOOK') + '<div>' + (lk.what ? '<b>What:</b> ' + esc(lk.what) + ' ' : '') + (lk.where ? '<b>Where:</b> ' + esc(lk.where) + ' ' : '') + (lk.technique ? '<b>How:</b> ' + esc(lk.technique) : '') + '</div></div>';
        if (th.meaning || th.usage || th.form || (G.cards || []).length) panel += '<div class="row r-think">' + stepChip('THINK') + '<div>' + (th.meaning ? '<span class="tm"><b>1 Meaning</b> ' + esc(th.meaning) + '</span>' : '') + (th.usage ? '<span class="tm"><b>2 Usage</b> ' + esc(th.usage) + '</span>' : '') + (th.form ? '<span class="tm"><b>3 Form</b> ' + esc(th.form) + '</span>' : '') +
          (G.cards || []).map(function (c) { var C = IDX.card[c]; return C ? '<span class="tm"><b>' + esc(C.title || C.term) + ':</b> ' + esc(C.rule || C.meaning || '') + '</span>' : ''; }).join('') + '</div></div>';
        panel += '<div class="row r-do">' + stepChip('DO') + '<div>' + (ex ? esc(ex.do || '') + ' <span class="nx">→ ' + esc(nextLabel(ex.next, P.seq)) + '</span>' : 'Use your answer to cross out options in your head, then go on.') + '</div></div>';
        panel += '<div class="actions"><button type="button" class="btn primary" data-p="gnext">' + (nextGateOf(ex) ? 'Next question' : 'CHECK') + ' ›</button></div>';
      }
      panel += '</section>';
    } else {
      var s2 = P.subPick ? IDX.sub[P.subPick] : null;
      panel = '<section class="card panel p-check"><h3>' + stepChip('CHECK') + ' Check, then commit</h3>';
      if (s2 && (s2.traps || []).length) panel += '<ul class="traps">' + s2.traps.map(function (tr) { return '<li><b>' + esc(tr.trap) + '</b><br><span class="ck">Check: ' + esc(tr.check || '') + '</span></li>'; }).join('') + '</ul>';
      if (P.final.done) {
        panel += '<p class="fb ' + (P.final.ok ? 'good' : 'warn') + '" role="status"><b>' + (P.final.ok ? '✓ Correct first time!' : 'Answer: ' + esc(key) + ' — see why below.') + '</b></p>' +
          (it.why ? '<div class="why">' + it.why + '</div>' : '') + '<div class="actions">' + p70NextBtn() + '<a class="btn ghost" href="#p70">All items</a></div>';
      } else {
        panel += '<div class="choices c-final">' + (it.options || []).map(function (o, i) {
          var k = i + 1, no = P.final.wrong.indexOf(k) >= 0;
          return '<button type="button" class="choice final' + (no ? ' no' : '') + '" data-pfinal="' + k + '"><span class="on">' + k + '</span> ' + esc(o) + (no ? ' <span class="mk">✗</span>' : '') + '</button>';
        }).join('') + '</div>' + (P.final.wrong.length ? '<p class="fb warn" role="status">Not this one. Re-run the branch questions.</p>' : '') +
          '<div class="actions"><button type="button" class="btn ghost" data-p="showans">Show me the answer</button></div>';
      }
      panel += '</section>';
    }
    main.innerHTML = crumbs(cr) + bar + '<div class="walk"><div class="w-item">' + card + '</div><div class="w-panel">' + panel + '</div></div>';
  }
  function nextGateOf(ex) {
    var next = ex && ex.next;
    if (next && String(next).toUpperCase() !== 'ANSWER' && gate(next)) return next;
    if (ex && next && String(next).toUpperCase() === 'ANSWER') return null;
    var s = IDX.sub[P.subPick], path = s ? s.path || [] : [];
    var cur = P.seq[P.gi], i = path.indexOf(cur);
    return i >= 0 && i + 1 < path.length ? path[i + 1] : null;
  }
  function p70NextBtn() {
    var all = p70Items(), i = all.findIndex(function (x) { return x.it === P.it; });
    var nx = all[i + 1];
    return nx ? '<a class="btn primary" href="#p70/' + encodeURIComponent(nx.it.id) + '">Next item ›</a>' : '';
  }
  function enterGates() {
    var s = IDX.sub[P.subPick];
    P.seq = s && (s.path || []).length ? [s.path[0]] : [];
    P.gi = 0; P.phase = P.seq.length ? 'gate' : 'check';
  }
  function p70Click(e) {
    var b = e.target.closest('button'); if (!b || !P) return;
    var map = p70Map();
    if (b.hasAttribute('data-ptype')) {
      var t = b.getAttribute('data-ptype');
      if (map && map.type && map.type !== t) { P.hints++; if (P.typeWrong.indexOf(t) < 0) P.typeWrong.push(t); var T = IDX.type[t]; P.msg = 'Not ' + esc(T ? T.name : t) + '. That type is spotted by: <i>' + esc(T ? T.identify : '') + '</i>'; }
      else { P.typePick = t; P.subPick = null; P.msg = ''; }
      return renderP70();
    }
    if (b.hasAttribute('data-psub')) {
      var s = b.getAttribute('data-psub');
      if (map && map.subtype && map.subtype !== s) { P.hints++; if (P.subWrong.indexOf(s) < 0) P.subWrong.push(s); var S = IDX.sub[s]; P.msg = 'Not ' + esc(S ? S.name : s) + ' — that one is spotted by: <i>' + esc(S ? S.spot : '') + '</i>'; return renderP70(); }
      P.subPick = s; P.msg = ''; enterGates(); return renderP70();
    }
    if (b.hasAttribute('data-plabel')) { P.picks[P.gi] = b.getAttribute('data-plabel'); P.revealed[P.gi] = true; return renderP70(); }
    if (b.hasAttribute('data-pfinal')) {
      var k = +b.getAttribute('data-pfinal');
      if (k === p70Key()) { P.final.done = true; P.final.ok = P.final.wrong.length === 0; recordP70(); }
      else if (P.final.wrong.indexOf(k) < 0) P.final.wrong.push(k);
      return renderP70();
    }
    var a = b.getAttribute('data-p');
    if (a === 'skip') { P.phase = 'check'; return renderP70(); }
    if (a === 'showtype' && map) { P.hints++; P.typePick = map.type; P.subPick = map.subtype || null; P.msg = ''; if (P.subPick && IDX.sub[P.subPick]) enterGates(); return renderP70(); }
    if (a === 'gnext') {
      var G = gate(P.seq[P.gi]) || {}, picked = P.picks[P.gi];
      var ex = (G.exits || []).filter(function (x) { return norm(x.if) === norm(picked); })[0];
      var nx = nextGateOf(ex);
      if (nx && P.seq.length < 8) { P.seq.push(nx); P.gi++; } else P.phase = 'check';
      renderP70();
      var h = $('.w-panel .panel h3'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      if (window.innerWidth < 900) { var wp = $('.w-panel'); if (wp) wp.scrollIntoView({ block: 'start' }); }
      return;
    }
    if (a === 'showans') { P.hints++; P.final.done = true; P.final.ok = false; recordP70(); return renderP70(); }
  }
  function recordP70() {
    var map = p70Map();
    record((map && map.subtype) || P.subPick || '?', 'p70-' + P.it.id, P.final.ok, P.hints);
  }

  /* ================================================================ CARDS */
  var cardQuery = '';
  function viewCards(focusId) {
    setStep('THINK');
    if (!D.cards) { main.innerHTML = crumbs([['Knowledge cards', '#cards']]) + soon('The knowledge cards'); return; }
    main.innerHTML = crumbs([['Knowledge cards', '#cards']]) +
      '<div class="searchbar"><label for="cardSearch">Search cards</label><input id="cardSearch" type="search" placeholder="e.g. passive, although, all ears" value="' + esc(cardQuery) + '" autocomplete="off"></div>' +
      '<div id="cardList"></div>';
    var inp = $('#cardSearch');
    inp.addEventListener('input', function () { cardQuery = inp.value; drawCards(); });
    drawCards(focusId);
  }
  function gateLinks(cid) {
    var gs = IDX.cardGates[cid] || [];
    if (!gs.length) return '';
    return '<p class="usedby"><b>Used at:</b> ' + gs.map(function (g) {
      var G = gate(g), subs = IDX.gateSubs[g] || [];
      var first = subs[0] ? IDX.sub[subs[0]] : null, t = subs[0] ? IDX.subType[subs[0]] : null;
      var href = first ? '#map/' + t.id + '/' + first.id : '#map';
      return '<a href="' + href + '">' + esc(G ? G.ask : g) + '</a>' + (subs.length ? ' <span class="tiny">(' + esc(subs.slice(0, 6).join(', ')) + (subs.length > 6 ? ' +' + (subs.length - 6) + ' more' : '') + ')</span>' : '');
    }).join('; ') + '</p>';
  }
  function drawCards(focusId) {
    var q = norm(cardQuery);
    function hit(c) { return !q || norm([c.id, c.topic, c.title, c.rule, c.example, c.trap, c.term, c.meaning, c.family, c.pos].join(' ')).indexOf(q) >= 0; }
    function group(list, key) { var g = {}, order = []; list.forEach(function (c) { var k = c[key] || 'Other'; if (!g[k]) { g[k] = []; order.push(k); } g[k].push(c); }); return order.map(function (k) { return [k, g[k]]; }); }
    var gram = D.cards.grammar.filter(hit), voc = D.cards.vocab.filter(hit);
    var html = '<h2 class="sec-h">Grammar <span class="tiny">' + gram.length + '</span></h2>';
    group(gram, 'topic').forEach(function (g) {
      html += '<h3 class="grp-h">' + esc(g[0]) + '</h3><div class="kgrid">' + g[1].map(function (c) {
        return '<article class="card kcard" id="card-' + esc(c.id) + '"><h4>' + esc(c.title || c.id) + '</h4><p class="rule">' + esc(c.rule || '') + '</p>' +
          (c.example ? '<p><i>' + esc(c.example) + '</i></p>' : '') + (c.trap ? '<p class="trapline"><b>Trap:</b> ' + esc(c.trap) + '</p>' : '') + gateLinks(c.id) + '</article>';
      }).join('') + '</div>';
    });
    html += '<h2 class="sec-h">Vocabulary <span class="tiny">' + voc.length + '</span></h2>';
    group(voc, 'family').forEach(function (g) {
      html += '<h3 class="grp-h">' + esc(g[0]) + '</h3><div class="kgrid">' + g[1].map(function (c) {
        return '<article class="card kcard" id="card-' + esc(c.id) + '"><h4>' + esc(c.term || c.id) + ' <span class="tiny">' + esc([c.pos, c.cefr].filter(Boolean).join(' · ')) + '</span></h4><p class="rule">' + esc(c.meaning || '') + '</p>' +
          (c.example ? '<p><i>' + esc(c.example) + '</i></p>' : '') + gateLinks(c.id) + '</article>';
      }).join('') + '</div>';
    });
    if (!gram.length && !voc.length) html += '<p>No cards match “' + esc(cardQuery) + '”.</p>';
    $('#cardList').innerHTML = html;
    if (focusId) { var el = document.getElementById('card-' + focusId); if (el) { el.classList.add('focus'); el.scrollIntoView({ block: 'center' }); } }
  }

  /* ================================================================ PROGRESS */
  function viewProgress() {
    setStep(null);
    var p = loadProg(), rows = [];
    var subs = D.tree ? [] : Object.keys(p.sub).map(function (k) { return { id: k, name: k }; });
    types().forEach(function (t) { (t.subtypes || []).forEach(function (s) { subs.push({ id: s.id, name: s.name, t: t }); }); });
    Object.keys(p.sub).forEach(function (k) { if (!subs.some(function (s) { return s.id === k; })) subs.push({ id: k, name: k }); });
    subs.forEach(function (s) { var r = p.sub[s.id] || { att: 0, first: 0, hints: 0 }; rows.push({ s: s, r: r }); });
    var tried = rows.filter(function (x) { return x.r.att > 0; });
    var weak = tried.slice().sort(function (a, b) {
      var ra = a.r.first / a.r.att, rb = b.r.first / b.r.att;
      if (ra !== rb) return ra - rb;
      return (b.r.hints / b.r.att) - (a.r.hints / a.r.att);
    }).filter(function (x) { return x.r.first < x.r.att || x.r.hints > 0; }).slice(0, 5);
    var tot = tried.reduce(function (a, x) { return { att: a.att + x.r.att, first: a.first + x.r.first, hints: a.hints + x.r.hints }; }, { att: 0, first: 0, hints: 0 });
    var html = crumbs([['My progress', '#progress']]) +
      '<div class="stats"><div class="stat"><b>' + tot.att + '</b><span>questions walked</span></div><div class="stat"><b>' + tot.first + '</b><span>correct first time</span></div><div class="stat"><b>' + tot.hints + '</b><span>hints used</span></div></div>';
    html += '<section class="card"><h2>Weakest branches</h2>' + (weak.length ? '<ol class="weak">' + weak.map(function (x) {
      return '<li><a href="' + (x.s.t ? '#map/' + x.s.t.id + '/' + x.s.id : '#map') + '">' + esc(x.s.id) + ' · ' + esc(x.s.name) + '</a> — ' + x.r.first + '/' + x.r.att + ' first time, ' + x.r.hints + ' hints</li>';
    }).join('') + '</ol>' : '<p>Nothing weak yet. Walk a few questions and this list will show the branches to revise.</p>') + '</section>';
    html += '<section class="card"><h2>By sub-type</h2><div class="tblwrap"><table class="prog"><thead><tr><th scope="col">Sub-type</th><th scope="col">Attempted</th><th scope="col">Correct first time</th><th scope="col">Hints used</th></tr></thead><tbody>' +
      rows.map(function (x) { return '<tr' + (x.r.att ? '' : ' class="none"') + '><th scope="row">' + esc(x.s.id) + ' <span class="tiny">' + esc(x.s.name) + '</span></th><td>' + x.r.att + '</td><td>' + x.r.first + '</td><td>' + x.r.hints + '</td></tr>'; }).join('') +
      '</tbody></table></div><div class="actions"><button type="button" class="btn ghost" data-act="reset">Reset my progress</button></div></section>';
    main.innerHTML = html;
  }

  /* ================================================================ ROUTER */
  function route() {
    var h = decodeURIComponent((location.hash || '#map').slice(1)).split('/');
    var v = h[0] || 'map';
    if (['map', 'walk', 'p70', 'cards', 'progress'].indexOf(v) < 0) v = 'map';
    setTab(v);
    W = v === 'walk' ? W : null; if (v !== 'p70') P = null;
    if (v === 'map') viewMap(h[1], h[2]);
    else if (v === 'walk') { if (h[1]) startWalk(+h[1]); else viewWalkGrid(); }
    else if (v === 'p70') { if (h[1]) startP70(h.slice(1).join('/')); else viewP70List(); }
    else if (v === 'cards') viewCards(h[1]);
    else viewProgress();
    if (!/^gate-|^card-/.test(h[0])) window.scrollTo(0, 0);
  }

  function init() {
    main = $('#main');
    loadData();
    main.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b && b.getAttribute('data-act') === 'reset') {
        if (window.confirm('Reset all your 6-Step Solver progress on this device?')) { try { localStorage.removeItem(STORE_KEY); } catch (er) { /* ignore */ } viewProgress(); }
        return;
      }
      if (W) walkClick(e); else if (P) p70Click(e);
    });
    main.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#gate-"]');
      if (a) { e.preventDefault(); var t = document.getElementById(a.getAttribute('href').slice(1)); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    window.addEventListener('hashchange', route);
    function hdr() { var h = $('.sx-top'); if (h) document.documentElement.style.setProperty('--hdr', h.offsetHeight + 'px'); }
    window.addEventListener('resize', hdr); hdr();
    route();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
