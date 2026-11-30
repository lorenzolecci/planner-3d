(function() {
  'use strict';

  // =========================================================================
  // 0. DEFAULT CATALOG & PALETTE + RUNTIME DATA CONTAINERS
  // =========================================================================
  const DEFAULT_CATALOG = [
    { cat: 'Studio & Gaming', items: [
      { name: 'Scrivania Gaming 160×75', type: 'desk_gaming', layer: 'floor', w: 160, d: 75, h: 75, elev: 0, color: '#c49b6c' },
      { name: 'Scrivania Doppia 210×70', type: 'desk_double', layer: 'floor', w: 210, d: 70, h: 75, elev: 0, color: '#c49b6c' },
      { name: 'Scrivania Compatta 120×65', type: 'desk_basic', layer: 'floor', w: 120, d: 65, h: 74, elev: 0, color: '#f4f4f2' },
      { name: 'Sedia Ufficio', type: 'office_chair', layer: 'floor', w: 50, d: 50, h: 102, elev: 0, color: '#1e2229' },
      { name: 'Monitor Singolo + Tastiera', type: 'desk_setup_single', layer: 'top', w: 72, d: 44, h: 43, elev: 75, color: '#111827' },
      { name: 'Monitor + Tastiera Gaming', type: 'desk_setup_gaming', layer: 'top', w: 110, d: 44, h: 43, elev: 75, color: '#111827' },
      { name: 'Lampada Scrivania Snodata', type: 'desk_lamp', layer: 'top', w: 18, d: 28, h: 50, elev: 75, color: '#f3f4f6' },
      { name: 'PC Tower', type: 'pc_tower', layer: 'top', w: 22, d: 44, h: 44, elev: 75, color: '#181b20' },
      { name: 'Laptop', type: 'laptop', layer: 'top', w: 36, d: 26, h: 22, elev: 74, color: '#334155' },
      { name: 'Libreria Nicchia 86×32', type: 'bookcase', layer: 'floor', w: 86, d: 32, h: 204, elev: 0, color: '#f4f4f2' },
      { name: 'Libreria Alta 80×35', type: 'bookcase', layer: 'floor', w: 80, d: 35, h: 202, elev: 0, color: '#c49b6c' },
      { name: 'Mensola a Muro 120×22', type: 'shelf', layer: 'wall', w: 120, d: 22, h: 4, elev: 145, color: '#c49b6c' }
    ]},
    { cat: 'Soggiorno & Zona Giorno', items: [
      { name: 'Poltrona Lounge', type: 'armchair', layer: 'floor', w: 76, d: 78, h: 78, elev: 0, color: '#c88d55' },
      { name: 'Sedia Pranzo', type: 'dining_chair', layer: 'floor', w: 38, d: 38, h: 82, elev: 0, color: '#fafafa' },
      { name: 'Tavolino Basso 90×52', type: 'coffee_table', layer: 'floor', w: 90, d: 52, h: 42, elev: 0, color: '#c49b6c' },
      { name: 'Tappeto 160×230', type: 'rug', layer: 'rug', w: 230, d: 160, h: 1.5, elev: 0, color: '#d9cbb8' },
      { name: 'Madia / Dispensa 140×38', type: 'cabinet', layer: 'floor', w: 140, d: 38, h: 85, elev: 0, color: '#efeae1' },
      { name: 'Pensile Chiuso 80×34', type: 'wall_cabinet', layer: 'wall', w: 80, d: 34, h: 42, elev: 162, color: '#f4f4f2' },
      { name: 'Lampada da Terra', type: 'lamp_floor', layer: 'floor', w: 38, d: 38, h: 165, elev: 0, color: '#d4a359' }
    ]},
    { cat: 'Camere & Ingresso', items: [
      { name: 'Abat-jour / Lampada Tavolo', type: 'table_lamp', layer: 'top', w: 18, d: 18, h: 25, elev: 50, color: '#facc15' },
      { name: 'Scarpiera Slim 62×22', type: 'shoe_rack', layer: 'floor', w: 62, d: 22, h: 112, elev: 0, color: '#f3f2ef' },
      { name: 'Cassettiera 80×45', type: 'dresser', layer: 'floor', w: 80, d: 45, h: 78, elev: 0, color: '#f4f4f2' },
      { name: 'Specchio Terra 50×165', type: 'mirror_tall', layer: 'floor', w: 50, d: 18, h: 165, elev: 0, color: '#2b3038' },
      { name: 'Pianta Monstera', type: 'plant', layer: 'floor', w: 42, d: 42, h: 105, elev: 0, color: '#3b6e44' },
      { name: 'Edera Cadente', type: 'plant_ivy', layer: 'top', w: 22, d: 22, h: 32, elev: 149, color: '#3e7246' },
      { name: 'Cactus in Vaso', type: 'plant_cactus', layer: 'floor', w: 26, d: 26, h: 78, elev: 0, color: '#4b7a4f' }
    ]}
  ];

  const DEFAULT_PALETTE = ['#f4f4f2', '#c49b6c', '#8c6b4a', '#7b8d84', '#2d7d7a', '#282a2f', '#d9cbb8', '#c88d55', '#4e7a51'];

  const urlParams = new URLSearchParams(window.location.search);
  const initialVistaParam = (urlParams.get('vista') || 'pov').toLowerCase();
  const initialViewMode = ['pov', 'plastico', 'drone'].includes(initialVistaParam) ? initialVistaParam : 'pov';

  let META = {};
  let ARCH = {};
  let ROOMS = [];
  let ROOM_VIEWPOINTS = {};
  let WALL_SEGMENTS = [];
  let WINDOWS = [];
  let DOORS = [];
  let PRESETS = {};
  let CATALOG = DEFAULT_CATALOG;
  let PALETTE = DEFAULT_PALETTE;
  let EYE_H = 158;
  let LS_KEY = 'planner3d_default_v1';
  let ARCH_BOUNDS = { minX: -45, maxX: 1085, minZ: -45, maxZ: 743, width: 1130, depth: 788, cx: 520, cz: 349 };
  let ROOM_BOUNDS = { minX: 0, maxX: 1040, minZ: 0, maxZ: 698 };
  let POV_OBS = [];

  let state = {
    open2D: false,
    openCatalog: false,
    itemCardOpen: false,
    dockTab: 'items',
    catalogRoom: 'soggiorno',
    wallMode: 'smart',
    ceilingH: 268,
    activePresetId: 'proposta_a',
    items: [],
    selectedId: null,
    currentRoomId: 'soggiorno',
    snapEnabled: true,
    showDims: true,
    measureMode: false,
    measureStep: 0,
    measurePts: null,
    savedScenarios: {}
  };

  let undoStack = [];
  let redoStack = [];
  let issues = { collisions: [], doorWarnings: [] };
  let appInitialized = false;
  let touchUsed = false;

  function isTouchDevice() {
    if (touchUsed) return true;
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (coarse) return true;
    return window.innerWidth <= 768 && (('ontouchstart' in window) || navigator.maxTouchPoints > 0);
  }

  function deepCopy(obj) { return JSON.parse(JSON.stringify(obj)); }

  function escHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function computeBounds() {
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    let rMinX = Infinity, rMaxX = -Infinity, rMinZ = Infinity, rMaxZ = -Infinity;
    for (const r of ROOMS) {
      rMinX = Math.min(rMinX, r.x); rMaxX = Math.max(rMaxX, r.x + r.w);
      rMinZ = Math.min(rMinZ, r.z); rMaxZ = Math.max(rMaxZ, r.z + r.d);
      minX = Math.min(minX, r.x); maxX = Math.max(maxX, r.x + r.w);
      minZ = Math.min(minZ, r.z); maxZ = Math.max(maxZ, r.z + r.d);
    }
    for (const w of WALL_SEGMENTS) {
      minX = Math.min(minX, w.x); maxX = Math.max(maxX, w.x + w.w);
      minZ = Math.min(minZ, w.z); maxZ = Math.max(maxZ, w.z + w.d);
    }
    if (!isFinite(minX)) {
      ARCH_BOUNDS = { minX: -45, maxX: 1085, minZ: -45, maxZ: 743, width: 1130, depth: 788, cx: 520, cz: 349 };
      ROOM_BOUNDS = { minX: 0, maxX: 1040, minZ: 0, maxZ: 698 };
      return;
    }
    ARCH_BOUNDS = {
      minX, maxX, minZ, maxZ,
      width: maxX - minX,
      depth: maxZ - minZ,
      cx: (minX + maxX) / 2,
      cz: (minZ + maxZ) / 2
    };
    ROOM_BOUNDS = {
      minX: isFinite(rMinX) ? rMinX : minX,
      maxX: isFinite(rMaxX) ? rMaxX : maxX,
      minZ: isFinite(rMinZ) ? rMinZ : minZ,
      maxZ: isFinite(rMaxZ) ? rMaxZ : maxZ
    };
  }

  function applyMetaBranding() {
    if (META.title) document.title = META.title;

    const brand = META.brand || {};
    const rootStyle = document.documentElement.style;
    if (brand.color) rootStyle.setProperty('--accent', brand.color);
    if (brand.colorHover) rootStyle.setProperty('--accent-hover', brand.colorHover);
    if (brand.colorSoft) rootStyle.setProperty('--accent-soft', brand.colorSoft);

    const banner = document.getElementById('brandBanner');
    const logoEl = document.getElementById('brandLogo');
    const nameEl = document.getElementById('brandName');
    const subEl = document.getElementById('brandSubtitle');
    const ctaEl = document.getElementById('btnBrandContact');
    const contact = META.contact || {};

    if (!brand.name && !contact.label) {
      banner.classList.add('hidden');
    } else {
      banner.classList.remove('hidden');
      const bName = brand.name || 'Tour 3D';
      nameEl.textContent = bName;
      if (brand.subtitle) {
        subEl.textContent = brand.subtitle;
        subEl.style.display = '';
      } else {
        subEl.style.display = 'none';
      }
      if (brand.logoUrl) {
        logoEl.innerHTML = `<img src="${brand.logoUrl}" alt="${bName}">`;
      } else {
        const initials = bName.split(/\s+/).filter(Boolean).slice(0, 2).map(s => s[0].toUpperCase()).join('') || '3D';
        logoEl.textContent = initials;
      }

      if (contact.label === '') {
        ctaEl.classList.add('hidden');
      } else {
        ctaEl.classList.remove('hidden');
        ctaEl.textContent = contact.label || 'Contatta Agenzia';
        const waDigits = (contact.whatsapp || '').replace(/\D+/g, '');
        if (waDigits) {
          const msg = encodeURIComponent(contact.whatsappMessage || `Ciao, vorrei informazioni su ${META.title || 'questo immobile'}.`);
          ctaEl.href = `https://wa.me/${waDigits}?text=${msg}`;
          ctaEl.onclick = null;
        } else if (contact.href) {
          ctaEl.href = contact.href;
          ctaEl.onclick = null;
        } else {
          ctaEl.href = '#';
          ctaEl.onclick = e => {
            e.preventDefault();
            document.getElementById('contactModalTitle').textContent = contact.label || 'Contatto Agenzia';
            document.getElementById('contactModal').classList.add('show');
          };
        }
      }
    }

    document.getElementById('hudBreadcrumbPrefix').textContent = META.shortLabel || 'TOUR 3D';
    document.getElementById('planFooterLabel').textContent = META.planFooter || 'Pianta quotata 1:1 cm';

    const discEl = document.getElementById('hudDisclaimer');
    if (META.disclaimer === '') {
      discEl.classList.add('hidden');
    } else {
      discEl.classList.remove('hidden');
      discEl.textContent = META.disclaimer || 'Simulazione indicativa non contrattuale, verificare le misure in loco.';
    }
  }

  function populateRoomSelects() {
    const tpSel = document.getElementById('roomTeleportSelect');
    tpSel.innerHTML = '<option value="">Vai a…</option>';
    const lrSel = document.getElementById('lightRoomSelect');
    lrSel.innerHTML = '<option value="all">Tutta la casa</option>';
    for (const r of ROOMS) {
      const o1 = document.createElement('option');
      o1.value = r.id; o1.textContent = r.name;
      tpSel.appendChild(o1);

      const o2 = document.createElement('option');
      o2.value = r.id; o2.textContent = r.name;
      lrSel.appendChild(o2);
    }
  }

  // =========================================================================
  // 2. STORAGE & UNDO/REDO
  // =========================================================================
  function loadStorage(preferPresetArg = false) {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.savedScenarios) state.savedScenarios = parsed.savedScenarios;
        if (parsed.ceilingH) state.ceilingH = parsed.ceilingH;
        if (!preferPresetArg) {
          if (parsed.activePresetId && (PRESETS[parsed.activePresetId] || state.savedScenarios[parsed.activePresetId])) {
            state.activePresetId = parsed.activePresetId;
          }
          if (Array.isArray(parsed.items) && parsed.items.length) {
            state.items = parsed.items;
            return;
          }
        }
      }
    } catch (e) {}
    const fallbackPreset = PRESETS[state.activePresetId] || PRESETS[Object.keys(PRESETS)[0]];
    state.items = fallbackPreset ? deepCopy(fallbackPreset.items) : [];
  }

  function saveStorage() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        activePresetId: state.activePresetId,
        ceilingH: state.ceilingH,
        items: state.items,
        savedScenarios: state.savedScenarios
      }));
    } catch (e) {}
  }

  function pushUndo() {
    undoStack.push(deepCopy(state.items));
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
    updateUndoRedoButtons();
  }

  function undo() {
    if (!undoStack.length) return;
    redoStack.push(deepCopy(state.items));
    state.items = undoStack.pop();
    if (state.selectedId && !state.items.some(i => i.id === state.selectedId)) state.selectedId = null;
    refreshAll();
  }

  function redo() {
    if (!redoStack.length) return;
    undoStack.push(deepCopy(state.items));
    state.items = redoStack.pop();
    if (state.selectedId && !state.items.some(i => i.id === state.selectedId)) state.selectedId = null;
    refreshAll();
  }

  function updateUndoRedoButtons() {
    document.getElementById('btnUndo').disabled = undoStack.length === 0;
    document.getElementById('btnRedo').disabled = redoStack.length === 0;
  }

  function getActivePresetMeta() {
    return PRESETS[state.activePresetId] || state.savedScenarios[state.activePresetId] || PRESETS[Object.keys(PRESETS)[0]] || { name: 'Default', notes: [], items: [] };
  }

  // =========================================================================
  // 3. GEOMETRY HELPERS, COLLISIONS & CLEARANCE RULERS
  // =========================================================================
  function getItemCorners(item) {
    const rad = (item.rotDeg || 0) * Math.PI / 180;
    const c = Math.cos(rad), s = Math.sin(rad);
    const hw = item.w / 2, hd = item.d / 2;
    return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([lx, lz]) => ({
      x: item.cx + lx * c - lz * s,
      z: item.cz + lx * s + lz * c
    }));
  }

  function getItemAABB(item) {
    const pts = getItemCorners(item);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
    }
    return { minX, maxX, minZ, maxZ };
  }

  function polyOverlapSAT(ptsA, ptsB) {
    for (const poly of [ptsA, ptsB]) {
      for (let i = 0; i < poly.length; i++) {
        const p1 = poly[i], p2 = poly[(i + 1) % poly.length];
        const nx = -(p2.z - p1.z), nz = p2.x - p1.x;
        let minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
        for (const p of ptsA) { const v = nx * p.x + nz * p.z; if (v < minA) minA = v; if (v > maxA) maxA = v; }
        for (const p of ptsB) { const v = nx * p.x + nz * p.z; if (v < minB) minB = v; if (v > maxB) maxB = v; }
        if (maxA <= minB + 1.5 || maxB <= minA + 1.5) return false;
      }
    }
    return true;
  }

  function rectOverlap(a, b, tol = 1.5) {
    return a.minX < b.maxX - tol && a.maxX > b.minX + tol && a.minZ < b.maxZ - tol && a.maxZ > b.minZ + tol;
  }

  function detectRoom(cx, cz) {
    for (const r of ROOMS) {
      if (cx >= r.x && cx <= r.x + r.w && cz >= r.z && cz <= r.z + r.d) return r;
      if (Array.isArray(r.niches)) {
        for (const n of r.niches) {
          if (cx >= n.x && cx <= n.x + n.w && cz >= n.z && cz <= n.z + n.d) return r;
        }
      }
    }
    let best = ROOMS[0] || { id: 'default', name: 'Ambiente', short: 'Ambiente', mq: '', x: 0, z: 0, w: 500, d: 400 };
    let bestD = Infinity;
    for (const r of ROOMS) {
      const dx = Math.max(r.x - cx, 0, cx - (r.x + r.w));
      const dz = Math.max(r.z - cz, 0, cz - (r.z + r.d));
      const d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; best = r; }
    }
    return best;
  }

  function findMatchingNiche(room, boxOrCx, czOpt) {
    if (!room || !Array.isArray(room.niches)) return null;
    for (const n of room.niches) {
      if (typeof boxOrCx === 'number') {
        if (boxOrCx >= n.x - 3 && boxOrCx <= n.x + n.w + 3 && czOpt >= n.z - 5 && czOpt <= n.z + n.d + 30) return n;
      } else if (boxOrCx.minX >= n.x - 1 && boxOrCx.maxX <= n.x + n.w + 1 && boxOrCx.minZ < n.z + n.d + 5) {
        return n;
      }
    }
    return null;
  }

  function analyzeLayout() {
    issues = { collisions: [], doorWarnings: [] };
    const active = state.items.filter(i => !i.hidden && i.layer !== 'rug');
    const aabbs = new Map(), polys = new Map();
    for (const it of active) { aabbs.set(it.id, getItemAABB(it)); polys.set(it.id, getItemCorners(it)); }

    for (const it of active) {
      const box = aabbs.get(it.id);
      const y0 = it.elev || 0;
      for (const w of WALL_SEGMENTS) {
        const wBox = { minX: w.x, maxX: w.x + w.w, minZ: w.z, maxZ: w.z + w.d };
        if (rectOverlap(box, wBox, 2.0)) {
          issues.collisions.push({ a: it.id, b: w.id, msg: `"${it.name}" tocca o entra in un muro` });
          break;
        }
      }
      for (const d of DOORS) {
        if (y0 < d.height && d.clearRect) {
          const cBox = { minX: d.clearRect.x, maxX: d.clearRect.x + d.clearRect.w, minZ: d.clearRect.z, maxZ: d.clearRect.z + d.clearRect.d };
          if (rectOverlap(box, cBox, 3.0)) {
            issues.doorWarnings.push({ id: it.id, msg: `"${it.name}" invade l'area di "${d.label}"` });
          }
        }
      }
    }

    for (let i = 0; i < active.length; i++) {
      for (let j = i + 1; j < active.length; j++) {
        const A = active[i], B = active[j];
        const ay0 = A.elev || 0, ay1 = ay0 + A.h;
        const by0 = B.elev || 0, by1 = by0 + B.h;
        if (ay1 <= by0 + 1 || by1 <= ay0 + 1) continue;
        if (!rectOverlap(aabbs.get(A.id), aabbs.get(B.id), 2.0)) continue;
        if (polyOverlapSAT(polys.get(A.id), polys.get(B.id))) {
          issues.collisions.push({ a: A.id, b: B.id, msg: `"${A.name}" si sovrappone a "${B.name}"` });
        }
      }
    }
  }

  function computeClearances(item) {
    if (!item || item.hidden) return [];
    const box = getItemAABB(item);
    const room = detectRoom(item.cx, item.cz);
    const niche = findMatchingNiche(room, box);
    const iy0 = item.elev || 0, iy1 = iy0 + item.h;
    const others = state.items.filter(o =>
      o.id !== item.id && !o.hidden && o.layer !== 'rug' &&
      ((o.elev || 0) < iy1 - 1 && ((o.elev || 0) + o.h) > iy0 + 1)
    );
    const rays = [];

    let westX = room.x;
    for (const o of others) {
      const ob = getItemAABB(o);
      if (ob.maxZ > box.minZ + 2 && ob.minZ < box.maxZ - 2 && ob.maxX <= box.minX + 2 && ob.maxX > westX) westX = ob.maxX;
    }
    rays.push({ dir: 'W', dist: Math.round(box.minX - westX), x1: westX, z1: (box.minZ + box.maxZ)/2, x2: box.minX, z2: (box.minZ + box.maxZ)/2 });

    let eastX = room.x + room.w;
    for (const o of others) {
      const ob = getItemAABB(o);
      if (ob.maxZ > box.minZ + 2 && ob.minZ < box.maxZ - 2 && ob.minX >= box.maxX - 2 && ob.minX < eastX) eastX = ob.minX;
    }
    rays.push({ dir: 'E', dist: Math.round(eastX - box.maxX), x1: box.maxX, z1: (box.minZ + box.maxZ)/2, x2: eastX, z2: (box.minZ + box.maxZ)/2 });

    let northZ = niche ? niche.z : room.z;
    for (const o of others) {
      const ob = getItemAABB(o);
      if (ob.maxX > box.minX + 2 && ob.minX < box.maxX - 2 && ob.maxZ <= box.minZ + 2 && ob.maxZ > northZ) northZ = ob.maxZ;
    }
    rays.push({ dir: 'N', dist: Math.round(box.minZ - northZ), x1: (box.minX + box.maxX)/2, z1: northZ, x2: (box.minX + box.maxX)/2, z2: box.minZ });

    let southZ = room.z + room.d;
    for (const o of others) {
      const ob = getItemAABB(o);
      if (ob.maxX > box.minX + 2 && ob.minX < box.maxX - 2 && ob.minZ >= box.maxZ - 2 && ob.minZ < southZ) southZ = ob.minZ;
    }
    rays.push({ dir: 'S', dist: Math.round(southZ - box.maxZ), x1: (box.minX + box.maxX)/2, z1: box.maxZ, x2: (box.minX + box.maxX)/2, z2: southZ });

    return rays.filter(r => r.dist >= 1 && r.dist <= 320);
  }

  // =========================================================================
  // 4. 2D CANVAS ENGINE (Mouse + Full Smartphone Touch)
  // =========================================================================
  const canvas2d = document.getElementById('canvas2d');
  const ctx2d = canvas2d.getContext('2d');
  let cam2d = { cx: 520, cz: 350, scale: 0.56 };
  let drag2d = null;
  let hoverItemId = null;

  function hexLuminance(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return 0.7;
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function fitLabelText(ctx, text, maxW) {
    if (!text || maxW <= 6) return '';
    if (ctx.measureText(text).width <= maxW) return text;
    let lo = 0, hi = text.length;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (ctx.measureText(text.slice(0, mid) + '…').width <= maxW) lo = mid;
      else hi = mid - 1;
    }
    return lo >= 2 ? text.slice(0, lo) + '…' : '';
  }

  function fit2D() {
    if (!state.open2D) return;
    const rect = canvas2d.parentElement.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    let minX = ARCH_BOUNDS.minX, maxX = ARCH_BOUNDS.maxX;
    let minZ = ARCH_BOUNDS.minZ, maxZ = ARCH_BOUNDS.maxZ;
    if (Array.isArray(ARCH.archDims2D)) {
      for (const ad of ARCH.archDims2D) {
        minX = Math.min(minX, ad.x1 - 42, ad.x2 - 42);
        maxX = Math.max(maxX, ad.x1 + 42, ad.x2 + 42);
        minZ = Math.min(minZ, ad.z1 - 22, ad.z2 - 22);
        maxZ = Math.max(maxZ, ad.z1 + 22, ad.z2 + 22);
      }
    }
    const pad = 22;
    const sx = (rect.width - pad * 2) / Math.max(200, maxX - minX);
    const sz = (rect.height - pad * 2) / Math.max(200, maxZ - minZ);
    cam2d.scale = Math.max(0.2, Math.min(1.6, Math.min(sx, sz)));
    cam2d.cx = (minX + maxX) / 2;
    cam2d.cz = (minZ + maxZ) / 2;
    draw2D();
  }

  function screenToWorld2D(sx, sy) {
    const rect = canvas2d.getBoundingClientRect();
    return {
      x: (sx - rect.width / 2) / cam2d.scale + cam2d.cx,
      z: (sy - rect.height / 2) / cam2d.scale + cam2d.cz
    };
  }

  function hitTest2D(wx, wz, padCm = 0) {
    const order = { wall: 4, top: 3, floor: 2, rug: 1 };
    const candidates = state.items.filter(i => !i.hidden).sort((a, b) => ((order[b.layer] || 2) - (order[a.layer] || 2)) || ((b.elev || 0) - (a.elev || 0)));
    for (const it of candidates) {
      const rad = -(it.rotDeg || 0) * Math.PI / 180;
      const dx = wx - it.cx, dz = wz - it.cz;
      const lx = dx * Math.cos(rad) - dz * Math.sin(rad);
      const lz = dx * Math.sin(rad) + dz * Math.cos(rad);
      if (Math.abs(lx) <= it.w / 2 + padCm && Math.abs(lz) <= it.d / 2 + padCm) return it;
    }
    return null;
  }

  function snapItemPosition(item, newCx, newCz) {
    if (!state.snapEnabled) return { cx: Math.round(newCx), cz: Math.round(newCz) };
    let cx = Math.round(newCx / 5) * 5;
    let cz = Math.round(newCz / 5) * 5;
    const rad = (item.rotDeg || 0) * Math.PI / 180;
    const halfSpanX = (Math.abs(item.w * Math.cos(rad)) + Math.abs(item.d * Math.sin(rad))) / 2;
    const halfSpanZ = (Math.abs(item.w * Math.sin(rad)) + Math.abs(item.d * Math.cos(rad))) / 2;
    const room = detectRoom(cx, cz);
    const niche = findMatchingNiche(room, cx, cz);
    const wallSnap = 8;
    const minX = room.x + halfSpanX + 1.5;
    const maxX = room.x + room.w - halfSpanX - 1.5;
    const minZ = (niche ? niche.z : room.z) + halfSpanZ + 1.5;
    const maxZ = room.z + room.d - halfSpanZ - 1.5;
    if (Math.abs(cx - minX) < wallSnap) cx = minX;
    if (Math.abs(cx - maxX) < wallSnap) cx = maxX;
    if (Math.abs(cz - minZ) < wallSnap) cz = minZ;
    if (Math.abs(cz - maxZ) < wallSnap) cz = maxZ;
    return { cx: Math.round(cx * 10) / 10, cz: Math.round(cz * 10) / 10 };
  }

  function draw2D() {
    if (!state.open2D) return;
    const wrap = canvas2d.parentElement;
    const rect = wrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = window.devicePixelRatio || 1;
    if (canvas2d.width !== Math.round(rect.width * dpr) || canvas2d.height !== Math.round(rect.height * dpr)) {
      canvas2d.width = Math.round(rect.width * dpr);
      canvas2d.height = Math.round(rect.height * dpr);
    }

    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx2d.fillStyle = '#f3f1ec';
    ctx2d.fillRect(0, 0, rect.width, rect.height);

    ctx2d.save();
    ctx2d.translate(rect.width / 2, rect.height / 2);
    ctx2d.scale(cam2d.scale, cam2d.scale);
    ctx2d.translate(-cam2d.cx, -cam2d.cz);

    const mats = ARCH.materials || {};
    const floorZones = ARCH.floorZones || ROOMS.map(r => ({ x: r.x, z: r.z, w: r.w, d: r.d, material: r.floor || 'wood' }));
    for (const fz of floorZones) {
      const fx = fz.x2d !== undefined ? fz.x2d : fz.x;
      const fw = fz.w2d !== undefined ? fz.w2d : fz.w;
      if (fz.material === 'tile') {
        ctx2d.fillStyle = mats.tile2D || '#efe8dc';
        ctx2d.fillRect(fx, fz.z, fw, fz.d);
        ctx2d.save();
        ctx2d.beginPath(); ctx2d.rect(fx, fz.z, fw, fz.d); ctx2d.clip();
        ctx2d.strokeStyle = 'rgba(165,150,128,0.24)';
        ctx2d.lineWidth = 1 / cam2d.scale;
        ctx2d.beginPath();
        for (let gx = fx + 35; gx < fx + fw; gx += 35) { ctx2d.moveTo(gx, fz.z); ctx2d.lineTo(gx, fz.z + fz.d); }
        for (let gz = fz.z + 35; gz < fz.z + fz.d; gz += 35) { ctx2d.moveTo(fx, gz); ctx2d.lineTo(fx + fw, gz); }
        ctx2d.stroke();
        ctx2d.restore();
      } else {
        ctx2d.fillStyle = mats.wood2D || '#e5e7e9';
        ctx2d.fillRect(fx, fz.z, fw, fz.d);
        ctx2d.save();
        ctx2d.beginPath(); ctx2d.rect(fx, fz.z, fw, fz.d); ctx2d.clip();
        ctx2d.strokeStyle = 'rgba(105,112,120,0.18)';
        ctx2d.lineWidth = 1 / cam2d.scale;
        ctx2d.beginPath();
        for (let gz = fz.z + 20; gz < fz.z + fz.d; gz += 20) { ctx2d.moveTo(fx, gz); ctx2d.lineTo(fx + fw, gz); }
        ctx2d.stroke();
        ctx2d.restore();
      }
    }

    ctx2d.save();
    ctx2d.strokeStyle = 'rgba(0,0,0,0.035)';
    ctx2d.lineWidth = 1 / cam2d.scale;
    for (const r of ROOMS) {
      ctx2d.beginPath();
      for (let gx = r.x + 50; gx < r.x + r.w; gx += 50) { ctx2d.moveTo(gx, r.z); ctx2d.lineTo(gx, r.z + r.d); }
      for (let gz = r.z + 50; gz < r.z + r.d; gz += 50) { ctx2d.moveTo(r.x, gz); ctx2d.lineTo(r.x + r.w, gz); }
      ctx2d.stroke();
    }
    ctx2d.restore();

    ctx2d.save();
    ctx2d.textAlign = 'center'; ctx2d.textBaseline = 'middle';
    for (const r of ROOMS) {
      const maxRoomW = Math.max(40, r.w - 16);
      const rcx = r.x + r.w / 2, rcz = r.z + r.d / 2;
      const titleTxt = (r.short || r.name).toUpperCase();
      let titleSize = 20;
      ctx2d.font = `700 ${titleSize}px Montserrat, sans-serif`;
      while (titleSize > 11 && ctx2d.measureText(titleTxt).width > maxRoomW) {
        titleSize -= 1;
        ctx2d.font = `700 ${titleSize}px Montserrat, sans-serif`;
      }
      ctx2d.fillStyle = 'rgba(31, 36, 43, 0.22)';
      const fittedTitle = fitLabelText(ctx2d, titleTxt, maxRoomW);
      if (r.w >= 130) {
        ctx2d.fillText(fittedTitle, rcx, rcz - 10);
        let subTxt = `${r.w}×${r.d} cm${r.mq ? ' · ' + r.mq : ''}`;
        let subSize = 13;
        ctx2d.font = `600 ${subSize}px Montserrat, sans-serif`;
        while (subSize > 9 && ctx2d.measureText(subTxt).width > maxRoomW) {
          subSize -= 1;
          ctx2d.font = `600 ${subSize}px Montserrat, sans-serif`;
        }
        if (ctx2d.measureText(subTxt).width > maxRoomW && r.mq) {
          subTxt = r.mq;
        }
        const fittedSub = fitLabelText(ctx2d, subTxt, maxRoomW);
        if (fittedSub) ctx2d.fillText(fittedSub, rcx, rcz + 10);
      } else {
        ctx2d.fillText(fittedTitle, rcx, rcz - (r.mq ? 7 : 0));
        if (r.mq) {
          ctx2d.font = '600 10px Montserrat, sans-serif';
          const fittedMq = fitLabelText(ctx2d, r.mq, maxRoomW);
          if (fittedMq) ctx2d.fillText(fittedMq, rcx, rcz + 8);
        }
      }
    }
    ctx2d.restore();

    for (const d of DOORS) {
      if (d.type === 'swing') {
        const isEntry = !!(d.isEntry || d.id === 'door_entry');
        ctx2d.save();
        if (isEntry) {
          ctx2d.fillStyle = '#e7e2d8';
          ctx2d.fillRect(d.x, d.z, d.w, d.d);
        }
        ctx2d.fillStyle = isEntry ? 'rgba(37, 111, 108, 0.11)' : 'rgba(37, 111, 108, 0.05)';
        ctx2d.strokeStyle = isEntry ? '#256f6c' : '#7e8894';
        ctx2d.lineWidth = isEntry ? 2 : 1.5;
        ctx2d.setLineDash([5, 4]);
        ctx2d.beginPath(); ctx2d.moveTo(d.hingeX, d.hingeZ);
        ctx2d.arc(d.hingeX, d.hingeZ, d.radius, d.startAng, d.endAng, false);
        ctx2d.closePath(); ctx2d.fill(); ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.strokeStyle = isEntry ? '#3b2e26' : '#475569';
        ctx2d.lineWidth = isEntry ? 6 : 3;
        ctx2d.lineCap = 'round';
        const leafAng = isEntry ? (d.startAng + (d.endAng - d.startAng) * 0.55) : d.startAng;
        ctx2d.beginPath(); ctx2d.moveTo(d.hingeX, d.hingeZ);
        ctx2d.lineTo(d.hingeX + Math.cos(leafAng) * d.radius, d.hingeZ + Math.sin(leafAng) * d.radius);
        ctx2d.stroke();
        if (isEntry) {
          const ax = d.x + d.w / 2;
          const az = d.z + d.d / 2;
          ctx2d.strokeStyle = '#256f6c';
          ctx2d.fillStyle = '#256f6c';
          ctx2d.lineWidth = 3;
          ctx2d.beginPath();
          ctx2d.moveTo(ax - 12, az);
          ctx2d.lineTo(ax + 10, az);
          ctx2d.moveTo(ax + 3, az - 7);
          ctx2d.lineTo(ax + 11, az);
          ctx2d.lineTo(ax + 3, az + 7);
          ctx2d.stroke();
          ctx2d.font = '800 10px Montserrat, sans-serif';
          ctx2d.textAlign = 'center';
          ctx2d.textBaseline = 'middle';
          ctx2d.save();
          ctx2d.translate(d.x - 14, az);
          ctx2d.rotate(-Math.PI / 2);
          ctx2d.fillStyle = '#256f6c';
          ctx2d.fillText('INGRESSO', 0, 0);
          ctx2d.restore();
        }
        ctx2d.restore();
      } else if (d.type === 'sliding' && d.slideRail) {
        ctx2d.save();
        if (d.clearRect) {
          ctx2d.fillStyle = 'rgba(37, 111, 108, 0.08)';
          ctx2d.fillRect(d.clearRect.x, d.clearRect.z, d.clearRect.w, d.clearRect.d);
        }
        ctx2d.strokeStyle = '#256f6c'; ctx2d.lineWidth = 2; ctx2d.setLineDash([6, 4]);
        ctx2d.strokeRect(d.slideRail.x, d.slideRail.z, d.slideRail.w, d.slideRail.d);
        const leaf = d.slideLeaf || { x: d.slideRail.x + d.slideRail.w * 0.45, z: d.slideRail.z - 1, w: d.w, d: 5 };
        ctx2d.setLineDash([]); ctx2d.fillStyle = '#ffffff'; ctx2d.strokeStyle = '#475569';
        ctx2d.fillRect(leaf.x, leaf.z, leaf.w, leaf.d); ctx2d.strokeRect(leaf.x, leaf.z, leaf.w, leaf.d);
        ctx2d.restore();
      }
    }

    for (const win of WINDOWS) {
      ctx2d.save();
      ctx2d.fillStyle = '#e3f1f8'; ctx2d.strokeStyle = '#4f86a8'; ctx2d.lineWidth = 1.5;
      ctx2d.fillRect(win.x, win.z, win.w, win.d); ctx2d.strokeRect(win.x, win.z, win.w, win.d);
      ctx2d.beginPath();
      if (win.orient === 'h') {
        ctx2d.moveTo(win.x, win.z + win.d / 2); ctx2d.lineTo(win.x + win.w, win.z + win.d / 2);
      } else {
        ctx2d.moveTo(win.x + win.w / 2, win.z); ctx2d.lineTo(win.x + win.w / 2, win.z + win.d);
      }
      ctx2d.stroke();
      if (win.radW && win.radD) {
        ctx2d.fillStyle = '#e5e7eb'; ctx2d.strokeStyle = '#9ca3af';
        ctx2d.fillRect(win.radX, win.radZ, win.radW, win.radD); ctx2d.strokeRect(win.radX, win.radZ, win.radW, win.radD);
      }
      ctx2d.restore();
    }

    const accent2DMap = mats.accentColors2D || {};
    ctx2d.save();
    for (const w of WALL_SEGMENTS) {
      ctx2d.fillStyle = '#383e47';
      ctx2d.fillRect(w.x, w.z, w.w, w.d);
      if (w.accent && accent2DMap[w.accent]) {
        ctx2d.fillStyle = accent2DMap[w.accent];
        ctx2d.fillRect(w.x, w.z, w.accent2DWidth || w.w, 6);
      }
    }
    ctx2d.restore();

    const layerOrder = { rug: 0, floor: 1, top: 2, wall: 3 };
    const visibleItems = state.items.filter(i => !i.hidden).sort((a, b) => ((layerOrder[a.layer] || 1) - (layerOrder[b.layer] || 1)) || ((a.elev || 0) - (b.elev || 0)));
    const collidedIds = new Set();
    for (const c of issues.collisions) { collidedIds.add(c.a); collidedIds.add(c.b); }
    const warnIds = new Set(issues.doorWarnings.map(w => w.id));
    for (const it of visibleItems) {
      const centerCovered = it.layer === 'floor' && visibleItems.some(o =>
        o.id !== it.id &&
        (o.layer === 'top' || o.layer === 'wall') &&
        (o.elev || 0) >= (it.elev || 0) &&
        rectOverlap(getItemAABB(o), { minX: it.cx - 18, maxX: it.cx + 18, minZ: it.cz - 10, maxZ: it.cz + 10 }, 0)
      );
      drawItem2D(it, it.id === state.selectedId, it.id === hoverItemId, collidedIds.has(it.id), warnIds.has(it.id), centerCovered);
    }

    if (state.showDims && Array.isArray(ARCH.archDims2D)) {
      ctx2d.save();
      ctx2d.strokeStyle = '#94a3b8'; ctx2d.lineWidth = 1.2 / cam2d.scale;
      ctx2d.font = `600 ${Math.round(11 / cam2d.scale)}px Montserrat, sans-serif`;
      ctx2d.textAlign = 'center'; ctx2d.textBaseline = 'middle';
      for (const ad of ARCH.archDims2D) {
        ctx2d.beginPath(); ctx2d.moveTo(ad.x1, ad.z1); ctx2d.lineTo(ad.x2, ad.z2); ctx2d.stroke();
        const mx = (ad.x1 + ad.x2) / 2, mz = (ad.z1 + ad.z2) / 2;
        const tw = ctx2d.measureText(ad.txt).width + 8 / cam2d.scale;
        ctx2d.fillStyle = '#f3f1ec';
        ctx2d.fillRect(mx - tw / 2, mz - 8 / cam2d.scale, tw, 16 / cam2d.scale);
        ctx2d.fillStyle = '#475569';
        ctx2d.fillText(ad.txt, mx, mz);
      }
      ctx2d.restore();
    }

    if (state.showDims && state.selectedId) {
      const sel = state.items.find(i => i.id === state.selectedId);
      if (sel && !sel.hidden) {
        const clearances = computeClearances(sel);
        for (const r of clearances) {
          if (r.dist < 8) continue;
          const col = r.dist < 45 ? '#dc2626' : (r.dist < 65 ? '#d97706' : '#16a34a');
          ctx2d.save();
          ctx2d.strokeStyle = col; ctx2d.lineWidth = 1.6 / cam2d.scale;
          ctx2d.setLineDash([4 / cam2d.scale, 3 / cam2d.scale]);
          ctx2d.beginPath(); ctx2d.moveTo(r.x1, r.z1); ctx2d.lineTo(r.x2, r.z2); ctx2d.stroke();
          ctx2d.setLineDash([]);
          const mx = (r.x1 + r.x2) / 2, mz = (r.z1 + r.z2) / 2;
          const label = `${r.dist} cm`;
          ctx2d.font = `700 ${Math.round(11 / cam2d.scale)}px Montserrat, sans-serif`;
          const tw = ctx2d.measureText(label).width + 8 / cam2d.scale;
          const th = 16 / cam2d.scale;
          ctx2d.fillStyle = '#ffffff'; ctx2d.fillRect(mx - tw / 2, mz - th / 2, tw, th);
          ctx2d.strokeStyle = col; ctx2d.lineWidth = 1 / cam2d.scale; ctx2d.strokeRect(mx - tw / 2, mz - th / 2, tw, th);
          ctx2d.fillStyle = col; ctx2d.textAlign = 'center'; ctx2d.textBaseline = 'middle';
          ctx2d.fillText(label, mx, mz);
          ctx2d.restore();
        }
      }
    }

    // Live POV / Drone camera cone indicator on 2D floorplan
    if (threeReady && (cam3d.viewMode === 'pov' || cam3d.viewMode === 'drone')) {
      const p = cam3d.viewMode === 'pov' ? cam3d.povPos : cam3d.dronePos;
      const yaw = cam3d.viewMode === 'pov' ? cam3d.povYaw : cam3d.droneYaw;
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      const ang = Math.atan2(fz, fx);
      ctx2d.save();
      ctx2d.translate(p.x, p.z);
      ctx2d.fillStyle = 'rgba(37, 111, 108, 0.25)';
      ctx2d.beginPath(); ctx2d.moveTo(0, 0);
      ctx2d.arc(0, 0, 95, ang - 0.45, ang + 0.45);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#1f242b'; ctx2d.strokeStyle = '#256f6c'; ctx2d.lineWidth = 3;
      ctx2d.beginPath(); ctx2d.arc(0, 0, 10, 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
      ctx2d.restore();
    }

    if (state.measurePts) {
      const { x1, z1, x2, z2 } = state.measurePts;
      const dist = Math.round(Math.hypot(x2 - x1, z2 - z1));
      ctx2d.save();
      ctx2d.strokeStyle = '#256f6c'; ctx2d.lineWidth = 2.5 / cam2d.scale;
      ctx2d.beginPath(); ctx2d.moveTo(x1, z1); ctx2d.lineTo(x2, z2); ctx2d.stroke();
      for (const [px, pz] of [[x1, z1], [x2, z2]]) {
        ctx2d.fillStyle = '#256f6c'; ctx2d.beginPath(); ctx2d.arc(px, pz, 4 / cam2d.scale, 0, Math.PI * 2); ctx2d.fill();
      }
      const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
      ctx2d.font = `700 ${Math.round(12 / cam2d.scale)}px Montserrat, sans-serif`;
      const txt = `${dist} cm`;
      const tw = ctx2d.measureText(txt).width + 12 / cam2d.scale;
      const th = 20 / cam2d.scale;
      ctx2d.fillStyle = '#1f242b'; ctx2d.fillRect(mx - tw / 2, mz - th / 2 - 10 / cam2d.scale, tw, th);
      ctx2d.fillStyle = '#ffffff'; ctx2d.textAlign = 'center'; ctx2d.textBaseline = 'middle';
      ctx2d.fillText(txt, mx, mz - 10 / cam2d.scale);
      ctx2d.restore();
    }

    ctx2d.restore();

    // Crisp screen-space tooltip for hovered or dragged item (zero overlap at normal zoom)
    const tipId = (drag2d && drag2d.mode === 'item' && drag2d.id)
      ? drag2d.id
      : ((touch2d && touch2d.mode === 'item' && touch2d.id) ? touch2d.id : hoverItemId);
    const tipItem = tipId ? state.items.find(i => i.id === tipId && !i.hidden) : null;
    if (tipItem) {
      const tipText = `${tipItem.name} · ${tipItem.w}×${tipItem.d} cm`;
      ctx2d.save();
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.font = '700 11px Montserrat, sans-serif';
      const tw = ctx2d.measureText(tipText).width;
      const pw = Math.min(rect.width - 16, tw + 16);
      const ph = 24;
      const sx = rect.width / 2 + (tipItem.cx - cam2d.cx) * cam2d.scale;
      const sy = rect.height / 2 + (tipItem.cz - cam2d.cz) * cam2d.scale;
      const aabb = getItemAABB(tipItem);
      const topY = rect.height / 2 + (aabb.minZ - cam2d.cz) * cam2d.scale;
      const px = Math.max(8, Math.min(rect.width - pw - 8, sx - pw / 2));
      const py = Math.max(8, Math.min(rect.height - ph - 54, topY - ph - 8));
      ctx2d.fillStyle = 'rgba(31, 36, 43, 0.92)';
      ctx2d.beginPath();
      if (ctx2d.roundRect) ctx2d.roundRect(px, py, pw, ph, 7);
      else ctx2d.rect(px, py, pw, ph);
      ctx2d.fill();
      ctx2d.fillStyle = '#ffffff';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(fitLabelText(ctx2d, tipText, pw - 12), px + pw / 2, py + ph / 2 + 0.5);
      ctx2d.restore();
    }
  }

  function drawItem2D(it, isSel, isHover, isColl, isWarn, centerCovered = false) {
    ctx2d.save();
    ctx2d.translate(it.cx, it.cz);
    ctx2d.rotate((it.rotDeg || 0) * Math.PI / 180);
    const hw = it.w / 2, hd = it.d / 2;
    if (it.layer === 'rug') {
      ctx2d.fillStyle = it.color + 'aa'; ctx2d.strokeStyle = '#9ca3af'; ctx2d.lineWidth = 1.2;
      ctx2d.setLineDash([4, 3]); ctx2d.fillRect(-hw, -hd, it.w, it.d); ctx2d.strokeRect(-hw, -hd, it.w, it.d);
      ctx2d.setLineDash([]);
    } else {
      ctx2d.fillStyle = it.color || '#e5e7eb';
      ctx2d.strokeStyle = isColl ? '#dc2626' : (isSel ? '#256f6c' : (isWarn ? '#d97706' : '#4b5563'));
      ctx2d.lineWidth = (isSel || isColl) ? 2.5 : 1.3;
      if (it.layer === 'wall') ctx2d.globalAlpha = 0.85;
      ctx2d.fillRect(-hw, -hd, it.w, it.d); ctx2d.strokeRect(-hw, -hd, it.w, it.d);

      ctx2d.strokeStyle = 'rgba(0,0,0,0.28)'; ctx2d.lineWidth = 1;
      if (it.type === 'sofa' || it.type === 'armchair') {
        ctx2d.fillStyle = 'rgba(0,0,0,0.12)';
        ctx2d.fillRect(-hw, -hd, it.w, Math.min(20, it.d * 0.25));
        const arms = Math.min(18, it.w * 0.14);
        ctx2d.fillRect(-hw, -hd, arms, it.d); ctx2d.fillRect(hw - arms, -hd, arms, it.d);
      } else if (it.type === 'double_bed' || it.type === 'single_bed') {
        ctx2d.fillStyle = '#ffffff';
        if (it.type === 'double_bed') {
          ctx2d.fillRect(-hw + 12, -hd + 8, hw - 18, 36); ctx2d.fillRect(6, -hd + 8, hw - 18, 36);
          ctx2d.fillStyle = 'rgba(105, 30, 48, 0.16)'; ctx2d.fillRect(-hw + 3, -hd + 54, it.w - 6, it.d - 58);
        } else {
          ctx2d.fillRect(-hw + 12, -hd + 8, it.w - 24, 32);
          ctx2d.fillStyle = 'rgba(30, 78, 121, 0.55)'; ctx2d.fillRect(-hw + 3, -hd + 46, it.w - 6, it.d - 50);
        }
      } else if (it.type === 'kitchen') {
        ctx2d.strokeRect(-hw + 14, -hd + 8, 62, 42); ctx2d.strokeRect(-hw + 18, -hd + 12, 34, 34);
        ctx2d.strokeRect(5, -hd + 7, 50, 44);
        for (const [bx, bz] of [[18, -9], [42, -9], [18, 9], [42, 9]]) {
          ctx2d.beginPath(); ctx2d.arc(bx, bz, 6, 0, Math.PI * 2); ctx2d.stroke();
        }
      } else if (it.type === 'boiler') {
        ctx2d.fillStyle = '#3b82b6'; ctx2d.fillRect(-hw + 2, hd - 8, it.w - 4, 6);
      } else if (it.type === 'dining_table') {
        ctx2d.strokeStyle = 'rgba(0,0,0,0.16)';
        ctx2d.strokeRect(-hw + 4, -hd + 4, it.w - 8, it.d - 8);
      } else if (it.type === 'dining_chair') {
        ctx2d.fillStyle = '#e2e8f0';
        ctx2d.fillRect(-hw + 2, -hd + 1, it.w - 4, 6);
        ctx2d.strokeRect(-hw + 2, -hd + 1, it.w - 4, 6);
      } else if (it.type === 'office_chair') {
        ctx2d.fillStyle = '#334155';
        ctx2d.beginPath(); ctx2d.arc(0, 2, Math.min(hw, hd) - 4, 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
        ctx2d.fillStyle = '#1f2937';
        ctx2d.fillRect(-hw + 6, -hd + 2, it.w - 12, 7);
      } else if (it.type === 'desk_basic' || it.type === 'desk_gaming' || it.type === 'desk_double') {
        ctx2d.strokeStyle = 'rgba(0,0,0,0.16)';
        ctx2d.strokeRect(-hw + 4, -hd + 4, it.w - 8, it.d - 8);
      } else if (it.type === 'desk_setup_single') {
        ctx2d.fillStyle = '#0f172a';
        ctx2d.fillRect(-hw + 6, -hd + 5, it.w - 12, 5);
        ctx2d.fillStyle = '#334155';
        ctx2d.fillRect(-20, hd - 16, 40, 12);
      } else if (it.type === 'desk_setup_gaming') {
        ctx2d.fillStyle = '#0f172a';
        ctx2d.fillRect(-hw + 6, -hd + 4, it.w * 0.56, 5);
        ctx2d.fillRect(hw * 0.22, -hd + 6, it.w * 0.30, 5);
        ctx2d.fillStyle = '#334155';
        ctx2d.fillRect(-hw * 0.35, hd - 16, 36, 12);
      } else if (it.type === 'laptop') {
        ctx2d.fillStyle = '#334155';
        ctx2d.fillRect(-hw + 3, -hd + 3, it.w - 6, 4);
      } else if (it.type === 'pc_tower') {
        ctx2d.fillStyle = '#38bdf8';
        ctx2d.fillRect(-hw + 3, hd - 5, it.w - 6, 3);
      } else if (it.type === 'table_lamp') {
        ctx2d.fillStyle = it.color || '#facc15';
        ctx2d.beginPath(); ctx2d.arc(0, 0, Math.min(hw, hd) - 1, 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
      } else if (it.type === 'desk_lamp') {
        ctx2d.fillStyle = '#e5e7eb';
        ctx2d.beginPath(); ctx2d.arc(0, -hd + 8, Math.min(hw - 1, 7.5), 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
        ctx2d.strokeStyle = '#9ca3af'; ctx2d.lineWidth = 2;
        ctx2d.beginPath(); ctx2d.moveTo(0, -hd + 8); ctx2d.lineTo(0, hd - 9); ctx2d.stroke();
        ctx2d.fillStyle = it.color || '#f3f4f6';
        ctx2d.beginPath(); ctx2d.arc(0, hd - 8, 7, 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
      } else if (it.type === 'wardrobe_6') {
        ctx2d.fillStyle = '#cbd5e1'; ctx2d.fillRect(-it.w/6, hd - 3, it.w/3, 3);
      } else if (it.type === 'vanity') {
        ctx2d.fillStyle = '#ffffff';
        ctx2d.beginPath(); ctx2d.ellipse(0, 2, Math.min(24, hw * 0.68), Math.min(13, hd * 0.58), 0, 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
        ctx2d.fillStyle = '#94a3b8'; ctx2d.fillRect(-3, -hd + 3, 6, 8);
      } else if (it.type === 'wc' || it.type === 'sanitary') {
        ctx2d.fillStyle = it.type === 'wc' ? '#d4a36a' : '#f1f5f9';
        ctx2d.beginPath(); ctx2d.ellipse(0, 2, hw - 4, hd - 5, 0, 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
      } else if (it.type === 'shower') {
        ctx2d.beginPath(); ctx2d.moveTo(-hw + 3, -hd + 3); ctx2d.lineTo(hw - 3, hd - 3);
        ctx2d.moveTo(hw - 3, -hd + 3); ctx2d.lineTo(-hw + 3, hd - 3); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(0, 0, 5, 0, Math.PI * 2); ctx2d.stroke();
      } else if (it.type === 'washer') {
        ctx2d.fillStyle = '#64748b'; ctx2d.fillRect(-16, hd - 2, 32, 5);
      } else if (it.type === 'tv_stand') {
        ctx2d.beginPath(); ctx2d.moveTo(-it.w/6, -hd); ctx2d.lineTo(-it.w/6, hd);
        ctx2d.moveTo(it.w/6, -hd); ctx2d.lineTo(it.w/6, hd); ctx2d.stroke();
      } else if (it.type === 'plant') {
        ctx2d.fillStyle = '#d8d1c5';
        ctx2d.beginPath(); ctx2d.arc(0, 0, Math.min(hw, hd) * 0.55, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#3b6e44';
        for (let a = 0; a < 7; a++) {
          const ang = (a * Math.PI * 2) / 7;
          ctx2d.beginPath(); ctx2d.ellipse(Math.cos(ang) * 9, Math.sin(ang) * 9, 10, 5.5, ang, 0, Math.PI * 2); ctx2d.fill();
        }
      } else if (it.type === 'plant_ivy') {
        ctx2d.fillStyle = '#d8d1c5';
        ctx2d.beginPath(); ctx2d.arc(0, 0, Math.min(hw, hd) * 0.6, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#3e7246';
        for (let a = 0; a < 6; a++) {
          const ang = (a * Math.PI) / 3;
          ctx2d.beginPath(); ctx2d.arc(Math.cos(ang) * 6, Math.sin(ang) * 6, 4.5, 0, Math.PI * 2); ctx2d.fill();
        }
      } else if (it.type === 'plant_cactus') {
        ctx2d.fillStyle = '#c87d55';
        ctx2d.beginPath(); ctx2d.arc(0, 0, Math.min(hw, hd) * 0.65, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#4b7a4f';
        ctx2d.beginPath(); ctx2d.arc(0, 0, Math.min(hw, hd) * 0.35, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.beginPath(); ctx2d.arc(-Math.min(hw, hd) * 0.42, 0, Math.min(hw, hd) * 0.18, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.beginPath(); ctx2d.arc(Math.min(hw, hd) * 0.42, 0, Math.min(hw, hd) * 0.18, 0, Math.PI * 2); ctx2d.fill();
      }

      ctx2d.fillStyle = isSel ? '#256f6c' : 'rgba(37, 111, 108, 0.55)';
      ctx2d.beginPath(); ctx2d.moveTo(-6, hd - 1); ctx2d.lineTo(6, hd - 1); ctx2d.lineTo(0, hd + 6); ctx2d.closePath(); ctx2d.fill();
    }

    if (isSel || isHover) {
      ctx2d.strokeStyle = isSel ? '#256f6c' : '#64748b'; ctx2d.lineWidth = 2;
      ctx2d.strokeRect(-hw - 3, -hd - 3, it.w + 6, it.d + 6);
    }

    const showItemLabel = (
      !centerCovered &&
      it.layer !== 'rug' &&
      it.layer !== 'top' &&
      it.layer !== 'wall' &&
      ((Math.max(it.w, it.d) >= 58 && Math.min(it.w, it.d) >= 30) || cam2d.scale >= 1.55)
    );
    if (showItemLabel) {
      const rotateAlongDepth = it.d > it.w * 1.15;
      const availLen = (rotateAlongDepth ? it.d : it.w) - 10;
      const shortSide = rotateAlongDepth ? it.w : it.d;
      const fontSize = Math.round(Math.min(11, Math.max(7.5, shortSide * 0.28)) * 10) / 10;
      if (availLen >= 22 && shortSide >= 18) {
        let angDeg = (it.rotDeg || 0) + (rotateAlongDepth ? 90 : 0);
        angDeg = ((angDeg % 360) + 360) % 360;
        if (angDeg > 90 && angDeg <= 270) angDeg -= 180;
        ctx2d.rotate((angDeg - (it.rotDeg || 0)) * Math.PI / 180);
        ctx2d.font = `600 ${fontSize}px Montserrat, sans-serif`;
        const fitted = fitLabelText(ctx2d, it.name, availLen);
        if (fitted && fitted.replace('…', '').length >= 3) {
          ctx2d.fillStyle = hexLuminance(it.color) < 0.48 ? '#ffffff' : '#1f242b';
          ctx2d.textAlign = 'center';
          ctx2d.textBaseline = 'middle';
          ctx2d.fillText(fitted, 0, 0);
        }
      }
    }
    ctx2d.restore();
  }

  // Mouse Events (2D)
  canvas2d.addEventListener('contextmenu', e => e.preventDefault());
  canvas2d.addEventListener('mousedown', e => {
    const rect = canvas2d.getBoundingClientRect();
    const w = screenToWorld2D(e.clientX - rect.left, e.clientY - rect.top);
    if (state.measureMode && e.button === 0) {
      if (state.measureStep === 0) {
        state.measurePts = { x1: Math.round(w.x), z1: Math.round(w.z), x2: Math.round(w.x), z2: Math.round(w.z) };
        state.measureStep = 1;
        drag2d = { mode: 'measure', startClientX: e.clientX, startClientY: e.clientY };
      } else {
        let tx = Math.round(w.x), tz = Math.round(w.z);
        if (e.shiftKey) {
          if (Math.abs(tx - state.measurePts.x1) > Math.abs(tz - state.measurePts.z1)) tz = state.measurePts.z1;
          else tx = state.measurePts.x1;
        }
        state.measurePts.x2 = tx; state.measurePts.z2 = tz; state.measureStep = 0; drag2d = null;
        const dist = Math.round(Math.hypot(tx - state.measurePts.x1, tz - state.measurePts.z1));
        document.getElementById('statusCoords').textContent = `📏 Misura: ${dist} cm`;
      }
      draw2D(); return;
    }

    if (e.button === 1 || e.button === 2 || e.shiftKey) {
      drag2d = { mode: 'pan', startX: e.clientX, startY: e.clientY, origCx: cam2d.cx, origCz: cam2d.cz };
      return;
    }

    const hit = hitTest2D(w.x, w.z);
    if (hit) {
      selectItem(hit.id, state.itemCardOpen);
      if (!hit.fixed) {
        drag2d = { mode: 'item', id: hit.id, offsetX: w.x - hit.cx, offsetZ: w.z - hit.cz, moved: false };
      }
    } else {
      selectItem(null, false);
      drag2d = { mode: 'pan', startX: e.clientX, startY: e.clientY, origCx: cam2d.cx, origCz: cam2d.cz };
    }
  });

  window.addEventListener('mousemove', e => {
    const rect = canvas2d.getBoundingClientRect();
    if (e.target === canvas2d) {
      const w = screenToWorld2D(e.clientX - rect.left, e.clientY - rect.top);
      if (state.measureMode && state.measureStep === 1 && state.measurePts) {
        let tx = Math.round(w.x), tz = Math.round(w.z);
        if (e.shiftKey) {
          if (Math.abs(tx - state.measurePts.x1) > Math.abs(tz - state.measurePts.z1)) tz = state.measurePts.z1;
          else tx = state.measurePts.x1;
        }
        state.measurePts.x2 = tx; state.measurePts.z2 = tz;
        document.getElementById('statusCoords').textContent = `📏 Misura: ${Math.round(Math.hypot(tx - state.measurePts.x1, tz - state.measurePts.z1))} cm`;
        draw2D();
      } else {
        document.getElementById('statusCoords').textContent = `X: ${Math.round(w.x)} · Z: ${Math.round(w.z)} cm`;
      }
      if (!drag2d) {
        const h = hitTest2D(w.x, w.z);
        const hid = h ? h.id : null;
        if (hid !== hoverItemId) { hoverItemId = hid; draw2D(); }
        canvas2d.style.cursor = state.measureMode ? 'crosshair' : (h ? (h.fixed ? 'pointer' : 'grab') : 'default');
      }
    }
    if (!drag2d) return;
    if (drag2d.mode === 'pan') {
      cam2d.cx = drag2d.origCx - (e.clientX - drag2d.startX) / cam2d.scale;
      cam2d.cz = drag2d.origCz - (e.clientY - drag2d.startY) / cam2d.scale;
      draw2D();
    } else if (drag2d.mode === 'measure') {
      const w = screenToWorld2D(e.clientX - rect.left, e.clientY - rect.top);
      let tx = Math.round(w.x), tz = Math.round(w.z);
      if (e.shiftKey) {
        if (Math.abs(tx - state.measurePts.x1) > Math.abs(tz - state.measurePts.z1)) tz = state.measurePts.z1;
        else tx = state.measurePts.x1;
      }
      state.measurePts.x2 = tx; state.measurePts.z2 = tz;
      document.getElementById('statusCoords').textContent = `📏 Misura: ${Math.round(Math.hypot(tx - state.measurePts.x1, tz - state.measurePts.z1))} cm`;
      draw2D();
    } else if (drag2d.mode === 'item') {
      const it = state.items.find(i => i.id === drag2d.id);
      if (!it) return;
      if (!drag2d.moved) { pushUndo(); drag2d.moved = true; }
      const w = screenToWorld2D(e.clientX - rect.left, e.clientY - rect.top);
      const snapped = snapItemPosition(it, w.x - drag2d.offsetX, w.z - drag2d.offsetZ);
      it.cx = snapped.cx; it.cz = snapped.cz;
      it.room = detectRoom(it.cx, it.cz).id;
      analyzeLayout(); updateStatusBar(); draw2D(); updateSingleItem3D(it); updateItemCardCoords(it);
    }
  });

  window.addEventListener('mouseup', e => {
    if (drag2d && drag2d.mode === 'measure') {
      if (Math.hypot(e.clientX - drag2d.startClientX, e.clientY - drag2d.startClientY) > 8) state.measureStep = 0;
    }
    if (drag2d && drag2d.mode === 'item' && drag2d.moved) {
      saveStorage(); renderDock(); renderItemCard(); syncDynamicLights3D();
    }
    drag2d = null;
  });

  canvas2d.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = canvas2d.getBoundingClientRect();
    const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    const before = screenToWorld2D(sx, sy);
    cam2d.scale = Math.max(0.22, Math.min(2.6, cam2d.scale * (e.deltaY < 0 ? 1.12 : 0.89)));
    const after = screenToWorld2D(sx, sy);
    cam2d.cx += before.x - after.x; cam2d.cz += before.z - after.z;
    draw2D();
  }, { passive: false });

  // Touch Events (2D Floorplan: Item Drag + Pinch-to-Zoom + Pan + Measure)
  const touch2d = {
    mode: null, // 'item' | 'pan' | 'measure' | 'pinch'
    id: null,
    offsetX: 0, offsetZ: 0, moved: false,
    startX: 0, startY: 0, origCx: 0, origCz: 0,
    pinchDist: 0, pinchMidX: 0, pinchMidY: 0
  };

  canvas2d.addEventListener('touchstart', e => {
    touchUsed = true;
    e.preventDefault();
    const rect = canvas2d.getBoundingClientRect();

    if (e.touches.length >= 2) {
      if (touch2d.mode === 'item' && touch2d.moved) {
        saveStorage(); renderDock(); renderItemCard(); syncDynamicLights3D();
      }
      const t0 = e.touches[0], t1 = e.touches[1];
      touch2d.mode = 'pinch';
      touch2d.id = null;
      touch2d.pinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      touch2d.pinchMidX = (t0.clientX + t1.clientX) / 2 - rect.left;
      touch2d.pinchMidY = (t0.clientY + t1.clientY) / 2 - rect.top;
      return;
    }

    if (e.touches.length === 1) {
      const t = e.touches[0];
      const sx = t.clientX - rect.left, sy = t.clientY - rect.top;
      const w = screenToWorld2D(sx, sy);

      if (state.measureMode) {
        if (state.measureStep === 0) {
          state.measurePts = { x1: Math.round(w.x), z1: Math.round(w.z), x2: Math.round(w.x), z2: Math.round(w.z) };
          state.measureStep = 1;
          touch2d.mode = 'measure';
          touch2d.startX = t.clientX; touch2d.startY = t.clientY;
        } else {
          state.measurePts.x2 = Math.round(w.x); state.measurePts.z2 = Math.round(w.z);
          state.measureStep = 0; touch2d.mode = null;
          const dist = Math.round(Math.hypot(state.measurePts.x2 - state.measurePts.x1, state.measurePts.z2 - state.measurePts.z1));
          document.getElementById('statusCoords').textContent = `📏 Misura: ${dist} cm`;
        }
        draw2D();
        return;
      }

      const touchPad = Math.max(8, 12 / cam2d.scale);
      const hit = hitTest2D(w.x, w.z, 0) || hitTest2D(w.x, w.z, touchPad);
      if (hit) {
        selectItem(hit.id, false);
        if (!hit.fixed) {
          touch2d.mode = 'item';
          touch2d.id = hit.id;
          touch2d.offsetX = w.x - hit.cx;
          touch2d.offsetZ = w.z - hit.cz;
          touch2d.moved = false;
        } else {
          touch2d.mode = null;
        }
      } else {
        selectItem(null, false);
        touch2d.mode = 'pan';
        touch2d.startX = t.clientX; touch2d.startY = t.clientY;
        touch2d.origCx = cam2d.cx; touch2d.origCz = cam2d.cz;
      }
    }
  }, { passive: false });

  canvas2d.addEventListener('touchmove', e => {
    e.preventDefault();
    const rect = canvas2d.getBoundingClientRect();

    if (e.touches.length >= 2) {
      const t0 = e.touches[0], t1 = e.touches[1];
      const d1 = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      const m1x = (t0.clientX + t1.clientX) / 2 - rect.left;
      const m1y = (t0.clientY + t1.clientY) / 2 - rect.top;
      if (touch2d.mode !== 'pinch') {
        touch2d.mode = 'pinch';
        touch2d.pinchDist = d1; touch2d.pinchMidX = m1x; touch2d.pinchMidY = m1y;
        return;
      }
      if (touch2d.pinchDist > 8 && d1 > 8) {
        const wx = (touch2d.pinchMidX - rect.width / 2) / cam2d.scale + cam2d.cx;
        const wz = (touch2d.pinchMidY - rect.height / 2) / cam2d.scale + cam2d.cz;
        cam2d.scale = Math.max(0.22, Math.min(2.6, cam2d.scale * (d1 / touch2d.pinchDist)));
        cam2d.cx = wx - (m1x - rect.width / 2) / cam2d.scale;
        cam2d.cz = wz - (m1y - rect.height / 2) / cam2d.scale;
        touch2d.pinchDist = d1; touch2d.pinchMidX = m1x; touch2d.pinchMidY = m1y;
        draw2D();
      }
      return;
    }

    if (e.touches.length === 1) {
      const t = e.touches[0];
      if (touch2d.mode === 'pan') {
        cam2d.cx = touch2d.origCx - (t.clientX - touch2d.startX) / cam2d.scale;
        cam2d.cz = touch2d.origCz - (t.clientY - touch2d.startY) / cam2d.scale;
        draw2D();
      } else if (touch2d.mode === 'measure' && state.measurePts) {
        const w = screenToWorld2D(t.clientX - rect.left, t.clientY - rect.top);
        state.measurePts.x2 = Math.round(w.x); state.measurePts.z2 = Math.round(w.z);
        const dist = Math.round(Math.hypot(state.measurePts.x2 - state.measurePts.x1, state.measurePts.z2 - state.measurePts.z1));
        document.getElementById('statusCoords').textContent = `📏 Misura: ${dist} cm`;
        draw2D();
      } else if (touch2d.mode === 'item') {
        const it = state.items.find(i => i.id === touch2d.id);
        if (!it) return;
        if (!touch2d.moved) { pushUndo(); touch2d.moved = true; }
        const w = screenToWorld2D(t.clientX - rect.left, t.clientY - rect.top);
        const snapped = snapItemPosition(it, w.x - touch2d.offsetX, w.z - touch2d.offsetZ);
        it.cx = snapped.cx; it.cz = snapped.cz;
        it.room = detectRoom(it.cx, it.cz).id;
        document.getElementById('statusCoords').textContent = `${it.name}: X ${Math.round(it.cx)} · Z ${Math.round(it.cz)} cm`;
        analyzeLayout(); updateStatusBar(); draw2D(); updateSingleItem3D(it); updateItemCardCoords(it);
      }
    }
  }, { passive: false });

  function handle2DTouchEnd(e) {
    if (e.touches.length === 1 && touch2d.mode === 'pinch') {
      const t = e.touches[0];
      touch2d.mode = 'pan';
      touch2d.startX = t.clientX; touch2d.startY = t.clientY;
      touch2d.origCx = cam2d.cx; touch2d.origCz = cam2d.cz;
      return;
    }
    if (e.touches.length === 0) {
      if (touch2d.mode === 'measure' && e.changedTouches.length) {
        const t = e.changedTouches[0];
        if (Math.hypot(t.clientX - touch2d.startX, t.clientY - touch2d.startY) > 10) state.measureStep = 0;
      }
      if (touch2d.mode === 'item' && touch2d.moved) {
        saveStorage(); renderDock(); renderItemCard(); syncDynamicLights3D();
      }
      touch2d.mode = null; touch2d.id = null; touch2d.moved = false;
    }
  }
  canvas2d.addEventListener('touchend', handle2DTouchEnd, { passive: false });
  canvas2d.addEventListener('touchcancel', handle2DTouchEnd, { passive: false });

  // =========================================================================
  // 5. THREE.JS 3D ENGINE (Linear accurate colors, fast FPS controls, touch)
  // =========================================================================
  let threeReady = false;
  let scene3d, camera3d, renderer3d;
  let floorGroup3d, wallGroup3d, ceilingGroup3d, furnitureGroup3d, lightsGroup3d, outlineBox3d;
  let itemMeshes3d = new Map();
  let wallPartsList = [];
  let woodTex3d, oakTex3d, tileTex3d, cementineTex3d, fabricTex3d, steelTex3d, contactShadowTex3d, studioEnvMap3d;
  let screenTexGaming3d;

  const SCENARIO_DEFAULTS = {
    giorno: { bgPlastico: '#eae8e3', bgPov: '#e4e7ea', hemiSky: '#ffffff', hemiGnd: '#cac6be', hemiInt: 0.72, sunColor: '#fffcf5', sunInt: 0.56, fillInt: 0.20, sunPos: [380, 680, 480], lampDefaultInt: 0.14 },
    calda:  { bgPlastico: '#e6e0d6', bgPov: '#dfd6c8', hemiSky: '#fff5e6', hemiGnd: '#bfb5a8', hemiInt: 0.54, sunColor: '#ffe6c7', sunInt: 0.46, fillInt: 0.14, sunPos: [-380, 420, 420], lampDefaultInt: 0.48 },
    sera:   { bgPlastico: '#252b34', bgPov: '#181e28', hemiSky: '#7d90ab', hemiGnd: '#262c36', hemiInt: 0.26, sunColor: '#9ab0cf', sunInt: 0.08, fillInt: 0.06, sunPos: [250, 620, 300], lampDefaultInt: 0.80 }
  };

  const lightingState = {
    scenario: 'giorno',
    roomFilter: 'all',
    fixtureFilter: 'all',
    overrides: { giorno: {}, calda: {}, sera: {} }
  };

  let sunLight3d, hemiLight3d, fillLight3d;
  let LIGHT_FIXTURES = [];

  const cam3d = {
    viewMode: initialViewMode,
    fov: initialViewMode === 'plastico' ? 42 : (initialViewMode === 'drone' ? 54 : 58),
    target: { x: 520, y: 60, z: 340 }, goalTarget: { x: 520, y: 60, z: 340 },
    theta: 0.65, goalTheta: 0.65, phi: 0.88, goalPhi: 0.88, radius: 1050, goalRadius: 1050,
    povPos: { x: 75, y: 158, z: 335 },
    povYaw: 0, povPitch: 0,
    povJumpY: 0, povVelY: 0, jumpCount: 0,
    teleporting: false,
    telePos: { x: 75, z: 335 }, teleYaw: 0, telePitch: 0,
    dronePos: { x: 240, y: 230, z: 340 },
    droneYaw: -0.9, dronePitch: -0.25,
    isDragging: false, btn: 0, sx: 0, sy: 0, movedPx: 0
  };

  const touchMove = { joyForward: 0, joyStrafe: 0, droneUp: 0, joyTouchId: null };
  const keysHeld = new Set();
  let hovered3DId = null;
  let highlightedMaterials = [];
  let lastFrameTime = performance.now();

  // Interactive doors: pivot/slide groups + open/close animation state (t: 0 = chiusa, 1 = aperta)
  let doorGroups3d = new Map();
  const doorAnim = new Map();

  function loadScriptSeq(urls, idx = 0) {
    return new Promise((resolve, reject) => {
      if (window.THREE) return resolve();
      if (idx >= urls.length) return reject(new Error('All Three.js CDNs failed'));
      const s = document.createElement('script');
      s.src = urls[idx];
      s.onload = () => window.THREE ? resolve() : loadScriptSeq(urls, idx + 1).then(resolve, reject);
      s.onerror = () => loadScriptSeq(urls, idx + 1).then(resolve, reject);
      document.head.appendChild(s);
    });
  }

  function createStudioEnvMap(renderer) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#ffffff'); grad.addColorStop(0.32, '#dce2e8');
    grad.addColorStop(0.49, '#6f7882'); grad.addColorStop(0.55, '#545c66');
    grad.addColorStop(0.76, '#b5bec8'); grad.addColorStop(1.0, '#8d959e');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 256);
    g.fillStyle = 'rgba(255,255,255,0.88)';
    g.fillRect(45, 36, 110, 75); g.fillRect(285, 32, 130, 82);
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.PMREMGenerator) {
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const env = pmrem.fromEquirectangular(tex).texture;
        tex.dispose(); pmrem.dispose();
        return env;
      } catch (e) { return tex; }
    }
    return tex;
  }

  function makeWoodTexture(maxAniso = 4) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
    const g = c.getContext('2d');
    g.fillStyle = '#959390'; g.fillRect(0, 0, 1024, 1024);
    const plankH = 128;
    const tones = ['#9f9c98', '#918f8c', '#a7a4a0', '#898784', '#979592', '#8e8c89'];
    for (let row = 0; row < 8; row++) {
      const y = row * plankH, offset = (row % 2) * 512;
      for (let col = 0; col < 2; col++) {
        const x = (offset + col * 512) % 1024;
        g.fillStyle = tones[(row * 3 + col * 5) % tones.length];
        g.fillRect(x, y, 512, plankH - 3);
        g.strokeStyle = 'rgba(48,50,54,0.18)'; g.lineWidth = 1.5;
        for (let k = 0; k < 7; k++) {
          const gy = y + 14 + k * 16;
          g.beginPath(); g.moveTo(x, gy);
          g.bezierCurveTo(x + 170, gy + ((k % 2) ? 4 : -4), x + 340, gy + ((k % 2) ? -4 : 4), x + 512, gy);
          g.stroke();
        }
        g.fillStyle = '#5d6064'; g.fillRect(x, y, 3, plankH);
      }
      g.fillStyle = '#5d6064'; g.fillRect(0, y + plankH - 3, 1024, 3);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, maxAniso);
    return t;
  }

  function makeOakTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#c49b6c'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(110,72,38,0.18)'; g.lineWidth = 1.4;
    for (let y = 6; y < 256; y += 10) {
      g.beginPath(); g.moveTo(0, y);
      g.bezierCurveTo(85, y + (y % 20 ? 3 : -3), 170, y + (y % 20 ? -3 : 3), 256, y);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }

  function makeTileTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#cbbba4'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#a2927c'; g.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2);
    return t;
  }

  function makeCementineTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#dcdad4'; g.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 64) {
      for (let y = 0; y < 256; y += 64) {
        g.strokeStyle = '#9aa1a8'; g.lineWidth = 2; g.strokeRect(x + 2, y + 2, 60, 60);
        g.fillStyle = ((x + y) / 64) % 2 === 0 ? '#6e7680' : '#8d969f';
        g.beginPath();
        g.moveTo(x + 32, y + 10); g.lineTo(x + 54, y + 32); g.lineTo(x + 32, y + 54); g.lineTo(x + 10, y + 32);
        g.closePath(); g.fill();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 1);
    return t;
  }

  function makeFabricTexture() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = 'rgba(0,0,0,0.04)';
    for (let y = 0; y < 128; y += 4) g.fillRect(0, y, 128, 1);
    for (let x = 0; x < 128; x += 4) g.fillRect(x, 0, 1, 128);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4);
    return t;
  }

  function makeBrushedSteelTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#bcc4cd'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      g.fillStyle = (y % 4 === 0) ? 'rgba(255,255,255,0.16)' : 'rgba(65,75,88,0.14)';
      g.fillRect(0, y, 256, 1);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }

  function makeContactShadowTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 12, 64, 64, 62);
    grad.addColorStop(0.0, 'rgba(18, 22, 20, 0.28)');
    grad.addColorStop(0.55, 'rgba(18, 22, 20, 0.10)');
    grad.addColorStop(1.0, 'rgba(18, 22, 20, 0.0)');
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function makeGamingScreenTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 144;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 256, 144);
    grad.addColorStop(0, '#0f172a'); grad.addColorStop(0.6, '#1e3a5f'); grad.addColorStop(1, '#1d4ed8');
    g.fillStyle = grad; g.fillRect(0, 0, 256, 144);
    g.fillStyle = 'rgba(255,255,255,0.10)';
    g.fillRect(16, 18, 130, 88); g.fillRect(156, 18, 84, 108);
    return new THREE.CanvasTexture(c);
  }

  function disposeObject3D(root) {
    if (!root) return;
    root.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m && !m.userData?.shared) m.dispose();
        }
      }
    });
  }

  function clearGroup(grp) {
    while (grp.children.length) {
      const ch = grp.children[0];
      grp.remove(ch);
      disposeObject3D(ch);
    }
  }

  function init3D() {
    const mount = document.getElementById('mount3d');
    scene3d = new THREE.Scene();
    scene3d.background = new THREE.Color('#e4e7ea');

    const w = mount.clientWidth || 800, h = mount.clientHeight || 600;
    camera3d = new THREE.PerspectiveCamera(cam3d.fov, w / h, 5, 5000);

    // Keep Three.js r145 linear color pipeline for true, non-oversaturated hex colors
    renderer3d = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer3d.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer3d.setSize(w, h);
    renderer3d.shadowMap.enabled = true;
    renderer3d.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.innerHTML = '';
    mount.appendChild(renderer3d.domElement);

    studioEnvMap3d = createStudioEnvMap(renderer3d);

    hemiLight3d = new THREE.HemisphereLight('#ffffff', '#cac6be', 0.72);
    scene3d.add(hemiLight3d);

    sunLight3d = new THREE.DirectionalLight('#fffcf5', 0.56);
    sunLight3d.position.set(380, 680, 480);
    sunLight3d.castShadow = true;
    sunLight3d.shadow.mapSize.set(2048, 2048);
    sunLight3d.shadow.bias = -0.0004;
    sunLight3d.shadow.normalBias = 0.6;
    sunLight3d.shadow.camera.left = -700; sunLight3d.shadow.camera.right = 700;
    sunLight3d.shadow.camera.top = 550; sunLight3d.shadow.camera.bottom = -550;
    sunLight3d.shadow.camera.near = 100; sunLight3d.shadow.camera.far = 2000;
    sunLight3d.target.position.set(ARCH_BOUNDS.cx, 0, ARCH_BOUNDS.cz);
    scene3d.add(sunLight3d, sunLight3d.target);

    fillLight3d = new THREE.DirectionalLight('#f0f6ff', 0.20);
    fillLight3d.position.set(-350, 300, -280);
    scene3d.add(fillLight3d);

    const maxAniso = renderer3d.capabilities.getMaxAnisotropy ? renderer3d.capabilities.getMaxAnisotropy() : 4;
    woodTex3d = makeWoodTexture(maxAniso);
    oakTex3d = makeOakTexture();
    tileTex3d = makeTileTexture();
    cementineTex3d = makeCementineTexture();
    fabricTex3d = makeFabricTexture();
    steelTex3d = makeBrushedSteelTex();
    contactShadowTex3d = makeContactShadowTex();
    screenTexGaming3d = makeGamingScreenTex();

    floorGroup3d = new THREE.Group();
    wallGroup3d = new THREE.Group();
    ceilingGroup3d = new THREE.Group();
    furnitureGroup3d = new THREE.Group();
    lightsGroup3d = new THREE.Group();
    scene3d.add(floorGroup3d, wallGroup3d, ceilingGroup3d, furnitureGroup3d, lightsGroup3d);

    buildArchitecture3D();
    buildLightingRig3D();
    rebuildAllFurniture3D();
    applyLightingScenario();
    applyViewModeUI();
    bind3DEvents(renderer3d.domElement);

    threeReady = true;
    lastFrameTime = performance.now();
    animate3D();
  }

  function buildArchitecture3D() {
    clearGroup(floorGroup3d);
    clearGroup(wallGroup3d);
    clearGroup(ceilingGroup3d);
    wallPartsList = [];

    const H = state.ceilingH;
    const matsCfg = ARCH.materials || {};

    // Neutral ground plinth
    const gnd = new THREE.Mesh(
      new THREE.PlaneGeometry(3600, 3600),
      new THREE.MeshStandardMaterial({ color: '#e2dfd8', roughness: 1 })
    );
    gnd.rotation.x = -Math.PI / 2;
    gnd.position.set(ARCH_BOUNDS.cx, -10, ARCH_BOUNDS.cz);
    floorGroup3d.add(gnd);

    const floorZones = ARCH.floorZones || ROOMS.map(r => ({ x: r.x, z: r.z, w: r.w, d: r.d, material: r.floor || 'wood' }));
    for (const s of floorZones) {
      if (s.material === 'tile') {
        const tileMat = new THREE.MeshStandardMaterial({ map: tileTex3d, roughness: 0.65, metalness: 0.02 });
        const slab = new THREE.Mesh(new THREE.BoxGeometry(s.w, 4, s.d), tileMat);
        slab.position.set(s.x + s.w / 2, -2, s.z + s.d / 2);
        slab.receiveShadow = true;
        floorGroup3d.add(slab);
      } else {
        const wt = woodTex3d.clone();
        wt.needsUpdate = true; wt.repeat.set(s.w / 140, s.d / 140); wt.offset.set(s.x / 140, -(s.z + s.d) / 140);
        const mat = new THREE.MeshStandardMaterial({ map: wt, roughness: 0.74, metalness: 0.03 });
        const m = new THREE.Mesh(new THREE.BoxGeometry(s.w, 4, s.d), mat);
        m.position.set(s.x + s.w / 2, -2, s.z + s.d / 2);
        m.receiveShadow = true;
        floorGroup3d.add(m);
      }
    }

    const wallWhiteMat = new THREE.MeshStandardMaterial({ color: matsCfg.wallColor || '#f4f3ef', roughness: 0.90 });
    const wallTopMat = new THREE.MeshStandardMaterial({ color: matsCfg.wallTopColor || '#c8c6bf', roughness: 0.90 });
    const baseboardMat = new THREE.MeshStandardMaterial({ color: matsCfg.baseboardColor || '#efeee9', roughness: 0.75 });
    const accentMats = {};
    if (matsCfg.accentColors) {
      for (const [key, hex] of Object.entries(matsCfg.accentColors)) {
        accentMats[key] = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.86 });
      }
    }

    const registerWallPart = (mesh, face, baseY, baseH, isCuttable = true, isUpperPart = false) => {
      mesh.userData = { face, baseY, baseH, isCuttable, isUpperPart };
      wallGroup3d.add(mesh);
      wallPartsList.push(mesh);
    };

    const addWallBox = (x, y, z, w, h, d, face, accentKey = null, isUpper = false) => {
      if (h <= 0) return;
      const mats = [wallWhiteMat, wallWhiteMat, wallTopMat, wallWhiteMat, wallWhiteMat, wallWhiteMat];
      if (accentKey && accentMats[accentKey]) {
        const faceIdx = face === 'north' ? 4 : (face === 'west' ? 0 : (face === 'east' ? 1 : 5));
        mats[faceIdx] = accentMats[accentKey];
      }
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
      m.position.set(x + w / 2, y + h / 2, z + d / 2);
      m.castShadow = true; m.receiveShadow = true;
      registerWallPart(m, face, y, h, face !== 'interior', isUpper);
    };

    for (const w of WALL_SEGMENTS) {
      addWallBox(w.x, 0, w.z, w.w, H, w.d, w.face, w.accent || null, false);
    }

    for (const bb of (ARCH.baseboards || [])) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(bb.w, 8, bb.d), baseboardMat);
      m.position.set(bb.x + bb.w / 2, 4, bb.z + bb.d / 2);
      m.receiveShadow = true;
      registerWallPart(m, bb.face, 0, 8, bb.face !== 'interior', false);
    }

    const glassMat = new THREE.MeshStandardMaterial({ color: '#c4dfec', transparent: true, opacity: 0.34, roughness: 0.1 });
    const frameMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.38 });
    const radMat = new THREE.MeshStandardMaterial({ color: '#f4f5f7', roughness: 0.32, metalness: 0.08 });
    const radCollMat = new THREE.MeshStandardMaterial({ color: '#e9ecef', roughness: 0.36, metalness: 0.10 });
    const radChromeMat = new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.22, metalness: 0.85 });
    const radValveKnobMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35, metalness: 0.04 });

    for (const win of WINDOWS) {
      const face = win.face || (win.orient === 'h' ? (win.z < ARCH_BOUNDS.cz ? 'north' : 'south') : (win.x < ARCH_BOUNDS.cx ? 'west' : 'east'));
      addWallBox(win.x, 0, win.z, win.w, win.sill, win.d, face, null, false);
      if (H > win.top) addWallBox(win.x, win.top, win.z, win.w, H - win.top, win.d, face, null, true);

      const gh = win.top - win.sill;
      const sillLedge = new THREE.Mesh(new THREE.BoxGeometry(win.w + (win.orient === 'h' ? 2 : 4), 3.5, win.d + (win.orient === 'h' ? 4 : 2)), frameMat);
      sillLedge.position.set(win.x + win.w / 2, win.sill + 1.5, win.z + win.d / 2);
      registerWallPart(sillLedge, face, win.sill, 3.5, true, true);

      if (win.orient === 'h') {
        const glass = new THREE.Mesh(new THREE.BoxGeometry(win.w - 8, gh - 8, 2.5), glassMat);
        glass.position.set(win.x + win.w / 2, win.sill + gh / 2, win.z + win.d / 2);
        registerWallPart(glass, face, win.sill + 4, gh - 8, true, true);

        const fL = new THREE.Mesh(new THREE.BoxGeometry(4, gh, 7), frameMat);
        fL.position.set(win.x + 2, win.sill + gh / 2, win.z + win.d / 2);
        registerWallPart(fL, face, win.sill, gh, true, true);

        const fR = new THREE.Mesh(new THREE.BoxGeometry(4, gh, 7), frameMat);
        fR.position.set(win.x + win.w - 2, win.sill + gh / 2, win.z + win.d / 2);
        registerWallPart(fR, face, win.sill, gh, true, true);

        const fMid = new THREE.Mesh(new THREE.BoxGeometry(4, gh, 6), frameMat);
        fMid.position.set(win.x + win.w / 2, win.sill + gh / 2, win.z + win.d / 2);
        registerWallPart(fMid, face, win.sill, gh, true, true);

        const fTop = new THREE.Mesh(new THREE.BoxGeometry(win.w, 4, 7), frameMat);
        fTop.position.set(win.x + win.w / 2, win.top - 2, win.z + win.d / 2);
        registerWallPart(fTop, face, win.top - 4, 4, true, true);
      } else {
        const glass = new THREE.Mesh(new THREE.BoxGeometry(2.5, gh - 8, win.d - 8), glassMat);
        glass.position.set(win.x + win.w / 2, win.sill + gh / 2, win.z + win.d / 2);
        registerWallPart(glass, face, win.sill + 4, gh - 8, true, true);

        const fL = new THREE.Mesh(new THREE.BoxGeometry(7, gh, 4), frameMat);
        fL.position.set(win.x + win.w / 2, win.sill + gh / 2, win.z + 2);
        registerWallPart(fL, face, win.sill, gh, true, true);

        const fR = new THREE.Mesh(new THREE.BoxGeometry(7, gh, 4), frameMat);
        fR.position.set(win.x + win.w / 2, win.sill + gh / 2, win.z + win.d - 2);
        registerWallPart(fR, face, win.sill, gh, true, true);

        const fMid = new THREE.Mesh(new THREE.BoxGeometry(6, gh, 4), frameMat);
        fMid.position.set(win.x + win.w / 2, win.sill + gh / 2, win.z + win.d / 2);
        registerWallPart(fMid, face, win.sill, gh, true, true);

        const fTop = new THREE.Mesh(new THREE.BoxGeometry(7, 4, win.d), frameMat);
        fTop.position.set(win.x + win.w / 2, win.top - 2, win.z + win.d / 2);
        registerWallPart(fTop, face, win.top - 4, 4, true, true);
      }

      if (win.radW && win.radD) {
        const isHoriz = win.radW > win.radD;
        const radLen = Math.max(win.radW, win.radD);
        const radThick = Math.min(win.radW, win.radD);
        const wallSide = isHoriz ? (face === 'north' ? 1 : -1) : (face === 'west' ? -1 : 1);

        const radGroup = new THREE.Group();
        radGroup.position.set(win.radX + win.radW / 2, 48, win.radZ + win.radD / 2);
        if (isHoriz) radGroup.rotation.y = Math.PI / 2;

        const elemCount = Math.max(6, Math.round(radLen / 6.5));
        const spanZ = Math.max(10, radLen - 14);
        const zOff = -2.0;
        const elemGeo = new THREE.BoxGeometry(Math.max(4, radThick - 1.6), 60, 3.6);
        const capGeo = new THREE.BoxGeometry(Math.max(3, radThick - 2.6), 63, 2.2);

        for (let ei = 0; ei < elemCount; ei++) {
          const ez = zOff - spanZ / 2 + (elemCount > 1 ? (ei * spanZ) / (elemCount - 1) : 0);
          const col = new THREE.Mesh(elemGeo, radMat);
          col.position.set(0, 0, ez);
          col.castShadow = true; col.receiveShadow = true;
          const cap = new THREE.Mesh(capGeo, radCollMat);
          cap.position.set(0, 0, ez);
          radGroup.add(col, cap);
        }

        const collectorLen = spanZ + 4;
        for (const cy of [26, -26]) {
          const coll = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, collectorLen, 12), radCollMat);
          coll.rotation.x = Math.PI / 2;
          coll.position.set(0, cy, zOff);
          coll.castShadow = true;
          radGroup.add(coll);
        }

        const bracketX = wallSide * (radThick / 2 - 0.5);
        const bracketGeo = new THREE.BoxGeometry(3.2, 3.0, 2.4);
        for (const bz of [-spanZ * 0.34, spanZ * 0.34]) {
          for (const by of [18, -18]) {
            const br = new THREE.Mesh(bracketGeo, radCollMat);
            br.position.set(bracketX, by, zOff + bz);
            radGroup.add(br);
          }
        }

        // Valvola termostatica in alto e detentore in basso + tubetti cromati a muro (entro radLen)
        const endZ = zOff + spanZ / 2 + 2.8;
        const valveBody = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 3.6, 10), radChromeMat);
        valveBody.rotation.x = Math.PI / 2; valveBody.position.set(0, 26, endZ);
        const thermoHead = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.7, 4.4, 12), radValveKnobMat);
        thermoHead.rotation.x = Math.PI / 2; thermoHead.position.set(0, 26, endZ + 3.2);
        const detentore = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 3.2, 10), radChromeMat);
        detentore.rotation.x = Math.PI / 2; detentore.position.set(0, -26, endZ);
        const pipeX = wallSide * (radThick / 2 + 0.2);
        for (const py of [26, -26]) {
          const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 4.2, 8), radChromeMat);
          pipe.rotation.z = Math.PI / 2;
          pipe.position.set(pipeX * 0.5, py, endZ);
          radGroup.add(pipe);
        }
        radGroup.add(valveBody, thermoHead, detentore);

        registerWallPart(radGroup, face, 16, 64, true, true);
      }
    }

    const doorFrameMat = new THREE.MeshStandardMaterial({ color: '#faf9f6', roughness: 0.48 });
    const entryLeafMat = new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.65 });
    const intLeafMat = new THREE.MeshStandardMaterial({ color: '#f3f2ee', roughness: 0.50 });
    const satinSteelMat = new THREE.MeshStandardMaterial({ color: '#c9ccd1', metalness: 0.82, roughness: 0.28, envMap: studioEnvMap3d, envMapIntensity: 0.6 });

    doorGroups3d = new Map();
    doorAnim.clear();

    // Maniglia a leva + rosetta quadrata satinata (normale +X, leva lungo -Z verso la cerniera, montata all'origine)
    const makeLeverHandle = () => {
      const g = new THREE.Group();
      const rose = new THREE.Mesh(new THREE.BoxGeometry(1.0, 5.4, 5.4), satinSteelMat);
      const neck = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.8, 1.8), satinSteelMat);
      neck.position.x = 1.25;
      const lever = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 12.2), satinSteelMat);
      lever.position.set(2.2, 0, -5.2);
      g.add(rose, neck, lever);
      g.traverse(o => { if (o.isMesh) o.castShadow = true; });
      return g;
    };

    // Tirante verticale squadrato satinato per anta scorrevole
    const makeVerticalPull = () => {
      const g = new THREE.Group();
      const plate = new THREE.Mesh(new THREE.BoxGeometry(3.6, 26, 0.9), satinSteelMat);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 22, 1.6), satinSteelMat);
      bar.position.z = 0.8;
      plate.castShadow = true;
      bar.castShadow = true;
      g.add(plate, bar);
      return g;
    };

    // Anta a battente incapsulata in un Group-pivot sulla cerniera.
    // Convenzione locale: la foglia si estende da z=0 verso +Z (larghezza), spessore su ±X.
    const buildSwingDoor = (d, leafW, leafT, leafH, leafMat, closedRot, openRot, startOpen) => {
      const pivot = new THREE.Group();
      pivot.position.set(d.hingeX, 0, d.hingeZ);

      const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafT, leafH, leafW), leafMat);
      leaf.position.set(0, leafH / 2, leafW / 2);
      leaf.castShadow = true; leaf.receiveShadow = true;
      pivot.add(leaf);

      const hA = makeLeverHandle();
      hA.position.set(leafT / 2 + 0.6, 102, leafW - 12);
      const hB = makeLeverHandle();
      hB.position.set(-(leafT / 2 + 0.6), 102, leafW - 12);
      hB.rotation.z = Math.PI;
      pivot.add(hA, hB);

      pivot.traverse(o => { o.userData.doorId = d.id; });
      pivot.userData = {
        face: d.face || (d.isEntry ? 'west' : 'interior'),
        baseY: 0, baseH: leafH, isCuttable: false, isUpperPart: false, isDoorPivot: true, doorId: d.id
      };
      pivot.rotation.y = closedRot + (openRot - closedRot) * (startOpen ? 1 : 0);
      wallGroup3d.add(pivot);
      wallPartsList.push(pivot);

      const rec = { pivot, type: 'swing', closedRot, openRot, leafH };
      if (!d.isEntry && d.id !== 'door_entry') rec.povRect = { x1: d.x, z1: d.z, x2: d.x + d.w, z2: d.z + d.d };
      doorGroups3d.set(d.id, rec);
      doorAnim.set(d.id, { t: startOpen ? 1 : 0, target: startOpen ? 1 : 0 });
    };

    for (const d of DOORS) {
      const face = d.face || (d.isEntry ? 'west' : 'interior');
      if (H > d.height) {
        addWallBox(d.x, d.height, d.z, d.w, H - d.height, d.d, face, null, !!d.isEntry);
      }
      if (d.isEntry || d.id === 'door_entry') {
        // Ingresso: chiuso di default, cerniera a (0,414), apre verso +X (interno)
        buildSwingDoor(d, d.d - 5, 6, d.height - 3, entryLeafMat, Math.PI, Math.PI / 2, false);
      } else if (d.type === 'swing') {
        if (d.orient === 'h') {
          const j1 = new THREE.Mesh(new THREE.BoxGeometry(4, d.height, d.d + 4), doorFrameMat);
          j1.position.set(d.x + 2, d.height / 2, d.z + d.d / 2);
          const j2 = j1.clone(); j2.position.x = d.x + d.w - 2;
          registerWallPart(j1, 'interior', 0, d.height, false, false);
          registerWallPart(j2, 'interior', 0, d.height, false, false);
          // chiusa: foglia lungo +X (coperchio vano) | aperta: lungo -Z
          buildSwingDoor(d, d.w - 6, 5, d.height - 4, intLeafMat, Math.PI / 2, Math.PI, true);
        } else {
          const j1 = new THREE.Mesh(new THREE.BoxGeometry(d.w + 4, d.height, 4), doorFrameMat);
          j1.position.set(d.x + d.w / 2, d.height / 2, d.z + 2);
          const j2 = j1.clone(); j2.position.z = d.z + d.d - 2;
          registerWallPart(j1, 'interior', 0, d.height, false, false);
          registerWallPart(j2, 'interior', 0, d.height, false, false);
          // chiusa: foglia lungo +Z (coperchio vano) | aperta: lungo +X
          buildSwingDoor(d, d.d - 6, 5, d.height - 4, intLeafMat, 0, Math.PI / 2, true);
        }
      } else if (d.type === 'sliding' && d.slideRail) {
        const railW = d.rail3d ? d.rail3d.w : d.slideRail.w;
        const railX = d.rail3d ? d.rail3d.x : (d.slideRail.x + d.slideRail.w / 2);
        const railZ = d.rail3d ? d.rail3d.z : (d.slideRail.z + 1);
        const leafW = d.leaf3d ? d.leaf3d.w : (d.slideLeaf ? d.slideLeaf.w : d.w + 3);
        const openCenterX = d.leaf3d ? d.leaf3d.x : (d.slideLeaf ? d.slideLeaf.x + d.slideLeaf.w / 2 : railX + 36);
        const closedCenterX = (d.x + d.w) - leafW / 2;

        const rail = new THREE.Mesh(new THREE.BoxGeometry(railW, 5, 5), satinSteelMat);
        rail.position.set(railX, d.height + 5, railZ);
        registerWallPart(rail, 'interior', d.height + 2.5, 5, false, true);

        const leafH = d.height - 4;
        const slideGroup = new THREE.Group();
        slideGroup.position.set(openCenterX, 0, railZ);
        const sLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 4), intLeafMat);
        sLeaf.position.set(0, leafH / 2, 0);
        sLeaf.castShadow = true;
        slideGroup.add(sLeaf);
        const pullA = makeVerticalPull(); pullA.position.set(-leafW / 2 + 12, 102, 2.2);
        const pullB = makeVerticalPull(); pullB.position.set(-leafW / 2 + 12, 102, -2.2); pullB.rotation.y = Math.PI;
        slideGroup.add(pullA, pullB);
        slideGroup.traverse(o => { o.userData.doorId = d.id; });
        slideGroup.userData = { face: 'interior', baseY: 0, baseH: leafH, isCuttable: false, isUpperPart: false, isDoorPivot: true, doorId: d.id };
        wallGroup3d.add(slideGroup);
        wallPartsList.push(slideGroup);

        doorGroups3d.set(d.id, {
          pivot: slideGroup, type: 'sliding', openX: openCenterX, closedX: closedCenterX, leafH,
          povRect: { x1: d.x, z1: d.z, x2: d.x + d.w, z2: d.z + d.d }
        });
        doorAnim.set(d.id, { t: 1, target: 1 });
      }
    }

    for (const wd of (ARCH.wallDetails || [])) {
      if (wd.type === 'backsplash') {
        const bks = new THREE.Mesh(
          new THREE.BoxGeometry(wd.w, wd.h, wd.d),
          new THREE.MeshStandardMaterial({ map: cementineTex3d, roughness: 0.5 })
        );
        bks.position.set(wd.x, wd.y, wd.z);
        wallGroup3d.add(bks);
      } else if (wd.type === 'ac_split') {
        const ac = new THREE.Mesh(
          new THREE.BoxGeometry(wd.w, wd.h, wd.d),
          new THREE.MeshStandardMaterial({ color: '#f8f9fa', roughness: 0.3 })
        );
        const acY = Math.min(H - 18, wd.y || 240);
        ac.position.set(wd.x, acY, wd.z);
        registerWallPart(ac, wd.face || 'north', Math.min(H - 30, acY - 12), wd.h, true, true);
      }
    }

    // Ceiling slab
    const ceilMat = new THREE.MeshStandardMaterial({ color: '#f5f4f0', roughness: 0.94, side: THREE.DoubleSide });
    const ceilSlab = new THREE.Mesh(new THREE.PlaneGeometry(ARCH_BOUNDS.width, ARCH_BOUNDS.depth), ceilMat);
    ceilSlab.rotation.x = Math.PI / 2;
    ceilSlab.position.set(ARCH_BOUNDS.cx, H, ARCH_BOUNDS.cz);
    ceilSlab.receiveShadow = true;
    ceilingGroup3d.add(ceilSlab);
  }

  function buildLightingRig3D() {
    clearGroup(lightsGroup3d);
    LIGHT_FIXTURES = [];

    const H = state.ceilingH;
    const whiteTrimMat = new THREE.MeshStandardMaterial({ color: '#f2f2ee', roughness: 0.45 });

    const createFlushCeilingLight = (id, room, name, sx, sz, tx, ty, tz, color, baseInt, isSpot = false, castShadow = false) => {
      const bulbMat = new THREE.MeshStandardMaterial({ color: '#fffaf0', emissive: color, emissiveIntensity: 0.8, roughness: 0.3 });
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 1.6, 18), whiteTrimMat);
      ring.position.set(sx, H - 0.8, sz);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 1.8, 16), bulbMat);
      disc.position.set(sx, H - 1.0, sz);
      ceilingGroup3d.add(ring, disc);

      let lightObj;
      if (isSpot) {
        const spot = new THREE.SpotLight(color, baseInt, 850, 0.78, 0.72, 1.15);
        spot.position.set(sx, H - 6, sz);
        spot.target.position.set(tx, ty, tz);
        if (castShadow) {
          spot.castShadow = true;
          spot.shadow.mapSize.set(1024, 1024);
          spot.shadow.bias = -0.0005;
        }
        lightsGroup3d.add(spot, spot.target);
        lightObj = spot;
      } else {
        const pt = new THREE.PointLight(color, baseInt, 560, 1.35);
        pt.position.set(sx, H - 16, sz);
        lightsGroup3d.add(pt);
        lightObj = pt;
      }
      LIGHT_FIXTURES.push({ id, room, name, light: lightObj, bulbMats: [bulbMat], baseIntensity: baseInt });
    };

    const lightDefs = Array.isArray(ARCH.lights) ? ARCH.lights : [];
    for (const ld of lightDefs) {
      if (ld.kind === 'ceiling_spot') {
        createFlushCeilingLight(ld.id, ld.room, ld.name, ld.sx, ld.sz, ld.tx ?? ld.sx, ld.ty ?? 80, ld.tz ?? ld.sz, ld.color, ld.baseInt, true, !!ld.castShadow);
      } else if (ld.kind === 'ceiling_point') {
        createFlushCeilingLight(ld.id, ld.room, ld.name, ld.sx, ld.sz, ld.sx, 80, ld.sz, ld.color, ld.baseInt, false, false);
      } else if (ld.kind === 'point') {
        const pt = new THREE.PointLight(ld.color, ld.baseInt, ld.distance || 320, ld.decay || 1.4);
        pt.position.set(ld.x, ld.y, ld.z);
        lightsGroup3d.add(pt);
        LIGHT_FIXTURES.push({ id: ld.id, room: ld.room, name: ld.name, light: pt, bulbMats: [], baseIntensity: ld.baseInt });
      } else if (ld.kind === 'dynamic') {
        const pt = new THREE.PointLight(ld.color, ld.baseInt, ld.distance || 360, ld.decay || 1.45);
        lightsGroup3d.add(pt);
        LIGHT_FIXTURES.push({ id: ld.id, room: ld.room, name: ld.name, light: pt, bulbMats: [], baseIntensity: ld.baseInt, dynamicType: ld.dynamicType });
      }
    }

    syncDynamicLights3D();
    populateLightFixtureDropdown();
  }

  function syncDynamicLights3D() {
    if (!lightsGroup3d || !furnitureGroup3d) return;
    const collectBulbMats = (dynType, room) => {
      const mats = [];
      if (furnitureGroup3d) {
        furnitureGroup3d.traverse(obj => {
          const m = obj.material;
          if (m && !Array.isArray(m) && m.userData && m.userData.dynamicLight === dynType && (!room || m.userData.room === room)) {
            mats.push(m);
          }
        });
      }
      return mats;
    };

    const deskRooms = new Set(state.items.filter(i => !i.hidden && i.type === 'desk_lamp' && i.room).map(i => i.room));
    for (const rId of deskRooms) {
      const hasFixture = LIGHT_FIXTURES.some(f => f.dynamicType === 'desk_lamp' && f.room === rId);
      if (!hasFixture) {
        const pt = new THREE.PointLight('#ffe5b4', 0.9, 340, 1.25);
        lightsGroup3d.add(pt);
        LIGHT_FIXTURES.push({
          id: 'lamp_scrivania_' + rId,
          room: rId,
          name: 'Lampada Scrivania',
          light: pt,
          bulbMats: [],
          baseIntensity: 0.9,
          dynamicType: 'desk_lamp'
        });
      }
    }

    for (const f of LIGHT_FIXTURES) {
      if (!f.dynamicType) continue;
      if (f.dynamicType === 'lamp_floor') {
        const it = state.items.find(i => !i.hidden && i.type === 'lamp_floor' && (!f.room || i.room === f.room));
        f.available = !!it;
        if (it) f.light.position.set(it.cx, (it.elev || 0) + it.h - 14, it.cz);
        f.bulbMats = collectBulbMats('lamp_floor', f.room);
      } else if (f.dynamicType === 'desk_lamp') {
        const deskLamps = state.items.filter(i => !i.hidden && i.type === 'desk_lamp' && (!f.room || i.room === f.room));
        f.available = deskLamps.length > 0;
        if (Array.isArray(f.extraLights)) {
          for (const el of f.extraLights) lightsGroup3d.remove(el);
        }
        f.extraLights = [];
        f.lights = [f.light];
        if (deskLamps.length) {
          const getLampPos = (it) => {
            const rad = -(it.rotDeg || 0) * Math.PI / 180;
            const fwd = Math.max(8, (it.d || 28) * 0.34);
            return {
              x: it.cx + Math.sin(rad) * fwd,
              y: (it.elev || 75) + (it.h || 50) - 12,
              z: it.cz + Math.cos(rad) * fwd
            };
          };
          const p0 = getLampPos(deskLamps[0]);
          f.light.distance = 340;
          f.light.decay = 1.25;
          f.light.position.set(p0.x, p0.y, p0.z);
          for (let idx = 1; idx < deskLamps.length; idx++) {
            const pi = getLampPos(deskLamps[idx]);
            const pt = new THREE.PointLight(f.light.color, f.baseIntensity, 340, 1.25);
            pt.position.set(pi.x, pi.y, pi.z);
            lightsGroup3d.add(pt);
            f.extraLights.push(pt);
            f.lights.push(pt);
          }
        }
        f.bulbMats = collectBulbMats('desk_lamp', f.room);
      } else if (f.dynamicType === 'nightstand' || f.dynamicType === 'table_lamp') {
        const tableLamps = state.items.filter(i => !i.hidden && i.type === 'table_lamp' && (!f.room || i.room === f.room));
        const stands = tableLamps.length
          ? tableLamps
          : state.items.filter(i => !i.hidden && i.type === 'nightstand' && (!f.room || i.room === f.room) && (i.hasLamp !== false));
        const useTableLamps = tableLamps.length > 0;
        f.available = stands.length > 0;
        if (Array.isArray(f.extraLights)) {
          for (const el of f.extraLights) lightsGroup3d.remove(el);
        }
        f.extraLights = [];
        f.lights = [f.light];
        if (stands.length) {
          const lightY = (it) => useTableLamps ? ((it.elev || 0) + it.h - 3) : ((it.elev || 0) + it.h + 22);
          const lightZ = (it) => useTableLamps ? it.cz : (it.cz + 6);
          f.light.distance = 340;
          f.light.decay = 1.25;
          f.light.position.set(stands[0].cx, lightY(stands[0]), lightZ(stands[0]));
          for (let idx = 1; idx < stands.length; idx++) {
            const st = stands[idx];
            const pt = new THREE.PointLight(f.light.color, f.baseIntensity, 340, 1.25);
            pt.position.set(st.cx, lightY(st), lightZ(st));
            lightsGroup3d.add(pt);
            f.extraLights.push(pt);
            f.lights.push(pt);
          }
        }
        f.bulbMats = useTableLamps ? collectBulbMats('table_lamp', f.room) : collectBulbMats('nightstand', f.room);
      }
    }
    applyLightingScenario();
    populateLightFixtureDropdown();
  }

  function getFixtureState(fixtureId) {
    const scen = lightingState.scenario;
    const def = SCENARIO_DEFAULTS[scen];
    const ov = lightingState.overrides[scen][fixtureId];
    return ov || { enabled: true, intensity: def.lampDefaultInt };
  }

  function applyLightingScenario() {
    if (!scene3d) return;
    const scen = lightingState.scenario;
    const def = SCENARIO_DEFAULTS[scen];
    const isPlastico = (cam3d.viewMode === 'plastico');
    // Plastico hides the ceiling, so gently attenuate lights to keep whites crisp without clipping
    const lightScale = isPlastico ? (scen === 'sera' ? 0.92 : 0.86) : 1.0;

    hemiLight3d.color.set(def.hemiSky);
    hemiLight3d.groundColor.set(def.hemiGnd);
    hemiLight3d.intensity = def.hemiInt * lightScale;
    sunLight3d.color.set(def.sunColor);
    sunLight3d.intensity = def.sunInt * lightScale;
    sunLight3d.position.set(...def.sunPos);
    fillLight3d.intensity = def.fillInt * lightScale;

    scene3d.background.set(isPlastico ? def.bgPlastico : def.bgPov);

    const lampScale = (isPlastico && scen !== 'sera') ? 0.80 : 1.0;
    const maxLampMult = scen === 'giorno' ? 0.45 : (scen === 'calda' ? 0.58 : 0.72);
    const knee = (1 / maxLampMult) - 1;
    for (const f of LIGHT_FIXTURES) {
      const fs = getFixtureState(f.id);
      const isAvail = f.available === undefined ? true : f.available;
      const mult = (fs.enabled && isAvail) ? fs.intensity : 0;
      const compressedMult = mult > 0 ? (mult / (1 + mult * knee)) : 0;
      const dynBoost = f.dynamicType === 'desk_lamp'
        ? 1.45
        : ((f.dynamicType === 'nightstand' || f.dynamicType === 'table_lamp') ? 1.35 : 1.0);
      const lightList = Array.isArray(f.lights) ? f.lights : [f.light];
      for (const lObj of lightList) {
        lObj.intensity = f.baseIntensity * compressedMult * lampScale * dynBoost;
      }
      for (const bm of f.bulbMats) {
        if (bm.userData && bm.userData.isGlowCone) {
          bm.opacity = mult > 0 ? (0.08 + compressedMult * 0.34) : 0.0;
        } else {
          bm.emissiveIntensity = mult > 0 ? 0.28 + compressedMult * 1.1 : 0.0;
        }
      }
    }
    syncLightsPanelControls();
  }

  // Geometry builders
  function makeRoundedBox(w, h, d, r, color, roughness = 0.7, metalness = 0.04, map = null) {
    const rad = Math.min(r, w * 0.45, d * 0.45);
    const hw = w / 2 - rad, hd = d / 2 - rad;
    const shape = new THREE.Shape();
    shape.moveTo(-hw, -d / 2);
    shape.lineTo(hw, -d / 2);
    shape.absarc(hw, -hd, rad, -Math.PI / 2, 0, false);
    shape.lineTo(w / 2, hd);
    shape.absarc(hw, hd, rad, 0, Math.PI / 2, false);
    shape.lineTo(-hw, d / 2);
    shape.absarc(-hw, hd, rad, Math.PI / 2, Math.PI, false);
    shape.lineTo(-w / 2, -hd);
    shape.absarc(-hw, -hd, rad, Math.PI, Math.PI * 1.5, false);

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(1, h - 1.5),
      bevelEnabled: true, bevelThickness: 0.75, bevelSize: 0.75, bevelSegments: 2, curveSegments: 6
    });
    extrude.rotateX(-Math.PI / 2);
    extrude.center();
    const opts = { color, roughness, metalness };
    if (map) opts.map = map;
    const m = new THREE.Mesh(extrude, new THREE.MeshStandardMaterial(opts));
    m.castShadow = true; m.receiveShadow = true;
    return m;
  }

  function makeBox(w, h, d, color, roughness = 0.65, metalness = 0.05, map = null) {
    const opts = { color, roughness, metalness };
    if (map) opts.map = map;
    if (metalness >= 0.25 && studioEnvMap3d) { opts.envMap = studioEnvMap3d; opts.envMapIntensity = 0.7; }
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial(opts));
    m.castShadow = true; m.receiveShadow = true;
    return m;
  }

  function makeCyl(rt, rb, h, segs, color, roughness = 0.5, metalness = 0.1) {
    const opts = { color, roughness, metalness };
    if (metalness >= 0.25 && studioEnvMap3d) { opts.envMap = studioEnvMap3d; opts.envMapIntensity = 0.7; }
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), new THREE.MeshStandardMaterial(opts));
    m.castShadow = true; m.receiveShadow = true;
    return m;
  }

  function makeMetalBox(w, h, d, color = '#b2bac4', roughness = 0.25, metalness = 0.75, useSteelTex = false) {
    const opts = { color, roughness, metalness };
    if (useSteelTex && steelTex3d) opts.map = steelTex3d;
    if (studioEnvMap3d) { opts.envMap = studioEnvMap3d; opts.envMapIntensity = 0.9; }
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial(opts));
    m.castShadow = true; m.receiveShadow = true;
    return m;
  }

  function makeMetalCyl(rt, rb, h, segs, color = '#c0c8d2', roughness = 0.22, metalness = 0.80) {
    const opts = { color, roughness, metalness };
    if (studioEnvMap3d) { opts.envMap = studioEnvMap3d; opts.envMapIntensity = 0.9; }
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), new THREE.MeshStandardMaterial(opts));
    m.castShadow = true; m.receiveShadow = true;
    return m;
  }

  function makeMirrorPane(w, h, d) {
    const opts = { color: '#c9d6e0', roughness: 0.10, metalness: 0.75 };
    if (studioEnvMap3d) { opts.envMap = studioEnvMap3d; opts.envMapIntensity = 1.0; }
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial(opts));
    m.receiveShadow = true;
    return m;
  }

  function addContactShadow(g, w, d) {
    if (!contactShadowTex3d) return;
    const mat = new THREE.MeshBasicMaterial({ map: contactShadowTex3d, transparent: true, opacity: 0.65, depthWrite: false });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.12, d * 1.12), mat);
    plane.rotation.x = -Math.PI / 2; plane.position.y = 0.25;
    g.add(plane);
  }

  function addDiningChair3D(g, x, z, faceSign, color = '#fafafa') {
    for (const lx of [-15, 15]) {
      for (const lz of [-14, 14]) {
        const leg = makeMetalCyl(1.3, 1.0, 44, 8, '#b4bcc6', 0.22, 0.80);
        leg.position.set(x + lx, 22, z + lz); g.add(leg);
      }
    }
    const seat = makeRoundedBox(37, 4, 36, 4, color || '#fafafa', 0.42);
    seat.position.set(x, 45.5, z);
    const back = makeRoundedBox(37, 36, 4, 4, color || '#fafafa', 0.42);
    back.position.set(x, 64, z + faceSign * 16);
    g.add(seat, back);
  }

  function addOfficeChair3D(g, x, z, faceSign = -1, color = '#1e2229') {
    const metal = '#374151', seatCol = color || '#1e2229';
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      const arm = makeBox(4, 3, 24, metal, 0.35, 0.7);
      arm.position.set(x + Math.sin(a) * 11, 5.5, z + Math.cos(a) * 11); arm.rotation.y = a;
      const wheel = makeCyl(2.5, 2.5, 2, 10, '#111827', 0.8);
      wheel.rotation.z = Math.PI / 2; wheel.position.set(x + Math.sin(a) * 21, 2.5, z + Math.cos(a) * 21);
      g.add(arm, wheel);
    }
    const stem = makeCyl(2.6, 3, 38, 12, metal, 0.3, 0.75); stem.position.set(x, 25, z);
    const seat = makeRoundedBox(46, 7.5, 45, 7, seatCol, 0.82); seat.position.set(x, 47, z);
    const back = makeRoundedBox(43, 52, 7, 8, seatCol, 0.82); back.position.set(x, 76, z + faceSign * 20); back.rotation.x = faceSign * 0.08;
    const armL = makeRoundedBox(5, 4, 28, 2, '#2b3038', 0.6); armL.position.set(x - 23, 64, z + faceSign * 3);
    const armR = makeRoundedBox(5, 4, 28, 2, '#2b3038', 0.6); armR.position.set(x + 23, 64, z + faceSign * 3);
    const postL = makeBox(3.5, 16, 4, metal, 0.4, 0.6); postL.position.set(x - 23, 55, z + faceSign * 6);
    const postR = makeBox(3.5, 16, 4, metal, 0.4, 0.6); postR.position.set(x + 23, 55, z + faceSign * 6);
    g.add(stem, seat, back, armL, armR, postL, postR);
  }

  function buildFurniture3D(it) {
    const g = new THREE.Group();
    const { w, h, d, color } = it;
    const c = color || '#e5e7eb';
    const isOakCol = (c.toLowerCase() === '#c49b6c' || c.toLowerCase() === '#8c6b4a');

    if (it.layer === 'rug') {
      const rug = new THREE.Mesh(new THREE.BoxGeometry(w, 1.5, d), new THREE.MeshStandardMaterial({ color: c, map: fabricTex3d, roughness: 0.96 }));
      rug.position.y = 0.75; rug.receiveShadow = true;
      const border = new THREE.Mesh(new THREE.BoxGeometry(w - 14, 1.8, d - 14), new THREE.MeshStandardMaterial({ color: '#cbc0ae', map: fabricTex3d, roughness: 0.97 }));
      border.position.y = 0.8; border.receiveShadow = true;
      g.add(rug, border);

    } else if (it.type === 'sofa' || it.type === 'armchair') {
      addContactShadow(g, w, d);
      const isArm = it.type === 'armchair';
      for (const lx of [-w/2 + 10, w/2 - 10]) {
        for (const lz of [-d/2 + 10, d/2 - 10]) {
          const foot = makeCyl(2.4, 1.8, 6, 10, '#272a30', 0.6);
          foot.position.set(lx, 3, lz); g.add(foot);
        }
      }
      const baseH = h * 0.44;
      const frame = makeRoundedBox(w, baseH * 0.58, d, 6, c, 0.88, 0.02, fabricTex3d);
      frame.position.set(0, 6 + baseH * 0.29, 0);
      const armW = isArm ? 14 : 22;
      const armL = makeRoundedBox(armW, h * 0.66, d, 7, c, 0.88, 0.02, fabricTex3d); armL.position.set(-w/2 + armW/2, 6 + h * 0.33, 0);
      const armR = makeRoundedBox(armW, h * 0.66, d, 7, c, 0.88, 0.02, fabricTex3d); armR.position.set(w/2 - armW/2, 6 + h * 0.33, 0);
      const back = makeRoundedBox(w, h - 6, 18, 6, c, 0.88, 0.02, fabricTex3d); back.position.set(0, 6 + (h - 6)/2, -d/2 + 9);
      g.add(frame, armL, armR, back);

      const innerW = w - armW * 2 - 2, seats = isArm ? 1 : 2;
      const cw = (innerW - (seats - 1) * 2) / seats;
      for (let i = 0; i < seats; i++) {
        const sx = -innerW / 2 + cw / 2 + i * (cw + 2);
        const seat = makeRoundedBox(cw, baseH * 0.48, d - 16, 7, c, 0.90, 0.02, fabricTex3d);
        seat.position.set(sx, 6 + baseH * 0.8, 8);
        const bCush = makeRoundedBox(cw, h * 0.46, 17, 7, c, 0.92, 0.02, fabricTex3d);
        bCush.position.set(sx, 6 + baseH + h * 0.2, -d/2 + 24); bCush.rotation.x = -0.10;
        g.add(seat, bCush);
      }

    } else if (it.type === 'double_bed' || it.type === 'single_bed') {
      addContactShadow(g, w, d);
      const isDouble = it.type === 'double_bed';
      const frameH = 31;
      const frame = makeRoundedBox(w, frameH, d, 4, c, 0.55); frame.position.set(0, frameH/2, 0); g.add(frame);
      const head = makeRoundedBox(w, h + 22, 7, 4, c, 0.55); head.position.set(0, (h + 22)/2, -d/2 + 3.5); g.add(head);
      const matt = makeRoundedBox(w - 8, 21, d - 12, 5, isDouble ? '#5a1828' : '#f1f5f9', 0.88, 0.02, fabricTex3d);
      matt.position.set(0, frameH + 10.5, 2); g.add(matt);
      if (isDouble) {
        const topPad = makeRoundedBox(w - 6, 4.5, d - 10, 4, '#ffffff', 0.88, 0.02, fabricTex3d);
        topPad.position.set(0, frameH + 21.5, 2);
        const liftHandle = makeMetalBox(28, 2.5, 6, '#c0c8d2', 0.25, 0.8);
        liftHandle.position.set(0, frameH + 1, d/2 + 2);
        const p1 = makeRoundedBox(w * 0.38, 10, 38, 5, '#f8fafc', 0.92, 0.02, fabricTex3d);
        p1.position.set(-w * 0.22, frameH + 26, -d/2 + 30);
        const p2 = makeRoundedBox(w * 0.38, 10, 38, 5, '#f8fafc', 0.92, 0.02, fabricTex3d);
        p2.position.set(w * 0.22, frameH + 26, -d/2 + 30);
        g.add(topPad, liftHandle, p1, p2);
      } else {
        const seam = makeBox(2, frameH - 8, 120, '#181b20', 0.7);
        seam.position.set(w/2 + 0.3, frameH/2, 0);
        const quilt = makeRoundedBox(w - 3, 9, d - 48, 5, '#1f4564', 0.90, 0.02, fabricTex3d);
        quilt.position.set(0, frameH + 20, 20);
        const pil = makeRoundedBox(w * 0.68, 10, 34, 5, '#f8fafc', 0.92, 0.02, fabricTex3d);
        pil.position.set(0, frameH + 26, -d/2 + 27);
        g.add(seam, quilt, pil);
      }

    } else if (it.type === 'kitchen') {
      const kick = makeMetalBox(w - 2, 10, d - 5, '#9ea6b0', 0.35, 0.6); kick.position.set(0, 5, -2.5);
      const base = makeBox(w, 76, d, '#f5f5f3', 0.42); base.position.set(0, 48, 0);
      const top = makeBox(w + 1, 4, d + 2, '#d4cdc1', 0.48); top.position.set(0, 88, 1);
      g.add(kick, base, top);
      for (const sx of [-60, 0, 60]) {
        const s = makeBox(1, 74, 1, '#cbd5e1', 0.5); s.position.set(sx, 48, d/2 + 0.4); g.add(s);
      }
      for (const hx of [-90, -30]) {
        const mh = makeMetalBox(18, 2.2, 2.5, '#c0c8d2', 0.2, 0.82); mh.position.set(hx, 78, d/2 + 1.5); g.add(mh);
      }
      const ovenPanel = makeMetalBox(56, 12, 1.5, '#aeb6c0', 0.26, 0.78, true); ovenPanel.position.set(30, 77, d/2 + 0.5);
      const ovenTrim = makeMetalBox(57, 45, 1.2, '#aeb6c0', 0.26, 0.78); ovenTrim.position.set(30, 48, d/2 + 0.3);
      const ovenGlass = makeBox(51, 39, 1.8, '#2a2f37', 0.16, 0.4); ovenGlass.position.set(30, 48, d/2 + 0.7);
      const ovenHandle = makeMetalBox(44, 2.5, 3, '#cfd6de', 0.2, 0.85); ovenHandle.position.set(30, 66, d/2 + 2.4);
      const hob = makeMetalBox(54, 2, 46, '#26292e', 0.35, 0.4); hob.position.set(30, 91, 2);
      for (const [bx, bz] of [[18, -9], [42, -9], [18, 11], [42, 11]]) {
        const br = makeCyl(6.5, 6.5, 1.8, 16, '#1b1e23', 0.5, 0.15); br.position.set(bx, 92.6, bz); g.add(br);
      }
      g.add(ovenPanel, ovenTrim, ovenGlass, ovenHandle, hob);
      for (const dy of [26, 52, 74]) {
        const dr = makeBox(56, 1, 1, '#cbd5e1', 0.5); dr.position.set(90, dy - 12, d/2 + 0.4);
        const dh = makeMetalBox(18, 2.2, 2.5, '#c0c8d2', 0.2, 0.82); dh.position.set(90, dy, d/2 + 1.5);
        g.add(dr, dh);
      }
      const sink = makeMetalBox(78, 1.8, 44, '#b2bac4', 0.24, 0.78, true); sink.position.set(-76, 91, 0);
      const basin = makeMetalBox(38, 1.5, 34, '#8d96a0', 0.28, 0.72); basin.position.set(-92, 92, 0);
      const tapStem = makeMetalCyl(1.5, 2, 20, 10, '#cfd6de', 0.18, 0.85); tapStem.position.set(-92, 101, -18);
      const tapArc = makeMetalBox(3, 3, 14, '#cfd6de', 0.18, 0.85); tapArc.position.set(-92, 111, -12);
      const upL = makeBox(118, 76, 34, '#f5f5f3', 0.42); upL.position.set(-60, 188, -d/2 + 17);
      const upSeam = makeBox(1, 74, 1, '#cbd5e1', 0.5); upSeam.position.set(-60, 188, -d/2 + 34.4);
      const upH1 = makeMetalBox(18, 2.2, 2.5, '#c0c8d2', 0.2, 0.82); upH1.position.set(-90, 156, -d/2 + 35.5);
      const upH2 = makeMetalBox(18, 2.2, 2.5, '#c0c8d2', 0.2, 0.82); upH2.position.set(-30, 156, -d/2 + 35.5);
      const upR = makeBox(58, 76, 34, '#f5f5f3', 0.42); upR.position.set(90, 188, -d/2 + 17);
      const upH3 = makeMetalBox(18, 2.2, 2.5, '#c0c8d2', 0.2, 0.82); upH3.position.set(90, 156, -d/2 + 35.5);
      if (it.fridgeBridgeW > 0) {
        const bw = it.fridgeBridgeW;
        const bx = w / 2 + 1 + bw / 2;
        const upFridge = makeBox(bw, 42, 34, '#f5f5f3', 0.42); upFridge.position.set(bx, 205, -d / 2 + 17);
        const upFridgeH = makeMetalBox(18, 2.2, 2.5, '#c0c8d2', 0.2, 0.82); upFridgeH.position.set(bx, 190, -d / 2 + 35.5);
        g.add(upFridge, upFridgeH);
      }
      const hood = makeMetalBox(58, 7, 44, '#aeb6c0', 0.26, 0.78, true); hood.position.set(30, 153, -d/2 + 22);
      const chim = makeMetalBox(24, 72, 22, '#aeb6c0', 0.26, 0.78, true); chim.position.set(30, 192, -d/2 + 14);
      const pipeH = Math.max(20, state.ceilingH - 228);
      const exhaust = makeCyl(5.5, 5.5, pipeH, 14, '#f6f6f4', 0.45); exhaust.position.set(30, 228 + pipeH/2, -d/2 + 14);
      g.add(sink, basin, tapStem, tapArc, upL, upSeam, upH1, upH2, upR, upH3, hood, chim, exhaust);

    } else if (it.type === 'boiler') {
      const shelf = makeBox(w, 3, d, '#f4f4f2', 0.5); shelf.position.set(0, 82, 0);
      const bin = makeBox(24, 36, 22, '#22262b', 0.65); bin.position.set(0, 18, 0);
      const body = makeBox(32, 66, 24, '#f8fafc', 0.35); body.position.set(0, 158, -d/2 + 12);
      const blueBand = makeBox(32.5, 16, 24.5, '#3b82b6', 0.4); blueBand.position.set(0, 132, -d/2 + 12);
      const dial = makeCyl(4, 4, 2, 14, '#e2e8f0', 0.4); dial.rotation.x = Math.PI/2; dial.position.set(0, 134, -d/2 + 24.8);
      const flue = makeCyl(5, 5, Math.max(40, state.ceilingH - 190), 14, '#f1f5f9', 0.4);
      flue.position.set(0, 190 + Math.max(40, state.ceilingH - 190)/2, -d/2 + 12);
      g.add(shelf, bin, body, blueBand, dial, flue);

    } else if (it.type === 'fridge') {
      const botH = Math.max(40, Math.round(h * 0.38));
      const topH = Math.max(50, h - botH - 4);
      const fBot = makeMetalBox(w, botH, d, c, 0.30, 0.58, true); fBot.position.set(0, botH / 2 + 1, 0);
      const fTop = makeMetalBox(w, topH, d, c, 0.30, 0.58, true); fTop.position.set(0, botH + 3 + topH / 2, 0);
      const h1 = makeMetalBox(2.5, 24, 4, '#cfd6de', 0.2, 0.85); h1.position.set(-w/2 + 4, Math.min(botH - 12, 52), d/2 + 2);
      const h2 = makeMetalBox(2.5, 32, 4, '#cfd6de', 0.2, 0.85); h2.position.set(-w/2 + 4, botH + 28, d/2 + 2);
      g.add(fBot, fTop, h1, h2);

    } else if (it.type === 'cart') {
      for (const sx of [-w/2 + 4, w/2 - 4]) {
        for (const sz of [-d/2 + 4, d/2 - 4]) {
          const wheel = makeCyl(2.5, 2.5, 2.5, 10, '#1f2937', 0.7); wheel.position.set(sx, 2.5, sz);
          const post = makeBox(2.5, h - 6, 2.5, c, 0.4); post.position.set(sx, (h - 6)/2 + 5, sz);
          g.add(wheel, post);
        }
      }
      for (const ty of [10, 42, 74]) {
        const tray = makeBox(w - 2, 3, d - 2, c, 0.45); tray.position.set(0, ty, 0);
        const rimF = makeBox(w - 2, 5, 1.5, c, 0.45); rimF.position.set(0, ty + 2.5, d/2 - 1.5);
        const rimB = makeBox(w - 2, 5, 1.5, c, 0.45); rimB.position.set(0, ty + 2.5, -d/2 + 1.5);
        g.add(tray, rimF, rimB);
      }

    } else if (it.type === 'dining_table' || it.type === 'coffee_table') {
      addContactShadow(g, w, d);
      const top = makeRoundedBox(w, 4, d, it.type === 'coffee_table' ? 6 : 2, c, 0.48, 0.03, isOakCol ? oakTex3d : null);
      top.position.set(0, h - 2, 0); g.add(top);
      const apron = makeBox(w - 10, 4.5, d - 10, c, 0.5); apron.position.set(0, h - 6, 0); g.add(apron);
      const legW = it.type === 'dining_table' ? 7 : 4.5;
      for (const sx of [-w/2 + 7, w/2 - 7]) {
        for (const sz of [-d/2 + 7, d/2 - 7]) {
          const leg = makeBox(legW, h - 4, legW, c, 0.5); leg.position.set(sx, (h - 4)/2, sz); g.add(leg);
        }
      }
      if (it.type === 'coffee_table') {
        const lower = makeRoundedBox(w - 14, 2.5, d - 12, 4, c, 0.55, 0.02, isOakCol ? oakTex3d : null); lower.position.set(0, 14, 0);
        g.add(lower);
      }

    } else if (it.type === 'dining_chair') {
      addContactShadow(g, w, d);
      addDiningChair3D(g, 0, 0, -1, c);

    } else if (it.type === 'office_chair') {
      addContactShadow(g, w, d);
      addOfficeChair3D(g, 0, 0, -1, c);

    } else if (it.type === 'desk_basic' || it.type === 'desk_gaming' || it.type === 'desk_double') {
      addContactShadow(g, w, d);
      const top = makeRoundedBox(w, 4, d, 2, c, 0.50, 0.03, isOakCol ? oakTex3d : null);
      top.position.set(0, h - 2, 0); g.add(top);
      if (it.type === 'desk_basic') {
        for (const sx of [-w/2 + 16, w/2 - 16]) {
          for (const tilt of [-0.24, 0.24]) {
            const leg = makeBox(4, h, 4, '#1f2328', 0.5);
            leg.position.set(sx, (h - 4)/2, tilt * 62); leg.rotation.x = tilt; g.add(leg);
          }
          const bar = makeBox(3, 3, d - 16, '#1f2328', 0.5); bar.position.set(sx, 22, 0); g.add(bar);
        }
      } else {
        const drawerUnit = makeBox(36, h - 4, d - 4, '#f4f4f2', 0.45);
        drawerUnit.position.set(w/2 - 20, (h - 4)/2, 0); g.add(drawerUnit);
        for (let dy = 14; dy < h - 8; dy += 13) {
          const seam = makeBox(34, 1, 1, '#cbd5e1', 0.5); seam.position.set(w/2 - 20, dy, (d - 4)/2 + 0.4); g.add(seam);
        }
        for (const sz of [-d/2 + 8, d/2 - 8]) {
          const leg = makeCyl(2, 2, h - 4, 10, '#272a30', 0.35, 0.6); leg.position.set(-w/2 + 10, (h - 4)/2, sz); g.add(leg);
          if (it.type === 'desk_double') {
            const midLeg = makeCyl(2, 2, h - 4, 10, '#272a30', 0.35, 0.6); midLeg.position.set(0, (h - 4)/2, sz); g.add(midLeg);
          }
        }
      }

    } else if (it.type === 'desk_setup_single') {
      const monW = Math.min(62, Math.max(44, w - 8));
      const stand = makeBox(14, 12, 10, '#1f2937', 0.4); stand.position.set(0, 6, -d/2 + 9);
      const mon1 = makeBox(monW, 34, 2.5, '#111827', 0.3); mon1.position.set(0, 26, -d/2 + 10);
      const scr1 = new THREE.Mesh(
        new THREE.BoxGeometry(monW - 4, 30, 0.8),
        new THREE.MeshStandardMaterial({ map: screenTexGaming3d, emissive: '#1e3a8a', emissiveIntensity: 0.16, roughness: 0.25 })
      );
      scr1.position.set(0, 26, -d/2 + 11.5);
      const pad = makeBox(Math.min(66, w - 4), 0.6, 26, '#1e293b', 0.9); pad.position.set(0, 0.3, d/2 - 14);
      const kb = makeBox(36, 1.5, 13, '#0f172a', 0.5); kb.position.set(-7, 1.2, d/2 - 14);
      const mouse = makeRoundedBox(6, 2.5, 10, 2, '#334155', 0.4); mouse.position.set(20, 1.5, d/2 - 13);
      g.add(stand, mon1, scr1, pad, kb, mouse);

    } else if (it.type === 'desk_setup_gaming') {
      const stand1 = makeBox(14, 12, 10, '#1f2937', 0.4); stand1.position.set(-14, 6, -d/2 + 9);
      const mon1 = makeBox(60, 34, 2.5, '#111827', 0.3); mon1.position.set(-14, 26, -d/2 + 10);
      const scr1 = new THREE.Mesh(new THREE.BoxGeometry(56, 30, 0.8), new THREE.MeshStandardMaterial({ map: screenTexGaming3d, emissive: '#1e3a8a', emissiveIntensity: 0.16, roughness: 0.25 }));
      scr1.position.set(-14, 26, -d/2 + 11.5);
      const mon2 = makeBox(42, 28, 2.5, '#111827', 0.3); mon2.position.set(34, 24, -d/2 + 15); mon2.rotation.y = -0.35;
      const scr2 = new THREE.Mesh(new THREE.BoxGeometry(38, 24, 0.8), new THREE.MeshStandardMaterial({ map: screenTexGaming3d, emissive: '#1e3a8a', emissiveIntensity: 0.16, roughness: 0.25 }));
      scr2.position.set(33.4, 24, -d/2 + 16.3); scr2.rotation.y = -0.35;
      const pad = makeBox(70, 0.6, 26, '#1e293b', 0.9); pad.position.set(-6, 0.3, d/2 - 14);
      const kb = makeBox(36, 1.5, 13, '#0f172a', 0.5); kb.position.set(-14, 1.2, d/2 - 14);
      const mouse = makeRoundedBox(6, 2.5, 10, 2, '#334155', 0.4); mouse.position.set(16, 1.5, d/2 - 13);
      g.add(stand1, mon1, scr1, mon2, scr2, pad, kb, mouse);

    } else if (it.type === 'laptop') {
      const lapBase = makeBox(Math.min(w, 34), 1.5, Math.min(d, 23), '#94a3b8', 0.35, 0.5); lapBase.position.set(0, 0.8, 2);
      const lapScr = makeBox(Math.min(w, 34), Math.max(18, h - 2), 1.2, '#334155', 0.3); lapScr.position.set(0, Math.max(10, h * 0.5), -d/2 + 4); lapScr.rotation.x = -0.2;
      g.add(lapBase, lapScr);

    } else if (it.type === 'pc_tower') {
      const pc = makeBox(w, h, d, c || '#181b20', 0.35, 0.3); pc.position.set(0, h / 2, 0);
      const led1 = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 1, 14), new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 0.45 }));
      led1.rotation.x = Math.PI/2; led1.position.set(0, h * 0.36, d / 2 + 0.5);
      const led2 = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 1, 14), new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 0.45 }));
      led2.rotation.x = Math.PI/2; led2.position.set(0, h * 0.68, d / 2 + 0.5);
      g.add(pc, led1, led2);

    } else if (it.type === 'tv_stand') {
      addContactShadow(g, w, d);
      const kick = makeBox(w - 4, 4, d - 4, '#cbd5e1', 0.5); kick.position.set(0, 2, 0);
      const body = makeBox(w, h - 4, d, c, 0.25, 0.08); body.position.set(0, 4 + (h - 4)/2, 0);
      g.add(kick, body);
      for (const sx of [-w/6, w/6]) {
        const seam = makeBox(1.2, h - 5, 1, '#94a3b8', 0.5); seam.position.set(sx, 4 + (h - 4)/2, d/2 + 0.4); g.add(seam);
      }

    } else if (it.type === 'tv_wall') {
      const mount = makeMetalBox(36, 24, 4, '#64748b', 0.35, 0.6); mount.position.set(0, h/2, -d/2 + 2);
      const frame = makeMetalBox(w, h, 3, '#a8b0ba', 0.24, 0.72); frame.position.set(0, h/2, 1);
      const scr = makeBox(w - 3.5, h - 3.5, 1, '#14181f', 0.14, 0.2); scr.position.set(0, h/2, 2.8);
      g.add(mount, frame, scr);

    } else if (it.type === 'wardrobe_6') {
      addContactShadow(g, w, d);
      const kick = makeBox(w, 6, d - 3, '#e2e8f0', 0.5); kick.position.set(0, 3, -1.5);
      const body = makeBox(w, h - 6, d, c, 0.45); body.position.set(0, 6 + (h - 6)/2, 0);
      g.add(kick, body);
      const doorW = w / 6;
      for (let i = 1; i < 6; i++) {
        const seam = makeBox(1, h - 8, 1, '#cbd5e1', 0.5); seam.position.set(-w/2 + i * doorW, 6 + (h - 6)/2, d/2 + 0.4); g.add(seam);
      }
      const mirL = makeMirrorPane(doorW - 1, h - 10, 1.5); mirL.position.set(-doorW/2, 6 + (h - 6)/2, d/2 + 0.8);
      const mirR = makeMirrorPane(doorW - 1, h - 10, 1.5); mirR.position.set(doorW/2, 6 + (h - 6)/2, d/2 + 0.8);
      g.add(mirL, mirR);
      for (const hx of [-doorW * 2.1, -doorW * 1.9, doorW * 1.9, doorW * 2.1]) {
        const mh = makeBox(1.8, 72, 2, '#cbd5e1', 0.3, 0.7); mh.position.set(hx, 90, d/2 + 1.5); g.add(mh);
      }

    } else if (it.type === 'nightstand') {
      const body = makeBox(w, h, d, c, 0.45); body.position.set(0, h/2, 0); g.add(body);
      const drSeam = makeBox(w - 4, 1.2, 1, '#cbd5e1', 0.5); drSeam.position.set(0, h * 0.52, d/2 + 0.4);
      const h1 = makeBox(14, 2, 2.5, '#94a3b8', 0.25, 0.8); h1.position.set(0, h * 0.74, d/2 + 1.5);
      const h2 = makeBox(14, 2, 2.5, '#94a3b8', 0.25, 0.8); h2.position.set(0, h * 0.28, d/2 + 1.5);
      g.add(drSeam, h1, h2);
      if (it.hasLamp) {
        const lBase = makeCyl(7, 8, 2.5, 16, '#eab308', 0.3); lBase.position.set(0, h + 1.25, 0);
        const lStem = makeCyl(1.8, 2, 14, 12, '#eab308', 0.3); lStem.position.set(0, h + 9, 0);
        const lMat = new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#f59e0b', emissiveIntensity: 0.22, roughness: 0.25 });
        lMat.userData = { dynamicLight: 'nightstand', room: it.room };
        const lDome = new THREE.Mesh(
          new THREE.SphereGeometry(9, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.65),
          lMat
        );
        lDome.position.set(0, h + 16, 0);
        g.add(lBase, lStem, lDome);
      }

    } else if (it.type === 'table_lamp') {
      const lBase = makeCyl(7, 8, 2.5, 16, '#eab308', 0.3); lBase.position.set(0, 1.25, 0);
      const lStem = makeCyl(1.8, 2, 14, 12, '#eab308', 0.3); lStem.position.set(0, 9, 0);
      const lMat = new THREE.MeshStandardMaterial({ color: c || '#facc15', emissive: '#f59e0b', emissiveIntensity: 0.22, roughness: 0.25 });
      lMat.userData = { dynamicLight: 'table_lamp', room: it.room };
      const lDome = new THREE.Mesh(
        new THREE.SphereGeometry(9, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.65),
        lMat
      );
      lDome.position.set(0, 16, 0);
      g.add(lBase, lStem, lDome);

    } else if (it.type === 'desk_lamp') {
      // Lampada da scrivania snodata a pantografo (stile Tertial bianco)
      const lampCol = c || '#f3f4f6';
      const armMat = new THREE.MeshStandardMaterial({ color: lampCol, roughness: 0.38, metalness: 0.12 });
      const jointMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.32, metalness: 0.65 });
      const slotMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.55 });
      const springMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.25, metalness: 0.85 });

      const addStrut = (p1, p2, r = 0.36, mat = armMat) => {
        const dir = new THREE.Vector3().subVectors(p2, p1);
        const len = dir.length();
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
        mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        mesh.castShadow = true;
        g.add(mesh);
        return mesh;
      };

      const baseR = Math.min(w * 0.44, d * 0.28, 7.6);
      const baseZ = -d / 2 + baseR + 0.4;
      const elbowZ = -d / 2 + 3.8;
      const elbowY = h * 0.54;
      const topZ = d / 2 - 11.2;
      const topY = h * 0.86;

      // Base tonda ampia pesata + collare centrale e perno (entro -d/2)
      const roundBase = new THREE.Mesh(new THREE.CylinderGeometry(baseR * 0.94, baseR, 1.5, 28), armMat);
      roundBase.position.set(0, 0.75, baseZ);
      roundBase.castShadow = true; roundBase.receiveShadow = true;
      const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 3.2, 1.3, 24), armMat);
      baseCollar.position.set(0, 2.0, baseZ);
      const clampPost = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 3.8, 14), armMat);
      clampPost.position.set(0, 3.5, baseZ);
      const basePivot = new THREE.Vector3(0, 5.1, baseZ);
      const elbowPivot = new THREE.Vector3(0, elbowY, elbowZ);
      const headPivot = new THREE.Vector3(0, topY, topZ);
      g.add(roundBase, baseCollar, clampPost);

      // Coppia di bracci inferiori paralleli + molla laterale
      for (const sx of [-0.75, 0.75]) {
        addStrut(new THREE.Vector3(sx, basePivot.y, basePivot.z + 0.5), new THREE.Vector3(sx, elbowPivot.y, elbowPivot.z + 0.5), 0.34, armMat);
        addStrut(new THREE.Vector3(sx, basePivot.y, basePivot.z - 0.7), new THREE.Vector3(sx, elbowPivot.y, elbowPivot.z - 0.7), 0.28, armMat);
      }
      addStrut(new THREE.Vector3(1.15, basePivot.y + 3, basePivot.z - 0.2), new THREE.Vector3(1.15, elbowPivot.y * 0.65, (basePivot.z + elbowPivot.z) * 0.5), 0.44, springMat);

      // Snodo gomito + cavetto curvo (entro -d/2)
      const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 2.6, 12), jointMat);
      elbowJoint.rotation.z = Math.PI / 2;
      elbowJoint.position.copy(elbowPivot);
      g.add(elbowJoint);

      const cordElbow = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, elbowPivot.y - 2, elbowPivot.z - 0.6),
        new THREE.Vector3(0, elbowPivot.y + 3.0, elbowPivot.z - 0.3),
        new THREE.Vector3(0, elbowPivot.y + 1.2, elbowPivot.z + 2.2)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(cordElbow, 10, 0.22, 6, false), armMat));

      // Coppia di bracci superiori paralleli + molla superiore
      for (const sx of [-0.7, 0.7]) {
        addStrut(new THREE.Vector3(sx, elbowPivot.y + 0.6, elbowPivot.z), new THREE.Vector3(sx, headPivot.y + 0.6, headPivot.z), 0.32, armMat);
        addStrut(new THREE.Vector3(sx, elbowPivot.y - 0.7, elbowPivot.z), new THREE.Vector3(sx, headPivot.y - 0.7, headPivot.z), 0.26, armMat);
      }
      addStrut(new THREE.Vector3(-1.05, elbowPivot.y + 1.4, elbowPivot.z + 2), new THREE.Vector3(-1.05, (elbowPivot.y + headPivot.y) * 0.52, (elbowPivot.z + headPivot.z) * 0.5), 0.4, springMat);

      // Testa lampada snodata a campana (entro +d/2)
      const headGroup = new THREE.Group();
      headGroup.position.set(0, headPivot.y - 1.0, headPivot.z + 3.0);
      headGroup.rotation.x = -0.52;

      const neckBracket = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 3.6), jointMat);
      neckBracket.position.set(0, 2.2, -2.2);
      headGroup.add(neckBracket);

      const cordTop = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 2.8, -3.2),
        new THREE.Vector3(0, 6.2, -1.6),
        new THREE.Vector3(0, 5.2, 0)
      ]);
      headGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cordTop, 10, 0.22, 6, false), armMat));

      // Profilo esterno campana + collo superiore cilindrico
      const shadePts = [
        new THREE.Vector2(0.01, 5.2),
        new THREE.Vector2(2.2, 5.0),
        new THREE.Vector2(2.6, 4.2),
        new THREE.Vector2(2.6, 1.6),
        new THREE.Vector2(3.6, 0.8),
        new THREE.Vector2(6.5, -2.5),
        new THREE.Vector2(7.6, -5.6),
        new THREE.Vector2(7.2, -5.7),
        new THREE.Vector2(6.0, -2.6),
        new THREE.Vector2(2.3, 1.4),
        new THREE.Vector2(0.01, 1.4)
      ];
      const shadeMesh = new THREE.Mesh(new THREE.LatheGeometry(shadePts, 24), armMat);
      shadeMesh.castShadow = true;
      headGroup.add(shadeMesh);

      // Fessure di ventilazione sul collo superiore
      for (let si = 0; si < 6; si++) {
        const sa = (si * Math.PI * 2) / 6;
        const slot = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.8, 0.35), slotMat);
        slot.position.set(Math.sin(sa) * 2.55, 3.1, Math.cos(sa) * 2.55);
        slot.rotation.y = sa;
        headGroup.add(slot);
      }

      // Lampadina / diffusore caldo interno
      const bulbMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: '#fcd34d', emissiveIntensity: 0.45, roughness: 0.18 });
      bulbMat.userData = { dynamicLight: 'desk_lamp', room: it.room };
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(2.3, 14, 10), bulbMat);
      bulb.position.set(0, -2.5, 0);
      const innerGlowMat = new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false });
      innerGlowMat.userData = { dynamicLight: 'desk_lamp', room: it.room, isGlowCone: true };
      const innerGlow = new THREE.Mesh(
        new THREE.ConeGeometry(6.8, 5.8, 20, 1, true),
        innerGlowMat
      );
      innerGlow.position.set(0, -2.9, 0);
      headGroup.add(bulb, innerGlow);
      g.add(headGroup);

    } else if (it.type === 'dresser') {
      addContactShadow(g, w, d);
      const kick = makeBox(w - 2, 5, d - 2, '#cbd5e1', 0.5); kick.position.set(0, 2.5, 0);
      const body = makeBox(w, h - 7, d, c, 0.45); body.position.set(0, 5 + (h - 7)/2, 0);
      const top = makeBox(w + 2, 3, d + 2, c, 0.42); top.position.set(0, h - 1.5, 0);
      g.add(kick, body, top);
      for (const dy of [20, 40, 60]) {
        const seam = makeBox(w - 4, 1.2, 1, '#cbd5e1', 0.5); seam.position.set(0, dy - 8, d/2 + 0.4);
        const mhL = makeBox(8, 3, 2, '#94a3b8', 0.3, 0.7); mhL.position.set(-w * 0.22, dy, d/2 + 1.4);
        const mhR = makeBox(8, 3, 2, '#94a3b8', 0.3, 0.7); mhR.position.set(w * 0.22, dy, d/2 + 1.4);
        g.add(seam, mhL, mhR);
      }

    } else if (it.type === 'cabinet' || it.type === 'wall_cabinet' || it.type === 'shoe_rack') {
      if (it.type !== 'wall_cabinet') addContactShadow(g, w, d);
      const hasKick = it.type !== 'wall_cabinet';
      const baseOff = hasKick ? 5 : 0;
      if (hasKick) { const kick = makeBox(w - 2, 5, d - 3, '#cbd5e1', 0.5); kick.position.set(0, 2.5, -1); g.add(kick); }
      const body = makeBox(w, h - baseOff, d, c, 0.45); body.position.set(0, baseOff + (h - baseOff)/2, 0); g.add(body);
      if (it.type === 'shoe_rack') {
        for (let i = 1; i <= 2; i++) {
          const seam = makeBox(w - 4, 1.2, 1, '#94a3b8', 0.5); seam.position.set(0, baseOff + i * ((h - baseOff)/3), d/2 + 0.4); g.add(seam);
        }
        for (let i = 0; i < 3; i++) {
          const mh = makeBox(16, 2, 2, '#94a3b8', 0.3, 0.7); mh.position.set(0, baseOff + (i + 0.82) * ((h - baseOff)/3), d/2 + 1.4); g.add(mh);
        }
      } else {
        const doors = w >= 130 ? 3 : 2;
        for (let i = 1; i < doors; i++) {
          const seam = makeBox(1.2, h - baseOff - 2, 1, '#94a3b8', 0.5);
          seam.position.set(-w/2 + i * (w / doors), baseOff + (h - baseOff)/2, d/2 + 0.4); g.add(seam);
        }
        for (let i = 0; i < doors; i++) {
          const mh = makeBox(2, 16, 2.5, '#94a3b8', 0.3, 0.7);
          mh.position.set(-w/2 + (i + 0.5) * (w / doors) + (i % 2 === 0 ? 6 : -6), baseOff + (h - baseOff) * 0.55, d/2 + 1.5); g.add(mh);
        }
      }

    } else if (it.type === 'bookcase') {
      addContactShadow(g, w, d);
      const back = makeBox(w, h, 2, c, 0.55); back.position.set(0, h/2, -d/2 + 1);
      const sL = makeBox(3, h, d, c, 0.55); sL.position.set(-w/2 + 1.5, h/2, 0);
      const sR = makeBox(3, h, d, c, 0.55); sR.position.set(w/2 - 1.5, h/2, 0);
      g.add(back, sL, sR);
      const levels = Math.max(3, Math.round(h / 38));
      const bookCols = ['#256f6c', '#b45309', '#334155', '#7f1d1d', '#475569'];
      for (let i = 0; i <= levels; i++) {
        const sy = 2 + i * ((h - 4) / levels);
        const sh = makeBox(w - 4, 2.5, d - 1, c, 0.55); sh.position.set(0, sy, 0); g.add(sh);
        if (i < levels) {
          if (i % 2 === 0) {
            for (let b = 0; b < 5; b++) {
              const bh = 20 + ((i + b) % 3) * 4;
              const bk = makeBox(3.5, bh, d * 0.65, bookCols[(i + b) % bookCols.length], 0.75);
              bk.position.set(-w/2 + 12 + b * 4.5, sy + 1.25 + bh/2, 2); g.add(bk);
            }
          } else if (w > 60) {
            const box = makeRoundedBox(26, 22, d * 0.75, 3, '#d6cfc2', 0.85);
            box.position.set(w * 0.16, sy + 12.25, 1); g.add(box);
          }
        }
      }

    } else if (it.type === 'shelf') {
      if (it.id && it.id.includes('appendiabiti')) {
        const bar = makeBox(w, h, 3, c, 0.4); bar.position.set(0, h/2, -d/2 + 1.5); g.add(bar);
        for (let i = -2; i <= 2; i++) {
          const peg = makeCyl(1.5, 1.5, 7, 10, '#cbd5e1', 0.25, 0.8);
          peg.rotation.x = Math.PI/2; peg.position.set(i * (w * 0.18), h/2, 2); g.add(peg);
        }
      } else {
        const board = makeBox(w, h, d, c, 0.5, 0.03, isOakCol ? oakTex3d : null); board.position.set(0, h/2, 0);
        const brL = makeBox(1.6, 5, d * 0.68, '#374151', 0.45, 0.4); brL.position.set(-w * 0.34, -2.5, -d * 0.14);
        const brR = makeBox(1.6, 5, d * 0.68, '#374151', 0.45, 0.4); brR.position.set(w * 0.34, -2.5, -d * 0.14);
        const frOuter = makeBox(20, 26, 2.2, '#334155', 0.45); frOuter.position.set(-w * 0.22, h + 13, -d * 0.18);
        const frMat = makeBox(16, 22, 2.5, '#faf8f3', 0.85); frMat.position.set(-w * 0.22, h + 13, -d * 0.18 + 0.2);
        const frArt = makeBox(11, 16, 2.8, '#2b726f', 0.65); frArt.position.set(-w * 0.22, h + 13, -d * 0.18 + 0.3);
        const dec = makeCyl(4.5, 3.6, 13, 12, '#2d7d7a', 0.5); dec.position.set(w * 0.2, h + 6.5, 0);
        g.add(board, brL, brR, frOuter, frMat, frArt, dec);
      }

    } else if (it.type === 'wall_mirror' || it.type === 'mirror_tall') {
      const fr = makeBox(w, h, 3, '#475569', 0.4, 0.5); fr.position.set(0, h/2, 0);
      const gl = makeMirrorPane(w - 4, h - 4, 1); gl.position.set(0, h/2, 1.8);
      g.add(fr, gl);

    } else if (it.type === 'lamp_floor') {
      const base = makeCyl(14, 15, 3, 20, '#2b3038', 0.4, 0.6); base.position.y = 1.5;
      const pole = makeCyl(1.8, 1.8, h - 22, 12, '#2b3038', 0.35, 0.7); pole.position.y = (h - 22)/2 + 3;
      const shadeMat = new THREE.MeshStandardMaterial({ color: c, emissive: '#f59e0b', emissiveIntensity: 0.24, roughness: 0.6 });
      shadeMat.userData = { dynamicLight: 'lamp_floor', room: it.room };
      const shade = new THREE.Mesh(
        new THREE.CylinderGeometry(13, 18, 24, 20),
        shadeMat
      );
      shade.position.y = h - 12;
      g.add(base, pole, shade);

    } else if (it.type === 'plant') {
      // Monstera deliciosa da interno in vaso crema/greige
      addContactShadow(g, w * 0.85, d * 0.85);
      const s = Math.max(0.65, Math.min(w, d) / 42);
      const hs = Math.max(0.65, h / 105);
      const potH = 28 * hs;
      const pot = makeCyl(13.5 * s, 10.5 * s, potH, 22, '#dcd5c9', 0.78);
      pot.position.y = potH / 2;
      const soil = makeCyl(12.6 * s, 12.6 * s, 1.5, 20, '#3f2e21', 0.96);
      soil.position.y = potH - 1.5;
      g.add(pot, soil);

      // Forma foglia Monstera con intagli laterali (fenestrature)
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.bezierCurveTo(-5.5, 0.5, -10.5, 4.5, -10.8, 9.5);
      leafShape.lineTo(-4.8, 10.2);
      leafShape.lineTo(-10.6, 12.2);
      leafShape.bezierCurveTo(-10.2, 15.2, -9.2, 17.2, -8.5, 18.2);
      leafShape.lineTo(-3.8, 17.5);
      leafShape.lineTo(-7.6, 19.8);
      leafShape.bezierCurveTo(-5.2, 23.2, -1.8, 25.5, 0, 26.5);
      leafShape.bezierCurveTo(1.8, 25.5, 5.2, 23.2, 7.6, 19.8);
      leafShape.lineTo(3.8, 17.5);
      leafShape.lineTo(8.5, 18.2);
      leafShape.bezierCurveTo(9.2, 17.2, 10.2, 15.2, 10.6, 12.2);
      leafShape.lineTo(4.8, 10.2);
      leafShape.lineTo(10.8, 9.5);
      leafShape.bezierCurveTo(10.5, 4.5, 5.5, 0.5, 0, 0);

      const leafGeo = new THREE.ExtrudeGeometry(leafShape, { depth: 0.35, bevelEnabled: false, curveSegments: 6 });
      const stemMat = new THREE.MeshStandardMaterial({ color: '#335c36', roughness: 0.7 });
      const leafMatDark = new THREE.MeshStandardMaterial({ color: c, roughness: 0.48, metalness: 0.02 });
      const leafMatMid = new THREE.MeshStandardMaterial({ color: '#457a4e', roughness: 0.46, metalness: 0.02 });

      const fronds = [
        { ang: 0.2,  r: 13, topY: 98, leafScale: 1.08, tilt: 0.85, mat: leafMatDark },
        { ang: 1.5,  r: 15, topY: 88, leafScale: 1.00, tilt: 0.92, mat: leafMatMid },
        { ang: 2.7,  r: 14, topY: 94, leafScale: 1.05, tilt: 0.88, mat: leafMatDark },
        { ang: 3.9,  r: 15, topY: 82, leafScale: 0.96, tilt: 0.95, mat: leafMatMid },
        { ang: 5.1,  r: 13, topY: 90, leafScale: 1.02, tilt: 0.86, mat: leafMatDark },
        { ang: 0.85, r: 16, topY: 64, leafScale: 0.80, tilt: 1.05, mat: leafMatMid },
        { ang: 2.1,  r: 17, topY: 58, leafScale: 0.76, tilt: 1.08, mat: leafMatDark },
        { ang: 3.3,  r: 16, topY: 62, leafScale: 0.78, tilt: 1.02, mat: leafMatMid },
        { ang: 4.55, r: 15, topY: 54, leafScale: 0.72, tilt: 1.12, mat: leafMatDark }
      ];

      for (const f of fronds) {
        const bx = Math.cos(f.ang) * 2.2 * s;
        const bz = Math.sin(f.ang) * 2.2 * s;
        const tx = Math.cos(f.ang) * f.r * s;
        const tz = Math.sin(f.ang) * f.r * s;
        const ty = f.topY * hs;
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(bx, potH - 1.5, bz),
          new THREE.Vector3(tx * 0.48, potH + (ty - potH) * 0.62, tz * 0.48),
          new THREE.Vector3(tx, ty, tz)
        );
        const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.55 * s, 6, false), stemMat);
        stem.castShadow = true;
        g.add(stem);

        const leafPivot = new THREE.Group();
        leafPivot.position.set(tx, ty, tz);
        leafPivot.rotation.y = -f.ang + Math.PI / 2;
        const leafMesh = new THREE.Mesh(leafGeo, f.mat);
        leafMesh.scale.set(f.leafScale * s, f.leafScale * hs, 1);
        leafMesh.rotation.x = f.tilt;
        leafMesh.castShadow = true;
        leafMesh.receiveShadow = true;
        leafPivot.add(leafMesh);
        g.add(leafPivot);
      }

    } else if (it.type === 'plant_ivy') {
      // Piantina di edera cadente in vaso con foglie palmate a 5 lobi; i tralci escono oltre il bordo +Z
      const s = Math.max(0.65, Math.min(w, d) / 20);
      const hs = Math.max(0.65, h / 30);
      const potH = 14 * hs;
      const pot = makeCyl(6.4 * s, 4.9 * s, potH, 20, '#dfd8cc', 0.78);
      pot.position.y = potH / 2;
      const potRim = makeCyl(6.8 * s, 6.6 * s, 1.6 * hs, 20, '#ebe5da', 0.75);
      potRim.position.y = potH - 0.8 * hs;
      const soil = makeCyl(5.9 * s, 5.9 * s, 1.2, 18, '#3f2e21', 0.96);
      soil.position.y = potH - 1.0;
      g.add(pot, potRim, soil);

      // Foglia vera di edera (Hedera) a 5 lobi con ExtrudeGeometry sottile
      const ivyShape = new THREE.Shape();
      ivyShape.moveTo(0, 0);
      ivyShape.lineTo(-1.35, 0.35);
      ivyShape.lineTo(-1.85, 1.25);
      ivyShape.lineTo(-0.95, 1.35);
      ivyShape.lineTo(-1.45, 2.35);
      ivyShape.lineTo(-0.55, 2.25);
      ivyShape.lineTo(0, 3.45);
      ivyShape.lineTo(0.55, 2.25);
      ivyShape.lineTo(1.45, 2.35);
      ivyShape.lineTo(0.95, 1.35);
      ivyShape.lineTo(1.85, 1.25);
      ivyShape.lineTo(1.35, 0.35);
      ivyShape.closePath();

      const ivyLeafGeo = new THREE.ExtrudeGeometry(ivyShape, { depth: 0.16, bevelEnabled: false });
      const ivyMatA = new THREE.MeshStandardMaterial({ color: c || '#2f6038', roughness: 0.48, metalness: 0.02 });
      const ivyMatB = new THREE.MeshStandardMaterial({ color: '#4f8654', roughness: 0.46, metalness: 0.02 });
      const ivyMatC = new THREE.MeshStandardMaterial({ color: '#6ba068', roughness: 0.45, metalness: 0.02 });
      const vineMat = new THREE.MeshStandardMaterial({ color: '#335935', roughness: 0.72 });
      const ivyMats = [ivyMatA, ivyMatB, ivyMatC];

      // Cespo folto e morbido sopra il vaso (16 foglie con piccioli)
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI * 2) / 16 + (i % 2) * 0.18;
        const r = (1.6 + (i % 3) * 1.9) * s;
        const py = potH + (1.4 + (i % 4) * 1.1) * hs;
        const pivot = new THREE.Group();
        pivot.position.set(Math.cos(a) * r, py, Math.sin(a) * r);
        pivot.rotation.y = -a + Math.PI / 2;
        const lf = new THREE.Mesh(ivyLeafGeo, ivyMats[i % 3]);
        lf.scale.setScalar((0.82 + (i % 3) * 0.16) * s);
        lf.rotation.x = 0.85 + (i % 3) * 0.18;
        lf.castShadow = true;
        pivot.add(lf);
        g.add(pivot);
      }

      // 7 tralci cadenti sul fronte (+Z >= 10.6*s prima di scendere sotto y=0, così non attraversano mai mensole o pensili)
      const vines = [
        { xOff: -5.4, zClear: 10.8, drop: 20, sway: -0.9, leaves: 6 },
        { xOff: -3.6, zClear: 11.4, drop: 27, sway: -0.5, leaves: 7 },
        { xOff: -1.7, zClear: 11.8, drop: 33, sway: -0.2, leaves: 8 },
        { xOff:  0.1, zClear: 12.1, drop: 37, sway:  0.3, leaves: 9 },
        { xOff:  2.0, zClear: 11.6, drop: 30, sway:  0.5, leaves: 8 },
        { xOff:  3.8, zClear: 11.2, drop: 24, sway:  0.8, leaves: 7 },
        { xOff:  5.5, zClear: 10.8, drop: 18, sway:  1.0, leaves: 6 }
      ];
      for (let vi = 0; vi < vines.length; vi++) {
        const v = vines[vi];
        const startX = v.xOff * 0.45 * s;
        const midX = v.xOff * 0.88 * s;
        const zClear = v.zClear * s;
        const endY = (potH - v.drop) * hs;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(startX, potH + 0.5 * hs, 2.2 * s),
          new THREE.Vector3(midX, potH + 2.4 * hs, 6.8 * s),
          new THREE.Vector3(v.xOff * s, potH * 0.65, zClear),
          new THREE.Vector3((v.xOff + v.sway * 0.8) * s, 2.0, zClear + 0.8 * s),
          new THREE.Vector3((v.xOff + v.sway * 0.3) * s, endY * 0.5, zClear + 1.2 * s),
          new THREE.Vector3((v.xOff + v.sway) * s, endY, zClear + 0.9 * s)
        ]);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.24 * s, 6, false), vineMat);
        tube.castShadow = true;
        g.add(tube);

        for (let k = 1; k <= v.leaves; k++) {
          const t = 0.18 + (k / (v.leaves + 0.4)) * 0.82;
          const pt = curve.getPoint(t);
          const lfPivot = new THREE.Group();
          lfPivot.position.copy(pt);
          const sideSign = k % 2 === 0 ? 1 : -1;
          lfPivot.rotation.set(0.35 + t * 0.3, sideSign * 0.55, sideSign * 0.45);
          const lf = new THREE.Mesh(ivyLeafGeo, ivyMats[(k + vi) % 3]);
          const lfScale = (1.02 - t * 0.44) * s;
          lf.scale.set(lfScale, lfScale, 1);
          // Foglia rivolta verso il basso e verso l'esterno
          lf.rotation.x = Math.PI * 0.72;
          lf.castShadow = true;
          lfPivot.add(lf);
          g.add(lfPivot);
        }
      }

    } else if (it.type === 'plant_cactus') {
      // Cactus colonnare in vaso di terracotta
      addContactShadow(g, w * 0.85, d * 0.85);
      const s = Math.max(0.6, Math.min(w, d) / 26);
      const hs = Math.max(0.45, h / 78);
      const potH = 22 * hs;
      const pot = makeCyl(9.5 * s, 7.2 * s, potH, 18, '#c87d55', 0.82);
      pot.position.y = potH / 2;
      const rim = makeCyl(10.1 * s, 9.8 * s, 2.2 * hs, 18, '#c87d55', 0.8);
      rim.position.y = potH - 1.1 * hs;
      const soil = makeCyl(9.0 * s, 9.0 * s, 1.4, 16, '#8c7862', 0.96);
      soil.position.y = potH - 1.2;
      g.add(pot, rim, soil);

      const cacMat = new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 });
      const trunkR = 4.2 * s;
      const trunkH = Math.max(12, h - potH - trunkR);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(trunkR * 0.94, trunkR, trunkH, 12), cacMat);
      trunk.position.y = potH + trunkH / 2 - 1;
      trunk.castShadow = true; trunk.receiveShadow = true;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(trunkR * 0.94, 12, 10), cacMat);
      cap.position.y = potH + trunkH - 1;
      cap.castShadow = true;
      g.add(trunk, cap);

      // Bracci laterali asimmetrici
      const arms = [
        { side: -1, yOff: trunkH * 0.42, armH: trunkH * 0.36, reach: 7.2 * s, r: trunkR * 0.72 },
        { side:  1, yOff: trunkH * 0.58, armH: trunkH * 0.28, reach: 6.4 * s, r: trunkR * 0.68 }
      ];
      for (const arm of arms) {
        const baseY = potH + arm.yOff;
        const horiz = new THREE.Mesh(new THREE.CylinderGeometry(arm.r, arm.r, arm.reach, 10), cacMat);
        horiz.rotation.z = Math.PI / 2;
        horiz.position.set(arm.side * arm.reach * 0.5, baseY, 0);
        horiz.castShadow = true;
        const elbow = new THREE.Mesh(new THREE.SphereGeometry(arm.r, 10, 8), cacMat);
        elbow.position.set(arm.side * arm.reach, baseY, 0);
        const vert = new THREE.Mesh(new THREE.CylinderGeometry(arm.r * 0.92, arm.r, arm.armH, 10), cacMat);
        vert.position.set(arm.side * arm.reach, baseY + arm.armH / 2, 0);
        vert.castShadow = true;
        const topCap = new THREE.Mesh(new THREE.SphereGeometry(arm.r * 0.92, 10, 8), cacMat);
        topCap.position.set(arm.side * arm.reach, baseY + arm.armH, 0);
        g.add(horiz, elbow, vert, topCap);
      }

    } else if (it.type === 'vanity') {
      const kick = makeBox(w - 4, 8, d - 6, '#ddd7c5', 0.5); kick.position.set(0, 4, -2);
      const body = makeBox(w, 72, d - 2, c, 0.45); body.position.set(0, 44, -1);
      const seam = makeBox(1.2, 68, 1, '#c9c2ae', 0.5); seam.position.set(0, 44, d/2 - 1.4);
      const kL = makeMetalBox(2.5, 10, 2.5, '#cfd6de', 0.18, 0.85); kL.position.set(-5, 62, d/2 + 0.5);
      const kR = makeMetalBox(2.5, 10, 2.5, '#cfd6de', 0.18, 0.85); kR.position.set(5, 62, d/2 + 0.5);
      const towelBar = makeMetalCyl(1, 1, d - 10, 8, '#cfd6de', 0.18, 0.85); towelBar.rotation.x = Math.PI/2; towelBar.position.set(-w/2 - 2.5, 68, 0);
      const top = makeBox(w + 2, 6, d + 3, '#ffffff', 0.22); top.position.set(0, 83, 1);
      const bowl = makeCyl(20, 15, 2, 20, '#e2e8f0', 0.25); bowl.scale.set(1.3, 1, 0.75); bowl.position.set(0, 86, 2);
      const tapStem = makeMetalCyl(1.6, 2, 13, 10, '#cfd6de', 0.18, 0.85); tapStem.position.set(0, 92, -d/2 + 8);
      const tapSpout = makeMetalBox(2.5, 2.5, 10, '#cfd6de', 0.18, 0.85); tapSpout.position.set(0, 98, -d/2 + 12);
      const soap = makeBox(6, 9, 6, '#1f2937', 0.4); soap.position.set(-w/2 + 11, 90.5, -d/2 + 10);
      const miniPlant = makeCyl(4, 3, 7, 10, '#4e7a51', 0.8); miniPlant.position.set(w/2 - 11, 89.5, -d/2 + 10);
      g.add(kick, body, seam, kL, kR, towelBar, top, bowl, tapStem, tapSpout, soap, miniPlant);

    } else if (it.type === 'vanity_mirror') {
      const mirBack = makeBox(w, Math.max(40, h - 4), Math.max(10, d - 10), c, 0.45);
      mirBack.position.set(0, (h - 4) / 2, -d / 2 + Math.max(5, (d - 10) / 2));
      const mirGlass = makeMirrorPane(w * 0.62, Math.max(36, h - 8), 1.5);
      mirGlass.position.set(-w * 0.16, (h - 4) / 2, -d / 2 + Math.max(10, d - 10) + 0.5);
      const sideCabSeam = makeBox(1.2, Math.max(38, h - 6), 1, '#c9c2ae', 0.5);
      sideCabSeam.position.set(w * 0.16, (h - 4) / 2, -d / 2 + Math.max(10, d - 10) + 0.4);
      const canopy = makeBox(w, 4, d, c, 0.45); canopy.position.set(0, h - 2, 0);
      const spot1 = makeCyl(3, 3, 1.5, 12, '#fef08a', 0.2); spot1.position.set(-w * 0.2, h - 4.5, d / 2 - 4);
      const spot2 = makeCyl(3, 3, 1.5, 12, '#fef08a', 0.2); spot2.position.set(w * 0.12, h - 4.5, d / 2 - 4);
      g.add(mirBack, mirGlass, sideCabSeam, canopy, spot1, spot2);

    } else if (it.type === 'wc' || it.type === 'sanitary') {
      const ped = makeCyl(12, 14, 26, 16, '#ffffff', 0.25); ped.scale.set(0.95, 1, 1.25); ped.position.set(0, 13, 0);
      const bowl = makeCyl(w * 0.47, w * 0.38, 16, 20, '#ffffff', 0.22); bowl.scale.set(1, 1, d / w); bowl.position.set(0, 32, 0);
      const inner = makeCyl(w * 0.34, w * 0.3, 2, 16, '#e2e8f0', 0.3); inner.scale.set(1, 1, (d * 0.65) / w); inner.position.set(0, 39.5, 2);
      g.add(ped, bowl, inner);
      if (it.type === 'wc') {
        const lid = makeCyl(w * 0.45, w * 0.45, 3, 20, '#c99652', 0.45); lid.scale.set(1, 1, (d - 6) / w); lid.position.set(0, 41.5, 1);
        const flush = makeBox(22, 14, 2, '#f8fafc', 0.3); flush.position.set(0, 102, -d/2 - 1);
        g.add(lid, flush);
      } else {
        const tap = makeCyl(1.6, 2, 9, 10, '#cbd5e1', 0.2, 0.9); tap.position.set(0, 44, -d/2 + 8); g.add(tap);
      }

    } else if (it.type === 'shower') {
      const tray = makeBox(w, 6, d, '#ffffff', 0.25); tray.position.y = 3;
      const drain = makeCyl(4, 4, 0.8, 12, '#94a3b8', 0.25, 0.8); drain.position.set(0, 6.2, 0);
      const glassMat = new THREE.MeshStandardMaterial({ color: '#bde0f0', transparent: true, opacity: 0.3, roughness: 0.08 });
      const g1 = new THREE.Mesh(new THREE.BoxGeometry(w - 2, h - 8, 2), glassMat); g1.position.set(0, h/2 + 2, d/2 - 1.5);
      const g2 = new THREE.Mesh(new THREE.BoxGeometry(2, h - 8, d - 2), glassMat); g2.position.set(w/2 - 1.5, h/2 + 2, 0);
      const g3 = new THREE.Mesh(new THREE.BoxGeometry(2, h - 8, d - 2), glassMat); g3.position.set(-w/2 + 1.5, h/2 + 2, 0);
      const frameMat = '#b4bcc6';
      const p1 = makeMetalBox(3.5, h, 3.5, frameMat, 0.22, 0.80); p1.position.set(-w/2 + 1.8, h/2, d/2 - 1.8);
      const p2 = makeMetalBox(3.5, h, 3.5, frameMat, 0.22, 0.80); p2.position.set(w/2 - 1.8, h/2, d/2 - 1.8);
      const p3 = makeMetalBox(3.5, h, 3.5, frameMat, 0.22, 0.80); p3.position.set(w/2 - 1.8, h/2, -d/2 + 1.8);
      const p4 = makeMetalBox(3.5, h, 3.5, frameMat, 0.22, 0.80); p4.position.set(-w/2 + 1.8, h/2, -d/2 + 1.8);
      const topRail1 = makeMetalBox(w, 3.5, 3.5, frameMat, 0.22, 0.80); topRail1.position.set(0, h - 1.8, d/2 - 1.8);
      const topRail2 = makeMetalBox(3.5, 3.5, d, frameMat, 0.22, 0.80); topRail2.position.set(w/2 - 1.8, h - 1.8, 0);
      const topRail3 = makeMetalBox(3.5, 3.5, d, frameMat, 0.22, 0.80); topRail3.position.set(-w/2 + 1.8, h - 1.8, 0);
      const handle = makeMetalBox(2.5, 22, 6, '#cfd6de', 0.18, 0.85); handle.position.set(-w * 0.15, 105, d/2 + 1);
      const mixer = makeMetalBox(20, 4.5, 4.5, '#cfd6de', 0.18, 0.85); mixer.position.set(0, 105, -d/2 + 2.5);
      const knobL = makeMetalCyl(1.6, 1.6, 3.2, 10, '#cfd6de', 0.18, 0.85); knobL.rotation.x = Math.PI/2; knobL.position.set(-8, 105, -d/2 + 5);
      const knobR = makeMetalCyl(1.6, 1.6, 3.2, 10, '#cfd6de', 0.18, 0.85); knobR.rotation.x = Math.PI/2; knobR.position.set(8, 105, -d/2 + 5);
      const rail = makeMetalCyl(1.1, 1.1, 88, 10, '#cfd6de', 0.18, 0.85); rail.position.set(0, 149, -d/2 + 2.5);
      const arm = makeMetalCyl(1.0, 1.0, 22, 10, '#cfd6de', 0.18, 0.85); arm.rotation.x = Math.PI/2; arm.position.set(0, 193, -d/2 + 13.5);
      const showerHead = makeMetalCyl(10, 10, 1.8, 20, '#cfd6de', 0.18, 0.85); showerHead.position.set(0, 191, -d/2 + 22);
      g.add(tray, drain, g1, g2, g3, p1, p2, p3, p4, topRail1, topRail2, topRail3, handle, mixer, knobL, knobR, rail, arm, showerHead);

    } else if (it.type === 'washer') {
      const mach = makeBox(w, h, d, '#ffffff', 0.38); mach.position.y = h / 2;
      const panel = makeBox(w - 2, 14, 1.5, '#e2e8f0', 0.4); panel.position.set(0, h - 9, d/2 + 0.3);
      const knob = makeCyl(3.5, 3.5, 2.5, 14, '#94a3b8', 0.3, 0.6); knob.rotation.x = Math.PI/2; knob.position.set(4, h - 9, d/2 + 1.4);
      const doorRing = makeCyl(18, 18, 3, 24, '#e2e8f0', 0.35); doorRing.rotation.x = Math.PI/2; doorRing.position.set(0, h * 0.52, d/2 + 0.6);
      const doorGlass = makeCyl(13, 13, 3.5, 20, '#334155', 0.15, 0.3); doorGlass.rotation.x = Math.PI/2; doorGlass.position.set(0, h * 0.52, d/2 + 0.8);
      g.add(mach, panel, knob, doorRing, doorGlass);

    } else if (it.type === 'washer_rack') {
      const sideL = makeBox(2.5, h, d, c || '#f4f4f2', 0.5); sideL.position.set(-w/2 + 1.5, h / 2, 0);
      const sideR = makeBox(2.5, h, d, c || '#f4f4f2', 0.5); sideR.position.set(w/2 - 1.5, h / 2, 0);
      const sh1 = makeBox(w - 4, 3, d, c || '#f4f4f2', 0.5); sh1.position.set(0, 15, 0);
      const sh2 = makeBox(w - 4, 3, d, c || '#f4f4f2', 0.5); sh2.position.set(0, Math.round(h * 0.68), 0);
      const basket1 = makeRoundedBox(24, 16, Math.min(26, d - 4), 3, '#38bdf8', 0.7); basket1.position.set(11, 24.5, 0);
      const basket2 = makeRoundedBox(24, 16, Math.min(26, d - 4), 3, '#e2e8f0', 0.7); basket2.position.set(-15, 24.5, 0);
      g.add(sideL, sideR, sh1, sh2, basket1, basket2);

    } else {
      const m = makeRoundedBox(w, h, d, 3, c, 0.55); m.position.y = h / 2; g.add(m);
    }
    return g;
  }

  function rebuildAllFurniture3D() {
    if (!furnitureGroup3d) return;
    clearHoverHighlight();
    clearGroup(furnitureGroup3d);
    itemMeshes3d.clear();
    for (const it of state.items) {
      if (it.hidden) continue;
      const mesh = buildFurniture3D(it);
      mesh.position.set(it.cx, it.elev || 0, it.cz);
      mesh.rotation.y = -(it.rotDeg || 0) * Math.PI / 180;
      mesh.userData.itemId = it.id;
      mesh.traverse(obj => { obj.userData.itemId = it.id; });
      furnitureGroup3d.add(mesh);
      itemMeshes3d.set(it.id, mesh);
    }
    updateSelection3D();
    syncDynamicLights3D();
  }

  function updateSingleItem3D(it) {
    if (!threeReady) return;
    const mesh = itemMeshes3d.get(it.id);
    if (!mesh) return;
    mesh.position.set(it.cx, it.elev || 0, it.cz);
    mesh.rotation.y = -(it.rotDeg || 0) * Math.PI / 180;
    updateSelection3D();
    if (it.type === 'table_lamp' || it.type === 'desk_lamp' || it.type === 'lamp_floor' || it.type === 'nightstand') {
      syncDynamicLights3D();
    }
  }

  function updateSelection3D() {
    if (!threeReady) return;
    if (outlineBox3d) {
      scene3d.remove(outlineBox3d);
      disposeObject3D(outlineBox3d);
      outlineBox3d = null;
    }
    if (!state.selectedId) return;
    const mesh = itemMeshes3d.get(state.selectedId);
    if (!mesh) return;
    outlineBox3d = new THREE.BoxHelper(mesh, 0x256f6c);
    scene3d.add(outlineBox3d);
  }

  // Hover highlight with material deduplication (prevents permanent tinting on shared materials)
  function clearHoverHighlight() {
    for (const rec of highlightedMaterials) {
      rec.mat.emissive.setHex(rec.origHex);
      rec.mat.emissiveIntensity = rec.origInt;
    }
    highlightedMaterials = [];
    hovered3DId = null;
  }

  function setHoverHighlight(itemId) {
    if (itemId === hovered3DId) return;
    clearHoverHighlight();
    hovered3DId = itemId;
    if (!itemId) return;
    const grp = itemMeshes3d.get(itemId);
    if (!grp) return;
    const seen = new Set();
    grp.traverse(obj => {
      if (obj.isMesh && obj.material && !Array.isArray(obj.material) && obj.material.emissive && obj.material.depthWrite !== false) {
        if (seen.has(obj.material)) return;
        seen.add(obj.material);
        const origHex = obj.material.emissive.getHex();
        const origInt = obj.material.emissiveIntensity || 0;
        highlightedMaterials.push({ mat: obj.material, origHex, origInt });
        obj.material.emissive.set('#256f6c');
        obj.material.emissiveIntensity = Math.min(0.22, origInt + 0.14);
      }
    });
  }

  function buildPOVObstacles() {
    const obs = [];
    for (const w of WALL_SEGMENTS) obs.push({ x1: w.x, z1: w.z, x2: w.x + w.w, z2: w.z + w.d });
    for (const win of WINDOWS) obs.push({ x1: win.x, z1: win.z, x2: win.x + win.w, z2: win.z + win.d });
    for (const entry of DOORS.filter(d => d.isEntry || d.id === 'door_entry')) {
      obs.push({ x1: entry.x, z1: entry.z, x2: entry.x + entry.w, z2: entry.z + entry.d });
    }
    return obs;
  }

  function collidesPOV(px, pz, r = 18, skipDoors = false) {
    for (const b of POV_OBS) {
      const cx = Math.max(b.x1, Math.min(px, b.x2));
      const cz = Math.max(b.z1, Math.min(pz, b.z2));
      const dx = px - cx, dz = pz - cz;
      if (dx * dx + dz * dz < r * r) return true;
    }
    // Porte interne chiuse: bloccano il passaggio finché non le apri con un click
    if (!skipDoors) {
      for (const [id, rec] of doorGroups3d) {
        if (!rec.povRect) continue;
        const st = doorAnim.get(id);
        if (st && st.t > 0.5) continue;
        const b = rec.povRect;
        const cx = Math.max(b.x1, Math.min(px, b.x2));
        const cz = Math.max(b.z1, Math.min(pz, b.z2));
        const dx = px - cx, dz = pz - cz;
        if (dx * dx + dz * dz < r * r) return true;
      }
    }
    return false;
  }

  function insideClosedDoor(px, pz, r = 18) {
    for (const [id, rec] of doorGroups3d) {
      if (!rec.povRect) continue;
      const st = doorAnim.get(id);
      if (st && st.t > 0.5) continue;
      const b = rec.povRect;
      const cx = Math.max(b.x1, Math.min(px, b.x2));
      const cz = Math.max(b.z1, Math.min(pz, b.z2));
      const dx = px - cx, dz = pz - cz;
      if (dx * dx + dz * dz < r * r) return true;
    }
    return false;
  }

  function stepPOV(fwd, strafe) {
    const sy = Math.sin(cam3d.povYaw), cy = Math.cos(cam3d.povYaw);
    const dx = -sy * fwd + cy * strafe;
    const dz = -cy * fwd - sy * strafe;
    const nx = Math.max(ROOM_BOUNDS.minX + 18, Math.min(ROOM_BOUNDS.maxX - 18, cam3d.povPos.x + dx));
    const nz = Math.max(ROOM_BOUNDS.minZ + 18, Math.min(ROOM_BOUNDS.maxZ - 18, cam3d.povPos.z + dz));
    // Se si è già dentro il vano di una porta chiusa, lascia sempre uscire (evita soft-lock)
    const escaping = insideClosedDoor(cam3d.povPos.x, cam3d.povPos.z, 18);
    if (!collidesPOV(nx, cam3d.povPos.z, 18, escaping)) cam3d.povPos.x = nx;
    if (!collidesPOV(cam3d.povPos.x, nz, 18, escaping)) cam3d.povPos.z = nz;
  }

  function stepDrone(fwd, strafe, up) {
    const sy = Math.sin(cam3d.droneYaw), cy = Math.cos(cam3d.droneYaw);
    const cp = Math.cos(cam3d.dronePitch), sp = Math.sin(cam3d.dronePitch);
    const fx = -sy * cp, fy = sp, fz = -cy * cp;
    const rx = cy, rz = -sy;
    cam3d.dronePos.x = Math.max(ARCH_BOUNDS.minX - 400, Math.min(ARCH_BOUNDS.maxX + 400, cam3d.dronePos.x + fx * fwd + rx * strafe));
    cam3d.dronePos.y = Math.max(25, Math.min(950, cam3d.dronePos.y + fy * fwd + up));
    cam3d.dronePos.z = Math.max(ARCH_BOUNDS.minZ - 400, Math.min(ARCH_BOUNDS.maxZ + 400, cam3d.dronePos.z + fz * fwd + rz * strafe));
  }

  function triggerJump() {
    if (cam3d.viewMode !== 'pov' || cam3d.jumpCount >= 2) return;
    cam3d.povVelY = 490;
    cam3d.jumpCount++;
  }

  function clampOrbitTarget() {
    cam3d.goalTarget.x = Math.max(ARCH_BOUNDS.minX - 40, Math.min(ARCH_BOUNDS.maxX + 40, cam3d.goalTarget.x));
    cam3d.goalTarget.z = Math.max(ARCH_BOUNDS.minZ - 40, Math.min(ARCH_BOUNDS.maxZ + 40, cam3d.goalTarget.z));
    cam3d.goalTarget.y = Math.max(10, Math.min(210, cam3d.goalTarget.y));
  }

  function goToRoom(roomId) {
    const r = ROOMS.find(x => x.id === roomId) || ROOMS[0];
    if (!r) return;
    state.currentRoomId = r.id;
    updateTopLeftRoomHUD(r.id);
    if (cam3d.viewMode === 'plastico') {
      cam3d.goalTarget = { x: r.x + r.w / 2, y: 65, z: r.z + r.d / 2 };
      cam3d.goalRadius = Math.max(400, Math.max(r.w, r.d) * 1.15);
      return;
    }
    const vp = ROOM_VIEWPOINTS[r.id] || ROOM_VIEWPOINTS[Object.keys(ROOM_VIEWPOINTS)[0]] || {
      pos: { x: r.x + r.w * 0.25, y: EYE_H, z: r.z + r.d * 0.75 },
      look: { x: r.x + r.w * 0.65, y: 110, z: r.z + r.d * 0.35 }
    };
    setViewMode3D('pov');
    cam3d.telePos = { x: vp.pos.x, z: vp.pos.z };
    const dx = vp.look.x - vp.pos.x, dy = vp.look.y - vp.pos.y, dz = vp.look.z - vp.pos.z;
    cam3d.teleYaw = Math.atan2(-dx, -dz);
    cam3d.telePitch = Math.atan2(dy, Math.hypot(dx, dz));
    cam3d.teleporting = true;
    cam3d.povJumpY = 0; cam3d.povVelY = 0; cam3d.jumpCount = 0;
  }

  function setWallMode(mode) {
    if (!['smart', 'cutaway', 'full'].includes(mode)) return;
    state.wallMode = mode;
    document.querySelectorAll('#wallModeSeg button').forEach(b => b.classList.toggle('active', b.dataset.wmode === mode));
  }

  function setViewMode3D(mode) {
    if (!['pov', 'plastico', 'drone'].includes(mode)) return;
    clearHoverHighlight();
    if (document.pointerLockElement && mode !== 'pov') document.exitPointerLock();
    cam3d.viewMode = mode;
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('vista', mode);
      history.replaceState(null, '', u.toString());
    } catch (e) {}
    applyViewModeUI();
    applyLightingScenario();
    if (state.open2D) draw2D();
  }

  function updateTouchControlsVisibility() {
    const touchOverlay = document.getElementById('povTouchControls');
    const jumpBtn = document.getElementById('btnTouchJump');
    const droneBtns = document.getElementById('droneTouchBtns');
    if (!touchOverlay) return;

    const cardEl = document.getElementById('itemCard');
    const lightsEl = document.getElementById('lightsPanel');
    const mobilePanelOpen = window.innerWidth <= 768 && ((cardEl && cardEl.classList.contains('show')) || (lightsEl && lightsEl.classList.contains('show')));
    const showTouch = isTouchDevice() && (cam3d.viewMode === 'pov' || cam3d.viewMode === 'drone') && !state.open2D && !mobilePanelOpen;
    touchOverlay.classList.toggle('show', showTouch);
    if (showTouch) {
      jumpBtn.style.display = cam3d.viewMode === 'pov' ? 'flex' : 'none';
      droneBtns.style.display = cam3d.viewMode === 'drone' ? 'flex' : 'none';
    } else {
      touchMove.joyForward = 0; touchMove.joyStrafe = 0; touchMove.droneUp = 0; touchMove.joyTouchId = null;
      const knob = document.getElementById('touchJoyKnob');
      if (knob) knob.style.transform = 'translate3d(0,0,0)';
    }
  }

  function applyViewModeUI() {
    const m = cam3d.viewMode;
    document.querySelectorAll('#modeSwitcher button').forEach(b => b.classList.toggle('active', b.dataset.view === m));
    document.getElementById('wallModeSeg').style.display = (m === 'plastico') ? 'inline-flex' : 'none';
    document.getElementById('crosshair').classList.toggle('show', m === 'pov' && !isTouchDevice());
    document.getElementById('aimPrompt').classList.toggle('show', m === 'pov' && !isTouchDevice());
    const brHint = document.getElementById('hudBottomRightHint');
    if (m === 'plastico') {
      brHint.style.display = document.getElementById('lightsPanel').classList.contains('show') ? 'none' : 'block';
      brHint.textContent = isTouchDevice()
        ? '1 dito = Ruota · 2 dita = Zoom & Sposta · Tap = Seleziona'
        : 'Sinistro = Ruota · Destro = Sposta · Rotella = Zoom · Click = Seleziona';
    } else if (m === 'drone') {
      brHint.style.display = document.getElementById('lightsPanel').classList.contains('show') ? 'none' : 'block';
      brHint.textContent = isTouchDevice()
        ? 'Drone: Joystick = Vola · Drag = Orienta · ▲/▼ = Quota'
        : 'Drone: Drag = Orienta · WASD = Vola · Spazio/E = Sali · Q = Scendi';
    } else {
      brHint.style.display = 'none';
    }
    updateTouchControlsVisibility();
  }

  function updateTopLeftRoomHUD(roomId) {
    const r = ROOMS.find(x => x.id === roomId) || ROOMS[0];
    if (!r) return;
    state.currentRoomId = r.id;
    document.getElementById('hudRoomTitle').textContent = r.name;
    document.getElementById('hudRoomMq').textContent = r.mq || '';
  }

  function bind3DEvents(el) {
    el.addEventListener('contextmenu', e => e.preventDefault());

    el.addEventListener('mousedown', e => {
      cam3d.isDragging = true; cam3d.btn = e.button;
      cam3d.sx = e.clientX; cam3d.sy = e.clientY; cam3d.movedPx = 0;
    });

    window.addEventListener('mousemove', e => {
      if (cam3d.viewMode === 'pov' && document.pointerLockElement === el) {
        cam3d.teleporting = false;
        cam3d.povYaw -= e.movementX * 0.0022;
        cam3d.povPitch = Math.max(-1.15, Math.min(1.15, cam3d.povPitch - e.movementY * 0.0022));
        return;
      }

      if (!cam3d.isDragging) {
        if (cam3d.viewMode === 'pov' && e.target === el) updateRayHover(e, el);
        return;
      }

      const dx = e.clientX - cam3d.sx, dy = e.clientY - cam3d.sy;
      cam3d.movedPx += Math.hypot(dx, dy);
      cam3d.sx = e.clientX; cam3d.sy = e.clientY;

      if (cam3d.viewMode === 'pov') {
        cam3d.teleporting = false;
        cam3d.povYaw -= dx * 0.0045;
        cam3d.povPitch = Math.max(-1.15, Math.min(1.15, cam3d.povPitch - dy * 0.0045));
      } else if (cam3d.viewMode === 'drone') {
        cam3d.droneYaw -= dx * 0.0045;
        cam3d.dronePitch = Math.max(-1.2, Math.min(1.1, cam3d.dronePitch - dy * 0.0045));
      } else {
        const isPan = cam3d.btn === 2 || e.shiftKey;
        if (isPan) {
          const panSpeed = Math.max(0.25, cam3d.radius * 0.0014);
          const rx = Math.cos(cam3d.goalTheta), rz = -Math.sin(cam3d.goalTheta);
          const fx = -Math.sin(cam3d.goalTheta), fz = -Math.cos(cam3d.goalTheta);
          cam3d.goalTarget.x -= (dx * rx - dy * fx) * panSpeed;
          cam3d.goalTarget.z -= (dx * rz - dy * fz) * panSpeed;
          clampOrbitTarget();
        } else {
          cam3d.goalTheta -= dx * 0.006;
          cam3d.goalPhi = Math.max(0.10, Math.min(1.50, cam3d.goalPhi - dy * 0.006));
        }
      }
    });

    window.addEventListener('mouseup', e => {
      if (!cam3d.isDragging) return;
      const wasClick = cam3d.movedPx < 5 && e.target === el;
      cam3d.isDragging = false;
      if (!wasClick) return;

      const isPov = (cam3d.viewMode === 'pov');
      const locked = isPov && (document.pointerLockElement === el);
      const hit = raycastScene3D(e, el, locked);
      if (hit && hit.kind === 'door') {
        // Apri/chiudi la porta (anche con pointer lock attivo, mirino centrale)
        toggleDoor(hit.id);
      } else if (hit && hit.kind === 'furniture') {
        if (locked) document.exitPointerLock();
        clearHoverHighlight();
        selectItem(hit.id, true);
      } else if (isPov) {
        if (!locked && el.requestPointerLock) {
          try { Promise.resolve(el.requestPointerLock()).catch(() => {}); } catch (err) {}
        }
      } else {
        selectItem(null, false);
      }
    });

    el.addEventListener('wheel', e => {
      e.preventDefault();
      if (cam3d.viewMode === 'pov') {
        cam3d.teleporting = false;
        stepPOV(e.deltaY < 0 ? 36 : -36, 0);
      } else if (cam3d.viewMode === 'drone') {
        stepDrone(e.deltaY < 0 ? 50 : -50, 0, 0);
      } else {
        cam3d.goalRadius = Math.max(60, Math.min(1900, cam3d.goalRadius * (e.deltaY > 0 ? 1.1 : 0.9)));
      }
    }, { passive: false });

    // Smartphone Touch Controls on 3D Canvas (Plastico: 1-finger orbit + 2-finger pinch/pan; POV/Drone: 1-finger look + tap select)
    const touch3d = {
      mode: null, // 'orbit' | 'pinch' | 'look'
      lookId: null,
      sx: 0, sy: 0, movedPx: 0, startTime: 0, hadMultiTouch: false,
      pinchDist: 0, pinchMidX: 0, pinchMidY: 0
    };

    el.addEventListener('touchstart', e => {
      touchUsed = true;
      updateTouchControlsVisibility();
      e.preventDefault();

      if (cam3d.viewMode === 'plastico') {
        if (e.touches.length === 1) {
          const t = e.touches[0];
          touch3d.mode = 'orbit';
          touch3d.sx = t.clientX; touch3d.sy = t.clientY;
          touch3d.movedPx = 0; touch3d.startTime = Date.now();
          touch3d.hadMultiTouch = false;
        } else if (e.touches.length >= 2) {
          const t0 = e.touches[0], t1 = e.touches[1];
          touch3d.mode = 'pinch';
          touch3d.hadMultiTouch = true;
          touch3d.pinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
          touch3d.pinchMidX = (t0.clientX + t1.clientX) / 2;
          touch3d.pinchMidY = (t0.clientY + t1.clientY) / 2;
        }
      } else {
        for (const t of e.changedTouches) {
          if (touch3d.lookId === null && t.target === el) {
            touch3d.lookId = t.identifier;
            touch3d.mode = 'look';
            touch3d.sx = t.clientX; touch3d.sy = t.clientY;
            touch3d.movedPx = 0; touch3d.startTime = Date.now();
            break;
          }
        }
      }
    }, { passive: false });

    el.addEventListener('touchmove', e => {
      e.preventDefault();
      if (cam3d.viewMode === 'plastico') {
        if (e.touches.length >= 2) {
          const t0 = e.touches[0], t1 = e.touches[1];
          const d1 = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
          const m1x = (t0.clientX + t1.clientX) / 2;
          const m1y = (t0.clientY + t1.clientY) / 2;
          if (touch3d.mode !== 'pinch') {
            touch3d.mode = 'pinch'; touch3d.hadMultiTouch = true;
            touch3d.pinchDist = d1; touch3d.pinchMidX = m1x; touch3d.pinchMidY = m1y;
            return;
          }
          if (touch3d.pinchDist > 10 && d1 > 10) {
            cam3d.goalRadius = Math.max(60, Math.min(1900, cam3d.goalRadius * (touch3d.pinchDist / d1)));
          }
          const mdx = m1x - touch3d.pinchMidX;
          const mdy = m1y - touch3d.pinchMidY;
          const panSpeed = Math.max(0.28, cam3d.radius * 0.0016);
          const rx = Math.cos(cam3d.goalTheta), rz = -Math.sin(cam3d.goalTheta);
          const fx = -Math.sin(cam3d.goalTheta), fz = -Math.cos(cam3d.goalTheta);
          cam3d.goalTarget.x -= (mdx * rx - mdy * fx) * panSpeed;
          cam3d.goalTarget.z -= (mdx * rz - mdy * fz) * panSpeed;
          clampOrbitTarget();
          touch3d.pinchDist = d1; touch3d.pinchMidX = m1x; touch3d.pinchMidY = m1y;
        } else if (e.touches.length === 1 && touch3d.mode === 'orbit') {
          const t = e.touches[0];
          const dx = t.clientX - touch3d.sx, dy = t.clientY - touch3d.sy;
          touch3d.movedPx += Math.hypot(dx, dy);
          touch3d.sx = t.clientX; touch3d.sy = t.clientY;
          cam3d.goalTheta -= dx * 0.0075;
          cam3d.goalPhi = Math.max(0.10, Math.min(1.50, cam3d.goalPhi - dy * 0.0075));
        }
      } else if (touch3d.lookId !== null) {
        let t = null;
        for (const ct of e.touches) {
          if (ct.identifier === touch3d.lookId) { t = ct; break; }
        }
        if (!t) return;
        const dx = t.clientX - touch3d.sx, dy = t.clientY - touch3d.sy;
        touch3d.movedPx += Math.hypot(dx, dy);
        touch3d.sx = t.clientX; touch3d.sy = t.clientY;
        if (cam3d.viewMode === 'pov') {
          cam3d.teleporting = false;
          cam3d.povYaw -= dx * 0.0052;
          cam3d.povPitch = Math.max(-1.15, Math.min(1.15, cam3d.povPitch - dy * 0.0052));
        } else if (cam3d.viewMode === 'drone') {
          cam3d.droneYaw -= dx * 0.0052;
          cam3d.dronePitch = Math.max(-1.2, Math.min(1.1, cam3d.dronePitch - dy * 0.0052));
        }
      }
    }, { passive: false });

    function handle3DTouchEnd(e) {
      if (cam3d.viewMode === 'plastico') {
        if (e.touches.length === 1) {
          const t = e.touches[0];
          touch3d.mode = 'orbit';
          touch3d.sx = t.clientX; touch3d.sy = t.clientY;
          touch3d.hadMultiTouch = true;
          return;
        }
        if (e.touches.length === 0) {
          const t = e.changedTouches[0];
          const wasTap = !touch3d.hadMultiTouch && touch3d.movedPx < 10 && (Date.now() - touch3d.startTime) < 350 && t;
          touch3d.mode = null;
          if (wasTap) {
            const hit = raycastScene3D(t, el, false);
            if (hit && hit.kind === 'door') toggleDoor(hit.id);
            else if (hit && hit.kind === 'furniture') selectItem(hit.id, true);
            else selectItem(null, false);
          }
        }
      } else if (touch3d.lookId !== null) {
        for (const t of e.changedTouches) {
          if (t.identifier === touch3d.lookId) {
            const wasTap = touch3d.movedPx < 10 && (Date.now() - touch3d.startTime) < 350;
            touch3d.lookId = null; touch3d.mode = null;
            if (wasTap) {
              const hit = raycastScene3D(t, el, false);
              if (hit && hit.kind === 'door') toggleDoor(hit.id);
              else if (hit && hit.kind === 'furniture') selectItem(hit.id, true);
              else selectItem(null, false);
            }
            break;
          }
        }
      }
    }
    el.addEventListener('touchend', handle3DTouchEnd, { passive: false });
    el.addEventListener('touchcancel', handle3DTouchEnd, { passive: false });
  }

  function bindTouchControls() {
    const joy = document.getElementById('touchJoystick');
    const knob = document.getElementById('touchJoyKnob');
    const jumpBtn = document.getElementById('btnTouchJump');
    const upBtn = document.getElementById('btnDroneUp');
    const downBtn = document.getElementById('btnDroneDown');
    if (!joy || !knob) return;

    const maxR = 36;
    const updateJoyFromPoint = (clientX, clientY) => {
      const rect = joy.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let ox = clientX - cx, oy = clientY - cy;
      const dist = Math.hypot(ox, oy);
      if (dist > maxR) {
        ox = (ox / dist) * maxR;
        oy = (oy / dist) * maxR;
      }
      knob.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0)`;
      const nx = ox / maxR, ny = -oy / maxR;
      touchMove.joyStrafe = Math.abs(nx) < 0.12 ? 0 : nx;
      touchMove.joyForward = Math.abs(ny) < 0.12 ? 0 : ny;
    };

    const resetJoy = () => {
      touchMove.joyTouchId = null;
      touchMove.joyForward = 0;
      touchMove.joyStrafe = 0;
      knob.style.transform = 'translate3d(0, 0, 0)';
    };

    joy.addEventListener('touchstart', e => {
      e.preventDefault(); e.stopPropagation();
      touchUsed = true;
      if (touchMove.joyTouchId === null && e.changedTouches.length) {
        const t = e.changedTouches[0];
        touchMove.joyTouchId = t.identifier;
        updateJoyFromPoint(t.clientX, t.clientY);
      }
    }, { passive: false });

    joy.addEventListener('touchmove', e => {
      e.preventDefault(); e.stopPropagation();
      for (const t of e.touches) {
        if (t.identifier === touchMove.joyTouchId) {
          updateJoyFromPoint(t.clientX, t.clientY);
          break;
        }
      }
    }, { passive: false });

    const endJoyTouch = e => {
      e.stopPropagation();
      for (const t of e.changedTouches) {
        if (t.identifier === touchMove.joyTouchId) {
          resetJoy();
          break;
        }
      }
    };
    joy.addEventListener('touchend', endJoyTouch, { passive: false });
    joy.addEventListener('touchcancel', endJoyTouch, { passive: false });

    // Mouse fallback for desktop mobile-emulation testing
    let joyMouseActive = false;
    joy.addEventListener('mousedown', e => {
      e.preventDefault(); e.stopPropagation();
      joyMouseActive = true;
      updateJoyFromPoint(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', e => {
      if (joyMouseActive) updateJoyFromPoint(e.clientX, e.clientY);
    });
    window.addEventListener('mouseup', () => {
      if (joyMouseActive) { joyMouseActive = false; resetJoy(); }
    });

    let lastJumpTouch = 0;
    jumpBtn.addEventListener('touchstart', e => {
      e.preventDefault(); e.stopPropagation();
      lastJumpTouch = Date.now();
      triggerJump();
    }, { passive: false });
    jumpBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (Date.now() - lastJumpTouch < 400) return;
      triggerJump();
    });

    const wireHoldBtn = (btn, val) => {
      btn.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); touchMove.droneUp = val; }, { passive: false });
      btn.addEventListener('touchend', e => { e.stopPropagation(); if (touchMove.droneUp === val) touchMove.droneUp = 0; }, { passive: false });
      btn.addEventListener('touchcancel', () => { if (touchMove.droneUp === val) touchMove.droneUp = 0; }, { passive: false });
      btn.addEventListener('mousedown', e => { e.preventDefault(); e.stopPropagation(); touchMove.droneUp = val; });
      btn.addEventListener('mouseup', () => { if (touchMove.droneUp === val) touchMove.droneUp = 0; });
      btn.addEventListener('mouseleave', () => { if (touchMove.droneUp === val) touchMove.droneUp = 0; });
    };
    wireHoldBtn(upBtn, 1);
    wireHoldBtn(downBtn, -1);
  }

  function raycastScene3D(e, el, centerOnly) {
    if (!furnitureGroup3d) return null;
    const ndc = new THREE.Vector2(0, 0);
    if (!centerOnly && e) {
      const rect = el.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, camera3d);
    const targets = wallGroup3d ? [...wallGroup3d.children, ...furnitureGroup3d.children] : furnitureGroup3d.children;
    const hits = ray.intersectObjects(targets, true);
    for (const h of hits) {
      if (!h.object.visible) continue;
      const m = Array.isArray(h.object.material) ? h.object.material[0] : h.object.material;
      if (m && (m.transparent || m.depthWrite === false)) continue;
      if (h.object.userData && h.object.userData.doorId) return { kind: 'door', id: h.object.userData.doorId };
      if (h.object.userData && h.object.userData.itemId) return { kind: 'furniture', id: h.object.userData.itemId };
      return { kind: 'wall' }; // Occluded by an opaque wall (o da un'anta chiusa)
    }
    return null;
  }

  function raycastFurniture(e, el, centerOnly) {
    const r = raycastScene3D(e, el, centerOnly);
    return (r && r.kind === 'furniture') ? r.id : null;
  }

  function toggleDoor(doorId) {
    const st = doorAnim.get(doorId);
    if (!st) return;
    st.target = st.target > 0.5 ? 0 : 1;
  }

  function updateRayHover(e, el) {
    const locked = (document.pointerLockElement === el);
    const hit = raycastScene3D(e, el, locked);
    const hitId = (hit && hit.kind === 'furniture') ? hit.id : null;
    setHoverHighlight(hitId);
    const cross = document.getElementById('crosshair');
    const prompt = document.getElementById('aimPrompt');
    if (hit && hit.kind === 'door') {
      const dd = DOORS.find(x => x.id === hit.id);
      cross.classList.add('hovering');
      prompt.innerHTML = `<span class="aim-hl">${escHtml(((dd && dd.label) || 'Porta').toUpperCase())}</span> · Click per aprire/chiudere`;
    } else if (hitId) {
      const it = state.items.find(i => i.id === hitId);
      cross.classList.add('hovering');
      if (it) prompt.innerHTML = `<span class="aim-hl">${escHtml(it.name.toUpperCase())}</span> · ${it.w}×${it.d}×${it.h} cm · Click per dettagli`;
    } else {
      cross.classList.remove('hovering');
      prompt.textContent = locked
        ? 'WASD / Frecce = Cammina · Spazio = Salta · Shift = Corri · Esc = Sblocca mouse'
        : 'Click = Muovi visuale col mouse · WASD / Frecce = Cammina · Spazio = Salta';
    }
  }

  function animate3D(now = performance.now()) {
    requestAnimationFrame(animate3D);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    const mount = document.getElementById('mount3d');
    const w = mount.clientWidth, h = mount.clientHeight;
    if (w > 10 && h > 10) {
      const pr = renderer3d.getPixelRatio();
      if (renderer3d.domElement.width !== Math.round(w * pr) || renderer3d.domElement.height !== Math.round(h * pr)) {
        camera3d.aspect = w / h; camera3d.updateProjectionMatrix(); renderer3d.setSize(w, h);
      }
    }

    const targetFov = cam3d.viewMode === 'plastico' ? 42 : (cam3d.viewMode === 'drone' ? 54 : 58);
    if (Math.abs(camera3d.fov - targetFov) > 0.05) {
      camera3d.fov += (targetFov - camera3d.fov) * 0.18;
      camera3d.updateProjectionMatrix();
    }

    if (cam3d.viewMode === 'pov') {
      let moveF = touchMove.joyForward, moveS = touchMove.joyStrafe;
      if (keysHeld.has('w') || keysHeld.has('arrowup')) moveF += 1;
      if (keysHeld.has('s') || keysHeld.has('arrowdown')) moveF -= 1;
      if (keysHeld.has('a') || keysHeld.has('arrowleft')) moveS -= 1;
      if (keysHeld.has('d') || keysHeld.has('arrowright')) moveS += 1;

      if (moveF !== 0 || moveS !== 0) {
        cam3d.teleporting = false;
        const len = Math.hypot(moveF, moveS);
        const normF = len > 1 ? moveF / len : moveF;
        const normS = len > 1 ? moveS / len : moveS;
        const spd = (keysHeld.has('shift') ? 400 : 240) * dt;
        stepPOV(normF * spd, normS * spd);
      }

      if (cam3d.teleporting) {
        const k = 1 - Math.exp(-10 * dt);
        cam3d.povPos.x += (cam3d.telePos.x - cam3d.povPos.x) * k;
        cam3d.povPos.z += (cam3d.telePos.z - cam3d.povPos.z) * k;
        const dYaw = Math.atan2(Math.sin(cam3d.teleYaw - cam3d.povYaw), Math.cos(cam3d.teleYaw - cam3d.povYaw));
        cam3d.povYaw += dYaw * k;
        cam3d.povPitch += (cam3d.telePitch - cam3d.povPitch) * k;
        if (Math.hypot(cam3d.telePos.x - cam3d.povPos.x, cam3d.telePos.z - cam3d.povPos.z) < 0.8) {
          cam3d.teleporting = false;
        }
      }

      if (cam3d.povJumpY > 0 || cam3d.povVelY !== 0) {
        cam3d.povVelY -= 1650 * dt;
        cam3d.povJumpY += cam3d.povVelY * dt;
        const maxJump = Math.max(10, state.ceilingH - EYE_H - 18);
        if (cam3d.povJumpY >= maxJump) {
          cam3d.povJumpY = maxJump;
          if (cam3d.povVelY > 0) cam3d.povVelY = 0;
        }
        if (cam3d.povJumpY <= 0) {
          cam3d.povJumpY = 0;
          cam3d.povVelY = 0;
          cam3d.jumpCount = 0;
        }
      }

      const eyeY = EYE_H + cam3d.povJumpY;
      camera3d.position.set(cam3d.povPos.x, eyeY, cam3d.povPos.z);
      const lx = cam3d.povPos.x - Math.sin(cam3d.povYaw) * Math.cos(cam3d.povPitch) * 100;
      const ly = eyeY + Math.sin(cam3d.povPitch) * 100;
      const lz = cam3d.povPos.z - Math.cos(cam3d.povYaw) * Math.cos(cam3d.povPitch) * 100;
      camera3d.lookAt(lx, ly, lz);

      const curR = detectRoom(cam3d.povPos.x, cam3d.povPos.z);
      if (curR && curR.id !== state.currentRoomId) updateTopLeftRoomHUD(curR.id);
      if (document.pointerLockElement === renderer3d.domElement) updateRayHover(null, renderer3d.domElement);

    } else if (cam3d.viewMode === 'drone') {
      let moveF = touchMove.joyForward, moveS = touchMove.joyStrafe, moveU = touchMove.droneUp;
      if (keysHeld.has('w') || keysHeld.has('arrowup')) moveF += 1;
      if (keysHeld.has('s') || keysHeld.has('arrowdown')) moveF -= 1;
      if (keysHeld.has('a') || keysHeld.has('arrowleft')) moveS -= 1;
      if (keysHeld.has('d') || keysHeld.has('arrowright')) moveS += 1;
      if (keysHeld.has('e') || keysHeld.has(' ')) moveU += 1;
      if (keysHeld.has('q')) moveU -= 1;
      if (moveF || moveS || moveU) {
        const spd = (keysHeld.has('shift') ? 600 : 360) * dt;
        stepDrone(moveF * spd, moveS * spd, moveU * spd * 0.75);
      }

      camera3d.position.set(cam3d.dronePos.x, cam3d.dronePos.y, cam3d.dronePos.z);
      const lx = cam3d.dronePos.x - Math.sin(cam3d.droneYaw) * Math.cos(cam3d.dronePitch) * 100;
      const ly = cam3d.dronePos.y + Math.sin(cam3d.dronePitch) * 100;
      const lz = cam3d.dronePos.z - Math.cos(cam3d.droneYaw) * Math.cos(cam3d.dronePitch) * 100;
      camera3d.lookAt(lx, ly, lz);

    } else {
      const spd = Math.max(220, cam3d.radius * 0.65) * dt;
      const rx = Math.cos(cam3d.goalTheta), rz = -Math.sin(cam3d.goalTheta);
      const fx = -Math.sin(cam3d.goalTheta), fz = -Math.cos(cam3d.goalTheta);
      if (keysHeld.has('w') || keysHeld.has('arrowup')) { cam3d.goalTarget.x += fx * spd; cam3d.goalTarget.z += fz * spd; }
      if (keysHeld.has('s') || keysHeld.has('arrowdown')) { cam3d.goalTarget.x -= fx * spd; cam3d.goalTarget.z -= fz * spd; }
      if (keysHeld.has('a') || keysHeld.has('arrowleft')) { cam3d.goalTarget.x -= rx * spd; cam3d.goalTarget.z -= rz * spd; }
      if (keysHeld.has('d') || keysHeld.has('arrowright')) { cam3d.goalTarget.x += rx * spd; cam3d.goalTarget.z += rz * spd; }
      if (keysHeld.has('e')) cam3d.goalTarget.y += 180 * dt;
      if (keysHeld.has('q')) cam3d.goalTarget.y -= 180 * dt;
      clampOrbitTarget();

      const k = 1 - Math.exp(-12 * dt);
      cam3d.target.x += (cam3d.goalTarget.x - cam3d.target.x) * k;
      cam3d.target.y += (cam3d.goalTarget.y - cam3d.target.y) * k;
      cam3d.target.z += (cam3d.goalTarget.z - cam3d.target.z) * k;
      cam3d.theta += (cam3d.goalTheta - cam3d.theta) * k;
      cam3d.phi += (cam3d.goalPhi - cam3d.phi) * k;
      cam3d.radius += (cam3d.goalRadius - cam3d.radius) * k;

      const sinP = Math.sin(cam3d.phi), cosP = Math.cos(cam3d.phi);
      camera3d.position.set(
        cam3d.target.x + cam3d.radius * sinP * Math.sin(cam3d.theta),
        cam3d.target.y + cam3d.radius * cosP,
        cam3d.target.z + cam3d.radius * sinP * Math.cos(cam3d.theta)
      );
      camera3d.lookAt(cam3d.target.x, cam3d.target.y, cam3d.target.z);
    }

    if (cam3d.viewMode === 'pov') ceilingGroup3d.visible = true;
    else if (cam3d.viewMode === 'drone') ceilingGroup3d.visible = (cam3d.dronePos.y < state.ceilingH - 25);
    else ceilingGroup3d.visible = false;

    const isPlastico = (cam3d.viewMode === 'plastico');
    const vx = Math.sin(cam3d.theta), vz = Math.cos(cam3d.theta);
    for (const m of wallPartsList) {
      const ud = m.userData;
      if (!isPlastico || state.wallMode === 'full') {
        m.visible = true;
        m.scale.y += (1 - m.scale.y) * 0.25;
        m.position.y = ud.isDoorPivot ? 0 : (ud.baseY + (ud.baseH * m.scale.y) / 2);
      } else if (state.wallMode === 'cutaway') {
        if (ud.baseY >= 115) {
          m.visible = false;
        } else {
          m.visible = true;
          const targetH = Math.min(ud.baseH, Math.max(1, 115 - ud.baseY));
          const targetSY = targetH / Math.max(1, ud.baseH);
          m.scale.y += (targetSY - m.scale.y) * 0.25;
          m.position.y = ud.isDoorPivot ? 0 : (ud.baseY + (ud.baseH * m.scale.y) / 2);
        }
      } else {
        let hide = false;
        if (ud.isCuttable) {
          if (ud.face === 'south' && vz > 0.22) hide = true;
          if (ud.face === 'north' && vz < -0.22) hide = true;
          if (ud.face === 'east' && vx > 0.22) hide = true;
          if (ud.face === 'west' && vx < -0.22) hide = true;
        }
        if (hide && ud.isUpperPart) {
          m.visible = false;
        } else {
          m.visible = true;
          const targetSY = hide ? Math.min(1, 24 / Math.max(1, ud.baseH)) : 1;
          m.scale.y += (targetSY - m.scale.y) * 0.25;
          m.position.y = ud.isDoorPivot ? 0 : (ud.baseY + (ud.baseH * m.scale.y) / 2);
        }
      }
    }

    if (state.open2D && (cam3d.viewMode === 'pov' || cam3d.viewMode === 'drone') &&
      (keysHeld.size > 0 || touchMove.joyForward !== 0 || touchMove.joyStrafe !== 0)) {
      draw2D();
    }

    // Animazione porte (apertura/chiusura fluida)
    for (const [id, st] of doorAnim) {
      if (st.t === st.target) continue;
      const dir = st.target > st.t ? 1 : -1;
      st.t += dir * dt * 3.0;
      if ((dir > 0 && st.t > st.target) || (dir < 0 && st.t < st.target)) st.t = st.target;
      const rec = doorGroups3d.get(id);
      if (rec) {
        if (rec.type === 'swing') rec.pivot.rotation.y = rec.closedRot + (rec.openRot - rec.closedRot) * st.t;
        else if (rec.type === 'sliding') rec.pivot.position.x = rec.closedX + (rec.openX - rec.closedX) * st.t;
      }
    }

    renderer3d.render(scene3d, camera3d);
  }

  // =========================================================================
  // 6. HUD PANELS, DRAWERS & INSPECTOR LOGIC
  // =========================================================================
  function syncHudLayout() {
    const p3 = document.getElementById('pane3d');
    p3.classList.toggle('narrow', p3.clientWidth < 1050);
    if (state.open2D) fit2D();
    updateTouchControlsVisibility();
  }

  function renderPresetSelects() {
    const fillSel = (sel, compact = false) => {
      sel.innerHTML = '';
      for (const [id, p] of Object.entries(PRESETS)) {
        const opt = document.createElement('option');
        opt.value = id; opt.textContent = compact ? p.name.split('·')[0].trim() : p.name;
        sel.appendChild(opt);
      }
      const savedKeys = Object.keys(state.savedScenarios);
      if (savedKeys.length) {
        const grp = document.createElement('optgroup'); grp.label = 'Copie Salvate';
        for (const id of savedKeys) {
          const opt = document.createElement('option'); opt.value = id; opt.textContent = state.savedScenarios[id].name; grp.appendChild(opt);
        }
        sel.appendChild(grp);
      }
      sel.value = state.activePresetId;
    };
    fillSel(document.getElementById('hudPresetSelect'), true);
    const scSel = document.getElementById('dockPresetSelect');
    if (scSel) fillSel(scSel, false);
  }

  function switchPreset(id) {
    pushUndo();
    state.activePresetId = id;
    const src = PRESETS[id] || state.savedScenarios[id];
    if (src) state.items = deepCopy(src.items);
    state.selectedId = null;
    renderPresetSelects();
    refreshAll();
  }

  function focusItem(it) {
    selectItem(it.id, true);
    cam2d.cx = it.cx; cam2d.cz = it.cz;
    if (state.open2D) draw2D();
    if (!threeReady) return;
    if (cam3d.viewMode === 'plastico') {
      cam3d.goalTarget = { x: it.cx, y: (it.elev || 0) + it.h / 2, z: it.cz };
      cam3d.goalRadius = Math.max(240, Math.min(480, Math.max(it.w, it.d, it.h) * 2.3));
    } else if (cam3d.viewMode === 'pov') {
      const dx = it.cx - cam3d.povPos.x, dy = ((it.elev || 0) + it.h * 0.5) - (EYE_H + cam3d.povJumpY), dz = it.cz - cam3d.povPos.z;
      cam3d.povYaw = Math.atan2(-dx, -dz);
      cam3d.povPitch = Math.max(-0.8, Math.min(0.8, Math.atan2(dy, Math.hypot(dx, dz))));
    }
  }

  function sync2DSelectedBar() {
    const bar = document.getElementById('bar2dSelected');
    const hint = document.getElementById('hint2d');
    if (!bar) return;
    const it = state.open2D ? state.items.find(i => i.id === state.selectedId) : null;
    if (!it) {
      bar.classList.remove('show');
      if (hint) hint.style.display = '';
      return;
    }
    bar.classList.add('show');
    if (hint) hint.style.display = 'none';
    document.getElementById('bar2dSelName').textContent = `${it.name} (${it.w}×${it.d} cm)`;
    const alertEl = document.getElementById('bar2dSelAlert');
    if (alertEl) {
      const hasColl = issues.collisions.some(c => c.a === it.id || c.b === it.id);
      const hasWarn = issues.doorWarnings.some(w => w.id === it.id);
      let aHtml = '';
      if (hasColl) aHtml += '<span class="status-pill status-danger">⚠ Coll.</span>';
      if (hasWarn) aHtml += '<span class="status-pill status-warn">⚠ Porta</span>';
      alertEl.innerHTML = aHtml;
    }
    document.getElementById('btn2dRotL').disabled = !!it.fixed;
    document.getElementById('btn2dRotR').disabled = !!it.fixed;
    document.getElementById('btn2dLock').textContent = it.fixed ? '🔓' : '🔒';
    const detBtn = document.getElementById('btn2dDetails');
    if (detBtn) {
      const isOpen = !!state.itemCardOpen;
      detBtn.textContent = isOpen ? 'Nascondi' : 'Dettagli';
      detBtn.classList.toggle('active', isOpen);
      detBtn.classList.toggle('primary', !isOpen);
    }
  }

  function syncWorkspacePanelsClass() {
    const ws = document.getElementById('workspace');
    if (ws) ws.classList.toggle('both-open', !!(state.open2D && state.openCatalog));
  }

  function setItemCardOpen(open) {
    state.itemCardOpen = Boolean(open && state.selectedId);
    if (state.itemCardOpen && document.getElementById('pane3d').clientWidth < 740) {
      toggleLightsPanel(false);
    }
    renderItemCard();
    updateTouchControlsVisibility();
  }

  function toggle2DPane(force) {
    state.open2D = typeof force === 'boolean' ? force : !state.open2D;
    document.getElementById('pane2d').classList.toggle('open', state.open2D);
    document.getElementById('btnToggle2D').classList.toggle('active', state.open2D);
    if (state.open2D) {
      state.itemCardOpen = false;
      document.getElementById('itemCard').classList.remove('show');
    }
    syncWorkspacePanelsClass();
    sync2DSelectedBar();
    updateTouchControlsVisibility();
    setTimeout(() => { syncHudLayout(); fit2D(); }, 30);
  }

  function toggleCatalogDock(force, tab) {
    if (tab) state.dockTab = tab;
    state.openCatalog = typeof force === 'boolean' ? force : !state.openCatalog;
    document.getElementById('catalogueDock').classList.toggle('open', state.openCatalog);
    document.getElementById('btnToggleCatalog').classList.toggle('active', state.openCatalog);
    syncWorkspacePanelsClass();
    if (state.openCatalog) renderDock();
    setTimeout(syncHudLayout, 30);
  }

  function toggleLightsPanel(force) {
    const p = document.getElementById('lightsPanel');
    const show = typeof force === 'boolean' ? force : !p.classList.contains('show');
    if (show && document.getElementById('pane3d').clientWidth < 740) {
      state.itemCardOpen = false;
      document.getElementById('itemCard').classList.remove('show');
      sync2DSelectedBar();
    }
    p.classList.toggle('show', show);
    document.getElementById('btnOpenLights').classList.toggle('active', show);
    applyViewModeUI();
  }

  function renderItemCard() {
    const card = document.getElementById('itemCard');
    const it = state.items.find(i => i.id === state.selectedId);
    if (!it || !state.itemCardOpen) {
      card.classList.remove('show');
      sync2DSelectedBar();
      return;
    }
    if (document.getElementById('pane3d').clientWidth < 740) {
      document.getElementById('lightsPanel').classList.remove('show');
      document.getElementById('btnOpenLights').classList.remove('active');
    }
    card.classList.add('show');

    document.getElementById('itemCardTitle').textContent = it.name;
    const isExisting = it.owner === 'esistente';
    document.getElementById('itemCardBadge').innerHTML = `<span class="badge ${isExisting ? 'badge-existing' : 'badge-new'}">${isExisting ? 'Esistente' : 'Nuovo'}</span>`;

    const myColls = issues.collisions.filter(c => c.a === it.id || c.b === it.id);
    const myWarns = issues.doorWarnings.filter(w => w.id === it.id);
    let alertHtml = '';
    if (myColls.length) alertHtml += `<div class="alert-box alert-danger">${myColls.map(c => escHtml(c.msg)).join('<br>')}</div>`;
    if (myWarns.length) alertHtml += `<div class="alert-box alert-warn">${myWarns.map(w => escHtml(w.msg)).join('<br>')}</div>`;
    if (!myColls.length && !myWarns.length) {
      const clr = computeClearances(it);
      const minC = clr.length ? Math.min(...clr.map(c => c.dist)) : null;
      if (minC !== null) alertHtml = `<div class="alert-box ${minC < 45 ? 'alert-warn' : 'alert-ok'}">Spazio libero minimo intorno: <b>${minC} cm</b></div>`;
    }

    const dis = it.fixed ? 'disabled' : '';
    const colorBtns = PALETTE.map(col => `<button class="cdot ${it.color === col ? 'active' : ''}" data-col="${escHtml(col)}" style="background:${escHtml(col)}"></button>`).join('');

    const body = document.getElementById('itemCardBody');
    body.innerHTML = `
      ${it.fixed ? `<div class="alert-box alert-warn">🔒 <b>Elemento fissato</b> (impianto o parete). Clicca <b>Sblocca</b> per spostarlo.</div>` : ''}
      ${alertHtml}
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:9px;">
        <button class="btn btn-sm" id="btnRotL" ${dis}>↺ -90°</button>
        <button class="btn btn-sm" id="btnRotR" ${dis}>↻ +90°</button>
        <button class="btn btn-sm primary" id="btnEditIn2D">Sposta in 2D</button>
      </div>
      <div class="field">
        <label>Colore</label>
        <div class="color-dots">${colorBtns}</div>
      </div>
      <div style="display:flex; gap:6px; margin-top:8px;">
        <button class="btn btn-sm" id="btnLock" style="flex:1; justify-content:center;">${it.fixed ? '🔓 Sblocca' : '🔒 Blocca'}</button>
        <button class="btn btn-sm" id="btnHide" style="flex:1; justify-content:center;">${it.hidden ? '👁 Mostra' : '🚫 Nascondi'}</button>
      </div>
      <div style="display:flex; gap:6px; margin-top:6px;">
        <button class="btn btn-sm" id="btnDup" style="flex:1; justify-content:center;">Duplica</button>
        ${isExisting ? '' : '<button class="btn btn-sm danger" id="btnDel" style="flex:1; justify-content:center;">Elimina</button>'}
      </div>
      <details class="dims-details">
        <summary>Misure &amp; Coordinate (${it.w}×${it.d}×${it.h} cm)</summary>
        <div class="field"><label>Nome</label><input type="text" id="inName" value="${escHtml(it.name)}"></div>
        <div class="form-grid">
          <div class="field"><label>Largh. L (cm)</label><input type="number" id="inW" value="${it.w}" min="4" max="450"></div>
          <div class="field"><label>Prof. P (cm)</label><input type="number" id="inD" value="${it.d}" min="2" max="350"></div>
          <div class="field"><label>Altezza H (cm)</label><input type="number" id="inH" value="${it.h}" min="1" max="270"></div>
          <div class="field"><label>Da terra (cm)</label><input type="number" id="inE" value="${it.elev || 0}" min="0" max="240"></div>
          <div class="field"><label>Pos. X (cm)</label><input type="number" id="inX" value="${Math.round(it.cx)}" ${dis}></div>
          <div class="field"><label>Pos. Z (cm)</label><input type="number" id="inZ" value="${Math.round(it.cz)}" ${dis}></div>
        </div>
        <div class="field"><label>Rotazione (°)</label><input type="number" id="inRot" value="${it.rotDeg || 0}" step="15" ${dis}></div>
      </details>
    `;

    const bindNum = (id, prop, rebuild3d = false) => {
      document.getElementById(id).addEventListener('change', e => {
        pushUndo(); it[prop] = Number(e.target.value);
        if (prop === 'cx' || prop === 'cz') it.room = detectRoom(it.cx, it.cz).id;
        if (rebuild3d) refreshAll();
        else { analyzeLayout(); updateStatusBar(); draw2D(); updateSingleItem3D(it); renderItemCard(); saveStorage(); }
      });
    };
    document.getElementById('inName').addEventListener('change', e => { pushUndo(); it.name = e.target.value; renderDock(); draw2D(); renderItemCard(); saveStorage(); });
    bindNum('inW', 'w', true); bindNum('inD', 'd', true); bindNum('inH', 'h', true); bindNum('inE', 'elev', false);
    bindNum('inX', 'cx', false); bindNum('inZ', 'cz', false); bindNum('inRot', 'rotDeg', false);

    document.getElementById('btnRotL').addEventListener('click', () => rotateSelected(-90));
    document.getElementById('btnRotR').addEventListener('click', () => rotateSelected(90));
    document.getElementById('btnEditIn2D').addEventListener('click', () => { setItemCardOpen(false); toggle2DPane(true); cam2d.cx = it.cx; cam2d.cz = it.cz; draw2D(); });
    body.querySelectorAll('.cdot').forEach(b => b.addEventListener('click', () => { pushUndo(); it.color = b.dataset.col; refreshAll(); }));
    document.getElementById('btnLock').addEventListener('click', () => { pushUndo(); it.fixed = !it.fixed; renderItemCard(); saveStorage(); });
    document.getElementById('btnHide').addEventListener('click', () => { pushUndo(); it.hidden = !it.hidden; refreshAll(); });
    document.getElementById('btnDup').addEventListener('click', () => {
      pushUndo();
      const copy = deepCopy(it);
      copy.id = 'item_' + Date.now(); copy.owner = 'nuovo'; copy.fixed = false; copy.cx += 25; copy.cz += 25;
      state.items.push(copy); state.selectedId = copy.id; refreshAll();
    });
    const delBtn = document.getElementById('btnDel');
    if (delBtn) delBtn.addEventListener('click', () => {
      pushUndo(); state.items = state.items.filter(x => x.id !== it.id); state.selectedId = null; state.itemCardOpen = false; refreshAll();
    });

    sync2DSelectedBar();
  }

  function updateItemCardCoords(it) {
    const xEl = document.getElementById('inX'), zEl = document.getElementById('inZ');
    if (xEl && zEl) { xEl.value = Math.round(it.cx); zEl.value = Math.round(it.cz); }
  }

  function renderDock() {
    if (!state.openCatalog) return;
    document.getElementById('tabItems').classList.toggle('active', state.dockTab === 'items');
    document.getElementById('tabCatalog').classList.toggle('active', state.dockTab === 'catalog');
    document.getElementById('tabScenarios').classList.toggle('active', state.dockTab === 'scenarios');

    const body = document.getElementById('dockBody');
    if (state.dockTab === 'items') {
      body.innerHTML = '';
      for (const r of ROOMS) {
        const list = state.items.filter(i => i.room === r.id);
        if (!list.length) continue;
        const grp = document.createElement('div'); grp.className = 'room-group';
        grp.innerHTML = `<div class="room-group-hdr"><span>${escHtml(r.short || r.name)}</span><span>${list.filter(i => !i.hidden).length} visibili</span></div>`;
        for (const it of list) {
          const isExisting = it.owner === 'esistente';
          const row = document.createElement('div');
          row.className = 'item-row' + (it.id === state.selectedId ? ' selected' : '') + (it.hidden ? ' hidden-item' : '');
          row.innerHTML = `
            <span class="item-swatch" style="background:${escHtml(it.color)}"></span>
            <div class="item-info">
              <div class="item-name">${escHtml(it.name)}</div>
              <div class="item-dims">${it.w}×${it.d}×${it.h} cm${it.elev ? ` · h+${it.elev}` : ''}</div>
            </div>
            <span class="badge ${isExisting ? 'badge-existing' : 'badge-new'}">${isExisting ? 'Esistente' : 'Nuovo'}</span>
            <button class="icon-btn btn-focus" title="Centra vista">🎯</button>
            <button class="icon-btn btn-vis" title="${it.hidden ? 'Mostra' : 'Nascondi'}">${it.hidden ? '🚫' : '👁'}</button>
          `;
          row.addEventListener('click', e => {
            if (e.target.closest('.btn-vis')) { pushUndo(); it.hidden = !it.hidden; refreshAll(); }
            else if (e.target.closest('.btn-focus')) focusItem(it);
            else selectItem(it.id, !state.open2D || state.itemCardOpen);
          });
          grp.appendChild(row);
        }
        body.appendChild(grp);
      }
    } else if (state.dockTab === 'catalog') {
      const catRoomOpts = ROOMS.map(r => `<option value="${escHtml(r.id)}" ${state.catalogRoom === r.id ? 'selected' : ''}>${escHtml(r.name)}</option>`).join('');
      const custRoomOpts = ROOMS.map(r => `<option value="${escHtml(r.id)}" ${state.catalogRoom === r.id ? 'selected' : ''}>${escHtml(r.name)}</option>`).join('');
      let html = `
        <div class="field" style="margin-bottom:8px;">
          <label>Aggiungi nella stanza:</label>
          <select id="catRoomSelect">${catRoomOpts}</select>
        </div>
      `;
      for (const c of CATALOG) {
        html += `<div class="cat-title">${escHtml(c.cat)}</div><div class="cat-grid">`;
        c.items.forEach((ci, idx) => {
          html += `<button class="cat-card" data-cat="${escHtml(c.cat)}" data-idx="${idx}">
            <div class="cat-card-name">${escHtml(ci.name)}</div><div class="cat-card-dim">${ci.w}×${ci.d}×${ci.h} cm</div>
          </button>`;
        });
        html += `</div>`;
      }
      html += `
        <div class="custom-box">
          <h4>+ Mobile Su Misura</h4>
          <div class="field"><label>Nome</label><input type="text" id="custName" value="Mobile Su Misura"></div>
          <div class="form-grid">
            <div class="field"><label>Largh. (cm)</label><input type="number" id="custW" value="100" min="10" max="400"></div>
            <div class="field"><label>Prof. (cm)</label><input type="number" id="custD" value="40" min="5" max="300"></div>
            <div class="field"><label>Altezza (cm)</label><input type="number" id="custH" value="80" min="1" max="260"></div>
            <div class="field"><label>Da terra (cm)</label><input type="number" id="custE" value="0" min="0" max="230"></div>
          </div>
          <div class="form-grid">
            <div class="field"><label>Stanza</label>
              <select id="custRoom">${custRoomOpts}</select>
            </div>
            <div class="field"><label>Colore</label>
              <select id="custCol">
                <option value="#f4f4f2">Bianco</option><option value="#c49b6c">Rovere / Legno</option>
                <option value="#282a2f">Nero / Antracite</option><option value="#2d7d7a">Verde Ottanio</option><option value="#7b8d84">Salvia</option>
              </select>
            </div>
          </div>
          <button class="btn primary" id="btnAddCustom" style="width:100%; justify-content:center; margin-top:4px;">Inserisci nella Stanza</button>
        </div>
      `;
      body.innerHTML = html;

      document.getElementById('catRoomSelect').addEventListener('change', e => { state.catalogRoom = e.target.value; });
      body.querySelectorAll('.cat-card').forEach(btn => {
        btn.addEventListener('click', () => {
          const catObj = CATALOG.find(x => x.cat === btn.dataset.cat);
          addNewItem(catObj.items[Number(btn.dataset.idx)], state.catalogRoom || (ROOMS[0] && ROOMS[0].id));
        });
      });
      document.getElementById('btnAddCustom').addEventListener('click', () => {
        const w = Math.max(10, Number(document.getElementById('custW').value) || 80);
        const d = Math.max(5, Number(document.getElementById('custD').value) || 40);
        const h = Math.max(1, Number(document.getElementById('custH').value) || 75);
        const elev = Math.max(0, Number(document.getElementById('custE').value) || 0);
        const room = document.getElementById('custRoom').value;
        const color = document.getElementById('custCol').value;
        const name = document.getElementById('custName').value.trim() || 'Mobile Su Misura';
        addNewItem({ name, type: 'custom_box', layer: elev > 20 ? 'wall' : 'floor', w, d, h, elev, color }, room);
      });
    } else {
      const isSaved = !!state.savedScenarios[state.activePresetId];
      const meta = getActivePresetMeta();
      const notesHtml = (meta.notes || []).map(n => `<div class="note-card"><h4>${n.title}</h4><div>${n.text}</div></div>`).join('')
        || `<div class="note-card"><h4>Copia Personalizzata</h4><div>Configurazione salvata da te. Modifica i mobili nella Pianta 2D o cliccandoli in 3D.</div></div>`;
      const nc = issues.collisions.length, nw = issues.doorWarnings.length;

      body.innerHTML = `
        <div class="field">
          <label>Scenario / Proposta Attiva</label>
          <select id="dockPresetSelect"></select>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
          <button class="btn btn-sm primary" id="btnSaveAs">Salva copia</button>
          ${isSaved ? '<button class="btn btn-sm danger" id="btnDelScenario">Elimina copia</button>' : ''}
          <button class="btn btn-sm" id="btnResetPreset">Ripristina</button>
        </div>
        <div class="alert-box ${nc ? 'alert-danger' : (nw ? 'alert-warn' : 'alert-ok')}">
          ${nc === 0 && nw === 0 ? '✓ Nessuna collisione · Passaggi e porte liberi.' :
            (nc ? `⚠ ${nc} collisioni rilevate. ` : '') + (nw ? `⚠ ${nw} avvisi ingombro porte.` : '')}
        </div>
        ${notesHtml}
        <div class="note-card">
          <h4>Altezza Soffitto: <span id="ceilVal">${state.ceilingH} cm</span></h4>
          <input type="range" class="accent-range" id="ceilSlider" min="250" max="300" step="1" value="${state.ceilingH}">
          <div style="font-size:11px; color:var(--muted); margin-top:5px;">Verifica ingombro verticale armadi/pensili (default ${ARCH.ceilingH || 268} cm).</div>
        </div>
        <div style="display:flex; gap:6px;">
          <button class="btn btn-sm" id="btnExport" style="flex:1; justify-content:center;">Esporta JSON</button>
          <button class="btn btn-sm" id="btnImport" style="flex:1; justify-content:center;">Importa JSON</button>
          <input type="file" id="importFile" accept=".json" style="display:none">
        </div>
      `;
      renderPresetSelects();
      document.getElementById('dockPresetSelect').addEventListener('change', e => switchPreset(e.target.value));
      document.getElementById('btnSaveAs').addEventListener('click', openSaveModal);
      const delSc = document.getElementById('btnDelScenario');
      if (delSc) delSc.addEventListener('click', () => {
        delete state.savedScenarios[state.activePresetId];
        switchPreset(META.defaultPresetId || Object.keys(PRESETS)[0]);
      });
      document.getElementById('btnResetPreset').addEventListener('click', () => {
        const src = PRESETS[state.activePresetId] || state.savedScenarios[state.activePresetId];
        if (!src) return;
        pushUndo(); state.items = deepCopy(src.items); state.selectedId = null; refreshAll();
      });
      document.getElementById('ceilSlider').addEventListener('input', e => {
        state.ceilingH = Number(e.target.value);
        document.getElementById('ceilVal').textContent = state.ceilingH + ' cm';
        saveStorage();
        if (threeReady) { buildArchitecture3D(); buildLightingRig3D(); rebuildAllFurniture3D(); }
      });
      document.getElementById('btnExport').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ items: state.items, ceilingH: state.ceilingH }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = META.exportFilename || 'arredo_casa.json'; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      });
      document.getElementById('btnImport').addEventListener('click', () => document.getElementById('importFile').click());
      document.getElementById('importFile').addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const d = JSON.parse(r.result);
            if (Array.isArray(d.items)) {
              pushUndo(); state.items = d.items;
              if (d.ceilingH) state.ceilingH = d.ceilingH;
              state.selectedId = null;
              if (threeReady) { buildArchitecture3D(); buildLightingRig3D(); }
              refreshAll();
            }
          } catch (err) { alert('File JSON non valido.'); }
        };
        r.readAsText(f); e.target.value = '';
      });
    }
  }

  function findFreeSpot(tpl, room) {
    const base = { id: '__probe__', w: tpl.w, d: tpl.d, h: tpl.h, elev: tpl.elev || 0, rotDeg: 0, layer: tpl.layer || 'floor', cx: 0, cz: 0 };
    const active = state.items.filter(i => !i.hidden && i.layer !== 'rug');
    const step = 24;
    const minX = room.x + tpl.w / 2 + 6, maxX = room.x + room.w - tpl.w / 2 - 6;
    const minZ = room.z + tpl.d / 2 + 6, maxZ = room.z + room.d - tpl.d / 2 - 6;
    for (let z = minZ; z <= maxZ; z += step) {
      for (let x = minX; x <= maxX; x += step) {
        base.cx = Math.round(x); base.cz = Math.round(z);
        const box = getItemAABB(base);
        let ok = true;
        if (base.layer !== 'rug') {
          for (const w of WALL_SEGMENTS) {
            if (rectOverlap(box, { minX: w.x, maxX: w.x + w.w, minZ: w.z, maxZ: w.z + w.d }, 1)) { ok = false; break; }
          }
          if (ok) {
            for (const o of active) {
              if ((o.elev || 0) >= base.elev + base.h || (o.elev || 0) + o.h <= base.elev) continue;
              if (rectOverlap(box, getItemAABB(o), 1)) { ok = false; break; }
            }
          }
        }
        if (ok) return { cx: base.cx, cz: base.cz };
      }
    }
    return { cx: Math.round(room.x + room.w / 2), cz: Math.round(room.z + room.d / 2) };
  }

  function addNewItem(tpl, roomId) {
    pushUndo();
    const room = ROOMS.find(r => r.id === roomId) || ROOMS[0];
    const id = 'item_' + Date.now() + '_' + Math.floor(Math.random() * 999);
    const spot = findFreeSpot(tpl, room);
    const newItem = {
      id, name: tpl.name, room: room.id, type: tpl.type, owner: 'nuovo', fixed: false, hidden: false,
      layer: tpl.layer || 'floor', cx: spot.cx, cz: spot.cz,
      w: tpl.w, d: tpl.d, h: tpl.h, elev: tpl.elev || 0, rotDeg: 0, color: tpl.color || '#f4f4f2'
    };
    state.items.push(newItem); state.selectedId = id; state.itemCardOpen = !state.open2D; state.dockTab = 'items';
    refreshAll();
  }

  function updateStatusBar() {
    const box = document.getElementById('statusIssues');
    const nc = issues.collisions.length, nw = issues.doorWarnings.length;
    if (nc === 0 && nw === 0) {
      box.innerHTML = `<span class="status-pill status-ok">✓ Nessuna collisione</span>`;
    } else {
      let html = '';
      if (nc) html += `<span class="status-pill status-danger" title="${escHtml(issues.collisions.map(c=>c.msg).join(' | '))}">⚠ ${nc} coll.</span>`;
      if (nw) html += `<span class="status-pill status-warn" title="${escHtml(issues.doorWarnings.map(w=>w.msg).join(' | '))}">⚠ ${nw} porte</span>`;
      box.innerHTML = html;
    }
  }

  function populateLightFixtureDropdown() {
    const rSel = document.getElementById('lightRoomSelect').value;
    const fSel = document.getElementById('lightFixtureSelect');
    fSel.innerHTML = '<option value="all">Tutte le luci</option>';
    const list = LIGHT_FIXTURES.filter(f => (rSel === 'all' || f.room === rSel) && (f.available === undefined || f.available));
    for (const f of list) {
      const opt = document.createElement('option'); opt.value = f.id; opt.textContent = f.name; fSel.appendChild(opt);
    }
    if (!list.some(f => f.id === lightingState.fixtureFilter)) lightingState.fixtureFilter = 'all';
    fSel.value = lightingState.fixtureFilter;
    syncLightsPanelControls();
  }

  function getTargetLightsList() {
    const r = lightingState.roomFilter, fid = lightingState.fixtureFilter;
    return LIGHT_FIXTURES.filter(f => (r === 'all' || f.room === r) && (fid === 'all' || f.id === fid) && (f.available === undefined || f.available));
  }

  function syncLightsPanelControls() {
    document.querySelectorAll('#scenarioSeg button').forEach(b => b.classList.toggle('active', b.dataset.scen === lightingState.scenario));
    const list = getTargetLightsList();
    if (!list.length) return;
    const states = list.map(f => getFixtureState(f.id));
    const anyOn = states.some(s => s.enabled);
    const avgPct = Math.round((states.reduce((acc, s) => acc + s.intensity, 0) / states.length) * 100);
    document.getElementById('lightEnabledChk').checked = anyOn;
    document.getElementById('lightIntensitySlider').value = avgPct;
    document.getElementById('lightPctLabel').textContent = avgPct + '%';
  }

  function updateLightsOverride(patch) {
    const scen = lightingState.scenario;
    for (const f of getTargetLightsList()) {
      const cur = getFixtureState(f.id);
      lightingState.overrides[scen][f.id] = {
        enabled: patch.enabled !== undefined ? patch.enabled : cur.enabled,
        intensity: patch.intensity !== undefined ? patch.intensity : cur.intensity
      };
    }
    applyLightingScenario();
  }

  // =========================================================================
  // 7. ACTIONS & GLOBAL EVENTS
  // =========================================================================
  function selectItem(id, openCard = true) {
    state.selectedId = id;
    state.itemCardOpen = Boolean(openCard && id);
    draw2D();
    updateSelection3D();
    renderDock();
    renderItemCard();
    updateTouchControlsVisibility();
  }

  function rotateSelected(delta) {
    const it = state.items.find(i => i.id === state.selectedId);
    if (!it || it.fixed) return;
    pushUndo();
    it.rotDeg = (((it.rotDeg || 0) + delta) % 360 + 360) % 360;
    analyzeLayout(); updateStatusBar(); draw2D(); updateSingleItem3D(it); renderItemCard(); saveStorage();
  }

  function refreshAll() {
    analyzeLayout();
    updateStatusBar();
    updateUndoRedoButtons();
    draw2D();
    rebuildAllFurniture3D();
    renderDock();
    renderItemCard();
    saveStorage();
  }

  function openSaveModal() {
    const inp = document.getElementById('saveNameInput');
    inp.value = 'Mia Proposta ' + (Object.keys(state.savedScenarios).length + 1);
    document.getElementById('saveModal').classList.add('show');
    inp.focus(); inp.select();
  }

  function wireUIEvents() {
    document.querySelectorAll('#modeSwitcher button').forEach(b => b.addEventListener('click', () => setViewMode3D(b.dataset.view)));
    document.querySelectorAll('#wallModeSeg button').forEach(b => b.addEventListener('click', () => setWallMode(b.dataset.wmode)));

    document.getElementById('hudPresetSelect').addEventListener('change', e => {
      const sel = e.target; switchPreset(sel.value);
      setTimeout(() => { sel.blur(); if (document.activeElement === sel) document.body.focus(); }, 0);
    });
    document.getElementById('roomTeleportSelect').addEventListener('change', e => {
      const sel = e.target;
      if (sel.value) { goToRoom(sel.value); sel.value = ''; }
      setTimeout(() => { sel.blur(); if (document.activeElement === sel) document.body.focus(); }, 0);
    });
    document.querySelectorAll('#pane3d button, #pane3d select').forEach(el => {
      el.addEventListener('click', () => { if (el.tagName === 'BUTTON') el.blur(); });
    });

    document.getElementById('btnResetView').addEventListener('click', () => {
      if (cam3d.viewMode === 'pov') goToRoom(state.currentRoomId);
      else if (cam3d.viewMode === 'plastico') {
        const orb = ARCH.defaultOrbit || { target: { x: ARCH_BOUNDS.cx, y: 60, z: ARCH_BOUNDS.cz }, theta: 0.65, phi: 0.88, radius: 1050 };
        cam3d.goalTarget = { ...orb.target }; cam3d.goalTheta = orb.theta; cam3d.goalPhi = orb.phi; cam3d.goalRadius = orb.radius;
      } else {
        const dr = ARCH.defaultDrone || { pos: { x: 240, y: 230, z: 340 }, yaw: -0.9, pitch: -0.25 };
        cam3d.dronePos = { ...dr.pos }; cam3d.droneYaw = dr.yaw; cam3d.dronePitch = dr.pitch;
      }
    });

    document.getElementById('btnToggle2D').addEventListener('click', () => toggle2DPane());
    document.getElementById('btnClose2D').addEventListener('click', () => toggle2DPane(false));
    document.getElementById('btnFallbackOpen2D').addEventListener('click', () => toggle2DPane(true));
    document.getElementById('btnToggleCatalog').addEventListener('click', () => toggleCatalogDock());
    document.getElementById('btnCloseCatalog').addEventListener('click', () => toggleCatalogDock(false));
    document.getElementById('btnCloseItemCard').addEventListener('click', () => {
      if (state.open2D) setItemCardOpen(false);
      else selectItem(null, false);
    });

    // 2D mobile quick-edit bar
    document.getElementById('btn2dRotL').addEventListener('click', () => rotateSelected(-90));
    document.getElementById('btn2dRotR').addEventListener('click', () => rotateSelected(90));
    document.getElementById('btn2dLock').addEventListener('click', () => {
      const it = state.items.find(i => i.id === state.selectedId);
      if (!it) return;
      pushUndo(); it.fixed = !it.fixed; renderItemCard(); saveStorage();
    });
    document.getElementById('btn2dDetails').addEventListener('click', () => {
      if (!state.selectedId) return;
      if (window.innerWidth <= 900) {
        toggle2DPane(false);
        setItemCardOpen(true);
      } else {
        setItemCardOpen(!state.itemCardOpen);
      }
    });
    document.getElementById('btn2dCloseSel').addEventListener('click', () => selectItem(null, false));

    document.getElementById('btnOpenLights').addEventListener('click', () => toggleLightsPanel());
    document.getElementById('btnCloseLights').addEventListener('click', () => toggleLightsPanel(false));
    document.querySelectorAll('#scenarioSeg button').forEach(b => b.addEventListener('click', () => {
      lightingState.scenario = b.dataset.scen; applyLightingScenario();
    }));
    document.getElementById('lightRoomSelect').addEventListener('change', e => {
      const sel = e.target;
      lightingState.roomFilter = sel.value; lightingState.fixtureFilter = 'all'; populateLightFixtureDropdown();
      setTimeout(() => { sel.blur(); if (document.activeElement === sel) document.body.focus(); }, 0);
    });
    document.getElementById('lightFixtureSelect').addEventListener('change', e => {
      const sel = e.target;
      lightingState.fixtureFilter = sel.value; syncLightsPanelControls();
      setTimeout(() => { sel.blur(); if (document.activeElement === sel) document.body.focus(); }, 0);
    });
    document.getElementById('lightEnabledChk').addEventListener('change', e => updateLightsOverride({ enabled: e.target.checked }));
    document.getElementById('lightIntensitySlider').addEventListener('input', e => {
      const val = Number(e.target.value) / 100;
      updateLightsOverride({ enabled: val > 0, intensity: val });
    });
    document.getElementById('btnResetLights').addEventListener('click', () => {
      lightingState.overrides[lightingState.scenario] = {};
      applyLightingScenario();
    });

    document.getElementById('btnHelp').addEventListener('click', () => document.getElementById('helpDialog').classList.add('show'));
    document.getElementById('btnCloseHelp').addEventListener('click', () => document.getElementById('helpDialog').classList.remove('show'));
    document.getElementById('helpDialog').addEventListener('click', e => { if (e.target.id === 'helpDialog') e.currentTarget.classList.remove('show'); });

    document.getElementById('btnCloseContactModal').addEventListener('click', () => document.getElementById('contactModal').classList.remove('show'));
    document.getElementById('btnOkContactModal').addEventListener('click', () => document.getElementById('contactModal').classList.remove('show'));
    document.getElementById('contactModal').addEventListener('click', e => { if (e.target.id === 'contactModal') e.currentTarget.classList.remove('show'); });

    document.getElementById('tabItems').addEventListener('click', () => { state.dockTab = 'items'; renderDock(); });
    document.getElementById('tabCatalog').addEventListener('click', () => { state.dockTab = 'catalog'; renderDock(); });
    document.getElementById('tabScenarios').addEventListener('click', () => { state.dockTab = 'scenarios'; renderDock(); });

    document.getElementById('btnCancelSave').addEventListener('click', () => document.getElementById('saveModal').classList.remove('show'));
    document.getElementById('btnCancelSaveTop').addEventListener('click', () => document.getElementById('saveModal').classList.remove('show'));
    document.getElementById('btnConfirmSave').addEventListener('click', () => {
      const name = document.getElementById('saveNameInput').value.trim();
      if (!name) return;
      const id = 'user_' + Date.now();
      state.savedScenarios[id] = { name, items: deepCopy(state.items), notes: [] };
      state.activePresetId = id;
      document.getElementById('saveModal').classList.remove('show');
      renderPresetSelects(); saveStorage(); renderDock();
    });

    // 2D Toolbar actions
    document.getElementById('btnUndo').addEventListener('click', undo);
    document.getElementById('btnRedo').addEventListener('click', redo);
    document.getElementById('btnSnap').addEventListener('click', e => {
      state.snapEnabled = !state.snapEnabled;
      e.target.textContent = `Calamita: ${state.snapEnabled ? 'ON' : 'OFF'}`;
      e.target.classList.toggle('active', state.snapEnabled);
    });
    document.getElementById('btnShowDims').addEventListener('click', e => {
      state.showDims = !state.showDims;
      e.target.textContent = `Quote: ${state.showDims ? 'ON' : 'OFF'}`;
      e.target.classList.toggle('active', state.showDims);
      draw2D();
    });
    const syncMeasureUI = () => {
      document.getElementById('btnMeasure').classList.toggle('active', state.measureMode);
      document.getElementById('measureBanner').classList.toggle('show', state.measureMode);
    };
    document.getElementById('btnMeasure').addEventListener('click', () => {
      state.measureMode = !state.measureMode; state.measureStep = 0;
      if (!state.measureMode) state.measurePts = null;
      syncMeasureUI(); draw2D();
    });
    document.getElementById('btnClearMeasure').addEventListener('click', () => {
      state.measurePts = null; state.measureStep = 0; draw2D();
    });
    document.getElementById('btnReset2D').addEventListener('click', fit2D);

    window.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.target.tagName === 'SELECT') {
        if (e.code === 'Space' || ['w', 'a', 's', 'd'].includes(e.key.toLowerCase()) || (e.key.startsWith('Arrow') && !state.open2D)) e.target.blur();
        else return;
      }
      const kl = e.key.toLowerCase();

      if (e.code === 'Space' && !e.ctrlKey && !e.metaKey) {
        if (cam3d.viewMode === 'pov') {
          e.preventDefault();
          if (!e.repeat) triggerJump();
        } else if (cam3d.viewMode === 'drone') {
          e.preventDefault();
          keysHeld.add(' ');
        }
        return;
      }

      if (['w', 'a', 's', 'd', 'q', 'e'].includes(kl) && !e.ctrlKey && !e.metaKey) keysHeld.add(kl);
      if (e.key.startsWith('Arrow') && !state.open2D) { e.preventDefault(); keysHeld.add(kl); }
      if (e.shiftKey) keysHeld.add('shift');

      if ((e.ctrlKey || e.metaKey) && kl === 'z') { e.preventDefault(); undo(); return; }
      if ((e.ctrlKey || e.metaKey) && kl === 'y') { e.preventDefault(); redo(); return; }
      if (kl === 'm' && !e.ctrlKey && !e.metaKey) { toggle2DPane(); return; }
      if (kl === 'c' && !e.ctrlKey && !e.metaKey) { toggleCatalogDock(); return; }
      if (kl === 'l' && !e.ctrlKey && !e.metaKey) { toggleLightsPanel(); return; }
      if (kl === 'r' && !e.ctrlKey && !e.metaKey) {
        if (state.selectedId && state.open2D) rotateSelected(90);
        else if (cam3d.viewMode === 'pov') goToRoom(state.currentRoomId);
        else if (state.selectedId) rotateSelected(90);
        return;
      }
      if (e.key === 'Escape') {
        document.getElementById('saveModal').classList.remove('show');
        document.getElementById('helpDialog').classList.remove('show');
        document.getElementById('contactModal').classList.remove('show');
        state.measureMode = false; state.measureStep = 0; state.measurePts = null;
        syncMeasureUI(); selectItem(null, false); return;
      }

      if (state.open2D && state.selectedId) {
        const it = state.items.find(i => i.id === state.selectedId);
        if (!it || it.fixed) return;
        const step = e.shiftKey ? 10 : 2;
        if (e.key === 'ArrowLeft')  { e.preventDefault(); pushUndo(); it.cx -= step; it.room = detectRoom(it.cx, it.cz).id; refreshAll(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); pushUndo(); it.cx += step; it.room = detectRoom(it.cx, it.cz).id; refreshAll(); }
        if (e.key === 'ArrowUp')    { e.preventDefault(); pushUndo(); it.cz -= step; it.room = detectRoom(it.cx, it.cz).id; refreshAll(); }
        if (e.key === 'ArrowDown')  { e.preventDefault(); pushUndo(); it.cz += step; it.room = detectRoom(it.cx, it.cz).id; refreshAll(); }
        if (e.key === 'Delete' || e.key === 'Backspace') {
          pushUndo();
          if (it.owner === 'esistente') it.hidden = true;
          else state.items = state.items.filter(x => x.id !== it.id);
          state.selectedId = null; state.itemCardOpen = false; refreshAll();
        }
      }
    });
    window.addEventListener('keyup', e => {
      if (e.code === 'Space') keysHeld.delete(' ');
      keysHeld.delete(e.key.toLowerCase());
      if (!e.shiftKey) keysHeld.delete('shift');
    });
    window.addEventListener('blur', () => keysHeld.clear());
    window.addEventListener('resize', () => { syncHudLayout(); draw2D(); });

    bindTouchControls();
  }

  // =========================================================================
  // 8. DATA BOOTSTRAP & STARTUP
  // =========================================================================
  function initApp(casaData) {
    if (appInitialized) return;
    appInitialized = true;

    document.getElementById('dataErrorOverlay').classList.remove('show');

    META = casaData.meta || {};
    ARCH = casaData.architecture || {};
    ROOMS = ARCH.rooms || [];
    ROOM_VIEWPOINTS = ARCH.viewpoints || {};
    WALL_SEGMENTS = ARCH.wallSegments || [];
    WINDOWS = ARCH.windows || [];
    DOORS = ARCH.doors || [];
    PRESETS = casaData.presets || {};
    CATALOG = Array.isArray(casaData.catalog) ? casaData.catalog : DEFAULT_CATALOG;
    PALETTE = Array.isArray(casaData.palette) ? casaData.palette : DEFAULT_PALETTE;
    EYE_H = ARCH.eyeH || 158;
    LS_KEY = META.storageKey || 'planner3d_default_v1';

    computeBounds();
    POV_OBS = buildPOVObstacles();

    const defaultRoomId = META.defaultRoomId || (ROOMS[0] && ROOMS[0].id) || 'soggiorno';
    const urlPreset = urlParams.get('preset');
    const hasUrlPreset = !!(urlPreset && PRESETS[urlPreset]);
    const defaultPresetId = hasUrlPreset
      ? urlPreset
      : ((META.defaultPresetId && PRESETS[META.defaultPresetId]) ? META.defaultPresetId : Object.keys(PRESETS)[0]);

    state.ceilingH = ARCH.ceilingH || 268;
    state.activePresetId = defaultPresetId;
    state.currentRoomId = defaultRoomId;
    state.catalogRoom = META.defaultCatalogRoomId || defaultRoomId;

    const orb = ARCH.defaultOrbit || { target: { x: ARCH_BOUNDS.cx, y: 60, z: ARCH_BOUNDS.cz }, theta: 0.65, phi: 0.88, radius: 1050 };
    const pTheta = parseFloat(urlParams.get('theta'));
    const pPhi = parseFloat(urlParams.get('phi'));
    const pRadius = parseFloat(urlParams.get('radius'));
    const initTheta = Number.isFinite(pTheta) ? pTheta : orb.theta;
    const initPhi = Number.isFinite(pPhi) ? pPhi : orb.phi;
    const initRadius = Number.isFinite(pRadius) ? pRadius : orb.radius;
    cam3d.target = { ...orb.target }; cam3d.goalTarget = { ...orb.target };
    cam3d.theta = initTheta; cam3d.goalTheta = initTheta;
    cam3d.phi = initPhi; cam3d.goalPhi = initPhi;
    cam3d.radius = initRadius; cam3d.goalRadius = initRadius;

    const dr = ARCH.defaultDrone || { pos: { x: ARCH_BOUNDS.cx * 0.45, y: 230, z: ARCH_BOUNDS.cz }, yaw: -0.9, pitch: -0.25 };
    cam3d.dronePos = { ...dr.pos }; cam3d.droneYaw = dr.yaw; cam3d.dronePitch = dr.pitch;

    const vpInit = ROOM_VIEWPOINTS[defaultRoomId] || ROOM_VIEWPOINTS[Object.keys(ROOM_VIEWPOINTS)[0]] || {
      pos: { x: ARCH_BOUNDS.cx, y: EYE_H, z: ARCH_BOUNDS.cz },
      look: { x: ARCH_BOUNDS.cx + 120, y: 110, z: ARCH_BOUNDS.cz - 40 }
    };
    const initYaw = Math.atan2(-(vpInit.look.x - vpInit.pos.x), -(vpInit.look.z - vpInit.pos.z));
    const initDistXZ = Math.hypot(vpInit.look.x - vpInit.pos.x, vpInit.look.z - vpInit.pos.z);
    const initPitch = Math.atan2(vpInit.look.y - vpInit.pos.y, initDistXZ);
    cam3d.povPos = { x: vpInit.pos.x, y: EYE_H, z: vpInit.pos.z };
    cam3d.povYaw = initYaw; cam3d.povPitch = initPitch;
    cam3d.telePos = { x: vpInit.pos.x, z: vpInit.pos.z };
    cam3d.teleYaw = initYaw; cam3d.telePitch = initPitch;

    applyMetaBranding();
    populateRoomSelects();
    loadStorage(hasUrlPreset);
    renderPresetSelects();
    analyzeLayout();
    updateStatusBar();
    updateUndoRedoButtons();
    updateTopLeftRoomHUD(defaultRoomId);
    wireUIEvents();
    syncHudLayout();
    applyViewModeUI();

    loadScriptSeq([
      'https://cdn.jsdelivr.net/npm/three@0.145.0/build/three.min.js',
      'https://unpkg.com/three@0.145.0/build/three.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
    ]).then(() => {
      init3D();
      const wmParam = (urlParams.get('wmode') || '').toLowerCase();
      if (['smart', 'cutaway', 'full'].includes(wmParam)) setWallMode(wmParam);
      if (urlParams.get('open2d') === '1') toggle2DPane(true);
      const dockParam = (urlParams.get('dock') || '').toLowerCase();
      if (['items', 'catalog', 'scenarios'].includes(dockParam)) toggleCatalogDock(true, dockParam);
    }).catch(() => {
      document.getElementById('fallback3d').classList.add('show');
    });
  }

  function boot() {
    if (window.CASA_DATA && typeof window.CASA_DATA === 'object') {
      initApp(window.CASA_DATA);
      return;
    }

    const dataPath = urlParams.get('data') || '../trilocale-demo/casa.json';
    const fileInput = document.getElementById('loadCasaJsonInput');
    if (fileInput) {
      fileInput.addEventListener('change', e => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const parsed = JSON.parse(r.result);
            initApp(parsed);
          } catch (err) {
            document.getElementById('dataErrorMsg').textContent = 'File JSON non valido. Riprova con un file casa.json corretto.';
          }
        };
        r.readAsText(f);
      });
    }

    fetch(dataPath, { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(data => initApp(data))
      .catch(() => {
        // Fallback per apertura locale diretta via file:// (evita blocco CORS di fetch)
        const jsFallback = dataPath.replace(/\.json(\?.*)?$/i, '.js$1');
        if (jsFallback !== dataPath) {
          const s = document.createElement('script');
          s.src = jsFallback;
          s.onload = () => {
            if (window.CASA_DATA && typeof window.CASA_DATA === 'object') {
              initApp(window.CASA_DATA);
            } else {
              document.getElementById('dataErrorOverlay').classList.add('show');
            }
          };
          s.onerror = () => {
            document.getElementById('dataErrorOverlay').classList.add('show');
          };
          document.head.appendChild(s);
        } else {
          document.getElementById('dataErrorOverlay').classList.add('show');
        }
      });
  }

  boot();
})();
