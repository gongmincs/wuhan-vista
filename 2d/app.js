/* 武汉近代历史建筑 · 92处全城手绘漫游地图 */
(function () {
  'use strict';
  const GEO = window.GEO80, ROUTES = window.ROUTES, ROUTE_ORDER = window.ROUTE_ORDER, B = window.BUILDINGS;
  const LANDMARKS = new Set(window.OVERVIEW_LANDMARKS || ['01', '04', '12', '19', '29', '33', '41', '56', '70', '72', '78', '80', '81', '86']);
  const ZONES = window.ZONES;
  const zoneColor = b => (ZONES[b.zone] || {}).color || ROUTES[b.route].color;
  const byId = Object.fromEntries(B.map(b => [b.id, b]));
  const ALL_ORDER = B.map(b => b.id);

  const [WX0, WZ0, WW, WH] = GEO.bounds;
  const BASE_W = 1000;
  const U = BASE_W / WW;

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

  const pts = arr => arr.map(p => p[0] + ',' + p[1]).join(' ');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isDesktop = () => window.innerWidth >= 900;
  // ================= v14: i18n (zh / en) =================
  const EN_DICT = window.I18N_EN || { meta: {}, ui: {}, towns: {}, zones: {}, map: {}, routes: {}, buildings: {} };
  const ZH_META = {
    title: '武汉近代历史建筑漫游 · 92处全城手绘地图',
    brandTitle: '武汉近代历史建筑漫游',
    brandSub: 'WUHAN MODERN HISTORIC ARCHITECTURE WALK'
  };
  const ZH_UI = {
    viewSwitchAria: '视图切换',
    navMap: '地图',
    navGallery: '图鉴',
    routesAria: '步行路线',
    viewportAria: '手绘地图，可拖动和缩放',
    allRoute: '全部',
    legendAria: '分区图例',
    legendTitle: '分区图例',
    legendHide: '收起',
    legendShow: '图例',
    legendHideAria: '收起图例',
    legendHankou: '汉口',
    legendWcHy: '武昌/汉阳',
    legendZones: {
      uk: '英', ru: '俄', fr: '法', de: '德', jp: '日', hk: '华界',
      wc_shouyi: '首义', wc_binjiang: '滨江', wc_tanhualin: '昙华林', wc_whu: '武大', hy: '汉阳'
    },
    btnDir: '目录',
    ctaMain: '从江汉关开始逛',
    ctaSub: '8 条手绘步行线 · 92 处百年建筑',
    zoomInAria: '放大',
    zoomOutAria: '缩小',
    zoomReset: '复位',
    zoomResetAria: '复位',
    hint: '拖动 · 缩放 · 点击建筑看故事',
    routeCaption: '{count} 处 · 约 {km} km · 步行 {min} 分钟',
    articleLink: '阅读完整文章 ↗',
    nextStopWalk: '下一站 · 步行约 {min} 分钟',
    nextStopRoute: '开启下一条路线 · {short} →',
    photoCaptionSuffix: ' · 实景照片',
    stopPos: '{short} · 第 {n} 站',
    chipYear: '年代',
    chipStyle: '类型 · 风格',
    chipAddr: '地址',
    secHistory: '前世今生',
    secFun: '趣历史',
    prevStop: '‹ 上一站',
    nextStop: '下一站 ›',
    closeAria: '关闭',
    showOnMap: '在地图中查看',
    photoTag: '实景',
    photoFigcap: '建筑实景',
    drawFigcap: '钢笔手绘',
    duoAria: '展示方式',
    modeCompare: '对照',
    modePhoto: '实景',
    modeDraw: '手绘',
    zoomPhotoAria: '放大查看{name}实景照片',
    altSketch: '{name} 钢笔线稿',
    altPhoto: '{name} 实景照片',
    dirTitle: '建筑目录',
    dirSub: '8 条真实步行线 · 汉口 · 武昌 · 汉阳 92 处',
    dirPlaceholder: '搜索编号、建筑名或街道，如 29 / 巴公 / 洞庭街',
    dirGroupMeta: '{range} · {count} 处 · 约 {km} km · {min} 分钟',
    dirEmpty: '没有找到“{q}”，试试编号（如 29）、建筑名（如 巴公）或街道（如 洞庭街）。',
    galAria: '武汉近代历史建筑漫游 · 图鉴',
    galSpineMain: '武汉近代历史建筑漫游',
    galSpineSub: '三镇图鉴',
    galKicker: 'WUHAN MODERN HISTORIC ARCHITECTURE · ATLAS',
    galTitle: '武汉近代历史建筑漫游 · 图鉴',
    galSub: '汉口 · 武昌 · 汉阳 <b>92</b> 处百年建筑钢笔手绘，点击卡片查看实景与故事',
    galLegendAria: '三镇图例',
    galLegendHankou: '汉口区域',
    galLegendWuchang: '武昌区域',
    galLegendHanyang: '汉阳区域',
    galLegendPhoto: '有实景照',
    galTownsAria: '按三镇筛选',
    galRoutesAria: '按步行路线筛选',
    galAll: '全部',
    galAllRoutes: '全部路线',
    galCardPhotoTitle: '有实景照',
    galCardPhotoTag: '实景',
    galCountPrefixAll: '全部 · ',
    galCountSuffix: '{n} 处建筑',
    galRoutesTitle: '推荐参观路线',
    galRoutesTitleSub: '8 CITYWALK ROUTES · 8 条步行线',
    galRoutesSub: '点路线名筛选该线建筑，点「地图漫游」回到地图沿路线逛',
    galRouteMeta: '{count} 处 · 约 {km} km · {min} 分钟',
    galRouteGo: '地图漫游 ›',
    galFootMain: '武汉近代历史建筑漫游',
    galFootSub: '钢笔手绘 · 实景对照',
    lightboxAria: '实景照片放大查看',
    lightboxCloseAria: '关闭大图'
  };
  const LANG_STORAGE_KEY = 'wuhan_arch_lang';
  function detectInitialLang() {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'zh') {
        try { localStorage.setItem(LANG_STORAGE_KEY, q); } catch (e) {}
        return q;
      }
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) {}
    return 'zh';
  }
  let lang = detectInitialLang();
  function t(key, vars) {
    const dict = lang === 'en' ? (EN_DICT.ui || {}) : ZH_UI;
    let s = dict[key] !== undefined ? dict[key] : ZH_UI[key];
    if (vars && typeof s === 'string') {
      for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    }
    return s;
  }
  function metaVal(key) {
    return lang === 'en' ? ((EN_DICT.meta && EN_DICT.meta[key]) || ZH_META[key]) : ZH_META[key];
  }
  function mapText(key, zhFallback) {
    return lang === 'en' ? ((EN_DICT.map && EN_DICT.map[key]) || zhFallback) : zhFallback;
  }
  function rShort(r) {
    if (!r) return '';
    return lang === 'en' && EN_DICT.routes && EN_DICT.routes[r.id] ? EN_DICT.routes[r.id].short : r.short;
  }
  function rName(r) {
    if (!r) return '';
    return lang === 'en' && EN_DICT.routes && EN_DICT.routes[r.id] ? EN_DICT.routes[r.id].name : r.name;
  }
  function zName(zk) {
    if (lang === 'en' && EN_DICT.zones && EN_DICT.zones[zk]) return EN_DICT.zones[zk];
    return (ZONES[zk] || {}).name || '';
  }
  function bField(b, field) {
    if (!b) return '';
    if (lang === 'en' && EN_DICT.buildings && EN_DICT.buildings[b.id] && EN_DICT.buildings[b.id][field] !== undefined) {
      return EN_DICT.buildings[b.id][field];
    }
    return b[field] || '';
  }


  // ================= river geometry =================
  const YANGTZE = GEO.water[0].pts;
  const Y_WEST = YANGTZE.slice(0, 31);   // Hankou / Hanyang bank, south -> north
  const Y_EAST = YANGTZE.slice(31, 68);  // Wuchang bank, north -> south
  const HAN1 = GEO.water[1].pts;
  const HAN_SOUTH = HAN1.slice(0, 15);   // Hanyang bank of the Han River
  const HAN_NORTH = HAN1.slice(15, 30);  // Hankou bank of the Han River
  function extendFrom(a, b, len) {
    const dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz) || 1;
    return [b[0] + dx / n * len, b[1] + dz / n * len];
  }
  function yangtzeNorthExtension() {
    const wEnd = Y_WEST[Y_WEST.length - 1], wPrev = Y_WEST[Y_WEST.length - 3];
    const eStart = Y_EAST[0], eNext = Y_EAST[2];
    return [wEnd, extendFrom(wPrev, wEnd, 120000), extendFrom(eNext, eStart, 120000), eStart];
  }

  // ================= base map =================
  function drawBase() {
    const S = [];
    S.push('<defs>');
    S.push('<pattern id="blocks" width="190" height="190" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">' +
      '<rect x="16" y="16" width="130" height="104" rx="12" fill="#E8EFE6"/>' +
      '<rect x="16" y="134" width="72" height="38" rx="9" fill="#EAF1E8"/>' +
      '<rect x="102" y="134" width="66" height="38" rx="9" fill="#E6EEE4"/>' +
      '<rect x="160" y="16" width="18" height="104" rx="7" fill="#EDF3EB"/></pattern>');
    S.push('<pattern id="blocks2" width="300" height="240" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">' +
      '<rect x="24" y="22" width="190" height="150" rx="16" fill="#E9F0E7"/>' +
      '<rect x="24" y="186" width="240" height="32" rx="10" fill="#EBF2E9"/></pattern>');
    S.push('</defs>');
    // full-bleed ground: extend far beyond the data bounds so panning/zooming never reveals a clipped edge
    const EXT = 200000;
    const FX = WX0 - EXT, FZ = WZ0 - EXT, FW = WW + 2 * EXT, FH = WH + 2 * EXT;
    S.push('<rect x="' + FX + '" y="' + FZ + '" width="' + FW + '" height="' + FH + '" fill="#F3F7F2"/>');
    S.push('<rect x="' + FX + '" y="' + FZ + '" width="' + FW + '" height="' + FH + '" fill="url(#blocks)" opacity="0.85"/>');
    S.push('<rect x="' + (FX + 50) + '" y="' + (FZ + 70) + '" width="' + FW + '" height="' + FH + '" fill="url(#blocks2)" opacity="0.5"/>');

    // parks
    for (const p of GEO.parks) {
      if (p.pts.length > 2) S.push('<polygon points="' + pts(p.pts) + '" fill="#D9EDD7" opacity="0.9"/>');
    }
    // roads: soft edge + white core
    const roads = GEO.roads.filter(r => r.pts.length > 1);
    const wOf = r => r.cls === 'motorway' ? 70 : r.cls === 'trunk' ? 62 : 52;
    S.push('<g>' + roads.map(r => '<polyline points="' + pts(r.pts) + '" fill="none" stroke="#E1E9DD" stroke-width="' + (wOf(r) + 14) + '" stroke-linecap="round" stroke-linejoin="round"/>').join('') + '</g>');
    S.push('<g>' + roads.map(r => '<polyline points="' + pts(r.pts) + '" fill="none" stroke="#FFFFFF" stroke-width="' + wOf(r) + '" stroke-linecap="round" stroke-linejoin="round"/>').join('') + '</g>');

    // water
    const waterFill = '#A3CDEB';
    for (const w of GEO.water) {
      if (w.pts.length < 3) continue;
      if (w.closed) S.push('<polygon points="' + pts(w.pts) + '" fill="' + waterFill + '"/>');
    }
    // v5: the Yangtze continues upstream (SW, past 鹦鹉洲/白沙洲) and downstream (NE, past 天兴洲) with the
    // real OSM river polygons (warped like the rest of the base map) stored as GEO.water entries flagged ext:true.
    // river islands (白沙洲, 天兴洲) are holes -> paint them back as land
    for (const isl of (GEO.islands || [])) {
      if (isl.pts.length > 2) S.push('<polygon points="' + pts(isl.pts) + '" fill="#F3F7F2"/><polygon points="' + pts(isl.pts) + '" fill="url(#blocks)" opacity="0.85"/>');
    }

    // watermarks
    const wm = (x, z, en, zh, size, fill, rot) => {
      if (lang === 'en') {
        return '<g transform="translate(' + x + ' ' + z + ') rotate(' + (rot || 0) + ')" text-anchor="middle" fill="' + fill + '" font-family="Georgia, Times New Roman, serif">' +
          '<text y="' + (size * 0.35) + '" font-size="' + (size * 0.72) + '" letter-spacing="' + (size * 0.14) + '" font-weight="700">' + en + '</text></g>';
      }
      return '<g transform="translate(' + x + ' ' + z + ') rotate(' + (rot || 0) + ')" text-anchor="middle" fill="' + fill + '" font-family="Noto Serif CJK SC, Songti SC, serif">' +
        (en ? '<text y="0" font-size="' + size * 0.6 + '" letter-spacing="' + size * 0.16 + '" font-weight="700">' + en + '</text>' : '') +
        '<text y="' + (en ? size * 1.05 : 0) + '" font-size="' + size + '" letter-spacing="' + size * 0.22 + '" font-weight="700">' + zh + '</text></g>';
    };
    S.push(wm(-3600, -5600, mapText('hankou', 'HANKOU'), '汉 口', 1350, 'rgba(110,145,168,0.45)', 0));
    S.push(wm(7200, 7600, mapText('wuchang', 'WUCHANG'), '武 昌', 1300, 'rgba(100,145,125,0.48)', 0));
    S.push(wm(-5600, 9000, mapText('hanyang', 'HANYANG'), '汉 阳', 1200, 'rgba(150,132,104,0.50)', 0));
    S.push(wm(4900, 900, mapText('yangtze', 'THE YANGTZE RIVER'), '长　江', 380, 'rgba(255,255,255,0.78)', 64));
    S.push(wm(-3600, 4550, mapText('hanRiver', 'HAN RIVER'), '汉 江', 300, 'rgba(255,255,255,0.78)', 4));
    // v10: old faint 沙湖 / 东湖 watermarks replaced by clearer labels placed inside the lakes (below)

    // v4: subtle vintage zone watermarks (concessions SW -> NE along the Hankou bund; Wuchang clusters)
    const zw = (x, z, text, size, fill, rot) => {
      const fs = lang === 'en' ? Math.round(size * 0.56) : size;
      const ls = lang === 'en' ? Math.round(fs * 0.08) : Math.round(size * 0.3);
      const ff = lang === 'en' ? 'Georgia, Times New Roman, serif' : 'Noto Serif CJK SC, Songti SC, serif';
      return '<g transform="translate(' + x + ' ' + z + ') rotate(' + rot + ')" text-anchor="middle" fill="' + fill + '" font-family="' + ff + '">' +
        '<text y="0" font-size="' + fs + '" letter-spacing="' + ls + '" font-weight="700">' + text + '</text></g>';
    };
    const HK_FILL = 'rgba(80,100,116,0.50)', WC_FILL = 'rgba(58,108,82,0.52)';
    S.push(zw(2150, 1950, mapText('zUk', '英租界'), 420, HK_FILL, -68));
    S.push(zw(3250, -650, mapText('zRu', '俄租界'), 420, HK_FILL, -68));
    S.push(zw(3900, -2350, mapText('zFr', '法租界'), 420, HK_FILL, -68));
    S.push(zw(4400, -3650, mapText('zDe', '德租界'), 420, HK_FILL, -68));
    S.push(zw(5300, -6100, mapText('zJp', '日租界'), 420, HK_FILL, -68));
    S.push(zw(200, 11600, mapText('zShouyi', '首 义'), 420, WC_FILL, 0));
    S.push(zw(2700, 7250, mapText('zTanhualin', '昙华林'), 420, WC_FILL, 0));
    S.push(zw(10300, 9700, mapText('zWhu', '武 大'), 420, WC_FILL, 0));

    // sailboats
    const boat = (x, z, s) => '<g transform="translate(' + x + ' ' + z + ') scale(' + s + ')" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.95">' +
      '<path d="M-22 8 Q0 22 24 8 L18 14 L-16 14 Z" fill="#FFFFFF" stroke="none"/>' +
      '<path d="M0 -30 L0 6"/>' +
      '<path d="M-2 -28 L-18 4 L-2 4 Z" fill="#FFFFFF" fill-opacity="0.85"/>' +
      '<path d="M2 -24 L16 4 L2 4 Z" fill="#FFFFFF" fill-opacity="0.7"/></g>';
    S.push(boat(3300, -2600, 7));
    S.push(boat(5600, 1500, 6));
    S.push(boat(2300, 4400, 6.5));
    S.push(boat(10100, 900, 6));
    S.push(boat(9300, 4200, 5));
    S.push(boat(-2600, 4300, 5));

    // ================= v10: bridges, cross-river tunnels, lake & hill labels (base layer) =================
    // Geometry from OpenStreetMap ways, projected with the same proj+warp pipeline as the buildings.
    {
      const CROSS = {
        bridge1: [[-608.7, 9173.8], [-2352, 8487], [-2975.7, 8173.8]],
        bridge2: [[5604.8, -6481.1], [5771, -6353], [6613, -5611], [7322, -4909], [8046.3, -4097.7]],
        yingwuzhou: [[-4022.1, 10026.1], [-3896, 10090], [-959.9, 11423.5]],
        erqi: [[7133.4, -9761.0], [9788.1, -7382.5]],
        jianghan: [[-6550.5, 5930.6], [-6634.2, 5378.8]],
        qingchuan: [[-3487.1, 6093.6], [-2879, 6614], [-2871.7, 6622.6]],
        tunnel1: [[1612.5, 1297.5], [1640, 1312], [5349, 2801], [5384.3, 2816.8]],
        tunnelRail: [[4211.0, -3841.9], [7091, -2854], [7425, -2688], [7590, -2561], [7630.8, -2507.7]]
      };
      const NS = ' vector-effect="non-scaling-stroke"';
      const line = (P, stroke, w, extra) => '<polyline class="xing" points="' + pts(P) + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + NS + (extra || '') + '/>';
      // resample a polyline every `step` map units, returning points with unit tangent + normal
      const resample = (P, step) => {
        const out = []; let acc = 0;
        if (!(step > 0) || !isFinite(step)) step = 120; // v11.2: never loop with a non-positive step
        for (let i = 1; i < P.length; i++) {
          const [x1, z1] = P[i - 1], [x2, z2] = P[i];
          const L = Math.hypot(x2 - x1, z2 - z1); if (!L) continue;
          const tx = (x2 - x1) / L, tz = (z2 - z1) / L;
          for (let d = acc; d < L; d += step) out.push({ x: x1 + tx * d, z: z1 + tz * d, tx, tz, nx: -tz, nz: tx });
          acc = (acc - L) % step; if (acc < 0) acc += step;
        }
        return out;
      };
      const total = P => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; };
      const at = (P, f) => { const T = total(P) * f; let acc = 0; for (let i = 1; i < P.length; i++) { const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (acc + L >= T) { const t = (T - acc) / L; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t, (P[i][0] - P[i - 1][0]) / L, (P[i][1] - P[i - 1][1]) / L]; } acc += L; } return [...P[P.length - 1], 1, 0]; };
      const INK = '#4A4338', DECK = '#FBF6EA', BRONZE = '#7A5A3A';
      const mapLabel = (x, z, text, size, fill, rot, cls, weight) =>
        '<text class="' + cls + '" x="' + x + '" y="' + z + '" transform="rotate(' + (rot || 0) + ' ' + x + ' ' + z + ')" text-anchor="middle" dominant-baseline="middle" font-family="Noto Serif CJK SC, Songti SC, serif" font-weight="' + (weight || 700) + '" font-size="' + size + '" letter-spacing="' + Math.round(size * 0.12) + '" fill="' + fill + '" stroke="rgba(251,247,238,0.92)" stroke-width="' + Math.round(size * 0.22) + '" stroke-linejoin="round" paint-order="stroke" data-size="' + size + '" data-px="' + (cls.indexOf('cross-label') >= 0 ? 11 : cls.indexOf('hill-label') >= 0 ? 12 : 14) + '">' + text + '</text>';
      const angleOf = (tx, tz) => { let a = Math.atan2(tz, tx) * 180 / Math.PI; if (a > 90) a -= 180; if (a < -90) a += 180; return Math.round(a); };

      // tunnels first (under everything else crossing the river): dashed under-river lines
      for (const [key, name] of [['tunnel1', mapText('tunnel1', '武汉长江隧道')], ['tunnelRail', mapText('tunnelRail', '武汉长江公铁隧道')]]) {
        const P = CROSS[key];
        S.push('<g class="tunnel" data-name="' + name + '">');
        S.push(line(P, 'rgba(251,247,238,0.75)', 6.5));
        S.push(line(P, '#5E6B78', 2.4, ' stroke-dasharray="7 5"'));
        // portal ticks at both ends
        for (const e of [P[0], P[P.length - 1]]) S.push('<circle class="xing" cx="' + e[0] + '" cy="' + e[1] + '" r="70" fill="#FBF7EE" stroke="#5E6B78" stroke-width="1.6"' + NS + '/>');
        S.push('</g>');
      }
      // ordinary bridges: pale deck with ink edges + abutment ticks
      for (const [key, name] of [['bridge2', mapText('bridge2', '武汉长江二桥')], ['yingwuzhou', mapText('yingwuzhou', '鹦鹉洲长江大桥')], ['erqi', mapText('erqi', '二七长江大桥')], ['jianghan', mapText('jianghan', '江汉桥')], ['qingchuan', mapText('qingchuan', '晴川桥')]]) {
        const P = CROSS[key];
        S.push('<g class="bridge" data-name="' + name + '">');
        S.push(line(P, INK, 6.2));
        S.push(line(P, DECK, 3.8));
        for (const [e, nb] of [[P[0], P[1]], [P[P.length - 1], P[P.length - 2]]]) {
          const L = Math.hypot(e[0] - nb[0], e[1] - nb[1]) || 1, nx = -(e[1] - nb[1]) / L, nz = (e[0] - nb[0]) / L;
          S.push('<line class="xing" x1="' + (e[0] - nx * 150) + '" y1="' + (e[1] - nz * 150) + '" x2="' + (e[0] + nx * 150) + '" y2="' + (e[1] + nz * 150) + '" stroke="' + INK + '" stroke-width="2"' + NS + '/>');
        }
        S.push('</g>');
      }
      // 武汉长江大桥: hand-drawn vintage double-deck steel truss (geometry rebuilt per zoom so the truss keeps a readable screen width)
      S.push('<g class="bridge bridge-truss" data-name="' + esc(mapText('bridge1', '武汉长江大桥')) + '" id="truss1"></g>');
      window.__truss1 = k => {
        const P = CROSS.bridge1;
        // half-width: at least 5.2 screen px, grows with the map up to 11 px; never smaller than the drawn deck
        const Hpx = Math.min(11, Math.max(5.2, 150 * k));
        const H = Hpx / k;
        const stepPx = Math.max(7, Math.min(13, 230 * k));
        const R = resample(P, stepPx / k);
        let d = '';
        for (let i = 0; i < R.length; i++) {
          const p = R[i];
          const ax = p.x + p.nx * H, az = p.z + p.nz * H, bx = p.x - p.nx * H, bz = p.z - p.nz * H;
          d += 'M' + ax.toFixed(0) + ' ' + az.toFixed(0) + 'L' + bx.toFixed(0) + ' ' + bz.toFixed(0);
          if (i + 1 < R.length) {
            const q = R[i + 1];
            const cx = q.x + q.nx * H, cz = q.z + q.nz * H, dx = q.x - q.nx * H, dz = q.z - q.nz * H;
            if (i % 2 === 0) d += 'M' + ax.toFixed(0) + ' ' + az.toFixed(0) + 'L' + dx.toFixed(0) + ' ' + dz.toFixed(0);
            else d += 'M' + bx.toFixed(0) + ' ' + bz.toFixed(0) + 'L' + cx.toFixed(0) + ' ' + cz.toFixed(0);
          }
        }
        const chord = sgn => line(resample(P, 120).map(p => [(p.x + p.nx * H * sgn).toFixed(0), (p.z + p.nz * H * sgn).toFixed(0)]), BRONZE, 1.4);
        const out = [];
        out.push(line(P, 'rgba(60,50,38,0.28)', Hpx * 2 + 3));
        out.push(line(P, BRONZE, Hpx * 2));
        out.push(line(P, '#EFE3CC', Math.max(3, Hpx * 2 - 4.5)));
        out.push('<path class="xing" d="' + d + '" fill="none" stroke="' + BRONZE + '" stroke-width="1.1"' + NS + '/>');
        out.push(chord(1)); out.push(chord(-1));
        // piers
        const Pp = (Hpx + 3.5) / k;
        for (const f of [0.22, 0.37, 0.52, 0.67, 0.82]) {
          const [x, z, tx, tz] = at(P, f); const nx = -tz, nz = tx;
          out.push('<line class="xing" x1="' + (x - nx * Pp) + '" y1="' + (z - nz * Pp) + '" x2="' + (x + nx * Pp) + '" y2="' + (z + nz * Pp) + '" stroke="' + BRONZE + '" stroke-width="2.6" stroke-linecap="round"' + NS + '/>');
        }
        // bridgehead towers (民族风格桥头堡) at both ends
        const sc = Math.max(1, 4.6 / k / 150);
        for (const e of [P[0], P[P.length - 1]]) {
          out.push('<g transform="translate(' + e[0] + ' ' + e[1] + ') scale(' + sc.toFixed(3) + ')">' +
            '<rect x="-95" y="-120" width="190" height="240" rx="18" fill="#EFE3CC" stroke="' + BRONZE + '" stroke-width="' + (1.6 / sc).toFixed(2) + '"' + NS + '/>' +
            '<path d="M-120 -120 L0 -250 L120 -120 Z" fill="#8C5A45" stroke="' + BRONZE + '" stroke-width="' + (1.4 / sc).toFixed(2) + '" stroke-linejoin="round"' + NS + '/></g>');
        }
        return out.join('');
      };
      // crossing labels
      // dist is in screen px at the desktop overview scale (~0.0296 px per unit); convert to map units
      const crossLabel = (P, f, name, side, distPx, size) => {
        const [x, z, tx, tz] = at(P, f); const nx = -tz, nz = tx;
        const lab = mapLabel(Math.round(x), Math.round(z), name, size, '#4E463A', angleOf(tx, tz), 'cross-label', 700);
        S.push(lab.replace('<text ', '<text data-ax="' + x.toFixed(1) + '" data-az="' + z.toFixed(1) + '" data-ox="' + (nx * side).toFixed(4) + '" data-oz="' + (nz * side).toFixed(4) + '" data-off="' + distPx + '" data-rot="' + angleOf(tx, tz) + '" '));
      };
      const cs = lang === 'en' ? 0.82 : 1;
      crossLabel(CROSS.bridge1, 0.45, mapText('bridge1', '武汉长江大桥'), -1, 28, Math.round(300 * cs));
      crossLabel(CROSS.bridge2, 0.84, mapText('bridge2', '武汉长江二桥'), 1, 14, Math.round(250 * cs));
      crossLabel(CROSS.yingwuzhou, 0.30, mapText('yingwuzhou', '鹦鹉洲长江大桥'), 1, 16, Math.round(250 * cs));
      crossLabel(CROSS.erqi, 0.45, mapText('erqi', '二七长江大桥'), -1, 15, Math.round(250 * cs));
      crossLabel(CROSS.jianghan, 0.5, mapText('jianghan', '江汉桥'), -1, 14, Math.round(230 * cs));
      crossLabel(CROSS.qingchuan, 0.5, mapText('qingchuan', '晴川桥'), 1, 14, Math.round(230 * cs));
      crossLabel(CROSS.tunnel1, 0.75, mapText('tunnel1', '武汉长江隧道'), 1, 13, Math.round(230 * cs));
      crossLabel(CROSS.tunnelRail, 0.40, mapText('tunnelRail', '武汉长江公铁隧道'), 1, 13, Math.round(230 * cs));

      // lakes & hills
      const gs = lang === 'en' ? 0.78 : 1;
      S.push(mapLabel(7900, 4350, mapText('shaLake', '沙 湖'), Math.round(560 * gs), 'rgba(38,92,132,0.88)', 0, 'geo-label water-label', 700));
      S.push('<text class="geo-label water-label east-lake" x="12600" y="4700" text-anchor="middle" font-family="' + (lang === 'en' ? 'Georgia, serif' : 'Noto Serif CJK SC, Songti SC, serif') + '" font-weight="700" font-size="' + Math.round(620 * gs) + '" fill="rgba(38,92,132,0.88)" stroke="rgba(255,255,255,0.75)" stroke-width="110" stroke-linejoin="round" paint-order="stroke" data-size="' + Math.round(620 * gs) + '" data-px="' + (lang === 'en' ? 13 : 15) + '"><tspan x="12600" dy="-0.1em">' + esc(mapText('eastLake1', '东')) + '</tspan><tspan x="12600" dy="1.15em">' + esc(mapText('eastLake2', '湖')) + '</tspan></text>');
      S.push(mapLabel(-9200, 5900, mapText('moonLake', '月 湖'), Math.round(420 * gs), 'rgba(38,92,132,0.86)', 0, 'geo-label water-label', 700));
      S.push(mapLabel(-5100, 7380, mapText('tortoiseHill', '龟 山'), Math.round(330 * gs), 'rgba(96,104,70,0.85)', 0, 'geo-label hill-label', 600));
      S.push(mapLabel(2700, 10600, mapText('snakeHill', '蛇 山'), Math.round(330 * gs), 'rgba(96,104,70,0.85)', 0, 'geo-label hill-label', 600));
      S.push(mapLabel(8800, 10350, mapText('luojiaHill', '珞珈山'), Math.round(320 * gs), 'rgba(96,104,70,0.85)', 0, 'geo-label hill-label', 600));
    }

    // compass rose
    const cx = -6100, cz = -9000;
    S.push('<g transform="translate(' + cx + ' ' + cz + ')" opacity="0.85">' +
      '<circle r="420" fill="#FBF7EE" stroke="#C9BFA8" stroke-width="10"/>' +
      '<circle r="345" fill="none" stroke="#DCD3BF" stroke-width="7" stroke-dasharray="16 26"/>' +
      '<path d="M0 -380 L64 0 L0 380 L-64 0 Z" fill="#E9E1CF" stroke="#8C8270" stroke-width="8"/>' +
      '<path d="M-380 0 L0 -64 L380 0 L0 64 Z" fill="#E9E1CF" stroke="#8C8270" stroke-width="8"/>' +
      '<path d="M0 -380 L64 0 L0 0 Z" fill="#C96D4B" stroke="#8C5A45" stroke-width="5"/>' +
      '<path d="M0 -380 L-64 0 L0 0 Z" fill="#E4A88F" stroke="#8C5A45" stroke-width="5"/>' +
      '<text y="-470" text-anchor="middle" font-size="170" font-weight="700" fill="#6B6254" font-family="Noto Serif CJK SC, serif">N</text>' +
      '</g>');
    // v15: street-name labels near the buildings. Anchors sit on the real OSM street centre-lines,
    // projected with the same proj+warp pipeline as the buildings. [zh, en, x, z, angle]
    const STREET_LABELS = [
    ['沿江大道', 'Yanjiang Ave', 722, 2310, -64],
    ['沿江大道', 'Yanjiang Ave', 2154, -1098, -70],
    ['沿江大道', 'Yanjiang Ave', 2938, -3145, -70],
    ['中山大道', 'Zhongshan Ave', -2221, 2297, -61],
    ['中山大道', 'Zhongshan Ave', -555, -775, -48],
    ['中山大道', 'Zhongshan Ave', 2028, -4498, -62],
    ['胜利街', 'Shengli St', -721, 864, -63],
    ['胜利街', 'Shengli St', 1345, -2230, -54],
    ['胜利街', 'Shengli St', 3657, -6613, -61],
    ['洞庭街', 'Dongting St', 691, 696, -64],
    ['洞庭街', 'Dongting St', 1572, -1320, -51],
    ['鄱阳街', 'Poyang St', 153, 421, -65],
    ['鄱阳街', 'Poyang St', 835, -669, -38],
    ['黎黄陂路', 'Lihuangpi Rd', 1009, -1361, 38],
    ['兰陵路', 'Lanling Rd', 710, -913, 37],
    ['江汉路', 'Jianghan Rd', -709, 2210, 43],
    ['天津路', 'Tianjin Rd', 661, 137, 41],
    ['南京路', 'Nanjing Rd', 104, 1296, 42],
    ['车站路', 'Chezhan Rd', 2379, -1799, 26],
    ['一元路', 'Yiyuan Rd', 2452, -3153, 28],
    ['芦沟桥路', 'Lugouqiao Rd', 4390, -6630, 29],
    ['长春街', 'Changchun St', 3508, -6677, -61],
    ['岳飞街', 'Yuefei St', 1072, -2520, -54],
    ['吉庆街', 'Jiqing St', -1364, -925, -47],
    ['青岛路', 'Qingdao Rd', 651, 1049, 44],
    ['合作路', 'Hezuo Rd', 210, -711, 41],
    ['上海路', 'Shanghai Rd', -361, 1639, 41],
    ['珞珈山街', 'Luojiashan St', 930, -1082, -51],
    ['江汉二路', 'Jianghan 2nd Rd', -2188, 526, -49],
    ['友益街', 'Youyi St', -341, -2706, -7],
    ['北京路', 'Beijing Rd', -245, -250, 47],
    ['解放大道', 'Jiefang Ave', 4627, -9718, -54],
    ['解放大道', 'Jiefang Ave', -3148, -1466, -55],
    ['二七路', 'Erqi Rd', 3959, -9783, 20],
    ['京汉大道', 'Jinghan Ave', -208, -3476, -45],
    ['昙华林', 'Tanhualin', 3450, 8300, -3],
    ['粮道街', 'Liangdao St', 3000, 8907, -3],
    ['解放路', 'Jiefang Rd', 317, 10135, -71],
    ['武珞路', 'Wuluo Rd', 2733, 9783, -8],
    ['临江大道', 'Linjiang Ave', 2039, 7130, -37],
    ['临江大道', 'Linjiang Ave', 8353, -4099, -73],
    ['和平大道', 'Heping Ave', 9335, -3329, -66],
    ['珞珈山路', 'Luojia Hill Rd', 10494, 8899, -82],
    ['八一路', 'Bayi Rd', 10344, 9360, 10],
    ['胭脂路', 'Yanzhi Rd', 2703, 8802, -64],
    ['得胜桥', 'Deshengqiao St', 1885, 8485, -45],
    ['首义路', 'Shouyi Rd', 2239, 10870, -63],
    ['都府堤', 'Dufudi', 582, 8686, -52],
    ['显正街', 'Xianzheng St', -4976, 8447, 10],
    ['龟山北路', 'Guishan N Rd', -6111, 7004, 29],
    ['琴台大道', 'Qintai Ave', -9632, 5029, 49],
    ['晴川大道', 'Qingchuan Ave', -2870, 7325, -85]
    ];
    const stFont = lang === 'en' ? 'Georgia, Times New Roman, serif' : 'Noto Serif CJK SC, Songti SC, serif';
    S.push('<g class="street-labels" aria-hidden="true">');
    for (const [zh, en, x, z, a] of STREET_LABELS) {
      const txt = lang === 'en' ? en : zh;
      S.push('<text class="street-label" x="' + x + '" y="' + z + '" transform="rotate(' + a + ' ' + x + ' ' + z + ')" text-anchor="middle" dominant-baseline="middle" font-family="' + stFont + '" font-weight="600" font-size="120" letter-spacing="' + (lang === 'en' ? 2 : 10) + '" fill="#6B5B45" stroke="#F7F2E6" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"' + (lang === 'en' ? ' font-style="italic"' : '') + '>' + esc(txt) + '</text>');
    }
    S.push('</g>');

    baseSvg.innerHTML = S.join('');
  }

  // ---------- layout positions: true position unless a view spreads buildings apart ----------
  const layoutPos = {};
  function LP(b) { return layoutPos[b.id] || b.pos; }

  // ================= markers =================
  const markerEls = {};
  function buildMarkers() {
    for (const b of B) {
      const r = ROUTES[b.route];
      const el = document.createElement('button');
      el.className = 'marker' + (LANDMARKS.has(b.id) ? ' landmark' : '');
      el.dataset.id = b.id;
      el.style.left = ((LP(b)[0] - WX0) * U * view.s) + 'px';
      el.style.top = ((LP(b)[1] - WZ0) * U * view.s) + 'px';
      el.style.setProperty('--c', zoneColor(b));
      el.dataset.zone = b.zone;
      el.setAttribute('aria-label', b.id + ' ' + bField(b, 'name'));
      el.innerHTML = '<span class="inner">' +
        '<span class="art"><img data-src="' + b.img + '" alt="" draggable="false" decoding="async"><span class="badge">' + b.id + '</span></span>' +
        '<span class="label">' + esc(bField(b, 'short')) + '</span>' +
        '<span class="pin"><b>' + b.id + '</b><em>' + esc(pillName(b)) + '</em></span>' +
        '</span>';
      el.addEventListener('click', ev => { ev.stopPropagation(); delete el.dataset.tapPending; if (!moved || ev.detail === 0) openCard(b.id); });
      const imgEl = el.querySelector('img');
      imgEl.addEventListener('load', scheduleResolve);
      // some browsers drop the first decode when the marker is re-laid-out during startup; retry once or twice
      const retryImg = () => {
        const n = +(imgEl.dataset.retry || 0);
        if (n >= 3 || !imgEl.getAttribute('src')) return;
        imgEl.dataset.retry = String(n + 1);
        const src = imgEl.dataset.src;
        setTimeout(() => { imgEl.removeAttribute('src'); imgEl.setAttribute('src', src + (src.includes('?') ? '&' : '?') + 'r=' + (n + 1)); }, 80 * (n + 1));
      };
      imgEl.addEventListener('error', retryImg);
      imgEl.addEventListener('load', () => { if (!imgEl.naturalWidth) retryImg(); });
      markersEl.appendChild(el);
      markerEls[b.id] = el;
    }
  }
  function pillName(b) {
    if (lang === 'en') {
      const s = String(bField(b, 'short') || bField(b, 'name')).trim();
      return s.length > 24 ? s.slice(0, 23) + '…' : s;
    }
    let n = String(b.short || b.name).replace(/（[^）]*）/g, '').replace(/\s+/g, '');
    n = n.replace(/(旧址|旧居|故居|遗址)$/, '');
    if (n.length > 8) n = n.slice(0, 8);
    return n;
  }
  function refreshMarkerLabels() {
    for (const b of B) {
      const el = markerEls[b.id];
      if (!el) continue;
      el.setAttribute('aria-label', b.id + ' ' + bField(b, 'name'));
      const lbl = el.querySelector('.label');
      if (lbl) lbl.textContent = bField(b, 'short');
      const pin = el.querySelector('.pin em');
      if (pin) pin.textContent = pillName(b);
    }
  }
  function ensureImg(id) {
    const img = markerEls[id].querySelector('img');
    if (!img.getAttribute('src')) img.setAttribute('src', img.dataset.src);
  }

  // ================= view =================
  const view = { s: 0.3, x: 0, y: 0 };
  let homeView = null;
  let activeRoute = 'all';
  const forced = new Set(); // buildings expanded because user picked them from directory
  function vpSize() { return { w: viewport.clientWidth, h: viewport.clientHeight }; }
  function detailMode() {
    if (activeRoute !== 'all') return true;
    return homeView && view.s >= homeView.s * 2.3;
  }
  let resolveTimer = null;
  function scheduleResolve() {
    if (resolveTimer || motionActive) return;
    resolveTimer = setTimeout(() => { resolveTimer = null; resolveLabels(); }, 60);
  }
  function refreshLOD() {
    const routeMode = activeRoute !== 'all';
    document.body.classList.toggle('detail', activeRoute === 'all');
    document.body.classList.toggle('route-focus', routeMode);
    if (routeMode) { document.body.classList.remove('poster'); for (const b of B) markerEls[b.id].classList.remove('poster-off'); }
    document.body.dataset.route = activeRoute;
    document.body.classList.remove('overview');
    for (const b of B) {
      const el = markerEls[b.id];
      const offRoute = routeMode && b.route !== activeRoute && !forced.has(b.id);
      // provisional: route stops as drawings, everything else as dots; 全部 mode is decided by the screen-space budget in resolveLabels
      const show = routeMode && !offRoute;
      el.classList.toggle('as-art', show);
      el.classList.toggle('as-pin', !show);
      el.classList.remove('lod-num', 'lod-pill');
      el.classList.toggle('lod-dot', !show);
      el.classList.toggle('dim', offRoute);
      if (show) ensureImg(b.id);
    }
    const lg = document.getElementById('overview-legend');
    if (lg) lg.hidden = true;
  }
  // v4: priority = selected > forced (picked from directory) > overview landmarks > full-story > short card
  function lodPriority(b) {
    if (b.id === currentId) return 0;
    if (forced.has(b.id)) return 1;
    if (LANDMARKS.has(b.id)) return 2;
    return b.full ? 3 : 4;
  }
  // v4: greedy screen-space budget. Walk buildings by priority; expand one to its drawing + label only if its
  // footprint (at its true anchor) does not collide with an already expanded drawing. Others stay dots on their anchors.
  function budgetExpand(cands, opts) {
    const mobile = window.innerWidth <= 480;
    // v6: at overview zoom use a tighter footprint so ~9–11 landmark drawings can show on phones
    const ov = !!(homeView && view.s < homeView.s * 1.6);
    const fw = ov ? (mobile ? 58 : (isDesktop() ? 90 : 78)) : (mobile ? 76 : (isDesktop() ? 96 : 84));
    const fh = ov ? (mobile ? 56 : (isDesktop() ? 84 : 74)) : (mobile ? 72 : (isDesktop() ? 90 : 80));
    const gap = ov ? 1 : 4;
    const vr = viewport.getBoundingClientRect();
    const order = cands.slice().sort((a, b) => lodPriority(a) - lodPriority(b) || a.id.localeCompare(b.id));
    const placed = [];
    const expanded = new Set();
    for (const b of order) {
      const [ax, ay] = anchorScreen(b);
      if (ax < vr.left - 40 || ax > vr.right + 40 || ay < vr.top - 40 || ay > vr.bottom + 60) continue; // off-screen: stays a dot
      const box = { l: ax - fw / 2 - gap, r: ax + fw / 2 + gap, t: ay - fh + 16 - gap, b: ay + 18 + gap, id: b.id, ay };
      const hit = placed.some(p => {
        if (!(box.l < p.r && box.r > p.l && box.t < p.b && box.b > p.t)) return false;
        // v10: on desktop overview let 81 (第一纱厂钟楼) show on the Wuchang bank next to 72 — the generic
        // footprint is taller than these two drawings; compare their real extents (81's label goes above).
        // v10: on tall phone overviews 81 (第一纱厂钟楼) is blocked only by the generic footprints of 72 and 01
        // (江汉关, across the river); with its label hidden the real drawing fits between 01 and 72.
        if (ov && mobile && b.id === '81' && (p.id === '72' || p.id === '01')) return false;
        if (ov && isDesktop() && ((b.id === '81' && p.id === '72') || (b.id === '72' && p.id === '81'))) {
          const b81 = b.id === '81' ? box : p, b72 = b.id === '72' ? box : p;
          return b81.ay + 2 > b72.ay - 56; // 81 drawing bottom (+small gap) vs 72 badge/drawing top
        }
        return true;
      });
      if (hit && b.id !== currentId) continue;
      placed.push(box); expanded.add(b.id);
    }
    return expanded;
  }
  // Full apply: transform + level-of-detail + collision/label layout (expensive; only when the view settles)
  function apply() {
    cancelMotionFrame();
    applyTransform();
    refreshLOD();
    resolveLabels();
    motionScale = view.s;
  }

  // ---- motion path: while the user pans / pinches (or a fly-to animation runs) only move the
  // composited #world layer. Collision avoidance, label placement and LOD changes wait until the gesture ends.
  let motionRaf = 0, motionActive = false, motionScale = null, settleTimer = null;
  const innerEls = {};
  // v5: pan bounds — keep the visible map rectangle inside the area where the rivers are fully drawn,
  // so dragging can never reveal the far ends of the Yangtze / Han River extensions (map units)
  // v6: the pannable area is exactly the overview framing (homeView), so the viewport is always
  // filled with Wuhan map content and can never be dragged into the empty ground beyond it.
  function homeRect() {
    const { w, h } = vpSize();
    const k = homeView.s * U;
    return {
      x0: -homeView.x / k + WX0, x1: (w - homeView.x) / k + WX0,
      z0: -homeView.y / k + WZ0, z1: (h - homeView.y) / k + WZ0,
    };
  }
  // v6: actual map content — all 80 buildings plus the Three-Towns rivers and East Lake, with a modest margin
  // v8: expanded to the outer Wuhan area (north Jiang'an/Tianxingzhou, south Wuchang/Nanhu,
  // east East Lake/WUD/Optics Valley, west Hanyang/west Hankou) so any building can be centred.
  const CONTENT = { x0: -30000, x1: 42000, z0: -32000, z1: 34000 };
  function panLimit() {
    const H = homeRect();
    // v11.1: allow smooth panning right from initial overview zoom (same outer-Wuhan bounds as zoomed-in views)
    return {
      H,
      x0: Math.min(H.x0, CONTENT.x0), x1: Math.max(H.x1, CONTENT.x1),
      z0: Math.min(H.z0, CONTENT.z0), z1: Math.max(H.z1, CONTENT.z1),
    };
  }
  function clampPan() {
    if (!homeView) return;
    const PAN_LIMIT = panLimit();
    const { w, h } = vpSize();
    const k = view.s * U;
    const left = -view.x / k + WX0, right = (w - view.x) / k + WX0;
    const top = -view.y / k + WZ0, bot = (h - view.y) / k + WZ0;
    let dx = 0, dz = 0;
    const H = PAN_LIMIT.H;
    // when the viewport spans more than the content (overview), keep the overview framing itself
    if (right - left >= PAN_LIMIT.x1 - PAN_LIMIT.x0) dx = H.x0 - left;
    else if (left < PAN_LIMIT.x0) dx = PAN_LIMIT.x0 - left;
    else if (right > PAN_LIMIT.x1) dx = PAN_LIMIT.x1 - right;
    if (bot - top >= PAN_LIMIT.z1 - PAN_LIMIT.z0) dz = H.z0 - top;
    else if (top < PAN_LIMIT.z0) dz = PAN_LIMIT.z0 - top;
    else if (bot > PAN_LIMIT.z1) dz = PAN_LIMIT.z1 - bot;
    // moving the visible window by +dx in map units means decreasing view.x by dx*k
    view.x -= dx * k; view.y -= dz * k;
  }
  // v10: geographic / bridge labels keep a readable screen size (clamped) instead of shrinking with the overview
  let trussKey = 0;
  function updateTruss() {
    const g = document.getElementById('truss1');
    if (!g || !window.__truss1) return;
    const k = U * view.s;
    if (Math.abs(k - trussKey) < 1e-6) return;
    trussKey = k;
    g.innerHTML = window.__truss1(k);
  }
  function updateGeoLabels() {
    const k = U * view.s;
    const desk = isDesktop();
    for (const t of baseSvg.querySelectorAll('[data-px]')) {
      const base = +t.dataset.size;
      const want = +t.dataset.px * (desk ? 1.2 : 1);
      const px = Math.max(base * k, Math.min(want, base * k * 3.2));
      const size = px / k;
      t.setAttribute('font-size', size.toFixed(1));
      t.setAttribute('stroke-width', (size * 0.22).toFixed(1));
      t.setAttribute('letter-spacing', (size * 0.1).toFixed(1));
      if (t.dataset.off) {
        // crossing labels: constant screen-px offset from the deck at every zoom / viewport
        const cx = +t.dataset.ax + +t.dataset.ox * +t.dataset.off / k, cz = +t.dataset.az + +t.dataset.oz * +t.dataset.off / k;
        t.setAttribute('x', cx.toFixed(1)); t.setAttribute('y', cz.toFixed(1));
        t.setAttribute('transform', 'rotate(' + t.dataset.rot + ' ' + cx.toFixed(1) + ' ' + cz.toFixed(1) + ')');
      }
    }
  }
  // v15: street labels keep a small, constant screen size and appear only once the map is zoomed in
  function updateStreetLabels() {
    const k = U * view.s;
    const desk = isDesktop();
    const px = desk ? 12.5 : 11;
    const size = px / k;
    for (const t of baseSvg.querySelectorAll('.street-label')) {
      t.setAttribute('font-size', size.toFixed(1));
      t.setAttribute('stroke-width', (size * 0.30).toFixed(1));
    }
    const zoomed = !!homeView && (activeRoute !== 'all' || view.s >= homeView.s * 1.8);
    document.body.classList.toggle('streets-on', zoomed);
  }
  function applyTransform() {
    updateCTAByZoom();
    clampPan();
    // v8: translate only. Scaling #world made Chromium stretch a cached bitmap (blurry, esp. while dragging).
    const dpr = window.devicePixelRatio || 1;
    const tx = Math.round(view.x * dpr) / dpr, ty = Math.round(view.y * dpr) / dpr;
    world.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
    if (motionScale === view.s) return;
    world.style.setProperty('--inv', '1');
    for (const svg of [baseSvg, pathSvg]) {
      svg.setAttribute('width', BASE_W * view.s);
      svg.setAttribute('height', WH * U * view.s);
    }
    placeMarkers();
    updateGeoLabels();
    updateStreetLabels();
    updateTruss();
    {
      // screen-space displacements (off) stay constant while zooming; only their world-unit CSS offsets change
      for (const b of B) {
        const o = off[b.id];
        if (!o || (!o[0] && !o[1])) continue;
        const inner = innerEls[b.id] || (innerEls[b.id] = markerEls[b.id].querySelector('.inner'));
        inner.style.setProperty('--ox', o[0].toFixed(2) + 'px');
        inner.style.setProperty('--oy', o[1].toFixed(2) + 'px');
      }
    }
    motionScale = view.s;
  }
  function cancelMotionFrame() {
    if (motionRaf) { cancelAnimationFrame(motionRaf); motionRaf = 0; }
  }
  function beginMotion() {
    if (motionActive) return;
    motionActive = true;
    document.body.classList.add('moving');
  }
  function requestMotion() {
    beginMotion();
    if (motionRaf) return;
    motionRaf = requestAnimationFrame(() => { motionRaf = 0; applyTransform(); });
  }
  function endMotion() {
    if (!motionActive && !motionRaf) return;
    clearTimeout(settleTimer); settleTimer = null;
    motionActive = false;
    apply();
    document.body.classList.remove('moving');
  }
  function endMotionSoon(ms) {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(endMotion, ms || 140);
  }

  // ---------- riverbank boundary clamping (map units) ----------
  // nearestOn is pure for a given (point, line); the layout passes ask the same questions many times,
  // so memoise per polyline (small FIFO) -> identical results, far fewer scans.
  const nearestMemo = new Map();
  function memoFor(line) { let m = nearestMemo.get(line); if (!m) { m = { map: new Map(), keys: [] }; nearestMemo.set(line, m); } return m; }
  function nearestOn(p, line) {
    const memo = memoFor(line);
    const key = p[0] + ',' + p[1];
    const hit = memo.map.get(key);
    if (hit) return hit;
    const res = nearestOnRaw(p, line);
    memo.map.set(key, res); memo.keys.push(key);
    if (memo.keys.length > 6000) memo.map.delete(memo.keys.shift());
    return res;
  }
  // flat typed-array copies of each bank polyline + precomputed "long chord" neighbours (same maths as before)
  const lineData = new Map();
  function dataFor(line) {
    let d = lineData.get(line);
    if (d) return d;
    const n = line.length;
    const xs = new Float64Array(n), zs = new Float64Array(n);
    for (let i = 0; i < n; i++) { xs[i] = line[i][0]; zs[i] = line[i][1]; }
    const ia = new Int32Array(n), ib = new Int32Array(n);
    for (let i = 0; i < n - 1; i++) {
      let a = i, acc = 0;
      while (a > 0 && acc < 220) { acc += Math.hypot(line[a][0] - line[a - 1][0], line[a][1] - line[a - 1][1]); a--; }
      let b = i + 1; acc = 0;
      while (b < n - 1 && acc < 220) { acc += Math.hypot(line[b + 1][0] - line[b][0], line[b + 1][1] - line[b][1]); b++; }
      ia[i] = a; ib[i] = b;
    }
    d = { xs, zs, ia, ib, n };
    lineData.set(line, d);
    return d;
  }
  const NO_HIT = { d: 0, q: [0, 0], dx: 0, dz: 0, side: 0, end: false };
  function nearestOnRaw(p, line) {
    const D = dataFor(line);
    const xs = D.xs, zs = D.zs, n = D.n;
    const px = p[0], pz = p[1];
    let bd = Infinity, bi = -1, bt = 0, qx = 0, qz = 0, bdx = 0, bdz = 0;
    for (let i = 0; i < n - 1; i++) {
      const ax = xs[i], az = zs[i];
      const dx = xs[i + 1] - ax, dz = zs[i + 1] - az;
      const L = dx * dx + dz * dz;
      let t = L ? ((px - ax) * dx + (pz - az) * dz) / L : 0;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const cx = ax + t * dx, cz = az + t * dz;
      const ex = px - cx, ez = pz - cz;
      const d2 = ex * ex + ez * ez;
      if (d2 < bd) { bd = d2; bi = i; bt = t; qx = cx; qz = cz; bdx = dx; bdz = dz; }
    }
    if (bi < 0) return null;
    const ia = D.ia[bi], ib = D.ib[bi];
    const cdx = xs[ib] - xs[ia], cdz = zs[ib] - zs[ia];
    const cr = cdx * (pz - qz) - cdz * (px - qx);
    return { d: Math.sqrt(bd), q: [qx, qz], dx: bdx, dz: bdz, side: Math.sign(cr), end: (bi === 0 && bt === 0) || (bi === n - 2 && bt === 1) };
  }
  // bounding boxes let most polygons be rejected before the point-in-polygon scan (same result)
  const waterBoxes = GEO.water.map(w => {
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (const q of w.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; }
    return [x0, z0, x1, z1];
  });
  const waterMemo = { map: new Map(), keys: [] };
  function inAnyWater(p) {
    const key = p[0] + ',' + p[1];
    const hit = waterMemo.map.get(key);
    if (hit !== undefined) return hit;
    const res = inAnyWaterRaw(p);
    waterMemo.map.set(key, res); waterMemo.keys.push(key);
    if (waterMemo.keys.length > 20000) waterMemo.map.delete(waterMemo.keys.shift());
    return res;
  }
  function inAnyWaterRaw(p) {
    for (let wi = 0; wi < GEO.water.length; wi++) {
      const bb = waterBoxes[wi];
      if (p[0] < bb[0] || p[0] > bb[2] || p[1] < bb[1] || p[1] > bb[3]) continue;
      const poly = GEO.water[wi].pts; let c = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const a = poly[i], b = poly[j];
        if (((a[1] > p[1]) !== (b[1] > p[1])) && (p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0])) c = !c;
      }
      if (c) return true;
    }
    return false;
  }
  // constraints: [polyline, allowed side, inland margin in map units]
  function bankConstraints(id) {
    const n = +id;
    if (n <= 71) return [[Y_WEST, -1, id === '15' ? 40 : 110], [HAN_NORTH, -1, 110]];
    if (n <= 78 || (n >= 81 && n <= 88) || n === 92) return [[Y_EAST, -1, 110]]; // v9: 81–88 are Wuchang riverfront / Dufu Di / Shouyi
    return [[HAN_SOUTH, -1, 80], [Y_WEST, -1, 30]];
  }
  // returns corrected point if p violates id's land region, else null
  function clampToLand(id, p, pxToMap) {
    let out = null;
    const cur = () => out || p;
    for (const [line, side, margin] of bankConstraints(id)) {
      const c = cur();
      const nb = nearestOn(c, line);
      const wrongSide = nb.side !== 0 && nb.side !== side;
      // beyond the polyline ends, only treat as violation when actually in water / across
      const trueD = nearestOn(byId[id].pos, line).d;
      const m = Math.min(margin, trueD);
      if (wrongSide || nb.d < m - 1) {
        const len = Math.hypot(nb.dx, nb.dz) || 1;
        let nx = -nb.dz / len, nz = nb.dx / len;
        const tcr = nb.dx * nz - nb.dz * nx;
        if (Math.sign(tcr) !== side) { nx = -nx; nz = -nz; }
        out = [nb.q[0] + nx * margin, nb.q[1] + nz * margin];
      }
    }
    const c = cur();
    if (inAnyWater(c)) {
      // generic fallback: pull back toward the true (land) position until on land
      const t = byId[id].pos;
      for (let k = 1; k <= 20; k++) {
        const q = [c[0] + (t[0] - c[0]) * k / 20, c[1] + (t[1] - c[1]) * k / 20];
        if (!inAnyWater(q)) { out = q; break; }
      }
    }
    void pxToMap;
    return out;
  }

  // ---------- screen-space placement: spread illustrations/pins apart, keep anchors ----------
  const off = {}; // id -> [ox, oy] screen px, oy positive = downward
  function anchorScreen(b) {
    const vr = viewport.getBoundingClientRect();
    return [vr.left + (LP(b)[0] - WX0) * U * view.s + view.x, vr.top + (LP(b)[1] - WZ0) * U * view.s + view.y];
  }
  function artSize(b) {
    const img = markerEls[b.id].querySelector('img');
    const r = img.getBoundingClientRect();
    const w = r.width || 60;
    const h = r.height || 40;
    return { w, h };
  }
  function vpBox() { const vr = viewport.getBoundingClientRect(); return { l: vr.left + 2, t: vr.top + 2, r: vr.right - 2, b: vr.bottom - 2 }; }

  function applyBankClamp(it) {
    if (it.fixed) return;
    const k = view.s * U; // screen px per map unit
    const b = byId[it.id];
    const samples = it.kind === 'pin'
      ? [[0, 0]]
      : [[0, 0], [it.l * 0.8, 0], [it.r * 0.8, 0], [it.l * 0.8, it.t * 0.85], [it.r * 0.8, it.t * 0.85], [0, it.t * 0.85], [0, it.btm * 0.6]];
    for (let pass = 0; pass < 5; pass++) {
      let worst = null;
      for (const [sx, sy] of samples) {
        const mp = [LP(b)[0] + (it.ox + sx) / k, LP(b)[1] + (it.oy + sy) / k];
        const fx = clampToLand(it.id, mp);
        if (!fx) continue;
        const dx = (fx[0] - mp[0]) * k, dy = (fx[1] - mp[1]) * k;
        const d = Math.hypot(dx, dy);
        if (!worst || d > worst.d) worst = { dx, dy, d };
      }
      if (!worst) break;
      it.ox += worst.dx; it.oy += worst.dy;
    }
  }

  // v7 route mode: route buildings stay exactly on the fixed map-space layout computed once by
  // computeRouteLayout (LP(b)); no viewport-edge push, no screen-space repulsion, so panning or
  // zooming never moves a route building or the route line. Only labels may flip above / hide.
  function resolveRouteMode() {
    for (const b of B) {
      const el = markerEls[b.id];
      el.classList.remove('lbl-hide', 'lbl-above', 'pin-hide', 'moved');
      const inner = el.querySelector('.inner');
      inner.style.setProperty('--ox', '0px');
      inner.style.setProperty('--oy', '0px');
      off[b.id] = [0, 0];
    }
    const arts = B.filter(b => markerEls[b.id].classList.contains('as-art'));
    const bodyBox = b => {
      const el = markerEls[b.id];
      const bs = [el.querySelector('img').getBoundingClientRect(), el.querySelector('.badge').getBoundingClientRect()].filter(r => r.width);
      if (!bs.length) return null;
      return { l: Math.min(...bs.map(r => r.left)), t: Math.min(...bs.map(r => r.top)), r: Math.max(...bs.map(r => r.right)), b: Math.max(...bs.map(r => r.bottom)) };
    };
    const hit = (a, c, pad) => a.l < c.r + pad && a.r > c.l - pad && a.t < c.b + pad && a.b > c.t - pad;
    const order = arts.slice().sort((a, b) => (LANDMARKS.has(b.id) - LANDMARKS.has(a.id)) || a.id.localeCompare(b.id));
    const placed = [];
    for (const b of order) {
      const el = markerEls[b.id];
      const lab = el.querySelector('.label');
      const collides = () => {
        const r = lab.getBoundingClientRect();
        if (!r.width) return false;
        const box = { l: r.left, t: r.top, r: r.right, b: r.bottom };
        for (const o of arts) { if (o.id === b.id) continue; const ob = bodyBox(o); if (ob && hit(box, ob, 1)) return true; }
        return placed.some(p => hit(box, p, 1));
      };
      el.classList.remove('lbl-hide', 'lbl-above');
      const lr = lab.getBoundingClientRect();
      if (lr.width) {
        if (collides()) {
          el.classList.add('lbl-above');
          if (collides()) { el.classList.remove('lbl-above'); el.classList.add('lbl-hide'); }
          else { const r2 = lab.getBoundingClientRect(); placed.push({ l: r2.left, t: r2.top, r: r2.right, b: r2.bottom }); }
        } else placed.push({ l: lr.left, t: lr.top, r: lr.right, b: lr.bottom });
      }
    }
    drawRoutePath(activeRoute);
    clearLeaders();
    declutterRouteBadges();
  }
  // v9: in a route view, buildings a few dozen metres apart (e.g. 82/83/84 on 都府堤) can pile up when the
  // route also spans a far stop (86). Their number badges then hide under a neighbour and cannot be tapped.
  // Buildings and drawings stay where they are; only a covered number badge is copied to a free spot nearby
  // (in a layer above all drawings) and joined to its drawing by a short thin leader.
  let calloutLayer = null;
  function clearBadgeCallouts() {
    if (calloutLayer) calloutLayer.innerHTML = '';
    for (const b of B) markerEls[b.id].classList.remove('badge-moved');
  }
  function badgeOwnFrac(m, bd) {
    const r = bd.getBoundingClientRect();
    if (!r.width) return 1;
    let own = 0, n = 0;
    for (let i = 1; i <= 4; i++) for (let j = 1; j <= 4; j++) {
      const e = document.elementFromPoint(r.left + r.width * i / 5, r.top + r.height * j / 5);
      n++;
      if (e && (e.closest('.marker') === m || (e.closest('.callout-badge') && e.closest('.callout-badge').dataset.id === m.dataset.id))) own++;
    }
    return own / n;
  }
  function declutterRouteBadges() {
    clearBadgeCallouts();
    if (activeRoute === 'all') return;
    if (!['r6', 'r7', 'r8'].includes(activeRoute)) return; // v9: only the routes changed in v9 (older routes keep their v8 look)
    const ids = ROUTES[activeRoute].order;
    const arts = ids.map(id => markerEls[id]).filter(m => m && m.classList.contains('as-art') && !m.classList.contains('dim'));
    if (arts.length < 2) return;
    const needy = arts.filter(m => badgeOwnFrac(m, m.querySelector('.badge')) < 0.6)
      .sort((a, b) => badgeOwnFrac(a, a.querySelector('.badge')) - badgeOwnFrac(b, b.querySelector('.badge')));
    if (!needy.length) return;
    if (!calloutLayer) {
      calloutLayer = document.createElement('div');
      calloutLayer.id = 'callouts';
      world.appendChild(calloutLayer);
    }
    const wr = world.getBoundingClientRect();
    const vr = viewport.getBoundingClientRect();
    const ui = [];
    for (const sel of ['.zone-legend', '#route-caption', '#zoom-ctl', '.bottom-bar', '#btn-dir', '.topbar', 'header']) {
      document.querySelectorAll(sel).forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.height && !e.hidden && getComputedStyle(e).display !== 'none') ui.push(r); });
    }
    const obstacles = [];
    for (const m of document.querySelectorAll('.marker')) {
      if (m.classList.contains('dim') || m.classList.contains('pin-hide')) continue;
      for (const sel of ['.badge', '.label', '.pin']) {
        const e = m.querySelector(sel); if (!e) continue;
        const r = e.getBoundingClientRect(); if (r.width && r.height && getComputedStyle(e).visibility !== 'hidden') obstacles.push({ r, m, kind: sel });
      }
    }
    const overlaps = (a, b, pad) => a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'callout-lines');
    calloutLayer.appendChild(svg);
    for (const m of needy) {
      const bd = m.querySelector('.badge');
      const r0 = bd.getBoundingClientRect();
      const w = r0.width, h = r0.height;
      const cx0 = r0.left + w / 2, cy0 = r0.top + h / 2;
      let best = null;
      for (const rad of [22, 28, 34, 42, 50, 60]) {
        for (let k = 0; k < 24; k++) {
          const ang = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 12) + Math.PI / 2; // start downward, fan out
          const cx = cx0 + Math.cos(ang) * rad, cy = cy0 + Math.sin(ang) * rad;
          const box = { left: cx - w / 2, right: cx + w / 2, top: cy - h / 2, bottom: cy + h / 2 };
          if (box.left < vr.left + 4 || box.right > vr.right - 4 || box.top < vr.top + 4 || box.bottom > vr.bottom - 4) continue;
          if (ui.some(u => overlaps(box, u, 2))) continue;
          let bad = false;
          for (const o of obstacles) {
            if (o.m === m && o.kind === '.badge') continue;
            if (overlaps(box, o.r, 3)) { bad = true; break; }
          }
          if (bad) continue;
          // the leader must not run across another badge (badges piled on the source badge are ignored:
          // the leader inevitably leaves through them)
          for (const o of obstacles) {
            if (o.kind !== '.badge' || o.m === m) continue;
            if (Math.hypot((o.r.left + o.r.right) / 2 - cx0, (o.r.top + o.r.bottom) / 2 - cy0) < w * 1.1) continue;
            const ox = (o.r.left + o.r.right) / 2, oy = (o.r.top + o.r.bottom) / 2;
            const vx = cx - cx0, vy = cy - cy0, L2 = vx * vx + vy * vy;
            let t = ((ox - cx0) * vx + (oy - cy0) * vy) / L2; t = Math.max(0, Math.min(1, t));
            if (Math.hypot(cx0 + vx * t - ox, cy0 + vy * t - oy) < w * 0.55) { bad = true; break; }
          }
          if (bad) continue;
          best = { cx, cy };
          break;
        }
        if (best) break;
      }
      if (!best) continue;
      m.classList.add('badge-moved');
      const cb = document.createElement('button');
      cb.type = 'button';
      cb.className = 'callout-badge';
      cb.dataset.id = m.dataset.id;
      cb.textContent = m.dataset.id;
      cb.style.setProperty('--c', getComputedStyle(m).getPropertyValue('--c'));
      cb.style.width = w + 'px'; cb.style.height = h + 'px';
      cb.style.fontSize = getComputedStyle(bd).fontSize;
      cb.style.left = (best.cx - wr.left) + 'px'; cb.style.top = (best.cy - wr.top) + 'px';
      cb.setAttribute('aria-label', m.getAttribute('aria-label'));
      cb.addEventListener('click', ev => { ev.stopPropagation(); openCard(m.dataset.id); });
      const ln = document.createElementNS(svgNS, 'line');
      const vx = best.cx - cx0, vy = best.cy - cy0, L = Math.hypot(vx, vy);
      const trim0 = Math.min(L * 0.3, 6), trim1 = Math.min(L * 0.45, w * 0.55);
      ln.setAttribute('x1', cx0 - wr.left + vx / L * trim0); ln.setAttribute('y1', cy0 - wr.top + vy / L * trim0);
      ln.setAttribute('x2', best.cx - wr.left - vx / L * trim1); ln.setAttribute('y2', best.cy - wr.top - vy / L * trim1);
      svg.appendChild(ln);
      calloutLayer.appendChild(cb);
      obstacles.push({ r: { left: best.cx - w / 2, right: best.cx + w / 2, top: best.cy - h / 2, bottom: best.cy + h / 2 }, m, kind: '.badge' });
    }
  }

  function resolveLabels() {
    if (activeRoute === 'all') { clearBadgeCallouts(); resolveAllMode(); return; }
    if (activeRoute !== 'all') { resolveRouteMode(); return; }
    for (const b of B) {
      const el = markerEls[b.id];
      el.classList.remove('lbl-hide', 'lbl-above', 'pin-hide', 'moved');
      el.querySelector('.inner').style.setProperty('--ox', '0px');
      el.querySelector('.inner').style.setProperty('--oy', '0px');
    }
    const arts = B.filter(b => markerEls[b.id].classList.contains('as-art'));
    const pins = B.filter(b => markerEls[b.id].classList.contains('as-pin') && !markerEls[b.id].classList.contains('dim'));
    const vp = vpBox();
    const items = [];
    for (const b of arts) {
      const [ax, ay] = anchorScreen(b);
      const { w, h } = artSize(b);
      // box includes badge overhang left/top and label below
      items.push({ id: b.id, kind: 'art', ax, ay, ox: 0, oy: 0,
        l: -w / 2 - 12, r: w / 2 + 2, t: -h - 12, btm: 20, w: w + 14, h: h + 32 });
    }
    const overview = activeRoute === 'all' && !detailMode();
    const pinR = overview ? 7 : 12;
    for (const b of pins) {
      const [ax, ay] = anchorScreen(b);
      items.push({ id: b.id, kind: 'pin', ax, ay, ox: 0, oy: 0, l: -pinR, r: pinR, t: -pinR, btm: pinR, w: 2 * pinR, h: 2 * pinR, fixed: overview });
    }
    const rect = it => ({ l: it.ax + it.ox + it.l, r: it.ax + it.ox + it.r, t: it.ay + it.oy + it.t, b: it.ay + it.oy + it.btm });
    const overlap = (a, b, pad) => {
      const ox = Math.min(a.r, b.r) - Math.max(a.l, b.l) + pad;
      const oy = Math.min(a.b, b.b) - Math.max(a.t, b.t) + pad;
      return ox > 0 && oy > 0 ? { ox, oy } : null;
    };
    // iterative separation
    for (let iter = 0; iter < 220; iter++) {
      let movedAny = false;
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const A = items[i], C = items[j];
          const o = overlap(rect(A), rect(C), 3);
          if (!o) continue;
          movedAny = true;
          const acx = A.ax + A.ox + (A.l + A.r) / 2, acy = A.ay + A.oy + (A.t + A.btm) / 2;
          const ccx = C.ax + C.ox + (C.l + C.r) / 2, ccy = C.ay + C.oy + (C.t + C.btm) / 2;
          let dx = ccx - acx, dy = ccy - acy;
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) { dx = ((i * 7 + j) % 2 ? 1 : -1); dy = -0.6; }
          // push along the axis of smaller penetration
          let px = 0, py = 0;
          if (o.ox < o.oy) px = (dx >= 0 ? 1 : -1) * (o.ox / 2 + 0.4);
          else py = (dy >= 0 ? 1 : -1) * (o.oy / 2 + 0.4);
          // pins yield more than illustrations; overview dots stay exactly on their true spot
          let wa = A.kind === 'pin' ? 0.7 : 0.5, wc = C.kind === 'pin' ? 0.7 : 0.5;
          if (A.fixed && C.fixed) continue;
          if (A.fixed) { wa = 0; wc = 1; }
          if (C.fixed) { wc = 0; wa = 1; }
          const sum = wa + wc;
          A.ox -= px * 2 * wa / sum; A.oy -= py * 2 * wa / sum;
          C.ox += px * 2 * wc / sum; C.oy += py * 2 * wc / sum;
        }
      }
      // keep inside viewport and limit drift; spring back toward anchor
      for (const it of items) {
        if (it.fixed) { it.ox = 0; it.oy = 0; continue; }
        const maxD = it.kind === 'pin' ? (isDesktop() ? 150 : 110) : (overview ? 120 : 170);
        const d = Math.hypot(it.ox, it.oy);
        if (d > maxD) { it.ox *= maxD / d; it.oy *= maxD / d; }
        it.ox *= 0.996; it.oy *= 0.996;
        const r = rect(it);
        const side = it.kind === 'art' ? 28 : 2;
        if (r.l < vp.l + side) it.ox += vp.l + side - r.l;
        if (r.r > vp.r - side) it.ox -= r.r - (vp.r - side);
        if (r.t < vp.t + 34) it.oy += vp.t + 34 - r.t;
        if (r.b > vp.b - 64) it.oy -= r.b - (vp.b - 64);
        applyBankClamp(it);
      }
      if (!movedAny && iter > 4) break;
    }
    for (const it of items) {
      const el = markerEls[it.id];
      const inner = el.querySelector('.inner');
      inner.style.setProperty('--ox', it.ox.toFixed(2) + 'px');
      inner.style.setProperty('--oy', it.oy.toFixed(2) + 'px');
      off[it.id] = [it.ox, it.oy];
      if (Math.hypot(it.ox, it.oy) > 7) el.classList.add('moved');
    }
    // labels: hide those that still collide with any art/pin/label
    const obstacles = items.map(rect);
    const liveBody = it => {
      const el = markerEls[it.id];
      if (it.kind !== 'art') { const r = el.querySelector('.pin').getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }
      const bs = [el.querySelector('img').getBoundingClientRect(), el.querySelector('.badge').getBoundingClientRect()];
      return { l: Math.min(...bs.map(r => r.left)), t: Math.min(...bs.map(r => r.top)), r: Math.max(...bs.map(r => r.right)), b: Math.max(...bs.map(r => r.bottom)) };
    };
    const placed = [];
    const order = arts.slice().sort((a, b) => (LANDMARKS.has(b.id) - LANDMARKS.has(a.id)) || a.id.localeCompare(b.id));
    const labelPass = () => {
    placed.length = 0;
    for (const b of order) {
      const el = markerEls[b.id];
      el.classList.remove('lbl-hide', 'lbl-above');
      const lab = el.querySelector('.label');
      const lr = lab.getBoundingClientRect();
      if (!lr.width) continue;
      const box = { l: lr.left, t: lr.top, r: lr.right, b: lr.bottom };
      const hit = obstacles.some(o => {
        // ignore own illustration box? own box includes label area, so compare against others only
        return false;
      });
      let bad = false;
      const ovNow = activeRoute === 'all' && !detailMode();
      for (const it of items) {
        if (it.id === b.id) continue;
        if (ovNow && it.kind === 'pin') continue; // overview dots may sit under a landmark label
        if (overlap(box, ovNow ? liveBody(it) : rect(it), 1)) { bad = true; break; }
      }
      if (!bad) for (const p of placed) if (overlap(box, p, 1)) { bad = true; break; }
      if (bad) {
        el.classList.add('lbl-above');
        const lr2 = lab.getBoundingClientRect();
        const box2 = { l: lr2.left, t: lr2.top, r: lr2.right, b: lr2.bottom };
        let bad2 = false;
        for (const it of items) {
          if (it.id === b.id) {
            // own badge/art: label above sits above art, ok unless overlapping badge
            continue;
          }
          if (ovNow && it.kind === 'pin') continue;
          if (overlap(box2, ovNow ? liveBody(it) : rect(it), 1)) { bad2 = true; break; }
        }
        if (!bad2) for (const p of placed) if (overlap(box2, p, 1)) { bad2 = true; break; }
        if (bad2) { el.classList.remove('lbl-above'); el.classList.add('lbl-hide'); }
        else placed.push(box2);
      } else placed.push(box);
      void hit;
    }
    };
    labelPass();
    // pull any art/label that still crosses the viewport edge back inside
    const vr = viewport.getBoundingClientRect();
    for (let pass = 0; pass < 3; pass++) {
      for (const it of items) {
        if (it.kind !== 'art') continue;
        const el = markerEls[it.id];
        const boxes = [el.querySelector('img').getBoundingClientRect(), el.querySelector('.badge').getBoundingClientRect()];
        if (!el.classList.contains('lbl-hide')) boxes.push(el.querySelector('.label').getBoundingClientRect());
        let left = Math.min(...boxes.map(r => r.left));
        let right = Math.max(...boxes.map(r => r.right));
        let dx = 0, dy = 0;
        if (left < vr.left + 6) dx = vr.left + 6 - left;
        else if (right > vr.right - 6) dx = vr.right - 6 - right;
        let top = Math.min(...boxes.map(r => r.top));
        let bot = Math.max(...boxes.map(r => r.bottom));
        const legend = document.getElementById('overview-legend');
        const cap = document.getElementById('route-caption');
        let topLimit = vr.top + 6;
        for (const banner of [legend, cap]) {
          if (banner && !banner.hidden && getComputedStyle(banner).display !== 'none') {
            const br = banner.getBoundingClientRect();
            if (br.height > 0) topLimit = Math.max(topLimit, br.bottom + 4);
          }
        }
        if (top < topLimit) dy = topLimit - top;
        else if (bot > vr.bottom - 72) dy = vr.bottom - 72 - bot;
        if (dx || dy) {
          it.ox += dx; it.oy += dy;
          el.querySelector('.inner').style.setProperty('--oy', it.oy.toFixed(2) + 'px');
          const inner = el.querySelector('.inner');
          inner.style.setProperty('--ox', it.ox.toFixed(2) + 'px');
          if (Math.hypot(it.ox, it.oy) > 7) el.classList.add('moved');
        }
      }
    }
    for (const it of items) {
      applyBankClamp(it);
      const el = markerEls[it.id];
      const inner = el.querySelector('.inner');
      inner.style.setProperty('--ox', it.ox.toFixed(2) + 'px');
      inner.style.setProperty('--oy', it.oy.toFixed(2) + 'px');
      off[it.id] = [it.ox, it.oy];
      el.classList.toggle('moved', Math.hypot(it.ox, it.oy) > 7);
    }
    // overview: separate landmark drawings (incl. badges + labels) in screen space, keep inside edges and on land
    if (activeRoute === 'all' && !detailMode()) {
      const arts2 = items.filter(it => it.kind === 'art');
      const boxOf = it => {
        const el = markerEls[it.id];
        const bs = [el.querySelector('img').getBoundingClientRect(), el.querySelector('.badge').getBoundingClientRect()];
        if (!el.classList.contains('lbl-hide')) bs.push(el.querySelector('.label').getBoundingClientRect());
        const l = Math.min(...bs.map(r => r.left)), t = Math.min(...bs.map(r => r.top));
        const rr = Math.max(...bs.map(r => r.right)), bb = Math.max(...bs.map(r => r.bottom));
        return { l, t, r: rr, b: bb };
      };
      const shift = (it, dx, dy) => {
        if (!dx && !dy) return;
        const k = view.s;
        it.ox += dx; it.oy += dy;
        const inner = markerEls[it.id].querySelector('.inner');
        inner.style.setProperty('--ox', (it.ox).toFixed(2) + 'px');
        inner.style.setProperty('--oy', (it.oy).toFixed(2) + 'px');
      };
      const vr2 = viewport.getBoundingClientRect();
      for (let pass = 0; pass < 40; pass++) {
        let moved = false;
        for (let i = 0; i < arts2.length; i++) for (let j = i + 1; j < arts2.length; j++) {
          const A = arts2[i], C = arts2[j];
          const a = boxOf(A), c = boxOf(C);
          const ox = Math.min(a.r, c.r) - Math.max(a.l, c.l) + 4;
          const oy = Math.min(a.b, c.b) - Math.max(a.t, c.t) + 4;
          if (ox <= 0 || oy <= 0) continue;
          moved = true;
          if (ox < oy) {
            const dir = (a.l + a.r) <= (c.l + c.r) ? -1 : 1;
            shift(A, dir * ox / 2, 0); shift(C, -dir * ox / 2, 0);
          } else {
            const dir = (a.t + a.b) <= (c.t + c.b) ? -1 : 1;
            shift(A, 0, dir * oy / 2); shift(C, 0, -dir * oy / 2);
          }
        }
        for (const it of arts2) {
          const b = boxOf(it);
          let dx = 0, dy = 0;
          if (b.l < vr2.left + 6) dx = vr2.left + 6 - b.l;
          else if (b.r > vr2.right - 6) dx = vr2.right - 6 - b.r;
          if (b.t < vr2.top + 110) dy = vr2.top + 110 - b.t;
          else if (b.b > vr2.bottom - 76) dy = vr2.bottom - 76 - b.b;
          if (dx || dy) { shift(it, dx, dy); moved = true; }
          const ox0 = it.ox, oy0 = it.oy; const pre = boxOf(it);
          applyBankClamp(it);
          if (it.ox !== ox0 || it.oy !== oy0) { shift(it, 0, 0); moved = true; }
        }
        if (!moved) break;
      }
      for (const it of arts2) {
        off[it.id] = [it.ox, it.oy];
        markerEls[it.id].classList.toggle('moved', Math.hypot(it.ox, it.oy) > 7);
      }
    }
    // strict riverbank fidelity: nudge any displayed marker whose footprint touches water back onto land
    {
      const vr = viewport.getBoundingClientRect();
      const toMap = (x, y) => [(x - vr.left - view.x) / view.s / U + WX0, (y - vr.top - view.y) / view.s / U + WZ0];
      const foot = id => {
        const m = markerEls[id];
        const art = m.classList.contains('as-art');
        const el = art ? m.querySelector('img') : m.querySelector('.pin');
        return el.getBoundingClientRect();
      };
      const hits = id => {
        const r = foot(id); if (!r.width) return 0;
        let h = 0;
        for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) {
          if (inAnyWater(toMap(r.left + r.width * i / 8, r.top + r.height * j / 8))) h++;
        }
        return h;
      };
      const mv = (it, dx, dy) => {
        it.ox += dx; it.oy += dy;
        const inner = markerEls[it.id].querySelector('.inner');
        inner.style.setProperty('--ox', it.ox.toFixed(2) + 'px');
        inner.style.setProperty('--oy', it.oy.toFixed(2) + 'px');
      };
      for (const it of items) {
        const m = markerEls[it.id];
        if (m.classList.contains('dim')) continue;
        if (!hits(it.id)) continue;
        const ox0 = it.ox, oy0 = it.oy;
        let best = null;
        for (let rad = 4; rad <= 220 && !best; rad += 4) {
          for (let k = 0; k < 24; k++) {
            const ang = k * Math.PI / 12;
            const dx = Math.cos(ang) * rad, dy = Math.sin(ang) * rad;
            mv(it, dx, dy);
            const h = hits(it.id);
            mv(it, -dx, -dy);
            if (h === 0) {
              // prefer moving back toward the true anchor
              const score = rad + 0.6 * (Math.hypot(ox0 + dx, oy0 + dy) - Math.hypot(ox0, oy0));
              if (!best || score < best.score) best = { dx, dy, score };
            }
          }
        }
        if (best) mv(it, best.dx, best.dy);
        else mv(it, -ox0, -oy0);
        off[it.id] = [it.ox, it.oy];
        m.classList.toggle('moved', Math.hypot(it.ox, it.oy) > 7);
      }
    }
    if (activeRoute === 'all' && !detailMode()) labelPass(); // re-place labels after landmark separation
    // v4 route mode: final pass — separate route drawings whose pictures/badges still overlap after river clamping
    if (activeRoute !== 'all') {
      const artsR = items.filter(it => it.kind === 'art');
      const picBox = it => {
        const el = markerEls[it.id];
        const bs = [el.querySelector('img').getBoundingClientRect(), el.querySelector('.badge').getBoundingClientRect()];
        return { l: Math.min(...bs.map(r => r.left)), t: Math.min(...bs.map(r => r.top)), r: Math.max(...bs.map(r => r.right)), b: Math.max(...bs.map(r => r.bottom)) };
      };
      const mvR = (it, dx, dy) => {
        it.ox += dx; it.oy += dy;
        const inner = markerEls[it.id].querySelector('.inner');
        inner.style.setProperty('--ox', it.ox.toFixed(2) + 'px');
        inner.style.setProperty('--oy', it.oy.toFixed(2) + 'px');
      };
      for (let pass = 0; pass < 30; pass++) {
        let moved = false;
        for (let i = 0; i < artsR.length; i++) for (let j = i + 1; j < artsR.length; j++) {
          const A = artsR[i], C = artsR[j];
          const a = picBox(A), c = picBox(C);
          const ox = Math.min(a.r, c.r) - Math.max(a.l, c.l) + 5;
          const oy = Math.min(a.b, c.b) - Math.max(a.t, c.t) + 5;
          if (ox <= 0 || oy <= 0) continue;
          moved = true;
          if (ox < oy) {
            const dir = (a.l + a.r) <= (c.l + c.r) ? -1 : 1;
            mvR(A, dir * ox / 2, 0); mvR(C, -dir * ox / 2, 0);
          } else {
            const dir = (a.t + a.b) <= (c.t + c.b) ? -1 : 1;
            mvR(A, 0, dir * oy / 2); mvR(C, 0, -dir * oy / 2);
          }
        }
        if (!moved) break;
      }
      for (const it of artsR) {
        off[it.id] = [it.ox, it.oy];
        markerEls[it.id].classList.toggle('moved', Math.hypot(it.ox, it.oy) > 7);
      }
    }
    if (activeRoute !== 'all') drawRoutePath(activeRoute);
    clearLeaders();
    window.__items = items;
    window.__waterCheck = () => {
      const vr = viewport.getBoundingClientRect();
      const toMap = (x, y) => [(x - vr.left - view.x) / view.s / U + WX0, (y - vr.top - view.y) / view.s / U + WZ0];
      const res = [];
      for (const m of document.querySelectorAll('.marker')) {
        if (m.classList.contains('dim') || m.classList.contains('pin-hide')) continue;
        const art = m.classList.contains('as-art');
        const el = art ? m.querySelector('img') : m.querySelector('.pin');
        const r = el.getBoundingClientRect();
        if (!r.width) continue;
        let hits = 0, n = 0;
        for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
          const x = r.left + r.width * i / 6, y = r.top + r.height * j / 6;
          n++;
          if (inAnyWater(toMap(x, y))) hits++;
        }
        if (hits) res.push(m.dataset.id + (art ? ' art ' : ' pin ') + hits + '/' + n);
      }
      return res.join(', ') || 'none';
    };
  }
  // v4: spiderweb leader lines removed entirely; drawings stay on their true street anchors
  function clearLeaders() {
    const g = document.getElementById('leaders');
    if (g) g.remove();
  }

  // ================= v4: 全部 (80) mode — progressive screen-space LOD, no displacement =================
  function resolveAllMode() {
    for (const b of B) {
      const el = markerEls[b.id];
      el.classList.remove('lbl-hide', 'lbl-above', 'pin-hide', 'moved', 'dim');
      const inner = el.querySelector('.inner');
      inner.style.setProperty('--ox', '0px');
      inner.style.setProperty('--oy', '0px');
      off[b.id] = [0, 0];
    }
    const expanded = budgetExpand(B);
    for (const b of B) {
      const el = markerEls[b.id];
      const show = expanded.has(b.id);
      el.classList.toggle('as-art', show);
      el.classList.toggle('as-pin', !show);
      el.classList.remove('lod-num', 'lod-pill');
      el.classList.toggle('lod-dot', !show);
      if (show) ensureImg(b.id);
    }
    if (activeRoute === 'all') { pathSvg.innerHTML = ''; }
    clearLeaders();
    // labels: keep below by default; flip above if colliding with another drawing / label; hide if both collide
    const arts = B.filter(b => expanded.has(b.id));
    const bodyBox = b => {
      const el = markerEls[b.id];
      const bs = [el.querySelector('img').getBoundingClientRect(), el.querySelector('.badge').getBoundingClientRect()].filter(r => r.width);
      if (!bs.length) return null;
      return { l: Math.min(...bs.map(r => r.left)), t: Math.min(...bs.map(r => r.top)), r: Math.max(...bs.map(r => r.right)), b: Math.max(...bs.map(r => r.bottom)) };
    };
    const bodies = arts.map(bodyBox).filter(Boolean);
    const hit = (a, c, pad) => a.l < c.r + pad && a.r > c.l - pad && a.t < c.b + pad && a.b > c.t - pad;
    const order = arts.slice().sort((a, b) => lodPriority(a) - lodPriority(b) || a.id.localeCompare(b.id));
    const placed = [];
    for (const b of order) {
      const el = markerEls[b.id];
      const lab = el.querySelector('.label');
      const check = () => {
        const r = lab.getBoundingClientRect();
        if (!r.width) return false;
        const box = { l: r.left, t: r.top, r: r.right, b: r.bottom };
        for (const o of arts) { if (o.id === b.id) continue; const ob = bodyBox(o); if (ob && hit(box, ob, 1)) return true; }
        for (const p of placed) if (hit(box, p, 1)) return true;
        placed.push(box);
        return false;
      };
      el.classList.remove('lbl-hide', 'lbl-above');
      if (check()) {
        el.classList.add('lbl-above');
        if (check()) { el.classList.remove('lbl-above'); el.classList.add('lbl-hide'); }
      }
    }
    // v11: clean poster overview — in 全部 mode at overview zoom (< 1.35x home) hide every dot that is not a
    // curated landmark; zooming in past 1.35x (or picking a route) reveals all 92 through the normal LOD tiers.
    const poster = !!(homeView && view.s < homeView.s * 1.35);
    document.body.classList.toggle('poster', poster);
    for (const b of B) {
      const el = markerEls[b.id];
      el.classList.toggle('poster-off', poster && !expanded.has(b.id) && b.id !== currentId && !forced.has(b.id));
    }
    if (window.innerWidth <= 480 && homeView && view.s < homeView.s * 1.6 && expanded.has('81')) {
      const e81 = markerEls['81']; e81.classList.remove('lbl-above'); e81.classList.add('lbl-hide');
      const e01 = markerEls['01']; if (e01) e01.classList.remove('lbl-hide', 'lbl-above');
    }
    void bodies;
    // v6 tier 2: when zoomed in (>= 1.6x overview) buildings that could not become drawings
    // become a compact zone-colored "编号 + 短名称" pill, or a numbered badge if the pill doesn't fit.
    const tier = { pill: [], num: [], dot: [] };
    const zoomedIn = !!(homeView && view.s >= homeView.s * 1.6);
    if (zoomedIn) {
      const obstacles = [];
      for (const b of arts) {
        const el = markerEls[b.id];
        const rs = [el.querySelector('img').getBoundingClientRect(), el.querySelector('.badge').getBoundingClientRect()];
        if (!el.classList.contains('lbl-hide')) rs.push(el.querySelector('.label').getBoundingClientRect());
        for (const r of rs) if (r.width) obstacles.push({ l: r.left - 2, t: r.top - 2, r: r.right + 2, b: r.bottom + 2 });
      }
      const vrr = viewport.getBoundingClientRect();
      const rest = B.filter(b => !expanded.has(b.id)).sort((a, b) => lodPriority(a) - lodPriority(b) || a.id.localeCompare(b.id));
      const overlaps = box => obstacles.some(o => box.l < o.r && box.r > o.l && box.t < o.b && box.b > o.t);
      for (const b of rest) {
        const el = markerEls[b.id];
        const [ax, ay] = anchorScreen(b);
        if (ax < vrr.left - 20 || ax > vrr.right + 20 || ay < vrr.top - 20 || ay > vrr.bottom + 20) { tier.dot.push(b.id); continue; }
        const name = pillName(b);
        const pw = 22 + name.length * 11.5 + 12; // approx pill width, px
        const pillBox = { l: ax - pw / 2 - 2, r: ax + pw / 2 + 2, t: ay - 11, b: ay + 11 };
        let kind;
        const pillOnScreen = pillBox.l >= vrr.left + 2 && pillBox.r <= vrr.right - 2;
        if (pillOnScreen && !overlaps(pillBox)) { kind = 'pill'; obstacles.push(pillBox); }
        else {
          const nb = { l: ax - 11, r: ax + 11, t: ay - 11, b: ay + 11 };
          kind = 'num';
          if (!overlaps(nb)) obstacles.push(nb);
        }
        el.classList.remove('lod-dot');
        el.classList.add(kind === 'pill' ? 'lod-pill' : 'lod-num');
        tier[kind].push(b.id);
      }
    } else {
      for (const b of B) if (!expanded.has(b.id)) tier.dot.push(b.id);
    }
    window.__tiers = { art: [...expanded], ...tier, zoomedIn };
    window.__expanded = [...expanded];
  }

  // Spread the buildings of the current view apart in map space (elastic schematic layout)
  // so constant-size drawings stop overlapping without being flung far from their true spots.
  function artFootprint(id) {
    const el = markerEls[id];
    const img = el.querySelector('img');
    const w = parseFloat(getComputedStyle(el.querySelector('.art')).width) || 56;
    const ratio = img.naturalWidth ? img.naturalHeight / img.naturalWidth : 0.7;
    return { w, h: w * ratio };
  }
  function placeMarkers() {
    for (const b of B) {
      const el = markerEls[b.id];
      el.style.left = ((LP(b)[0] - WX0) * U * view.s) + 'px';
      el.style.top = ((LP(b)[1] - WZ0) * U * view.s) + 'px';
    }
  }
  function spreadLayout(ids, s, opts) {
    const k = s * U; // px per map unit
    const pinned = (opts && opts.pinned) || new Set();
    const items = ids.map(id => {
      const f = artFootprint(id);
      const lab = opts && opts.labels ? 16 : 4;
      return { id, p: byId[id].pos.slice(), x: byId[id].pos[0], z: byId[id].pos[1],
        l: -f.w / 2 - 11, r: f.w / 2 + 3, t: -f.h - 11, b: lab, fixed: pinned.has(id) };
    });
    const gap = 5;
    const maxDisp = Math.min(200, 32 / k);
    for (let iter = 0; iter < 300; iter++) {
      let moved = false;
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const A = items[i], C = items[j];
        if (A.fixed && C.fixed) continue;
        const al = A.x + A.l / k, ar = A.x + A.r / k, at = A.z + A.t / k, ab = A.z + A.b / k;
        const cl = C.x + C.l / k, cr = C.x + C.r / k, ct = C.z + C.t / k, cb = C.z + C.b / k;
        const ox = Math.min(ar, cr) - Math.max(al, cl) + gap / k;
        const oy = Math.min(ab, cb) - Math.max(at, ct) + gap / k;
        if (ox <= 0 || oy <= 0) continue;
        moved = true;
        const acx = (al + ar) / 2, acy = (at + ab) / 2, ccx = (cl + cr) / 2, ccy = (ct + cb) / 2;
        let dx = ccx - acx, dy = ccy - acy;
        if (Math.abs(dx) < 1e-6 && Math.abs(dy) < 1e-6) { dx = 1; dy = -0.5; }
        let px = 0, py = 0;
        if (ox < oy) px = (dx >= 0 ? 1 : -1) * ox / 2; else py = (dy >= 0 ? 1 : -1) * oy / 2;
        const wa = A.fixed ? 0 : 1, wc = C.fixed ? 0 : 1, sum = wa + wc;
        A.x -= px * 2 * wa / sum; A.z -= py * 2 * wa / sum;
        C.x += px * 2 * wc / sum; C.z += py * 2 * wc / sum;
      }
      for (const it of items) {
        if (it.fixed) continue;
        // v8: stronger spring toward the true geographic position
        it.x += (it.p[0] - it.x) * 0.10; it.z += (it.p[1] - it.z) * 0.10;
        const fx = clampToLand(it.id, [it.x, it.z]);
        if (fx) { it.x = fx[0]; it.z = fx[1]; }
        // v8: hard cap — never displace a building more than MAX_DISP map units (or 32 screen px,
        // whichever is tighter). Overlap is acceptable; scrambled geography is not.
        const ddx = it.x - it.p[0], ddz = it.z - it.p[1];
        const dd = Math.hypot(ddx, ddz);
        if (dd > maxDisp) { it.x = it.p[0] + ddx * maxDisp / dd; it.z = it.p[1] + ddz * maxDisp / dd; }
      }
      if (!moved && iter > 3) break;
    }
    return items;
  }
  function computeRouteLayout(routeId) {
    for (const b of B) delete layoutPos[b.id];
    if (routeId === 'all') {
      // overview: spread the landmark drawings apart; dots stay on their true spots
      computeHome();
      const ids = [...LANDMARKS];
      const res = []; // overview landmarks are separated in screen space below
      for (const it of res) layoutPos[it.id] = [it.x, it.z];
      placeMarkers();
      return;
    }
    const ids = ROUTES[routeId].order;
    let s = fitBox(posBox(ids, 300), routePad(), 1.0).s;
    for (let pass = 0; pass < 4; pass++) {
      const res = spreadLayout(ids, s, { labels: false });
      for (const b of B) delete layoutPos[b.id];
      for (const it of res) layoutPos[it.id] = [it.x, it.z];
      s = fitBox(posBox(ids, 300, true), routePad(), 1.0).s;
    }
    placeMarkers();
  }

  function posBox(ids, padUnits, useLayout) {
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const id of ids) {
      const p = useLayout ? LP(byId[id]) : byId[id].pos;
      x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]);
      z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]);
    }
    const m = padUnits || 0;
    return { x0: x0 - m, x1: x1 + m, z0: z0 - m, z1: z1 + m };
  }
  function fitBox(box, pad, maxS) {
    const { w, h } = vpSize();
    const bw = Math.max(1, (box.x1 - box.x0) * U), bh = Math.max(1, (box.z1 - box.z0) * U);
    const s = Math.min((w - pad.l - pad.r) / bw, (h - pad.t - pad.b) / bh, maxS || 10);
    const cx = ((box.x0 + box.x1) / 2 - WX0) * U * s, cz = ((box.z0 + box.z1) / 2 - WZ0) * U * s;
    const vx = pad.l + (w - pad.l - pad.r) / 2, vy = pad.t + (h - pad.t - pad.b) / 2;
    return { s, x: vx - cx, y: vy - cz };
  }
  let anim = null;
  function animateTo(target, ms) {
    if (anim) cancelAnimationFrame(anim);
    const from = { ...view }; const t0 = performance.now();
    // v11.2: a rAF callback can carry the frame-start timestamp, which may be EARLIER than t0 when animateTo()
    // is called from a timer/task after that frame began. Negative progress made the cubic ease extrapolate
    // backwards (view.s < 0), and resample() with a negative step never terminated -> frozen tab. Clamp to [0, 1].
    const ease = t => 1 - Math.pow(1 - t, 3);
    const step = now => {
      const t = Math.max(0, Math.min(1, (now - t0) / (ms || 600))); const k = ease(t);
      view.s = from.s + (target.s - from.s) * k;
      view.x = from.x + (target.x - from.x) * k;
      view.y = from.y + (target.y - from.y) * k;
      requestMotion();
      if (t < 1) anim = requestAnimationFrame(step); else { anim = null; endMotion(); }
    };
    anim = requestAnimationFrame(step);
  }
  function homePad() { return isDesktop() ? { l: 70, r: 70, t: 40, b: 70 } : { l: 48, r: 12, t: 16, b: 76 }; }
  function computeHome() {
    // include East Lake edge for three-towns context
    const box = posBox(ALL_ORDER, 900);
    box.x1 = Math.max(box.x1, 12200);
    homeView = fitBox(box, homePad(), 0.9);
  }
  function goHome(animated) { computeHome(); if (animated) animateTo(homeView, 600); else { Object.assign(view, homeView); apply(); } }
  // v5: don't allow zooming out past the overview framing (was 0.75x home -> tiny postage stamp with clipped river ends)
  const MIN_S = () => (homeView ? homeView.s * 0.92 : 0.005), MAX_S = 3.2; // v8: allow deep zoom on desktop and mobile
  function zoomAt(factor, px, py, animated) {
    const ns = Math.max(MIN_S(), Math.min(MAX_S, view.s * factor));
    const k = ns / view.s;
    const target = { s: ns, x: px - (px - view.x) * k, y: py - (py - view.y) * k };
    if (animated) animateTo(target, 250); else { Object.assign(view, target); apply(); }
  }

  // pointer gestures (v6: tap-friendly — no pointer capture until the gesture is clearly a drag,
  // and a tap tolerates ~11px of finger/mouse micro-movement)
  const pointers = new Map();
  let lastPinch = null, moved = false, gestureStart = null, gestureMarker = null, captured = false, multiTouch = false;
  let lastTapOpen = 0;
  const TAP_SLOP = 11; // px
  function hitMarkerAt(x, y) {
    const el = document.elementFromPoint(x, y);
    return el ? el.closest('.marker') : null;
  }
  viewport.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      moved = false; captured = false; multiTouch = false;
      gestureStart = { x: e.clientX, y: e.clientY };
      gestureMarker = e.target.closest ? e.target.closest('.marker') : null;
      if (!gestureMarker && e.target.closest) gestureMarker = e.target.closest('.callout-badge');
      if (!gestureMarker) gestureMarker = hitMarkerAt(e.clientX, e.clientY);
    }
    if (pointers.size === 2) { multiTouch = true; moved = true; const [a, b] = [...pointers.values()]; lastPinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
    hideHint();
  });
  viewport.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const cur = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, cur);
    if (pointers.size === 1 && !moved && gestureStart) {
      if (Math.hypot(cur.x - gestureStart.x, cur.y - gestureStart.y) <= TAP_SLOP) return; // still a tap: don't pan, don't capture
      moved = true;
    }
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    if (!captured) {
      captured = true;
      try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
      viewport.classList.add('dragging');
    }
    if (pointers.size === 1) {
      const dx = cur.x - prev.x, dy = cur.y - prev.y;
      view.x += dx; view.y += dy; requestMotion();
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
      requestMotion();
    }
  });
  function endPointer(e) {
    const wasTracked = pointers.has(e.pointerId);
    pointers.delete(e.pointerId);
    if (captured) { try { if (viewport.hasPointerCapture(e.pointerId)) viewport.releasePointerCapture(e.pointerId); } catch (_) {} }
    if (pointers.size < 2) lastPinch = null;
    if (pointers.size === 0) {
      viewport.classList.remove('dragging');
      if (motionActive || motionRaf) endMotion();
      // tap fallback: a tap that began on a building opens its story even if the click was retargeted
      if (wasTracked && e.type === 'pointerup' && !moved && !multiTouch && gestureMarker && gestureStart &&
          Math.hypot(e.clientX - gestureStart.x, e.clientY - gestureStart.y) <= TAP_SLOP + 3) {
        const id = gestureMarker.dataset.id;
        const upMarker = hitMarkerAt(e.clientX, e.clientY);
        if (!upMarker || upMarker === gestureMarker || gestureMarker.classList.contains('as-pin')) {
          const mk = gestureMarker;
          mk.dataset.tapPending = id;
          setTimeout(() => {
            if (mk.dataset.tapPending) { delete mk.dataset.tapPending; openCard(id); }
          }, 0);
        }
      }
      captured = false;
    }
  }
  viewport.addEventListener('pointerup', endPointer);
  viewport.addEventListener('pointercancel', endPointer);
  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();
    zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX - rect.left, e.clientY - rect.top, false);
    requestMotion(); endMotionSoon(140);
    hideHint();
  }, { passive: false });
  viewport.addEventListener('click', e => {
    if (moved) return;
    if (!e.target.closest('.marker') && !gestureMarker && performance.now() - lastCardOpen > 450) { if (!card.hidden) closeSheets(); }
  });
  markersEl.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.getElementById('zoom-ctl').addEventListener('click', e => {
    const btn = e.target.closest('button'); if (!btn) return;
    const { w, h } = vpSize();
    if (btn.dataset.zoom === 'in') zoomAt(1.4, w / 2, h / 2, true);
    if (btn.dataset.zoom === 'out') zoomAt(1 / 1.4, w / 2, h / 2, true);
    if (btn.dataset.zoom === 'reset') { forced.clear(); if (activeRoute !== 'all') fitRoute(activeRoute, true); else goHome(true); }
  });
  const hint = document.getElementById('hint');
  let hintTimer = setTimeout(() => hint.classList.add('hide'), 6000);
  function hideHint() { hint.classList.add('hide'); clearTimeout(hintTimer); }

  // ================= routes =================
  const caption = document.getElementById('route-caption');
  function buildPills() {
    const nav = document.getElementById('routes');
    let html = '<button class="pill' + (activeRoute === 'all' ? ' active' : '') + '" data-route="all"><span class="dot dot-all"></span>' + esc(t('allRoute')) + ' <em>(92)</em></button>';
    for (const rid of ROUTE_ORDER) {
      const r = ROUTES[rid];
      html += '<button class="pill' + (activeRoute === rid ? ' active' : '') + '" data-route="' + rid + '"><span class="dot" style="background:' + r.color + '"></span>' + esc(rShort(r)) + ' <em>' + r.order.length + '</em></button>';
    }
    nav.innerHTML = html;
  }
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
  // walking order per route: nearest-neighbour + 2-opt (+ or-opt) on true positions, checked for self-crossings
  const walkOrders = {};
  function computeWalkOrder(routeId) {
    const r = ROUTES[routeId];
    const cacheKey = routeId + ':' + (isDesktop() ? 'd' : 'm'); // v7: fixed layout, independent of zoom/pan
    if (walkOrders[cacheKey]) return walkOrders[cacheKey];
    const ids = r.order;
    // v7: order along the fixed route layout positions LP(b)
    const P = id => LP(byId[id]);
    const D = (a, b) => Math.hypot(P(a)[0] - P(b)[0], P(a)[1] - P(b)[1]);
    const len = o => { let s = 0; for (let i = 1; i < o.length; i++) s += D(o[i - 1], o[i]); return s; };
    const cross = (a, b, c, d) => { const t = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); const d1 = t(c, d, a), d2 = t(c, d, b), d3 = t(a, b, c), d4 = t(a, b, d); return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0)); };
    const crossings = o => { let c = 0; for (let i = 0; i < o.length - 1; i++) for (let j = i + 2; j < o.length - 1; j++) if (cross(P(o[i]), P(o[i + 1]), P(o[j]), P(o[j + 1]))) c++; return c; };
    const improve = start => {
      let best = start.slice(), changed = true;
      while (changed) {
        changed = false;
        for (let i = 0; i < best.length - 2; i++) for (let k = i + 1; k < best.length - 1; k++) {
          const cand = best.slice(0, i + 1).concat(best.slice(i + 1, k + 1).reverse(), best.slice(k + 1));
          if (len(cand) < len(best) - 1e-6) { best = cand; changed = true; }
        }
        // or-opt: move a single stop elsewhere
        for (let i = 0; i < best.length; i++) for (let j = 0; j < best.length; j++) {
          if (j === i || j === i - 1) continue;
          const rest = best.filter((_, k) => k !== i);
          const at = j > i ? j - 1 : j;
          const cand = rest.slice(0, at + 1).concat([best[i]], rest.slice(at + 1));
          if (len(cand) < len(best) - 1e-6) { best = cand; changed = true; }
        }
      }
      return best;
    };
    let best = null;
    for (const st of ids) {
      const left = new Set(ids); const nn = [st]; left.delete(st);
      while (left.size) {
        let b = null, bd = Infinity;
        for (const id of left) { const d = D(nn[nn.length - 1], id); if (d < bd) { bd = d; b = id; } }
        nn.push(b); left.delete(b);
      }
      for (const o of [improve(nn)].flatMap(o => [o, o.slice().reverse()])) {
        const c = crossings(o), l = len(o);
        if (!best || c < best.c || (c === best.c && l < best.l)) best = { o, c, l };
      }
    }
    walkOrders[cacheKey] = best.o;
    return best.o;
  }
  function displayedMapPos(id) {
    const p = LP(byId[id]), o = off[id] || [0, 0];
    return [p[0] + o[0] / (view.s * U), p[1] + o[1] / (view.s * U)];
  }
  function drawRoutePath(routeId) {
    const lg = document.getElementById('leaders');
    if (lg) lg.remove();
    if (routeId === 'all') { pathSvg.innerHTML = ''; return; }
    const r = ROUTES[routeId];
    const P = [];
    computeWalkOrder(routeId).forEach(id => {
      const p = LP(byId[id]); // v7: fixed map position, never shifts with pan/zoom
      if (P.length && Math.hypot(P[P.length - 1][0] - p[0], P[P.length - 1][1] - p[1]) < 5) return;
      P.push(p);
    });
    const d = P.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
    pathSvg.innerHTML =
      '<path d="' + d + '" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.85" vector-effect="non-scaling-stroke" style="stroke-width:7px"/>' +
      '<path class="route-line" d="' + d + '" fill="none" stroke="' + r.color + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 6" opacity="0.9" vector-effect="non-scaling-stroke"/>' +
      P.map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#fff" stroke="' + r.color + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/>').join('');
  }
  function routePad() {
    const pad = homePad();
    pad.t += isDesktop() ? 70 : 64;   // room for illustrations above anchor + banner
    pad.l += isDesktop() ? 40 : 34; pad.r += isDesktop() ? 40 : 34;
    pad.r += isDesktop() ? 0 : 22; // v9: r7 now reaches the riverfront ore dock (79); keep its wide drawing inside the right edge
    pad.b += isDesktop() ? 26 : 64; // v8: room for the zone legend + bottom buttons
    if (!card.hidden && !isDesktop()) pad.b = Math.max(pad.b, vpSize().h * 0.5);
    return pad;
  }
  function fitRoute(routeId, animated) {
    if (routeId === 'all') { goHome(animated); return; }
    const target = fitBox(posBox(ROUTES[routeId].order, 300, true), routePad(), 1.0);
    if (animated) animateTo(target, 650); else { Object.assign(view, target); apply(); }
  }
  function setRoute(routeId, opts) {
    if (routeId !== 'all') dismissCTA();
    activeRoute = routeId;
    if (routeId !== 'r1') clearCtaFocus();
    computeRouteLayout(routeId);
    forced.clear();
    document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.route === routeId));
    drawRoutePath(routeId);
    if (routeId === 'all') { caption.hidden = true; }
    else {
      const r = ROUTES[routeId];
      caption.hidden = false;
      caption.style.setProperty('--c', r.color);
      caption.innerHTML = '<b>' + esc(rName(r)) + '</b><span>' + esc(t('routeCaption', { count: r.order.length, km: r.km.toFixed(1), min: r.min })) + '</span>';
    }
    refreshLOD();
    if (!opts || opts.fit !== false) fitRoute(routeId, !opts || opts.animated !== false);
    const pill = document.querySelector('.pill[data-route="' + routeId + '"]');
    if (pill && pill.scrollIntoView) pill.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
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
  function navList() {
    if (activeRoute !== 'all') return ROUTES[activeRoute].order;
    if (currentId) return ROUTES[byId[currentId].route].order;
    return ALL_ORDER;
  }
  // v11: optional "阅读完整文章" link — building.articleUrl, else SITE_CONFIG.articleUrl; nothing rendered if empty
  function articleLinkHTML(b) {
    const cfg = window.SITE_CONFIG || {};
    const url = String(b.articleUrl || cfg.articleUrl || '').trim();
    if (!url || !/^(https?:)?\/\//i.test(url) && !/^\.\//.test(url)) return '';
    return '<a class="article-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(t('articleLink')) + '</a>';
  }
  // v11: walking minutes between two stops from true positions (≈1.3 map units per metre in the warped centre, ~75 m/min)
  function walkMinutes(a, c) {
    const p = byId[a].pos, q = byId[c].pos;
    const m = Math.hypot(p[0] - q[0], p[1] - q[1]) / 1.3;
    return Math.max(1, Math.round(m / 75));
  }
  // v11: next stop along the route's walking sequence; at the end of a route, hop to the next route's first stop
  // orient the geometric walking sequence so it starts from the route's declared first stop side
  function orientedWalk(rid) {
    const w = computeWalkOrder(rid).slice();
    const first = ROUTES[rid].order[0];
    if (w[w.length - 1] === first) w.reverse();
    return w;
  }
  function nextStopInfo(id) {
    const b = byId[id];
    const rid = (activeRoute !== 'all' && ROUTES[activeRoute].order.includes(id)) ? activeRoute : b.route;
    const walk = orientedWalk(rid);
    const i = walk.indexOf(id);
    if (i >= 0 && i < walk.length - 1) return { kind: 'next', route: rid, from: id, id: walk[i + 1] };
    const ri = ROUTE_ORDER.indexOf(rid);
    const nr = ROUTE_ORDER[(ri + 1) % ROUTE_ORDER.length];
    return { kind: 'route', route: nr, from: id, id: ROUTES[nr].order[0] };
  }
  function nextStopHTML(id) {
    const n = nextStopInfo(id), nb = byId[n.id];
    const head = n.kind === 'next'
      ? esc(t('nextStopWalk', { min: walkMinutes(n.from, n.id) }))
      : esc(t('nextStopRoute', { short: rShort(ROUTES[n.route]) }));
    const nHook = bField(nb, 'hook');
    return '<button type="button" class="next-card" data-next="' + n.id + '" data-route="' + n.route + '" style="--c:' + ROUTES[n.route].color + '">' +
      '<span class="nc-k">' + head + '</span>' +
      '<span class="nc-t"><b>' + nb.id + '</b>' + esc(bField(nb, 'name')) + '<i>›</i></span>' +
      (nHook ? '<span class="nc-h">' + esc(nHook) + '</span>' : '') +
      '</button>';
  }
  cardScroll.addEventListener('click', e => {
    const pz = e.target.closest('.pc-zoom');
    if (pz) { const b = byId[currentId]; openLightbox(pz.dataset.photo, (b ? b.id + ' ' + bField(b, 'name') : '') + t('photoCaptionSuffix')); return; }
    const sm = e.target.closest('[data-show-map]');
    if (sm) { showInMap(currentId); return; }
    const btn = e.target.closest('.next-card'); if (!btn) return;
    const nid = btn.dataset.next, rid = btn.dataset.route;
    if (activeRoute !== rid) setRoute(rid, { fit: false });
    openCard(nid);
  });

  function renderCard(id) {
    const b = byId[id], r = ROUTES[b.route];
    const bHook = bField(b, 'hook'), bFun = bField(b, 'fun');
    card.style.setProperty('--c', zoneColor(b));
    cardScroll.innerHTML =
      mediaHTML(b) +
      '<div class="tags"><span class="zone-tag" style="--z:' + zoneColor(b) + '"><i></i>' + esc(zName(b.zone)) + '</span><span class="route-tag">' + esc(t('stopPos', { short: rShort(r), n: r.order.indexOf(id) + 1 })) + '</span><span class="level-tag">' + esc(bField(b, 'level')) + '</span>' + showOnMapHTML() + '</div>' +
      '<h2 id="card-title"><span class="no">' + b.id + '</span>' + esc(bField(b, 'name')) + '</h2>' +
      '<p class="en">' + esc(bField(b, 'district')) + '</p>' +
      (bHook ? '<blockquote class="hook" style="--z:' + zoneColor(b) + '">' + esc(bHook) + '</blockquote>' : '') +
      '<div class="chips">' +
        '<span class="chip"><small>' + esc(t('chipYear')) + '</small><span>' + esc(bField(b, 'year')) + '</span></span>' +
        '<span class="chip"><small>' + esc(t('chipStyle')) + '</small><span>' + esc(bField(b, 'style')) + '</span></span>' +
        '<span class="chip wide"><small>' + esc(t('chipAddr')) + '</small><span>' + esc(bField(b, 'addr')) + '</span></span>' +
      '</div>' +
      '<div class="sec"><h3>' + esc(t('secHistory')) + '</h3><p>' + esc(bField(b, 'history')) + '</p></div>' +
      (bFun ? '<div class="fun"><h3>' + esc(t('secFun')) + '</h3><p>' + esc(bFun) + '</p></div>' : '') +
      articleLinkHTML(b) +
      nextStopHTML(id);
    cardScroll.scrollTop = 0;
    const list = navList();
    const i = list.indexOf(id);
    const rl = ROUTES[activeRoute !== 'all' ? activeRoute : b.route];
    document.getElementById('nav-pos').textContent = rShort(rl) + ' · ' + (i + 1) + ' / ' + list.length;
  }
  function showSheet(el) {
    backdrop.hidden = false; el.hidden = false;
    requestAnimationFrame(() => { backdrop.classList.add('show'); el.classList.add('show'); });
  }
  function hideSheet(el) {
    el.classList.remove('show');
    setTimeout(() => { el.hidden = true; }, 380);
  }
  function focusBuilding(id, animated, forCard) {
    const b = byId[id];
    const { w, h } = vpSize();
    let s = view.s;
    if (activeRoute === 'all' && homeView) s = Math.max(view.s, homeView.s * 2.6);
    if (activeRoute !== 'all') s = Math.max(view.s, view.s);
    let vx, vy;
    if (isDesktop()) { vx = (w - 460) / 2; vy = h * 0.55; }
    else { vx = w / 2; vy = forCard ? h * 0.24 : h * 0.5; }
    const target = { s, x: vx - (b.pos[0] - WX0) * U * s, y: vy - (b.pos[1] - WZ0) * U * s };
    if (animated) animateTo(target, 600); else { Object.assign(view, target); apply(); }
  }
  let lastCardOpen = 0;
  function openCard(id, opts) {
    if (id !== '01' || activeRoute !== 'r1') clearCtaFocus();
    dismissCTA();
    lastCardOpen = performance.now();
    cardFromGallery = !!(opts && opts.fromGallery) || (galleryOpen && !card.hidden && cardFromGallery);
    if (!dir.hidden) hideSheet(dir);
    currentId = id;
    ensureImg(id);
    for (const b of B) markerEls[b.id].classList.toggle('selected', b.id === id);
    renderCard(id);
    showSheet(card);
    focusBuilding(id, !opts || opts.animated !== false, true);
    const el = markerEls[id]; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
  }
  function closeSheets() {
    closeLightbox();
    cardFromGallery = false;
    backdrop.classList.remove('show');
    if (!card.hidden) hideSheet(card);
    if (!dir.hidden) hideSheet(dir);
    setTimeout(() => { if (card.hidden && dir.hidden) backdrop.hidden = true; }, 390);
    for (const b of B) markerEls[b.id].classList.remove('selected');
    currentId = null;
  }
  backdrop.addEventListener('click', () => { if (performance.now() - lastCardOpen > 450) closeSheets(); });
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeSheets));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !lightbox.hidden) { closeLightbox(); return; }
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

  // ================= directory + search =================
  const dirScroll = document.getElementById('dir-scroll');
  const dirQ = document.getElementById('dir-q');
  function dirItem(b) {
    return '<button class="dir-item" data-id="' + b.id + '">' +
      '<span class="no">' + b.id + '</span>' +
      '<img data-src="' + b.img + '" alt="" loading="lazy" decoding="async">' +
      '<span class="txt"><b>' + esc(bField(b, 'name')) + '</b><small>' + esc(bField(b, 'year')) + ' · ' + esc(bField(b, 'addr')) + '</small></span>' +
      '<span class="go">›</span></button>';
  }
  function buildDir(query) {
    const q = (query || '').trim().toLowerCase();
    const match = b => {
      if (!q) return true;
      const qn = /^\d$/.test(q) ? '0' + q : q;
      const eb = (EN_DICT.buildings && EN_DICT.buildings[b.id]) || {};
      return b.id === qn || b.id.includes(qn) ||
        b.name.toLowerCase().includes(q) || b.addr.toLowerCase().includes(q) || b.district.toLowerCase().includes(q) ||
        (eb.name && eb.name.toLowerCase().includes(q)) || (eb.addr && eb.addr.toLowerCase().includes(q)) || (eb.district && eb.district.toLowerCase().includes(q));
    };
    let html = '', count = 0;
    for (const rid of ROUTE_ORDER) {
      const r = ROUTES[rid];
      const items = r.order.map(id => byId[id]).filter(match);
      if (!items.length) continue;
      count += items.length;
      html += '<div class="dir-group" style="--c:' + r.color + '"><h3><span class="dot" style="background:' + r.color + '"></span>' + esc(rName(r)) + '<small>' + esc(t('dirGroupMeta', { range: r.range, count: items.length, km: r.km.toFixed(1), min: r.min })) + '</small></h3>';
      html += items.map(dirItem).join('');
      html += '</div>';
    }
    if (!count) html = '<p class="dir-empty">' + esc(t('dirEmpty', { q: query })) + '</p>';
    dirScroll.innerHTML = html;
    if (!dir.hidden) loadDirImages();
  }
  function loadDirImages() {
    dirScroll.querySelectorAll('img[data-src]').forEach(im => { if (!im.getAttribute('src')) im.src = im.dataset.src; });
  }
  dirQ.addEventListener('input', () => buildDir(dirQ.value));
  document.getElementById('btn-dir').addEventListener('click', () => {
    dismissCTA();
    if (!card.hidden) hideSheet(card);
    buildDir(dirQ.value);
    showSheet(dir);
    loadDirImages();
  });
  dirScroll.addEventListener('click', e => {
    const it = e.target.closest('.dir-item'); if (!it) return;
    const b = byId[it.dataset.id];
    hideSheet(dir);
    backdrop.classList.remove('show');
    setTimeout(() => { backdrop.hidden = true; }, 300);
    if (activeRoute !== 'all' && b.route !== activeRoute) setRoute(b.route, { fit: false });
    forced.add(b.id);
    setTimeout(() => openCard(b.id), 120);
  });

  // ================= v4: zone legend =================
  (function buildLegend() {
    document.querySelectorAll('#zone-legend .zl-i').forEach(el => {
      const z = ZONES[el.dataset.zone];
      if (z) el.style.setProperty('--z', z.color);
    });
    const panel = document.getElementById('zone-legend');
    const tg = document.getElementById('zl-toggle');
    if (window.innerWidth <= 480) { panel.classList.add('collapsed'); tg.setAttribute('aria-expanded', 'false'); tg.textContent = t('legendShow'); }
    tg.addEventListener('click', ev => {
      ev.stopPropagation();
      const collapsed = panel.classList.toggle('collapsed');
      tg.setAttribute('aria-expanded', String(!collapsed));
      tg.textContent = collapsed ? t('legendShow') : t('legendHide');
    });
    panel.addEventListener('pointerdown', ev => ev.stopPropagation());
  })();

  // v11.2: CTA guides on the map — switch to r1, glide to 01 + the start of the riverside walk toward 02,
  // highlight 01 with a pulse ring; the detail card opens only when the user taps a building.
  function startFromJianghanGuan() {
    if (!card.hidden || !dir.hidden) closeSheets();
    setRoute('r1', { fit: false });
    currentId = null;
    for (const b of B) markerEls[b.id].classList.remove('selected');
    const a = byId['01'].pos, c = byId['02'].pos;
    const mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2;
    const { w, h } = vpSize();
    const s = Math.min(MAX_S, Math.max(view.s, homeView.s * (isDesktop() ? 2.4 : 2.8)));
    const vx = isDesktop() ? (w - 460) / 2 : w / 2;
    const vy = h * (isDesktop() ? 0.52 : 0.46);
    animateTo({ s, x: vx - (mx - WX0) * U * s, y: vy - (mz - WZ0) * U * s }, 900);
    const el = markerEls['01'];
    el.classList.add('cta-focus');
    el.classList.remove('pulse');
    setTimeout(() => { void el.offsetWidth; el.classList.add('pulse'); }, 700);
  }
  function clearCtaFocus() { const el = markerEls['01']; if (el) el.classList.remove('cta-focus'); }

  // ================= v11: entry CTA =================
  const cta = document.getElementById('cta-start');
  let ctaGone = false;
  function dismissCTA() {
    if (!cta || ctaGone) return;
    ctaGone = true;
    cta.classList.add('gone');
    setTimeout(() => { cta.hidden = true; }, 420);
  }
  function updateCTAByZoom() {
    if (cta && !ctaGone && homeView && view.s >= homeView.s * 1.35) dismissCTA();
  }
  if (cta) {
    cta.addEventListener('pointerdown', ev => ev.stopPropagation());
    cta.addEventListener('click', ev => {
      ev.stopPropagation();
      dismissCTA();
      if (!card.hidden || !dir.hidden) closeSheets();
      startFromJianghanGuan();
    });
  }

  // ================= init =================
  drawBase();
  buildPills();
  buildMarkers();
  buildDir('');
  function init() {
    computeRouteLayout('all');
    computeHome();
    Object.assign(view, homeView); apply();
    const q = new URLSearchParams(location.search);
    const route = q.get('route');
    if (route && (route === 'all' || ROUTES[route])) setRoute(route, { fit: true, animated: false });
    const open = q.get('b');
    if (open && byId[open.padStart(2, '0')]) setTimeout(() => openCard(open.padStart(2, '0'), { animated: false }), 50);
    if (q.get('dir') === '1') { showSheet(dir); if (q.get('q')) { dirQ.value = q.get('q'); buildDir(dirQ.value); } }
    document.body.dataset.ready = '1';
    [400, 1200, 2500].forEach(ms => setTimeout(() => {
      let retried = false;
      for (const b of B) {
        const img = markerEls[b.id].querySelector('img');
        if (img.getAttribute('src') && img.complete && !img.naturalWidth && +(img.dataset.retry || 0) < 3) {
          img.dataset.retry = String(+(img.dataset.retry || 0) + 1);
          const src = img.dataset.src;
          img.removeAttribute('src'); img.setAttribute('src', src + '?r=' + img.dataset.retry);
          retried = true;
        }
      }
      if (retried) scheduleResolve();
    }, ms));
  }
  init();
  let rT;
  window.addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => { if (activeRoute === 'all') goHome(false); else fitRoute(activeRoute, false); }, 150);
  });
  window.__mapDebug = { layout: () => JSON.parse(JSON.stringify(layoutPos)), walk: id => computeWalkOrder(id), view, lod: () => ({ detail: detailMode(), route: activeRoute }), expanded: () => window.__expanded, resolveLabels, apply, U, WX0, WZ0 };

  // ================= v13: 建筑图鉴 + 实景对照 =================
  const gallery = document.getElementById('gallery');
  const galGrid = document.getElementById('gal-grid');
  const lightbox = document.getElementById('lightbox');
  const TOWNS = {
    hankou: { name: '汉口', area: '汉口区域', color: '#5B9BD5' },
    wuchang: { name: '武昌', area: '武昌区域', color: '#6BA368' },
    hanyang: { name: '汉阳', area: '汉阳区域', color: '#A97C50' }
  };
  function townName(tk) {
    return lang === 'en' && EN_DICT.towns && EN_DICT.towns[tk] ? EN_DICT.towns[tk].name : TOWNS[tk].name;
  }
  function townArea(tk) {
    return lang === 'en' && EN_DICT.towns && EN_DICT.towns[tk] ? EN_DICT.towns[tk].area : TOWNS[tk].area;
  }
  function townOf(b) {
    if (b.zone === 'hy') return 'hanyang';
    if (String(b.zone).indexOf('wc_') === 0) return 'wuchang';
    return 'hankou';
  }
  const TOWN_ORDER = ['hankou', 'wuchang', 'hanyang'];
  let galTown = 'all', galRoute = 'all', galleryOpen = false, galleryBuilt = false;
  const CAM_SVG = '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M4 8h3l1.6-2h6.8L17 8h3v11H4Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="13" r="3" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>';

  function galCard(b) {
    const tw = townOf(b);
    return '<button type="button" class="gal-card" data-id="' + b.id + '" data-town="' + tw + '" data-route="' + b.route + '" style="--t:' + TOWNS[tw].color + '" aria-label="' + b.id + ' ' + esc(bField(b, 'name')) + '">' +
      '<span class="gc-no">' + b.id + '</span>' +
      (b.photo ? '<span class="gc-photo" title="' + esc(t('galCardPhotoTitle')) + '">' + CAM_SVG + '<em>' + esc(t('galCardPhotoTag')) + '</em></span>' : '') +
      '<span class="gc-art"><img src="' + b.img + '" alt="" loading="lazy" decoding="async"></span>' +
      '<span class="gc-name">' + esc(bField(b, 'short') || bField(b, 'name')) + '</span>' +
      '<span class="gc-sub">' + esc(bField(b, 'district') || bField(b, 'addr')) + '</span>' +
      '</button>';
  }
  function buildGallery() {
    if (galleryBuilt) return;
    galleryBuilt = true;
    const sorted = B.slice().sort((a, c) => a.id.localeCompare(c.id));
    galGrid.innerHTML = sorted.map(galCard).join('');
    const counts = { hankou: 0, wuchang: 0, hanyang: 0 };
    for (const b of B) counts[townOf(b)]++;
    document.querySelectorAll('#gal-towns button[data-town]').forEach(btn => {
      const t = btn.dataset.town;
      if (t !== 'all') { btn.querySelector('em').textContent = counts[t]; btn.style.setProperty('--t', TOWNS[t].color); }
    });
    document.getElementById('gal-routes').innerHTML =
      '<button type="button" class="gr-chip active" data-route="all">' + esc(t('galAllRoutes')) + '</button>' +
      ROUTE_ORDER.map(rid => {
        const r = ROUTES[rid];
        return '<button type="button" class="gr-chip" data-route="' + rid + '" style="--c:' + r.color + '"><i></i>' + esc(rShort(r)) + '<em>' + r.range + '</em></button>';
      }).join('');
    // recommended routes, grouped by town
    const groups = {};
    for (const rid of ROUTE_ORDER) {
      const r = ROUTES[rid];
      const tc = {};
      for (const id of r.order) { const tw = townOf(byId[id]); tc[tw] = (tc[tw] || 0) + 1; }
      const tw = TOWN_ORDER.slice().sort((a, c) => (tc[c] || 0) - (tc[a] || 0))[0];
      (groups[tw] = groups[tw] || []).push(rid);
    }
    let html = '';
    for (const tw of TOWN_ORDER) {
      if (!groups[tw]) continue;
      html += '<div class="grb-group" style="--t:' + TOWNS[tw].color + '"><h4><i></i>' + esc(townArea(tw)) + '</h4>';
      for (const rid of groups[tw]) {
        const r = ROUTES[rid];
        html += '<div class="grb-row" style="--c:' + r.color + '">' +
          '<button type="button" class="grb-name" data-filter-route="' + rid + '"><b>' + esc(rShort(r)) + '</b><small>' + esc(t('galRouteMeta', { count: r.order.length, km: r.km.toFixed(1), min: r.min })) + '</small></button>' +
          '<p class="grb-seq">' + r.order.map(id => '<button type="button" class="grb-no" data-id="' + id + '" style="--t:' + TOWNS[townOf(byId[id])].color + '" aria-label="' + id + ' ' + esc(bField(byId[id], 'name')) + '">' + id + '</button>').join('<i aria-hidden="true">→</i>') + '</p>' +
          '<button type="button" class="grb-go" data-map-route="' + rid + '">' + esc(t('galRouteGo')) + '</button>' +
          '</div>';
      }
      html += '</div>';
    }
    document.getElementById('grb-list').innerHTML = html;
  }
  function applyGalleryFilter() {
    let n = 0;
    for (const el of galGrid.children) {
      const ok = (galTown === 'all' || el.dataset.town === galTown) && (galRoute === 'all' || el.dataset.route === galRoute);
      el.hidden = !ok;
      if (ok) n++;
    }
    document.querySelectorAll('#gal-towns button').forEach(b => b.classList.toggle('active', b.dataset.town === galTown));
    document.querySelectorAll('#gal-routes .gr-chip').forEach(b => b.classList.toggle('active', b.dataset.route === galRoute));
    const parts = [];
    if (galTown !== 'all') parts.push(townName(galTown));
    if (galRoute !== 'all') parts.push(rName(ROUTES[galRoute]));
    document.getElementById('gal-count').textContent = (parts.length ? parts.join(' · ') + ' · ' : t('galCountPrefixAll')) + t('galCountSuffix', { n });
  }
  function syncTopbarH() {
    document.documentElement.style.setProperty('--topbar-now', document.getElementById('topbar').offsetHeight + 'px');
  }
  function setGallery(open, opts) {
    opts = opts || {};
    if (open) buildGallery();
    galleryOpen = open;
    syncTopbarH();
    document.body.classList.toggle('gallery-mode', open);
    document.querySelectorAll('#view-switch button').forEach(b => {
      const on = (b.dataset.view === 'gallery') === open;
      b.classList.toggle('active', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (open) {
      if (!card.hidden || !dir.hidden) closeSheets();
      gallery.hidden = false;
      applyGalleryFilter();
      requestAnimationFrame(() => gallery.classList.add('show'));
    } else {
      gallery.classList.remove('show');
      setTimeout(() => { if (!galleryOpen) gallery.hidden = true; }, 320);
    }
    if (!opts.noHash) {
      const want = open ? '#gallery' : '';
      if (location.hash !== want) {
        try { history.replaceState(null, '', location.pathname + location.search + want); } catch (e) { /* file:// */ }
      }
    }
  }
  document.getElementById('view-switch').addEventListener('click', e => {
    const b = e.target.closest('button[data-view]'); if (!b) return;
    setGallery(b.dataset.view === 'gallery');
  });
  window.addEventListener('hashchange', () => {
    const want = location.hash === '#gallery';
    if (want !== galleryOpen) setGallery(want, { noHash: true });
  });
  window.addEventListener('resize', syncTopbarH);
  document.getElementById('gal-towns').addEventListener('click', e => {
    const b = e.target.closest('button[data-town]'); if (!b) return;
    galTown = b.dataset.town; applyGalleryFilter();
  });
  document.getElementById('gal-routes').addEventListener('click', e => {
    const b = e.target.closest('button[data-route]'); if (!b) return;
    galRoute = b.dataset.route; applyGalleryFilter();
  });
  galGrid.addEventListener('click', e => {
    const c = e.target.closest('.gal-card'); if (!c) return;
    openCard(c.dataset.id, { animated: false, fromGallery: true });
  });
  document.getElementById('grb-list').addEventListener('click', e => {
    const no = e.target.closest('.grb-no');
    if (no) { openCard(no.dataset.id, { animated: false, fromGallery: true }); return; }
    const fr = e.target.closest('[data-filter-route]');
    if (fr) {
      galRoute = fr.dataset.filterRoute; galTown = 'all'; applyGalleryFilter();
      gallery.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const mr = e.target.closest('[data-map-route]');
    if (mr) {
      if (!card.hidden) closeSheets();
      setGallery(false);
      setRoute(mr.dataset.mapRoute);
    }
  });

  // ---------- detail card: wide hero photo + hand-drawn bookplate stamp ----------
  function mediaHTML(b) {
    const bName = bField(b, 'name');
    if (!b.photo) {
      return '<div class="banner"><span class="banner-no">' + b.id + '</span><img src="' + b.img + '" alt="' + esc(t('altSketch', { name: bName })) + '" decoding="async"></div>';
    }
    return '<div class="hero-media">' +
      '<span class="banner-no hero-no">' + b.id + '</span>' +
      '<button type="button" class="hero-photo pc-zoom" data-photo="' + esc(b.photo) + '" aria-label="' + esc(t('zoomPhotoAria', { name: bName })) + '">' +
        '<img src="' + esc(b.photo) + '" alt="' + esc(t('altPhoto', { name: bName })) + '" loading="lazy" decoding="async">' +
        '<span class="pc-mag" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg></span>' +
      '</button>' +
      '<span class="hero-stamp" aria-hidden="true"><img src="' + b.img + '" alt="" loading="lazy" decoding="async"></span>' +
    '</div>';
  }
  function showOnMapHTML() {
    return '<button type="button" class="show-map" data-show-map="1"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>' + esc(t('showOnMap')) + '</button>';
  }
  function openLightbox(src, caption) {
    const img = document.getElementById('lb-img');
    img.src = src; img.alt = caption;
    document.getElementById('lb-cap').textContent = caption;
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('show'));
  }
  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.classList.remove('show');
    setTimeout(() => { lightbox.hidden = true; }, 220);
  }
  lightbox.addEventListener('click', e => { if (!e.target.closest('.lb-fig img')) closeLightbox(); });
  let cardFromGallery = false;

  function showInMap(id) {
    if (!id || !byId[id]) return;
    closeLightbox();
    const wasGallery = galleryOpen;
    closeSheets();
    if (wasGallery) setGallery(false);
    const b = byId[id];
    if (activeRoute !== 'all' && !ROUTES[activeRoute].order.includes(id)) setRoute(b.route, { fit: false });
    for (const x of B) markerEls[x.id].classList.toggle('selected', x.id === id);
    ensureImg(id);
    setTimeout(() => {
      focusBuilding(id, true, false);
      const el = markerEls[id]; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
    }, wasGallery ? 60 : 0);
  }


  // ================= v14: static i18n sync & instant language switch =================
  function applyStaticI18n() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.body.dataset.lang = lang;
    document.title = metaVal('title');

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
    const setAttr = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };

    setTxt('brand-title', metaVal('brandTitle'));
    setTxt('brand-sub', metaVal('brandSub'));

    setAttr('#view-switch', 'aria-label', t('viewSwitchAria'));
    const vsMap = document.querySelector('#view-switch button[data-view="map"] span');
    const vsGal = document.querySelector('#view-switch button[data-view="gallery"] span');
    if (vsMap) vsMap.textContent = t('navMap');
    if (vsGal) vsGal.textContent = t('navGallery');

    document.querySelectorAll('#lang-switch button[data-lang]').forEach(btn => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    setAttr('#routes', 'aria-label', t('routesAria'));
    setAttr('#viewport', 'aria-label', t('viewportAria'));
    setAttr('#zone-legend', 'aria-label', t('legendAria'));
    setTxt('zl-title', t('legendTitle'));
    const zlPanel = document.getElementById('zone-legend');
    const zlToggle = document.getElementById('zl-toggle');
    if (zlToggle && zlPanel) {
      const collapsed = zlPanel.classList.contains('collapsed');
      zlToggle.textContent = collapsed ? t('legendShow') : t('legendHide');
      zlToggle.setAttribute('aria-label', t('legendHideAria'));
    }
    setTxt('zl-k-hk', t('legendHankou'));
    setTxt('zl-k-wchy', t('legendWcHy'));
    const lzMap = t('legendZones') || {};
    document.querySelectorAll('#zone-legend .zl-i[data-zone]').forEach(el => {
      const b = el.querySelector('b');
      if (b && lzMap[el.dataset.zone]) b.textContent = lzMap[el.dataset.zone];
    });

    setTxt('btn-dir-label', t('btnDir'));
    setTxt('cta-main-text', t('ctaMain'));
    setTxt('cta-sub-text', t('ctaSub'));
    setAttr('#zoom-ctl button[data-zoom="in"]', 'aria-label', t('zoomInAria'));
    setAttr('#zoom-ctl button[data-zoom="out"]', 'aria-label', t('zoomOutAria'));
    const zReset = document.querySelector('#zoom-ctl button[data-zoom="reset"]');
    if (zReset) { zReset.textContent = t('zoomReset'); zReset.setAttribute('aria-label', t('zoomResetAria')); }
    setTxt('hint', t('hint'));

    // Gallery static elements
    setAttr('#gallery', 'aria-label', t('galAria'));
    setTxt('gal-spine-main', t('galSpineMain'));
    setTxt('gal-spine-sub', t('galSpineSub'));
    setTxt('gal-kicker', t('galKicker'));
    setTxt('gal-title', t('galTitle'));
    setHtml('gal-sub', t('galSub'));
    setAttr('#gal-legend', 'aria-label', t('galLegendAria'));
    const glMap = { hankou: t('galLegendHankou'), wuchang: t('galLegendWuchang'), hanyang: t('galLegendHanyang') };
    document.querySelectorAll('#gal-legend .gl-item[data-town]').forEach(el => {
      const sp = el.querySelector('.gl-txt');
      if (sp && glMap[el.dataset.town]) sp.textContent = glMap[el.dataset.town];
    });
    setTxt('gl-photo-txt', t('galLegendPhoto'));
    setAttr('#gal-towns', 'aria-label', t('galTownsAria'));
    setAttr('#gal-routes', 'aria-label', t('galRoutesAria'));
    const gtMap = { all: t('galAll'), hankou: townName('hankou'), wuchang: townName('wuchang'), hanyang: townName('hanyang') };
    document.querySelectorAll('#gal-towns button[data-town]').forEach(btn => {
      const sp = btn.querySelector('.gt-lbl');
      if (sp && gtMap[btn.dataset.town]) sp.textContent = gtMap[btn.dataset.town];
    });
    setTxt('gal-routes-heading', t('galRoutesTitle'));
    setTxt('gal-routes-subhead', t('galRoutesTitleSub'));
    setTxt('gal-routes-desc', t('galRoutesSub'));
    setTxt('gal-foot-main', t('galFootMain'));
    setTxt('gal-foot-sub', t('galFootSub'));

    // Card, Directory, Lightbox static elements
    document.querySelectorAll('[data-close]').forEach(b => b.setAttribute('aria-label', t('closeAria')));
    setTxt('prev-stop', t('prevStop'));
    setTxt('next-stop', t('nextStop'));
    setTxt('dir-title', t('dirTitle'));
    setTxt('dir-sub', t('dirSub'));
    if (dirQ) dirQ.placeholder = t('dirPlaceholder');
    setAttr('#lightbox', 'aria-label', t('lightboxAria'));
    setAttr('#lightbox .lb-close', 'aria-label', t('lightboxCloseAria'));
  }

  function setLang(newLang) {
    if (newLang !== 'zh' && newLang !== 'en') return;
    if (newLang === lang) return;
    lang = newLang;
    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
    try {
      const sp = new URLSearchParams(location.search);
      if (sp.has('lang')) {
        sp.set('lang', lang);
        history.replaceState(null, '', location.pathname + '?' + sp.toString() + location.hash);
      }
    } catch (e) {}

    applyStaticI18n();
    drawBase();
    trussKey = 0;
    updateTruss();
    updateGeoLabels();
    updateStreetLabels();
    refreshMarkerLabels();
    buildPills();
    if (activeRoute !== 'all') {
      const r = ROUTES[activeRoute];
      caption.innerHTML = '<b>' + esc(rName(r)) + '</b><span>' + esc(t('routeCaption', { count: r.order.length, km: r.km.toFixed(1), min: r.min })) + '</span>';
    }
    resolveLabels();
    if (galleryBuilt) {
      galleryBuilt = false;
      buildGallery();
      applyGalleryFilter();
    }
    if (!card.hidden && currentId) {
      renderCard(currentId);
    }
    if (!dir.hidden) buildDir(dirQ.value);
    syncTopbarH();
  }

  const langSw = document.getElementById('lang-switch');
  if (langSw) {
    langSw.addEventListener('click', e => {
      const btn = e.target.closest('button[data-lang]');
      if (!btn) return;
      setLang(btn.dataset.lang);
    });
  }
  applyStaticI18n();
  syncTopbarH();

  if (location.hash === '#gallery') setGallery(true, { noHash: true });
})();
