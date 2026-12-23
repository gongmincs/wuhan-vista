/* 武汉近代历史建筑 · 手绘漫游 — interactive pictorial map */
(function () {
  'use strict';
  const GEO = window.GEO, ROUTES = window.ROUTES, B = window.BUILDINGS;
  const byId = Object.fromEntries(B.map(b => [b.id, b]));
  const ALL_ORDER = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];

  // ---------- world bounds (local metres; x east, z south) ----------
  const WX0 = -2150, WZ0 = -1700, WW = 3950, WH = 4250;
  const BASE_W = 1000;                 // world element base size in CSS px at scale 1
  const U = BASE_W / WW;               // CSS px per metre at scale 1

  const viewport = document.getElementById('viewport');
  const world = document.getElementById('world');
  const baseSvg = document.getElementById('base');
  const pathSvg = document.getElementById('paths');
  const markersEl = document.getElementById('markers');

  world.style.width = BASE_W + 'px';
  world.style.height = (WH * U) + 'px';
  for (const s of [baseSvg, pathSvg]) {
    s.setAttribute('viewBox', WX0 + ' ' + WZ0 + ' ' + WW + ' ' + WH);
    s.setAttribute('width', BASE_W); s.setAttribute('height', WH * U);
  }

  // ---------- helpers ----------
  const pts = arr => arr.map(p => p[0] + ',' + p[1]).join(' ');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function centroid(p) { let x = 0, z = 0; p.forEach(q => { x += q[0]; z += q[1]; }); return [x / p.length, z / p.length]; }
  function inBox(p, pad) { return p[0] > WX0 - pad && p[0] < WX0 + WW + pad && p[1] > WZ0 - pad && p[1] < WZ0 + WH + pad; }

  // ================= base map =================
  function drawBase() {
    const S = [];
    S.push('<defs>');
    S.push('<pattern id="blocks" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">' +
      '<rect x="14" y="14" width="104" height="82" rx="10" fill="#E8EFE6"/>' +
      '<rect x="14" y="108" width="58" height="30" rx="8" fill="#EAF1E8"/>' +
      '<rect x="84" y="108" width="52" height="30" rx="8" fill="#E6EEE4"/>' +
      '<rect x="128" y="14" width="16" height="82" rx="6" fill="#EDF3EB"/></pattern>');
    S.push('<pattern id="blocks2" width="230" height="190" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">' +
      '<rect x="20" y="18" width="150" height="120" rx="14" fill="#E9F0E7"/>' +
      '<rect x="20" y="150" width="190" height="26" rx="8" fill="#EBF2E9"/></pattern>');
    S.push('<filter id="roadShadow" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#7E9484" flood-opacity="0.18"/></filter>');
    S.push('</defs>');

    // ground
    S.push('<rect x="' + WX0 + '" y="' + WZ0 + '" width="' + WW + '" height="' + WH + '" fill="#F3F7F2"/>');

    // water polygons (relations) + lakes
    const waterFill = '#A3CDEB';
    for (const w of GEO.water) {
      if (w.rel) {
        for (const r of w.rings) if (r.length > 2) S.push('<polygon points="' + pts(r) + '" fill="' + waterFill + '"/>');
      } else if (w.kind === 'water' && w.pts.length > 2 && w.name !== '汉口江滩水上乐园') {
        S.push('<polygon points="' + pts(w.pts) + '" fill="' + waterFill + '"/>');
      }
    }

    // south bank land (Wuchang / Hanyang) suggested beyond rivers: subtle lighter band is not needed.

    // decorative city blocks on land
    S.push('<rect x="' + WX0 + '" y="' + WZ0 + '" width="' + WW + '" height="' + WH + '" fill="url(#blocks)" opacity="0.9"/>');
    S.push('<rect x="' + (WX0 + 40) + '" y="' + (WZ0 + 60) + '" width="' + WW + '" height="' + WH + '" fill="url(#blocks2)" opacity="0.55"/>');
    // re-paint water on top of the block texture
    for (const w of GEO.water) {
      if (w.rel) {
        for (const r of w.rings) if (r.length > 2) S.push('<polygon points="' + pts(r) + '" fill="' + waterFill + '"/>');
      } else if (w.kind === 'water' && w.pts.length > 2 && w.name !== '汉口江滩水上乐园') {
        S.push('<polygon points="' + pts(w.pts) + '" fill="' + waterFill + '"/>');
      }
    }

    // riverside parks (江滩) — sage green strip between 沿江大道 and the river
    for (const p of GEO.parks) {
      if (!p.name) continue;
      if (/江滩|龙王庙|中山公园|小南湖/.test(p.name) && p.pts.length > 2) {
        S.push('<polygon points="' + pts(p.pts) + '" fill="#D7ECD9"/>');
      }
    }
    // small garden greens
    for (const p of GEO.parks) {
      if (p.name && /珞园|领事馆旧址/.test(p.name)) S.push('<polygon points="' + pts(p.pts) + '" fill="#D7ECD9"/>');
    }

    // roads
    const roads = GEO.streets.filter(s => s.pts.length > 1);
    const widthOf = n => (/沿江大道|中山大道|江汉路/.test(n) ? 46 : /黎黄陂路|南京路/.test(n) ? 36 : 32);
    const roadPass = (stroke, extra) => roads.map(s =>
      '<polyline points="' + pts(s.pts) + '" fill="none" stroke="' + stroke + '" stroke-width="' + (widthOf(s.name) + extra) + '" stroke-linecap="round" stroke-linejoin="round"/>').join('');
    S.push('<g filter="url(#roadShadow)">' + roadPass('#E3EADF', 8) + '</g>');
    S.push('<g>' + roadPass('#FFFFFF', 0) + '</g>');

    // street name labels
    const labelDefs = [
      ['沿江大道', 250, -560, 0], ['沿江大道', -300, 1130, 0],
      ['洞庭街', 300, -780, 0], ['鄱阳街', -250, 330, 0], ['鄱阳街', 60, -330, 0],
      ['胜利街', -120, -480, 0], ['中山大道', -760, 330, 0], ['中山大道', 60, -1060, 0],
      ['黎黄陂路', 190, -570, 0], ['南京路', -700, -130, 0], ['江汉路', -420, 380, 0],
      ['兰陵路', -80, -540, 0], ['青岛路', -60, 60, 0], ['天津路', -100, -240, 0],
    ];
    // compute angles from real street geometry
    function streetAngle(name, near) {
      let best = null, bd = 1e9;
      for (const s of GEO.streets) {
        if (s.name !== name) continue;
        for (let i = 0; i < s.pts.length - 1; i++) {
          const a = s.pts[i], b = s.pts[i + 1];
          const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
          const d = Math.hypot(mx - near[0], mz - near[1]);
          if (d < bd) { bd = d; best = [a, b]; }
        }
      }
      if (!best) return 0;
      let ang = Math.atan2(best[1][1] - best[0][1], best[1][0] - best[0][0]) * 180 / Math.PI;
      if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
      return ang;
    }
    // manual placements chosen so labels don't collide with buildings
    const labels = [
      { n: '沿江大道', x: 395, z: -560 },
      { n: '沿江大道', x: -420, z: 1300 },
      { n: '洞庭街', x: 330, z: -640 },
      { n: '鄱阳街', x: -640, z: 520 },
      { n: '胜利街', x: -330, z: -700 },
      { n: '中山大道', x: -800, z: 200 },
      { n: '中山大道', x: 120, z: -1110 },
      { n: '黎黄陂路', x: -190, z: -790 },
      { n: '南京路', x: -760, z: -150 },
      { n: '江汉路', x: -470, z: 470 },
      { n: '兰陵路', x: -150, z: -600 },
      { n: '天津路', x: 120, z: -90 },
    ];
    for (const L of labels) {
      const a = streetAngle(L.n, [L.x, L.z]);
      S.push('<text x="' + L.x + '" y="' + L.z + '" transform="rotate(' + a.toFixed(1) + ' ' + L.x + ' ' + L.z + ')" text-anchor="middle" dominant-baseline="middle" font-size="25" letter-spacing="6" fill="#8D9A92" font-family="Noto Sans CJK SC, PingFang SC, sans-serif" style="paint-order:stroke" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round">' + L.n + '</text>');
    }

    // watermarks
    const wm = (x, z, en, zh, size, fill, rot) =>
      '<g transform="translate(' + x + ' ' + z + ') rotate(' + (rot || 0) + ')" text-anchor="middle" fill="' + fill + '" font-family="Noto Serif CJK SC, Songti SC, serif">' +
      (en ? '<text y="0" font-size="' + size * 0.62 + '" letter-spacing="' + size * 0.16 + '" font-weight="700">' + en + '</text>' : '') +
      '<text y="' + (en ? size * 1.05 : 0) + '" font-size="' + size + '" letter-spacing="' + size * 0.22 + '" font-weight="700">' + zh + '</text></g>';
    S.push(wm(-1180, -560, 'HANKOU', '汉口', 140, 'rgba(150,176,190,0.30)', 0));
    S.push(wm(-1750, 1500, '', '汉江', 110, 'rgba(255,255,255,0.62)', -6));
    S.push(wm(640, 60, 'THE YANGTZE RIVER', '长  江', 96, 'rgba(255,255,255,0.70)', 66));
    S.push(wm(700, 1850, 'WUCHANG', '武昌', 120, 'rgba(150,176,170,0.34)', 0));
    S.push(wm(-1250, 2150, 'HANYANG', '汉阳', 120, 'rgba(170,160,140,0.34)', 0));
    S.push('<text x="' + (-560) + '" y="' + 1300 + '" text-anchor="middle" font-size="34" letter-spacing="8" fill="#7E9A78" font-family="Noto Serif CJK SC, serif">汉口江滩</text>');

    // sailboats
    const boat = (x, z, s) => '<g transform="translate(' + x + ' ' + z + ') scale(' + s + ')" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.95">' +
      '<path d="M-22 8 Q0 22 24 8 L18 14 L-16 14 Z" fill="#FFFFFF" stroke="none"/>' +
      '<path d="M0 -30 L0 6"/>' +
      '<path d="M-2 -28 L-18 4 L-2 4 Z" fill="#FFFFFF" fill-opacity="0.85"/>' +
      '<path d="M2 -24 L16 4 L2 4 Z" fill="#FFFFFF" fill-opacity="0.7"/></g>';
    S.push(boat(620, -300, 1.5));
    S.push(boat(900, 300, 1.2));
    S.push(boat(420, 900, 1.35));
    S.push(boat(-300, 1700, 1.4));
    S.push(boat(-1500, 1800, 1.2));
    S.push(boat(1050, 1300, 1.1));

    // compass rose
    const cx = -1800, cz = -520;
    S.push('<g transform="translate(' + cx + ' ' + cz + ')" opacity="0.85">' +
      '<circle r="78" fill="#FBF7EE" stroke="#C9BFA8" stroke-width="2"/>' +
      '<circle r="64" fill="none" stroke="#DCD3BF" stroke-width="1.5" stroke-dasharray="3 5"/>' +
      '<path d="M0 -70 L12 0 L0 70 L-12 0 Z" fill="#E9E1CF" stroke="#8C8270" stroke-width="1.5"/>' +
      '<path d="M-70 0 L0 -12 L70 0 L0 12 Z" fill="#E9E1CF" stroke="#8C8270" stroke-width="1.5"/>' +
      '<path d="M0 -70 L12 0 L0 0 Z" fill="#C96D4B" stroke="#8C5A45" stroke-width="1"/>' +
      '<path d="M0 -70 L-12 0 L0 0 Z" fill="#E4A88F" stroke="#8C5A45" stroke-width="1"/>' +
      '<text y="-88" text-anchor="middle" font-size="30" font-weight="700" fill="#6B6254" font-family="Noto Serif CJK SC, serif">N</text>' +
      '</g>');

    baseSvg.innerHTML = S.join('');
  }

  // ================= markers =================
  const markerEls = {};
  function buildMarkers() {
    for (const b of B) {
      const r = ROUTES[b.route];
      const el = document.createElement('button');
      el.className = 'marker' + (b.badge ? ' badge-' + b.badge : '');
      el.dataset.id = b.id;
      el.style.left = ((b.pos[0] - WX0) * U) + 'px';
      el.style.top = ((b.pos[1] - WZ0) * U) + 'px';
      el.style.setProperty('--c', r.color);
      el.style.width = (b.w * U) + 'px';
      el.setAttribute('aria-label', b.id + ' ' + b.name);
      el.innerHTML = '<span class="art"><img src="' + b.img + '" alt="' + esc(b.name) + ' 钢笔画" draggable="false"><span class="badge">' + b.id + '</span></span>' +
        '<span class="label">' + esc(b.short) + '</span>';
      el.addEventListener('click', ev => { ev.stopPropagation(); openCard(b.id); });
      markersEl.appendChild(el);
      markerEls[b.id] = el;
    }
  }

  // anchor point for route path: near top of illustration (just below badge)
  function anchor(b) {
    const el = markerEls[b.id];
    const img = el.querySelector('img');
    const h = img.naturalHeight && img.naturalWidth ? b.w * img.naturalHeight / img.naturalWidth : b.w * 0.7;
    return [b.pos[0], b.pos[1] - h * 0.55];
  }

  // ================= view transform =================
  const view = { s: 0.3, x: 0, y: 0 };
  let homeView = null;
  function apply() {
    world.style.transform = 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.s + ')';
  }
  function vpSize() { return { w: viewport.clientWidth, h: viewport.clientHeight }; }

  // bounding box (in metres) of all building markers including labels & badges
  function markerBox(ids) {
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const id of ids) {
      const b = byId[id], el = markerEls[id];
      // use layout sizes (independent of the current zoom transform)
      const wM = el.offsetWidth / U, hM = el.offsetHeight / U;
      x0 = Math.min(x0, b.pos[0] - wM / 2); x1 = Math.max(x1, b.pos[0] + wM / 2);
      z1 = Math.max(z1, b.pos[1] + 4); z0 = Math.min(z0, b.pos[1] - hM - 26);
    }
    return { x0, z0, x1, z1 };
  }
  function fitBox(box, pad, maxS) {
    const { w, h } = vpSize();
    const bw = (box.x1 - box.x0) * U, bh = (box.z1 - box.z0) * U;
    const s = Math.min((w - pad.l - pad.r) / bw, (h - pad.t - pad.b) / bh, maxS || 1.2);
    const cx = ((box.x0 + box.x1) / 2 - WX0) * U * s, cz = ((box.z0 + box.z1) / 2 - WZ0) * U * s;
    const vx = pad.l + (w - pad.l - pad.r) / 2, vy = pad.t + (h - pad.t - pad.b) / 2;
    return { s, x: vx - cx, y: vy - cz };
  }
  let anim = null;
  function animateTo(target, ms) {
    if (anim) cancelAnimationFrame(anim);
    const from = { ...view }; const t0 = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 3);
    const step = now => {
      const t = Math.min(1, (now - t0) / (ms || 600)); const k = ease(t);
      view.s = from.s + (target.s - from.s) * k;
      view.x = from.x + (target.x - from.x) * k;
      view.y = from.y + (target.y - from.y) * k;
      apply();
      if (t < 1) anim = requestAnimationFrame(step); else anim = null;
    };
    anim = requestAnimationFrame(step);
  }
  function isDesktop() { return window.innerWidth >= 900; }
  function homePad() { return isDesktop() ? { l: 60, r: 60, t: 40, b: 70 } : { l: 14, r: 14, t: 22, b: 84 }; }
  function computeHome() { apply(); homeView = fitBox(markerBox(ALL_ORDER), homePad(), 0.9); }
  function goHome(animated) { computeHome(); if (animated) animateTo(homeView, 600); else { Object.assign(view, homeView); apply(); } }

  const MIN_S = () => (homeView ? homeView.s * 0.7 : 0.1), MAX_S = 1.6;
  function zoomAt(factor, px, py, animated) {
    const ns = Math.max(MIN_S(), Math.min(MAX_S, view.s * factor));
    const k = ns / view.s;
    const target = { s: ns, x: px - (px - view.x) * k, y: py - (py - view.y) * k };
    if (animated) animateTo(target, 250); else { Object.assign(view, target); apply(); }
  }

  // pointer gestures
  const pointers = new Map();
  let lastPinch = null, moved = false, downTarget = null;
  viewport.addEventListener('pointerdown', e => {
    viewport.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { moved = false; downTarget = e.target; }
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; lastPinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
    viewport.classList.add('dragging');
    hideHint();
  });
  viewport.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const cur = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, cur);
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    if (pointers.size === 1) {
      const dx = cur.x - prev.x, dy = cur.y - prev.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      view.x += dx; view.y += dy; apply();
    } else if (pointers.size === 2 && lastPinch) {
      moved = true;
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const rect = viewport.getBoundingClientRect();
      const ns = Math.max(MIN_S(), Math.min(MAX_S, view.s * d / lastPinch.d));
      const k = ns / view.s;
      const px = lastPinch.mx - rect.left, py = lastPinch.my - rect.top;
      view.x = px - (px - view.x) * k; view.y = py - (py - view.y) * k; view.s = ns;
      view.x += mx - lastPinch.mx; view.y += my - lastPinch.my;
      lastPinch = { d, mx, my };
      apply();
    }
  });
  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) lastPinch = null;
    if (pointers.size === 0) viewport.classList.remove('dragging');
  }
  viewport.addEventListener('pointerup', endPointer);
  viewport.addEventListener('pointercancel', endPointer);
  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();
    zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX - rect.left, e.clientY - rect.top, false);
    hideHint();
  }, { passive: false });
  viewport.addEventListener('click', e => {
    if (moved) return;
    if (!e.target.closest('.marker')) { if (!card.hidden) closeSheets(); }
  });
  // suppress click after drag on markers
  markersEl.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);

  document.getElementById('zoom-ctl').addEventListener('click', e => {
    const btn = e.target.closest('button'); if (!btn) return;
    const { w, h } = vpSize();
    if (btn.dataset.zoom === 'in') zoomAt(1.35, w / 2, h / 2, true);
    if (btn.dataset.zoom === 'out') zoomAt(1 / 1.35, w / 2, h / 2, true);
    if (btn.dataset.zoom === 'reset') { if (activeRoute !== 'all') fitRoute(activeRoute, true); else goHome(true); }
  });
  const hint = document.getElementById('hint');
  let hintTimer = setTimeout(() => hint.classList.add('hide'), 6000);
  function hideHint() { hint.classList.add('hide'); clearTimeout(hintTimer); }

  // ================= routes =================
  let activeRoute = 'all';
  const caption = document.getElementById('route-caption');
  function smoothPath(points) {
    if (points.length < 2) return '';
    let d = 'M' + points[0][0] + ' ' + points[0][1];
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i - 1] || points[i], p1 = points[i], p2 = points[i + 1], p3 = points[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ' C' + c1[0] + ' ' + c1[1] + ' ' + c2[0] + ' ' + c2[1] + ' ' + p2[0] + ' ' + p2[1];
    }
    return d;
  }
  function drawRoutePath(routeId) {
    if (routeId === 'all') { pathSvg.innerHTML = ''; return; }
    const r = ROUTES[routeId];
    const P = r.order.map(id => anchor(byId[id]));
    const d = smoothPath(P);
    pathSvg.innerHTML =
      '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>' +
      '<path class="route-line" d="' + d + '" fill="none" stroke="' + r.color + '" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="26 22"/>' +
      '<style>.route-line{animation: dashmove 1.6s linear infinite;}@keyframes dashmove{to{stroke-dashoffset:-48;}}</style>';
  }
  function fitRoute(routeId, animated) {
    const ids = routeId === 'all' ? ALL_ORDER : ROUTES[routeId].order;
    const pad = homePad();
    if (routeId !== 'all') pad.t += 34;
    if (!card.hidden && !isDesktop()) pad.b = Math.max(pad.b, vpSize().h * 0.5);
    const target = fitBox(markerBox(ids), pad, routeId === 'all' ? 0.9 : 1.0);
    if (routeId === 'all') homeView = fitBox(markerBox(ALL_ORDER), homePad(), 0.9);
    if (animated) animateTo(target, 650); else { Object.assign(view, target); apply(); }
  }
  function setRoute(routeId, opts) {
    activeRoute = routeId;
    document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.route === routeId));
    for (const b of B) {
      const el = markerEls[b.id];
      el.classList.toggle('dim', routeId !== 'all' && b.route !== routeId);
    }
    drawRoutePath(routeId);
    if (routeId === 'all') { caption.hidden = true; }
    else {
      const r = ROUTES[routeId];
      caption.hidden = false;
      caption.style.setProperty('--c', r.color);
      caption.textContent = r.name + ' · ' + r.order.map(id => id).join(' → ');
    }
    if (!opts || opts.fit !== false) fitRoute(routeId, true);
  }
  document.getElementById('routes').addEventListener('click', e => {
    const p = e.target.closest('.pill'); if (!p) return;
    if (!card.hidden) closeSheets();
    setRoute(p.dataset.route);
  });

  // ================= story card =================
  const card = document.getElementById('card');
  const dir = document.getElementById('dir');
  const backdrop = document.getElementById('backdrop');
  const cardScroll = document.getElementById('card-scroll');
  let currentId = null;

  function navList() { return activeRoute === 'all' ? ALL_ORDER : ROUTES[activeRoute].order; }

  function renderCard(id) {
    const b = byId[id], r = ROUTES[b.route];
    card.style.setProperty('--c', r.color);
    cardScroll.innerHTML =
      '<div class="banner"><span class="banner-no">' + b.id + '</span><img src="' + b.img + '" alt="' + esc(b.name) + ' 钢笔线稿"></div>' +
      '<span class="route-tag">' + esc(r.name) + '</span>' +
      '<h2 id="card-title">' + esc(b.name) + '</h2>' +
      '<p class="en">' + esc(b.en) + '</p>' +
      '<div class="chips">' +
        '<span class="chip"><small>建成年代</small><span>' + esc(b.year) + '</span></span>' +
        '<span class="chip"><small>建筑风格</small><span>' + esc(b.style) + '</span></span>' +
        '<span class="chip"><small>现址</small><span>' + esc(b.addr) + '</span></span>' +
      '</div>' +
      '<div class="sec"><h3>前世今生</h3><p>' + esc(b.history) + '</p></div>' +
      '<div class="fun"><h3>趣历史</h3><p>' + esc(b.fun) + '</p></div>';
    cardScroll.scrollTop = 0;
    const list = navList();
    const i = list.indexOf(id);
    document.getElementById('nav-pos').textContent = (activeRoute === 'all' ? '全部' : ROUTES[activeRoute].short) + ' · ' + (i + 1) + ' / ' + list.length;
  }
  function showSheet(el) {
    backdrop.hidden = false; el.hidden = false;
    requestAnimationFrame(() => { backdrop.classList.add('show'); el.classList.add('show'); });
  }
  function hideSheet(el, done) {
    el.classList.remove('show');
    setTimeout(() => { el.hidden = true; if (done) done(); }, 380);
  }
  function focusBuilding(id, animated) {
    const b = byId[id];
    const { w, h } = vpSize();
    const s = Math.max(view.s, homeView.s * 1.25);
    let vx, vy;
    if (isDesktop()) { vx = (w - 460) / 2; vy = h * 0.5; }
    else { vx = w / 2; vy = h * 0.25; }
    const target = { s, x: vx - (b.pos[0] - WX0) * U * s, y: vy - (b.pos[1] - WZ0 - 60) * U * s };
    if (animated) animateTo(target, 600); else { Object.assign(view, target); apply(); }
  }
  function openCard(id, opts) {
    if (!dir.hidden) hideSheet(dir);
    currentId = id;
    for (const b of B) markerEls[b.id].classList.toggle('selected', b.id === id);
    renderCard(id);
    showSheet(card);
    focusBuilding(id, !opts || opts.animated !== false);
    const el = markerEls[id]; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
  }
  function closeSheets() {
    backdrop.classList.remove('show');
    if (!card.hidden) hideSheet(card);
    if (!dir.hidden) hideSheet(dir);
    setTimeout(() => { if (card.hidden && dir.hidden) backdrop.hidden = true; }, 390);
    for (const b of B) markerEls[b.id].classList.remove('selected');
    currentId = null;
  }
  backdrop.addEventListener('click', closeSheets);
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeSheets));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSheets();
    if (!card.hidden && e.key === 'ArrowRight') step(1);
    if (!card.hidden && e.key === 'ArrowLeft') step(-1);
  });
  function step(d) {
    const list = navList();
    let i = list.indexOf(currentId);
    i = (i + d + list.length) % list.length;
    openCard(list[i]);
  }
  document.getElementById('prev-stop').addEventListener('click', () => step(-1));
  document.getElementById('next-stop').addEventListener('click', () => step(1));

  // swipe down to close
  document.querySelectorAll('.sheet').forEach(sh => {
    let sy = null;
    sh.addEventListener('touchstart', e => { sy = e.touches[0].clientY; sh.dataset.st = sh.querySelector('.card-scroll, .dir-scroll').scrollTop; }, { passive: true });
    sh.addEventListener('touchend', e => {
      if (sy == null) return;
      const dy = e.changedTouches[0].clientY - sy;
      if (dy > 70 && Number(sh.dataset.st) <= 0) closeSheets();
      sy = null;
    }, { passive: true });
  });

  // ================= directory =================
  const dirScroll = document.getElementById('dir-scroll');
  function buildDir() {
    let html = '';
    for (const rk of ['bagong', 'bund', 'fengyun']) {
      const r = ROUTES[rk];
      html += '<div class="dir-group" style="--c:' + r.color + '"><h3>' + r.name + '</h3>';
      const ids = B.filter(b => b.route === rk).map(b => b.id).sort();
      for (const id of ids) {
        const b = byId[id];
        html += '<button class="dir-item" data-id="' + id + '" style="--c:' + r.color + '">' +
          '<span class="no">' + id + '</span>' +
          '<span class="thumb"><img src="' + b.img + '" alt="" loading="lazy"></span>' +
          '<span class="txt"><b>' + esc(b.name) + '</b><small>' + esc(b.year) + ' · ' + esc(b.addr) + '</small></span>' +
          '<span class="go">›</span></button>';
      }
      html += '</div>';
    }
    dirScroll.innerHTML = html;
  }
  document.getElementById('btn-dir').addEventListener('click', () => {
    if (!card.hidden) hideSheet(card);
    showSheet(dir);
  });
  dirScroll.addEventListener('click', e => {
    const it = e.target.closest('.dir-item'); if (!it) return;
    const b = byId[it.dataset.id];
    hideSheet(dir);
    if (activeRoute !== 'all' && b.route !== activeRoute) setRoute('all', { fit: false });
    setTimeout(() => openCard(b.id), 120);
  });

  // ================= init =================
  drawBase();
  buildMarkers();
  buildDir();
  function init() {
    computeHome();
    Object.assign(view, homeView); apply();
    const q = new URLSearchParams(location.search);
    const route = q.get('route');
    if (route && (route === 'all' || ROUTES[route])) setRoute(route, { fit: true });
    const open = q.get('b');
    if (open && byId[open.padStart(2, '0')]) {
      setTimeout(() => openCard(open.padStart(2, '0'), { animated: false }), 50);
    }
    if (q.get('dir') === '1') showSheet(dir);
  }
  // wait for images so marker heights are known
  const imgs = [...markersEl.querySelectorAll('img')];
  Promise.all(imgs.map(im => im.complete ? Promise.resolve() : new Promise(res => { im.onload = im.onerror = res; }))).then(() => {
    init();
    document.body.dataset.ready = '1';
  });
  let rT;
  window.addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => { if (activeRoute === 'all') goHome(false); else fitRoute(activeRoute, false); }, 150);
  });
  window.__mapDebug = { markerBox: () => markerBox(ALL_ORDER), view, rects: () => B.map(b => { const r = markerEls[b.id].getBoundingClientRect(); return { id: b.id, l: r.left, t: r.top, r: r.right, b: r.bottom }; }) };
})();
