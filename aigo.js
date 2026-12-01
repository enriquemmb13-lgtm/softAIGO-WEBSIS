'use strict';
/* ============ UTILIDADES ============ */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '')
  .replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  } [c]));
const DEFAULT_PRODUCT_IMAGE = 'img/monsP.png';
const productImage = (src, cls = 'pimg') =>
  `<img class="${cls}" src="${esc(src || DEFAULT_PRODUCT_IMAGE)}" alt="" onerror="this.onerror=null;this.src='${DEFAULT_PRODUCT_IMAGE}'">`;
const money = n => 'S/ ' + (+n || 0)
  .toLocaleString('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
const money0 = n => 'S/ ' + Math.round(+n || 0)
  .toLocaleString('es-PE');
const num = n => Math.round(+n || 0)
  .toLocaleString('es-PE');
const pctS = n => (n >= 0 ? '+' : '') + Math.round(n * 100) + '%';
const dstr = d => new Date(d)
  .toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'short'
  });
const tstr = t => new Date(t)
  .toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit'
  });
const dtstr = t => dstr(t) + ' · ' + tstr(t);
const nrm = s => String(s)
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');
const avg = (a, i, j) => {
  let s = 0,
    c = 0;
  for (let k = i; k <= j && k < a.length; k++) {
    s += a[k];
    c++
  }
  return c ? s / c : 0
};
const sumA = (a, i, j) => {
  let s = 0;
  for (let k = i; k <= j && k < a.length; k++) s += a[k];
  return s
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const days1 = d => d < 1 ? 'menos de 1 día' : d < 1.5 ? '1 día' : 'unos ' + Math.round(d) + ' días';
const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  scan: '<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><path d="M4 12h16"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 001 .8h9.2a1 1 0 001-.8L21 7H6"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12L19 5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01M2 14h2M20 14h2"/>',
  flask: '<path d="M9 3h6M10 3v6L4 19a2 2 0 001.8 3h12.4A2 2 0 0020 19l-6-10V3"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  bell: '<path d="M6 9a6 6 0 0112 0c0 6 2 7 2 8H4c0-1 2-2 2-8z"/><path d="M10 21h4"/>',
  truck: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 7M22 20c0-3-2-5-4-5.5"/>',
  cog: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  moon: '<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  in: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  out: '<path d="M12 15V3M7 8l5-5 5 5M4 21h16"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  spark: [
    '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    '<path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>',
  ].join(''),
  logout: '<path d="M9 4H5a1 1 0 00-1 1v14a1 1 0 001 1h4M16 8l4 4-4 4M20 12H9"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  grid: [
    '<rect x="4" y="4" width="7" height="7" rx="1"/>',
    '<rect x="13" y="4" width="7" height="7" rx="1"/>',
    '<rect x="4" y="13" width="7" height="7" rx="1"/>',
    '<rect x="13" y="13" width="7" height="7" rx="1"/>',
  ].join(''),
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>',
  more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
};
const ic = (n, s = 20) =>
  `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||

''}</svg>`;
const hue = s => {
  let h = 0;
  for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h
};

/* ============ CONTRASEÑAS ============ */
const hasCrypto = !!(window.crypto && crypto.subtle);
const toHex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function pwHash(p, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 120000, hash: 'SHA-256'
  }, key, 256);
  return toHex(bits)
}
async function setPw(u, p) {
  if (!hasCrypto) { u.pass = p; return }
  u.salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  u.hash = await pwHash(p, u.salt);
  delete u.pass
}
async function checkPw(u, p) {
  if (u.hash && hasCrypto) return (await pwHash(p, u.salt)) === u.hash;
  return u.pass !== undefined && u.pass === p
}

/* ============ DATOS DE DEMOSTRACIÓN ============ */
const LS = 'stockia360.v4',
  LSS = 'stockia360.session4';
const ROLES = {
  admin: 'Administrador',
  gerente: 'Gerente',
  vendedor: 'Vendedor',
  almacenero: 'Almacenero'
};
const ST = {
  ok: ['Stock saludable', 's-ok'],
  low: ['Stock bajo', 's-low'],
  crit: ['Stock crítico', 's-crit'],
  out: ['Agotado', 's-out'],
  over: ['Sobre-stock', 's-over']
};
const STC = {
  ok: 'var(--ok)',
  low: 'var(--warn)',
  crit: 'var(--bad)',
  out: 'var(--off)',
  over: 'var(--over)'
};
const CATS0 = [
  ['Bebidas', ''],
  ['Abarrotes', ''],
  ['Lácteos y frescos', ''],
  ['Snacks y galletas', ''],
  ['Limpieza', ''],
  ['Cuidado personal', ''],
  ['Conservas', ''],
  ['Desayuno y panadería', '']
];
const AISLES = {
  A: 'Bebidas',
  B: 'Abarrotes y conservas',
  C: 'Lácteos y desayuno',
  D: 'Snacks',
  E: 'Limpieza y cuidado'
};
const SHELVES = [];
for (const a of 'ABCDE')
  for (let i = 1; i <= 3; i++) SHELVES.push(a + i);
const DEFS = [
  ['Coca Cola 500ml', 0, '', 1.60, 2.50, 14, 3.8, 1.34, 95, 3, 'A1-1', 0],
  ['Inca Kola 500ml', 0, '', 1.55, 2.50, 11, 5.5, 1.05, 90, 3, 'A1-2', -8],
  ['Agua San Luis 625ml', 0, '', .65, 1.50, 12, 6, .95, 300, 3, 'A1-3', 0],
  ['Gatorade 500ml', 0, '', 2.30, 3.50, 4, 7, 1.10, 150, 3, 'A2-1', 0],
  ['Cerveza Pilsen 650ml', 0, '', 4.80, 7.00, 10, 4, 1.08, 180, 3, 'A2-2', -6],
  ['Arroz Costeño 5kg', 1, '', 17.50, 22.90, 5, 4.8, 1.10, 280, 1, 'B1-1', 0],
  ['Azúcar Rubia 1kg', 1, '', 3.45, 3.80, 6, 6, 1.0, 400, 1, 'B1-2', 0],
  ['Fideos Don Vittorio 500g', 1, '', 2.10, 3.20, 7, 9, .9, 360, 1, 'B1-3', 0],
  ['Lenteja Bolsa 500g', 1, '', 3.60, 5.20, 2, 14, .8, 300, 0, 'B2-1', 0],
  ['Sal Emsal 1kg', 1, '', 1.00, 1.80, 2, 30, .7, null, 0, 'B2-2', 0],
  ['Aceite Primor 1L', 1, '', 8.20, 10.90, 6, .8, 1.0, 240, 1, 'B2-3', -2],
  ['Atún Florida 170g', 6, '', 4.00, 5.50, 5, 8, 1.0, 500, 0, 'B3-1', -3],
  ['Duraznos en almíbar', 6, '', 5.50, 7.50, 1, 30, .6, 420, 0, 'B3-2', 0],
  ['Leche Evaporada Gloria', 6, '', 3.30, 4.20, 8, 3.5, 1.18, 200, 2, 'B3-3', 0],
  ['Leche Gloria Entera 400g', 2, '', 3.90, 5.20, 7, 4, 1.12, 50, 2, 'C1-1', 0],
  ['Yogurt Gloria 1L', 2, '', 5.80, 7.90, 3, 10, 1.0, 9, 2, 'C1-2', 0],
  ['Queso Edam 250g', 2, '', 7.80, 11.50, 1.5, 20, 1.0, 14, 2, 'C1-3', 0],
  ['Huevos x15', 2, '', 8.50, 11.00, 5, 1.5, 1.3, 20, 0, 'C2-1', 0],
  ['Café Nescafé Tradición', 7, '', 7.90, 11.50, 2.5, 10, 1.0, 500, 1, 'C2-2', 0],
  ['Avena Quaker 400g', 7, '', 2.60, 3.80, 3, 9, 1.0, 300, 1, 'C2-3', 0],
  ['Mermelada Fanny 300g', 7, '', 3.20, 4.80, 1.2, 22, .8, 40, 1, 'C3-1', 0],
  ['Pan de Molde Bimbo', 7, '', 5.20, 7.50, 5, 6.7, 1.0, 5, 0, 'C3-2', 0],
  ['Galletas Soda Field x6', 3, '', 1.20, 2.00, .8, 70, .5, 28, 1, 'D1-1', 0],
  ['Galletas Oreo', 3, '', .80, 1.50, 8, 5, 1.0, 120, 1, 'D1-2', 0],
  ['Papas Lays Clásicas', 3, '', 1.40, 2.50, 7, 5, 1.15, 70, 1, 'D1-3', 0],
  ['Chizitos', 3, '', .70, 1.20, 8, 3, 1.2, 85, 1, 'D2-1', 0],
  ['Chocolate Sublime', 3, '', 1.00, 1.80, 6, 12, .95, 160, 1, 'D2-2', 0],
  ['Galletas Casino', 3, '', .55, 1.00, 4, 0, 1.0, 200, 1, 'D2-3', 0],
  ['Detergente Ariel 500g', 4, '', 6.20, 8.50, 3, 10, 1.0, null, 4, 'E1-1', 0],
  ['Lejía Clorox 1L', 4, '', 2.40, 3.50, 3, 8, .95, null, 4, 'E1-2', 0],
  ['Papel Higiénico Suave x4', 4, '', 4.20, 6.00, 4, 6, 1.0, null, 4, 'E1-3', 0],
  ['Jabón Bolívar', 4, '', 1.80, 2.80, 4, 3, 1.1, null, 4, 'E2-1', 0],
  ['Shampoo H&S 200ml', 5, '', 11.50, 14.90, 1.2, 25, .7, 700, 4, 'E2-2', 0],
  ['Pasta Dental Colgate', 5, '', 3.80, 5.50, 3, 12, 1.0, 600, 4, 'E2-3', 0],
  ['Desodorante Rexona', 5, '', 7.20, 9.90, 1.4, 18, .9, 500, 4, 'E3-1', 0]
];
const COMPN = [
  ['Coca Cola 500ml', 'Papas Lays Clásicas'],
  ['Cerveza Pilsen 650ml', 'Chizitos'],
  ['Arroz Costeño 5kg', 'Aceite Primor 1L'],
  ['Fideos Don Vittorio 500g', 'Atún Florida 170g'],
  ['Leche Gloria Entera 400g', 'Avena Quaker 400g'],
  ['Café Nescafé Tradición', 'Pan de Molde Bimbo'],
  ['Inca Kola 500ml', 'Galletas Oreo'],
  ['Detergente Ariel 500g', 'Lejía Clorox 1L']
];

function rng(a) {
  return function() {
    a |= 0;
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}
const day0 = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d
};
const isoDay = d => {
  const x = new Date(d);
  return x.getFullYear() + '-' + String(x.getMonth() + 1)
    .padStart(2, '0') + '-' + String(x.getDate())
    .padStart(2, '0')
};
const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x
};
const DOWF = [1.1, .9, .9, .92, .95, 1.2, 1.35];

function seed() {
  const R = rng(360),
    T = day0(),
    now = Date.now();
  const users = [{
    id: 'U1',
    name: 'Merino',
    email: 'merino',
    pass: '132007',
    role: 'admin'
  }];
  const suppliers = [{
    id: 'S1',
    name: 'Distribuidora Andina SAC',
    contact: 'Marcos Ruiz',
    phone: '987 411 220',
    lead: 2,
    cat: 'Abarrotes generales'
  }, {
    id: 'S2',
    name: 'Alicorp Mayorista',
    contact: 'Patricia León',
    phone: '955 120 884',
    lead: 3,
    cat: 'Abarrotes, snacks'
  }, {
    id: 'S3',
    name: 'Gloria Distribución Lima',
    contact: 'Víctor Ames',
    phone: '944 300 125',
    lead: 2,
    cat: 'Lácteos'
  }, {
    id: 'S4',
    name: 'Backus y Bebidas del Sur',
    contact: 'Elena Cruz',
    phone: '966 782 330',
    lead: 2,
    cat: 'Bebidas'
  }, {
    id: 'S5',
    name: 'HigieneCorp Perú',
    contact: 'Diego Paredes',
    phone: '921 450 777',
    lead: 4,
    cat: 'Limpieza, cuidado personal'
  }];
  const customers = [{
    id: 'C0',
    name: 'Cliente general',
    phone: '—',
    type: 'Mostrador'
  }, {
    id: 'C1',
    name: 'Bodega Doña Rosa',
    phone: '987 220 331',
    type: 'Mayorista'
  }, {
    id: 'C2',
    name: 'Restaurante El Fogón',
    phone: '955 410 118',
    type: 'Empresa'
  }, {
    id: 'C3',
    name: 'María Torres',
    phone: '944 802 560',
    type: 'Frecuente'
  }, {
    id: 'C4',
    name: 'Kiosko Los Olivos',
    phone: '933 118 004',
    type: 'Mayorista'
  }, {
    id: 'C5',
    name: 'Colegio Santa Ana',
    phone: '01 445 2210',
    type: 'Empresa'
  }];
  const products = DEFS.map((d, i) => {
    const [name, cat, , cost, price, base, sd, trend, exp, sup, loc, diff] = d;
    const h = [];
    for (let k = 0; k < 60; k++) {
      let v = base * DOWF[addDays(T, -k)
        .getDay()] * (1 + (R() - .5) * .22);
      if (k >= 1 && k <= 7) v *= trend;
      if (k === 0) v *= .6 * trend;
      h.push(Math.max(0, Math.round(v)))
    }
    if (base >= 4 && sd === 0) {
      h[0] = 0;
      h[1] = Math.min(h[1], 1)
    }
    return {
      id: 'P' + String(i + 1)
        .padStart(2, '0'),
      sku: 'STK-' + String(i + 1)
        .padStart(4, '0'),
      code: '775' + String(10000000 + i * 3721)
        .padStart(10, '0'),
      name,
      cat: CATS0[cat][0],
      cost,
      price,
      stock: Math.round(base * sd),
      min: Math.max(3, Math.ceil(base * 3)),
      exp: exp ? isoDay(addDays(T, exp)) : null,
      sup: 'S' + (sup + 1),
      loc,
      h,
      lastDiff: diff || 0,
      img: ''
    }
  });
  const byName = {};
  products.forEach(p => byName[p.name] = p);
  const COMP = {};
  COMPN.forEach(([a, b]) => COMP[byName[a].id] = byName[b].id);
  const byId = {};
  products.forEach(p => byId[p.id] = p);
  const tickets = [];
  const payM = ['Efectivo', 'Efectivo', 'Yape', 'Plin', 'Tarjeta'];
  for (let d = 4; d >= 0; d--) {
    const pool = {};
    products.forEach(p => pool[p.id] = p.h[d]);
    const left = () => products.filter(p => pool[p.id] > 0)
      .map(p => p.id);
    const dayT = [];
    let L;
    while ((L = left())
      .length) {
      const lines = [];
      const take = (id, q) => {
        q = Math.min(q, pool[id]);
        if (q <= 0) return;
        pool[id] -= q;
        const e = lines.find(x => x.pid === id);
        if (e) e.qty += q;
        else lines.push({
          pid: id,
          qty: q,
          price: byId[id].price
        })
      };
      const id = L[Math.floor(R() * L.length)];
      take(id, 1 + Math.floor(R() * 3));
      if (COMP[id] && R() < .5) take(COMP[id], 1 + Math.floor(R() * 2));
      for (let e = Math.floor(R() * 3); e > 0; e--) {
        const L2 = left();
        if (L2.length) take(L2[Math.floor(R() * L2.length)], 1 + Math.floor(R() * 2))
      }
      dayT.push(lines)
    }
    const maxMin = d === 0 ? Math.max(30, Math.floor((now - T.getTime()) / 60000) - 5) : 13 * 60;
    const slot = d === 0 ? Math.min(maxMin, 11 * 60) : 11 * 60;
    dayT.forEach(lines => {
      const mins = 8 * 60 + Math.floor(R() * Math.max(25, d === 0 ? (new Date()
        .getHours() * 60 + new Date()
        .getMinutes() - 8 * 60 - 5) : slot));
      const t = addDays(T, -d)
        .getTime() + Math.min(mins, 21 * 60) * 60000;
      tickets.push({
        t: Math.min(t, now - 60000),
        lines,
        user: R() < .8 ? 'U1' : 'U1',
        cust: R() < .82 ? 'C0' : 'C' + (1 + Math.floor(R() * 5)),
        pay: payM[Math.floor(R() * payM.length)]
      })
    })
  }
  tickets.sort((a, b) => a.t - b.t);
  tickets.forEach((t, i) => {
    t.id = 'V-' + (2000 + i);
    t.total = t.lines.reduce((s, l) => s + l.qty * l.price, 0)
  });
  const mov = [];
  let mid = 1;
  const M = (t, user, pid, qty, type, note) => mov.push({
    id: 'M' + (mid++),
    t,
    user,
    pid,
    qty,
    type,
    note
  });
  tickets.slice(-14)
    .forEach(tk => tk.lines.forEach(l => M(tk.t, tk.user, l.pid, -l.qty, 'Venta', tk.id)));
  const pos = [];
  const poItems = (arr) => arr.map(([n, q]) => ({
    pid: byName[n].id,
    qty: q,
    cost: byName[n].cost
  }));
  const mkPO = (id, sup, dd, hh, st, arr, exp) => {
    const items = poItems(arr);
    pos.push({
      id,
      sup,
      t: addDays(T, -dd)
        .getTime() + hh * 3600000,
      status: st,
      items,
      total: items.reduce((s, i) => s + i.qty * i.cost, 0),
      eta: exp
    })
  };
  mkPO('OC-1006', 'S4', 0, 9.5, 'Recibida', [
    ['Agua San Luis 625ml', 48],
    ['Inca Kola 500ml', 48],
    ['Gatorade 500ml', 12]
  ]);
  mkPO('OC-1005', 'S2', 1, 10, 'Pendiente', [
    ['Arroz Costeño 5kg', 24],
    ['Fideos Don Vittorio 500g', 24],
    ['Chizitos', 48]
  ], isoDay(addDays(T, 1)));
  mkPO('OC-1004', 'S3', 3, 11, 'Recibida', [
    ['Leche Gloria Entera 400g', 36],
    ['Yogurt Gloria 1L', 18]
  ]);
  mkPO('OC-1003', 'S5', 5, 9, 'Recibida', [
    ['Detergente Ariel 500g', 12],
    ['Papel Higiénico Suave x4', 24]
  ]);
  mkPO('OC-1002', 'S1', 8, 9, 'Recibida', [
    ['Atún Florida 170g', 24],
    ['Lenteja Bolsa 500g', 12]
  ]);
  mkPO('OC-1001', 'S4', 10, 9, 'Recibida', [
    ['Cerveza Pilsen 650ml', 60],
    ['Coca Cola 500ml', 72]
  ]);
  pos.filter(o => o.status === 'Recibida')
    .forEach(o => o.items.forEach(i => M(o.t + 3600000, 'U1', i.pid, i.qty, 'Compra', o.id)));
  M(now - 86400000 * 2, 'U1', byName['Cerveza Pilsen 650ml'].id, -6, 'Ajuste por conteo',
    'Diferencia detectada en conteo');
  M(now - 86400000 * 3, 'U1', byName['Inca Kola 500ml'].id, -8, 'Ajuste por conteo',
    'Diferencia detectada en conteo');
  M(now - 86400000 * 1, 'U1', byName['Pan de Molde Bimbo'].id, -3, 'Merma', 'Producto aplastado');
  mov.sort((a, b) => b.t - a.t);
  const counts = [{
    t: now - 86400000 * 3,
    user: 'U1',
    pid: byName['Inca Kola 500ml'].id,
    expected: 100,
    real: 92,
    diff: -8
  }, {
    t: now - 86400000 * 2,
    user: 'U1',
    pid: byName['Cerveza Pilsen 650ml'].id,
    expected: 48,
    real: 42,
    diff: -6
  }];
  return {
    v: 3,
    created: isoDay(T),
    day0: isoDay(T),
    users,
    suppliers,
    customers,
    cats: CATS0.map(c => ({
      name: c[0]
    })),
    products,
    tickets,
    mov,
    pos,
    counts,
    attended: [],
    seq: {
      v: 2000 + tickets.length,
      m: mid,
      oc: 1007,
      p: DEFS.length + 1
    },
    settings: {
      store: 'Bodega Central Miraflores',
      cover: 7,
      expWin: 15,
      lowMargin: .12,
      theme: 'dark',
      tutorial: false
    }
  };
}
/* ============ MÉTRICAS (el “cerebro”) ============ */
let db, user = null;

let dbNotice = '';

function loadDB() {
  let r = null;
  try {
    r = localStorage.getItem(LS);
    if (r) {
      const d = JSON.parse(r);
      if (d && d.v === 3) return d
    }
  } catch (e) {}
  if (r) {
    try {
      localStorage.setItem(LS + '.corrupt-' + Date.now(), r);
      dbNotice = 'No se pudo leer tu información guardada. Conservamos una copia aparte antes de empezar de nuevo.'
    } catch (e) {}
  }
  return seed()
}
let saveT;

function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    try {
      const prev = localStorage.getItem(LS);
      if (prev) { try { localStorage.setItem(LS + '.prev', prev) } catch (x) {} }
      localStorage.setItem(LS, JSON.stringify(db, (k, v) => k === 'm' ? undefined : v))
    } catch (e) {
      if (typeof toast === 'function') toast('No pudimos guardar tus cambios. Haz un respaldo ahora y libera espacio.', 'error')
    }
  }, 250)
}

function rollDays() {
  const t = day0();
  const last = new Date(db.day0 + 'T00:00:00');
  const diff = Math.round((t - last) / 864e5);
  if (diff > 0 && diff < 40) {
    const R = rng(Date.now() % 1e6);
    db.products.forEach(p => {
      const b = avg(p.h, 1, 14);
      const add = [];
      for (let i = 0; i < diff; i++) add.push(Math.max(0, Math.round(b * DOWF[addDays(t, -(
          diff - 1 - i))
        .getDay()] * (1 + (R() - .5) * .2))));
      p.h = add.reverse()
        .concat(p.h)
        .slice(0, 60)
    });
    db.day0 = isoDay(t);
    save()
  }
}
const supOf = id => db.suppliers.find(s => s.id === id) || {
  name: '—',
  lead: 3
};
const prodOf = id => db.products.find(p => p.id === id);
const userOf = id => db.users.find(u => u.id === id) || {
  name: 'Sistema'
};
function packOf(p) {
  return p.price < 4 ? 12 : p.price < 12 ? 6 : 3
}
const SEAS = {
  'Bebidas': [1.25, 1.25, 1.15, 1, .9, .85, .85, .9, .98, 1.05, 1.12, 1.25],
  'Snacks y galletas': [1, 1, 1, 1, 1, 1, 1.05, 1.1, 1, 1.05, 1.1, 1.2],
  'Lácteos y frescos': [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.05, 1.1],
  'Abarrotes': [1, 1, 1, 1, 1, 1, 1, 1, 1, 1.02, 1.08, 1.2]
};

function seasonRatio(cat) {
  const a = SEAS[cat];
  if (!a) return 1;
  const t = new Date()
    .getMonth();
  return a[(t + 1) % 12] / a[t]
}

function metrics(p) {
  const h = p.h,
    rec = avg(h, 1, 7),
    prev = avg(h, 8, 14),
    a30 = avg(h, 1, 30),
    season = seasonRatio(p.cat),
    fc = Math.max(.05, (.6 * rec + .4 * a30) * season);
  const trend = prev > 0 ? rec / prev - 1 : (rec > 0 ? 1 : 0),
    cover = p.stock / fc,
    lead = supOf(p.sup)
    .lead,
    pack = packOf(p);
  const target = fc * (lead + db.settings.cover),
    buy = p.stock < target ? Math.ceil((target - p.stock) / pack) * pack : 0,
    recStock = Math.ceil(target / pack) * pack;
  const margin = p.price > 0 ? (p.price - p.cost) / p.price : 0;
  let dl = null,
    risk = 0,
    unsold = 0;
  if (p.exp) {
    dl = Math.ceil((new Date(p.exp + 'T00:00:00') - day0()) / 864e5);
    unsold = Math.max(0, Math.ceil(p.stock - fc * Math.max(dl, 0)));
    risk = dl <= db.settings.expWin ? p.stock * p.cost : 0
  }
  const dow = [0, 0, 0, 0, 0, 0, 0],
    dc = [0, 0, 0, 0, 0, 0, 0];
  for (let k = 1; k < 56; k++) {
    const w = addDays(day0(), -k)
      .getDay();
    dow[w] += h[k] || 0;
    dc[w]++
  }
  const m = {
    season,
    rec,
    prev,
    a30,
    fc,
    trend,
    cover,
    lead,
    pack,
    target,
    buy,
    recStock,
    margin,
    dl,
    risk,
    unsold,
    dow: dow.map((v, i) => v / Math.max(1, dc[i])),
    units30: sumA(h, 1, 30),
    units7: sumA(h, 1, 7),
    unitProfit: p.price - p.cost,
    cost$: p.stock * p.cost,
    sale$: p.stock * p.price,
    profit30: sumA(h, 1, 30) * (p.price - p.cost),
    rev30: sumA(h, 1, 30) * p.price,
    consumo: fc >= 10 ? 'Alto' : fc >= 3.5 ? 'Medio' : 'Bajo'
  };
  m.status = p.stock <= 0 ? 'out' : (m.cover <= 1.5 || p.stock <= p.min * .5) ? 'crit' : (m.cover <=
    3.5 || p.stock <= p.min) ? 'low' : m.cover > 30 ? 'over' : 'ok';
  return m
}

function refresh() {
  db.products.forEach(p => p.m = metrics(p))
}
/* ============ RADAR, ALERTAS, INSIGHTS ============ */
function radar() {
  const out = [];
  db.products.forEach(p => {
    const m = p.m;
    const add = (k, lvl, txt, adv) => out.push({
      pid: p.id,
      kind: k,
      lvl,
      txt,
      adv
    });
    if (m.fc < 1.2 && m.cover > 35 && p.stock > 0) add('Baja rotación', m.cover > 60 ? 3 : 2,
      `Vende ${m.fc.toFixed(1)}/día y tienes ${p.stock} (≈${Math.round(m.cover)} días de stock).`,
      'Crear promoción o combo; no recomprar.');
    if (m.trend > .25 && m.units7 >= 5) add('Se vende muy rápido', m.cover < 4 ? 3 : 2,
      `Ventas ${pctS(m.trend)} vs. semana anterior; alcanza para ${days1(m.cover)}.`,
      `Reponer ${m.buy||

m.pack} unidades pronto.`);
    if (p.lastDiff < 0) add('Diferencia de stock', Math.abs(p.lastDiff) * p.cost > 12 ? 3 : 2,
      `Último conteo: ${p.lastDiff} unidades (${money(Math.abs(p.lastDiff)*p.cost)}).`,
      'Revisar movimientos y repetir conteo.');
    if (m.cover > 30 && p.stock > 0) add('Exceso de inventario', m.cover > 60 ? 3 : 2,
      `${money0(m.cost$)} inmovilizados.`, 'Pausar compras y rotar con descuento.');
    if (m.dl !== null && m.dl <= db.settings.expWin && p.stock > 0) add('Próximo a vencer', m
      .dl <= 7 ? 3 : 2,
      `Vence en ${m.dl} días; ${m.unsold} unidades probablemente no se venderán.`,
      'Descuento, combo o devolución al proveedor.');
    if (m.margin < db.settings.lowMargin) add('Margen bajo', m.margin < .08 ? 3 : 2,
      `Margen de ${Math.round(m.margin*100)}% (ganas ${money(m.unitProfit)} por unidad).`,
      'Evaluar subir precio o negociar costo.');
    if (p.stock <= 0 && m.fc > 1) add('Agotado con demanda', 3,
      `Vendías ${m.fc.toFixed(1)}/día y hoy no tienes stock.`,
      'Reponer de inmediato: ventas perdidas.')
  });
  return out
}

function alerts() {
  const A = [];
  db.products.forEach(p => {
    const m = p.m,
      add = (type, pri, icon, title, text, act) => A.push({
        key: type + ':' + p.id,
        type,
        pri,
        icon,
        title,
        text,
        pid: p.id,
        act
      });
    if (m.status === 'out') add('crit', 1, '', 'Producto agotado',
      `${p.name} está agotado. Vendías ${m.fc.toFixed(1)} por día.`, 'buy');
    else if (m.status === 'crit') add('crit', 1, '', 'Stock crítico',
      `${p.name}: quedan ${p.stock} (mínimo ${p.min}). Alcanza para ${days1(m.cover)}.`, 'buy'
      );
    else if (m.status === 'low') add('restock', 2, '', 'Reposición recomendada',
      `${p.name}: quedan ${p.stock}, vendes ~${m.fc.toFixed(1)}/día. Comprar ${m.buy} unidades.`,
      'buy');
    if (m.dl !== null && m.dl <= db.settings.expWin && p.stock > 0) add('exp', m.dl <= 7 ? 1 :
      2, '', 'Próximo a vencer',
      `${p.name} vence en ${m.dl} días (${p.stock} unidades, ${money0(p.stock*p.cost)} en riesgo).`,
      'exp');
    if (m.trend > .25 && m.units7 >= 5) add('up', 3, '', 'Aumento de ventas',
      `${p.name} se vende ${pctS(m.trend)} más rápido que la semana pasada.`, 'pred');
    if (m.trend < -.25 && p.stock > 0 && m.a30 > .5) add('down', 3, '', 'Caída de ventas',
      `${p.name} bajó ${Math.abs(Math.round(m.trend*100))}% frente a la semana pasada.`, 'sim'
      );
    if (m.margin >= .4 && m.units30 >= 40) add('profit', 3, '', 'Producto altamente rentable',
      `${p.name} deja ${Math.round(m.margin*100)}% de margen y ${money0(m.profit30)} en 30 días. Evita que se agote.`,
      'view');
    if (p.lastDiff < 0) add('loss', 1, '', 'Posible pérdida de inventario',
      `${p.name}: ${p.lastDiff} unidades de diferencia en el último conteo.`, 'guard')
  });
  return A.sort((a, b) => a.pri - b.pri || (a.type > b.type ? 1 : -1))
}

function insights() {
  const I = [];
  const P = db.products;
  const fast = P.filter(p => p.m.trend > .25 && p.m.units7 >= 8 && p.stock > 0)
    .sort((a, b) => a.m.cover - b.m.cover)[0];
  if (fast) {
    const m = fast.m;
    I.push({
      lvl: 3,
      em: '',
      t: `<b>${esc(fast.name)}</b> está vendiéndose
        <b>${Math.round(m.trend*100)}% más rápido</b> que la semana pasada.
        Podría agotarse en aproximadamente <b>${days1(m.cover)}</b>.
         Te recomendamos comprar <b>${m.buy} unidades</b>.`,
      acts: [
        ['Crear pedido', 'buyfor', fast.id],
        ['Ver predicción', 'pred', fast.id]
      ]
    })
  }
  P.filter(p => p.m.status === 'crit' || p.m.status === 'out')
    .sort((a, b) => a.m.cover - b.m.cover)
    .slice(0, 2)
    .forEach(p => I.push({
      lvl: 3,
      em: '',
      t: p.stock <= 0 ?
        `<b>${esc(p.name)}</b> está <b>agotado</b> y vendías ${p.m.fc.toFixed(1)} por día. Cada día sin stock es venta perdida.` :
        `<b>${esc(p.name)}</b> está por debajo de tu stock mínimo: quedan
        <b>${p.stock}</b> y vendes ~${p.m.fc.toFixed(1)} por día
        (alcanza para ${days1(p.m.cover)}). Reponer ${p.m.buy}.`,
      acts: [
        ['Crear pedido', 'buyfor', p.id]
      ]
    }));
  const slow = P.filter(p => p.m.fc < 1.2 && p.m.cover > 35)
    .sort((a, b) => b.m.cost$ - a.m.cost$)[0];
  if (slow) I.push({
    lvl: 2,
    em: '',
    t: `<b>${esc(slow.name)}</b>: en las últimas 3 semanas vendiste solo <b>${sumA(slow.h,

1,

21)} unidades</b> y tienes ${slow.stock} (≈${Math.round(slow.m.cover)} días de stock). Considera
crear una promoción.`,
    acts: [
      ['Simular promoción', 'sim', slow.id]
    ]
  });
  const ex = P.filter(p => p.m.risk > 0 && p.stock > 0),
    exv = ex.reduce((s, p) => s + p.m.risk, 0);
  if (ex.length) I.push({
    lvl: 3,
    em: '',
    t: `Tienes <b>${money0(exv)}</b> en ${ex.length} productos que podrían
      vencer en menos de ${db.settings.expWin} días. Prioriza su venta o negocia devolución.`,
    acts: [
      ['Ver vencimientos', 'go', 'expiry']
    ]
  });
  const loss = P.filter(p => p.lastDiff < 0);
  if (loss.length) I.push({
    lvl: 3,
    em: '',
    t: `Guardián de Stock detectó <b>posible pérdida</b> en ${loss.length} productos (${loss.reduce((s,

p)=>s-
p.lastDiff,

0)} unidades, ${money0(loss.reduce((s,

p)=>s-
p.lastDiff*p.cost,

0))}).`,
    acts: [
      ['Abrir Guardián', 'go', 'guardian']
    ]
  });
  const top = [...P].sort((a, b) => b.m.profit30 - a.m.profit30)[0];
  I.push({
    lvl: 1,
    em: '',
    t: `<b>${esc(top.name)}</b> es tu producto más rentable: dejó
      <b>${money0(top.m.profit30)}</b> de ganancia en 30 días.
      Mantén su stock asegurado.`,
    acts: [
      ['Ver rentabilidad', 'go', 'profit']
    ]
  });
  return I.sort((a, b) => b.lvl - a.lvl)
}

function totals() {
  const P = db.products;
  const T0 = day0()
    .getTime();
  const tk = db.tickets.filter(t => t.t >= T0);
  const sales = tk.reduce((s, t) => s + t.total, 0),
    profit = tk.reduce((s, t) => s + t.lines.reduce((a, l) => a + l.qty * (l.price - prodOf(l.pid)
      .cost), 0), 0);
  const buys = db.pos.filter(o => o.t >= T0)
    .reduce((s, o) => s + o.total, 0);
  const cnt = k => P.filter(p => p.m.status === k)
    .length;
  return {
    inv: P.reduce((s, p) => s + p.m.cost$, 0),
    invSale: P.reduce((s, p) => s + p.m.sale$, 0),
    avail: P.filter(p => p.stock > 0)
      .length,
    out: cnt('out'),
    crit: cnt('crit'),
    low: cnt('low'),
    over: cnt('over'),
    ok: cnt('ok'),
    exp: P.filter(p => p.m.risk > 0 && p.stock > 0),
    expV: P.reduce((s, p) => s + (p.stock > 0 ? p.m.risk : 0), 0),
    sales,
    profit,
    buys,
    nTk: tk.length,
    top: [...P].sort((a, b) => b.m.units7 - a.m.units7)
      .slice(0, 5),
    slow: P.filter(p => p.stock > 0)
      .sort((a, b) => b.m.cover - a.m.cover)
      .slice(0, 5),
    idle: P.filter(p => p.m.cover > 30)
      .reduce((s, p) => s + p.m.cost$, 0)
  }
}
/* ============ UI BASE ============ */
const root = document.getElementById('root'),
  modalEl = document.getElementById('modal');

function makeCtx() {
  return {
    page: 'dashboard',
    arg: null,
    dash: 'ctl',
    hl: null,
    inv: {
      q: '',
      cat: '',
      st: '',
      sort: 'urg',
      view: 'cards'
    },
    wh: {
      flat: null,
      rz: -32,
      sel: null
    },
    scan: {
      mode: 'consult',
      last: null,
      qty: 1,
      undo: null,
      msg: ''
    },
    pos: {
      q: '',
      cat: ''
    },
    buy: {
      sel: null,
      q: {}
    },
    rd: {
      f: 0
    },
    ex: {
      w: 30
    },
    gd: {
      pid: null,
      real: '',
      u: '',
      t: '',
      q: ''
    },
    chat: [],
    sm: {
      pid: null,
      dp: 0,
      disc: 0,
      buy: 0,
      gr: 0
    },
    pf: {
      d: 30
    },
    al: {
      tab: 'p'
    },
    ct: {
      tab: 'cats'
    },
    rp: {
      k: 'inv'
    }
  }
}
let ctx = makeCtx(),
  cart = [],
  CB = null,
  camStream = null,
  camTimer = null;
const ACT = {},
  INP = {},
  CH = {};

function toast(msg, type = 'info') {
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  document.getElementById('toasts')
    .appendChild(t);
  setTimeout(() => {
    t.style.opacity = 0;
    t.style.transition = 'opacity .3s';
    setTimeout(() => t.remove(), 320)
  }, type === 'error' ? 5200 : 3200)
}

function openModal(html, wide) {
  modalEl.innerHTML = `<div class="mbox ${wide?
'wide':
''}">${html}</div>`;
  modalEl.classList.add('on');
  const f = modalEl.querySelector('[autofocus],input:not([type=checkbox]),select');
  if (f && !('ontouchstart' in window)) f.focus()
}

function closeModal() {
  modalEl.classList.remove('on');
  modalEl.innerHTML = '';
  CB = null
}
const mhead = (t, sub) =>
  `<div class="mh">
<div style="flex:1">
<h3>${t}</h3>${sub?
`<div class="muted sm">${sub}</div>`:
''}</div>
<button class="ibtn" data-act="mclose" aria-label="Cerrar">${ic('x',

18)}</button>
</div>`;

function confirmDlg(title, msg, cb, ok = 'Confirmar', danger) {
  CB = cb;
  openModal(
    `${mhead(title)}<p style="margin-bottom:18px">${msg}</p>
<div class="row" style="justify-content:flex-end">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn ${danger?
'bad':
''}" data-act="mcb">${ok}</button>
</div>`
    )
}
modalEl.addEventListener('click', e => {
  if (e.target === modalEl) closeModal()
});
ACT.mclose = closeModal;
ACT.mcb = () => {
  const f = CB;
  closeModal();
  f && f()
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const f = ACT[el.dataset.act];
  if (f) {
    e.preventDefault();
    f(el, e)
  }
});
document.addEventListener('input', e => {
  const el = e.target.closest('[data-in]');
  if (el && INP[el.dataset.in]) INP[el.dataset.in](el, e)
});
document.addEventListener('change', e => {
  const el = e.target.closest('[data-ch]');
  if (el && INP[el.dataset.ch]) INP[el.dataset.ch](el, e)
});
/* ---- tema ---- */
function applyTheme() {
  const t = db ? db.settings.theme : 'dark';
  const dark = t === 'auto' ? matchMedia('(prefers-color-scheme: dark)')
    .matches : t === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}
/* ---- componentes ---- */
const stChip = p => {
  const [l, c] = ST[p.m.status];
  return `<span class="chip ${c}">
<i class="dot ${p.m.status}">
</i>${l}</span>`
};
const alertIcon = type => ({
  crit: 'box',
  restock: 'cart',
  exp: 'clock',
  up: 'trend',
  down: 'trend',
  profit: 'chart',
  loss: 'shield'
}[type] || 'bell');
const photo = (p, cls = 'mini', st = '') =>
  `<span class="${cls}" style="--h:${hue(p.cat)};${st}">${productImage(p.img)}</span>`;

function runway(p) {
  const m = p.m,
    w = p.stock <= 0 ? 0 : clamp(m.cover / 30, .03, 1) * 100;
  const cv = m.cover >= 60 ? '60+' : m.cover.toFixed(m.cover < 10 ? 1 : 0);
  return `<div>
<div class="rw ${m.status} tip" data-tip="Días de cobertura: cuánto dura tu stock al ritmo actual">
<i style="width:${w}%">
</i>
<u style="left:11.6%">
</u>
<u style="left:46.6%">
</u>
</div>
<div class="rwl">
<span>${p.stock<=0?
'Sin stock':
'Alcanza ~'+
cv+
' días'}</span>
<span>${p.stock<=0?
'':
m.cover>=60?
'':
'hasta '+
dstr(addDays(Date.now(),

m.cover))}</span>
</div>
</div>`
}

function smartLine(p) {
  const m = p.m;
  if (p.stock <= 0)
  return `${esc(p.name)} está agotado. Vendías ~${m.fc.toFixed(1)} por día; te recomendamos comprar ${m.buy||

m.recStock} unidades cuanto antes.`;
  if (m.cover > 30)
  return `Te quedan ${p.stock} unidades de ${esc(p.name)} pero vendes solo
    ~${m.fc.toFixed(1)} por día: tienes stock para ${Math.round(m.cover)} días.
    No compres más y considera una promoción.`;
  return `Te quedan ${p.stock} unidades, vendes aproximadamente ${m.fc<10?
m.fc.toFixed(1):
Math.round(m.fc)} por día y probablemente se agotarán en ${days1(m.cover)}.${m.buy?
` Te recomendamos comprar ${m.buy} unidades.`:
' Por ahora no necesitas reponer.'}`
}

function pcard(p) {
  const m = p.m,
    [sl, sc] = ST[m.status];
  return `<article class="pc" style="--h:${hue(p.cat)}">
<button class="ph2" style="width:100%;border:0;color:inherit" data-act="prod" data-id="${p.id}" aria-label="Ver ${esc(p.name)}">${productImage(p.img)}<span
class="chip ${sc}">
<i class="dot ${m.status}">
</i>${sl}</span>
</button>
 <div class="bd">
<div>
<h3>${esc(p.name)}</h3>
<div class="muted xs">${esc(p.code)} · ${esc(p.cat)}</div>
</div>
 <div class="stk">
<div>
<b>${p.stock}</b>
<span>Stock</span>
</div>
<div>
<b>${p.min}</b>
<span>Mínimo</span>
</div>
<div>
<b>${m.recStock}</b>
<span>Recomendado</span>
</div>
</div>${runway(p)}
 <div class="row sm">
<span class="muted">Compra ${money(p.cost)}</span>
<span class="sp">
</span>
<b>Venta ${money(p.price)}</b>
</div>
 <div class="row xs">
<span class="up">Ganancia ${money(m.unitProfit)} · ${Math.round(m.margin*100)}%</span>
<span class="sp">
</span>
<button class="btn sm soft" data-act="loc" data-id="${p.id}">${ic('pin',

14)} Ubicar</button>
</div>
</div>
</article>`
}
const prow = (p, extra = '') =>
  `<button class="li" data-act="prod" data-id="${p.id}">${photo(p)}<span style="flex:1;min-width:0">
<b>${esc(p.name)}</b>
<br>
<span class="muted xs">${esc(p.cat)} · ${p.stock} en stock</span>
</span>${extra}</button>`;
const locTxt = p => {
  const [s, l] = p.loc.split('-');
  return `Pasillo ${s[0]} · Estante ${s} · Nivel ${l}`
};
/* ---- gráficos ---- */
function lineChart(id, labels, series, o = {}) {
  const W = 640,
    H = o.h || 200,
    P = {
      l: 46,
      r: 12,
      t: 12,
      b: 24
    },
    n = labels.length,
    fmt = o.fmt || (v => num(v));
  const mx = Math.max(1, ...series.flatMap(s => s.values)) * 1.12,
    X = i => P.l + i * (W - P.l - P.r) / Math.max(1, n - 1),
    Y = v => P.t + (1 - v / mx) * (H - P.t - P.b);
  CH[id] = {
    labels,
    series,
    fmt,
    W,
    H,
    X,
    Y
  };
  let g = '';
  for (let k = 0; k <= 3; k++) {
    const v = mx * k / 3,
      y = Y(v);
    g +=
      `<line x1="${P.l}" x2="${W-
P.r}" y1="${y}" y2="${y}" stroke="var(--line)"/>
<text x="${P.l-
8}" y="${y+
4}" text-anchor="end" font-size="11" fill="var(--tx2)">${fmt(v)}</text>`
  }
  const body = series.map((s, si) => {
      const pts = s.values.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`);
      const line = `<polyline
        points="${pts.join(' ')}"
        fill="none"
        stroke="${s.color}"
        stroke-width="2.4"
        stroke-linejoin="round"
        stroke-linecap="round"
        ${s.dash ? 'stroke-dasharray="6 5"' : ''}
      />`;
      const area = s.area ?
        `<polygon points="${P.l},${H-
P.b} ${pts.join(' ')} ${X(n-
1)},${H-
P.b}" fill="${s.color}" opacity=".13"/>` :
        '';
      return area + line
    })
    .join('');
  const xl = [0, Math.floor((n - 1) / 2), n - 1].map(i =>
      `<text x="${X(i)}" y="${H-
5}" text-anchor="${i===0?
'start':
i===n-
1?
'end':
'middle'}" font-size="11" fill="var(--tx2)">${labels[i]}</text>`
      )
    .join('');
  return `<div class="chart" data-chart="${id}">
<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label||

'Gráfico')}">${g}
${body}
${xl}<line class="cx" y1="${P.t}" y2="${H-
P.b}" stroke="var(--blue2)" stroke-dasharray="3 3" opacity="0"/>${series.map((s,

i)=>`<circle class="cd${i}" r="4.5" fill="${s.color}" stroke="var(--panel)" stroke-width="2" opacity="0"/>`).join('')}</svg>
<div class="ctip">
</div>
</div>`
}

function initCharts() {
  $$('.chart[data-chart]')
    .forEach(el => {
      const c = CH[el.dataset.chart];
      if (!c) return;
      const svg = el.querySelector('svg'),
        tip = el.querySelector('.ctip'),
        cx = el.querySelector('.cx'),
        n = c.labels.length;
      const mv = e => {
        const r = svg.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width * c.W;
        let i = Math.round((x - c.X(0)) / ((c.X(n - 1) - c.X(0)) / Math.max(1, n - 1)));
        i = clamp(i, 0, n - 1);
        cx.setAttribute('x1', c.X(i));
        cx.setAttribute('x2', c.X(i));
        cx.setAttribute('opacity', 1);
        c.series.forEach((s, k) => {
          const d = el.querySelector('.cd' + k);
          d.setAttribute('cx', c.X(i));
          d.setAttribute('cy', c.Y(s.values[i]));
          d.setAttribute('opacity', 1)
        });
        tip.style.display = 'block';
        tip.style.left = (c.X(i) / c.W * r.width) + 'px';
        tip.style.top = (c.Y(Math.max(...c.series.map(s => s.values[i]))) / c.H * r.height) +
          'px';
        tip.innerHTML = `<b>${c.labels[i]}</b>` + c.series.map(s =>
            `<br>
<span style="color:${s.color}">●</span> ${s.name?
s.name+
': ':
''}
${c.fmt(s.values[i])}`
            )
          .join('')
      };
      const lv = () => {
        tip.style.display = 'none';
        cx.setAttribute('opacity', 0);
        c.series.forEach((s, k) => el.querySelector('.cd' + k)
          .setAttribute('opacity', 0))
      };
      svg.addEventListener('pointermove', mv);
      svg.addEventListener('pointerdown', mv);
      svg.addEventListener('pointerleave', lv)
    })
}

function hbars(items, max) {
  max = max || Math.max(1, ...items.map(i => i.v));
  return items.map(i =>
      `<${i.act?
`button data-act="${i.act}" data-id="${i.id}"`:
'div'} class="hb">
<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${i.label}</span>
<span class="t">
<i style="width:${clamp(i.v/max*100,

1,

100)}%;${i.color?
`background:${i.color}`:
''}">
</i>
</span>
<b class="mono sm">${i.text}</b>
</${i.act?
'button':
'div'}>`
      )
    .join('')
}

function donut(parts, center, sub) {
  const tot = parts.reduce((s, p) => s + p.v, 0) || 1,
    R = 52,
    C = 2 * Math.PI * R;
  let off = 0;
  const arcs = parts.filter(p => p.v > 0)
    .map(p => {
      const len = p.v / tot * C;
      const s =
        `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${p.color}" stroke-width="16" stroke-dasharray="${Math.max(0,

len-
2)} ${C}" stroke-dashoffset="${-
off}"
transform="rotate(-90 70 70)">
<title>${p.label}: ${p.v}</title>
</circle>`;
      off += len;
      return s
    })
    .join('');
  return `<svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="Distribución del inventario">
<circle r="${R}" cx="70" cy="70" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="16"/>${arcs}<text
x="70" y="68" text-anchor="middle" font-family="Sora" font-weight="800" font-size="24" fill="currentColor">${center}</text>
<text x="70" y="86" text-anchor="middle" font-size="10.5" fill="currentColor" opacity=".7">${sub}</text>
</svg>`
}
/* ---- producto: modal, movimientos, carrito ---- */
function applyMove(pid, qty, type, note) {
  const p = prodOf(pid);
  if (p.stock + qty < 0) {
    toast(`No hay stock suficiente de ${p.name} (disponible: ${p.stock}).`, 'error');
    return false
  }
  p.stock += qty;
  if (type === 'Venta') p.h[0] += -qty;
  db.mov.unshift({
    id: 'M' + (db.seq.m++),
    t: Date.now(),
    user: user.id,
    pid,
    qty,
    type,
    note: note || ''
  });
  if (db.mov.length > 600) db.mov.length = 600;
  p.m = metrics(p);
  save();
  return true
}

function openProduct(id) {
  const p = prodOf(id),
    m = p.m,
    s = supOf(p.sup),
    mv = db.mov.filter(x => x.pid === id)
    .slice(0, 5);
  const can = ['admin', 'gerente', 'almacenero'].includes(user.role);
  openModal(
    `${mhead(esc(p.name),

esc(p.code)+
' · '+
esc(p.cat))}
 <div class="row" style="align-items:flex-start;gap:14px">${photo(p,

'mini',

'width:72px;height:72px;font-size:38px')}<div style="flex:1">${stChip(p)}<p class="sm" style="margin-top:8px">${smartLine(p)}</p>
</div>
</div>
 <div class="stk" style="margin:14px 0">
<div>
<b>${p.stock}</b>
<span>Stock</span>
</div>
<div>
<b>${p.min}</b>
<span>Mínimo</span>
</div>
<div>
<b>${m.recStock}</b>
<span>Recomendado</span>
</div>
</div>${runway(p)}
 <div class="g g4" style="margin:14px 0;gap:8px">
<div class="kpi">
<span class="l">Compra</span>
<b>${money(p.cost)}</b>
</div>
<div class="kpi">
<span class="l">Venta</span>
<b>${money(p.price)}</b>
</div>
<div class="kpi">
<span class="l">Ganancia</span>
<b class="up">${money(m.unitProfit)}</b>
</div>
<div class="kpi">
<span class="l">Vende/día</span>
<b>${m.fc.toFixed(1)}</b>
</div>
</div>
 <div class="sm col" style="gap:4px;margin-bottom:12px">
<div>${ic('pin',

16)} <b>${locTxt(p)}</b>
</div>
<div class="muted">Proveedor: ${esc(s.name)} · entrega en ${s.lead} días</div>${p.exp?
`<div class="${m.dl<=db.settings.expWin?
'wn':
'muted'}">Vence ${dstr(p.exp+
'T00:00:00')} (${m.dl} días) · ${money0(p.stock*p.cost)} en riesgo</div>`:
''}</div>
 <div class="row wrap" style="margin-bottom:12px">${can?
`<button class="btn sm" data-act="mv" data-id="${id}" data-t="in">${ic('in',

16)} Entrada</button>
<button class="btn sm ghost" data-act="mv" data-id="${id}" data-t="out">${ic('out',

16)} Salida</button>`:
''}<button class="btn sm ghost" data-act="loc" data-id="${id}">${ic('pin',

16)}
Ubicar</button>${['admin',

'gerente'].includes(user.role)?
`<button class="btn sm ghost" data-act="go" data-p="predict" data-id="${id}">${ic('trend',

16)} Predicción</button>
<button class="btn sm ghost" data-act="go" data-p="sim" data-id="${id}">${ic('flask',

16)} Simular</button>
<button class="btn sm ghost" data-act="pedit" data-id="${id}">${ic('edit',

16)} Editar</button>`:
''}</div>
 <div class="muted xs" style="margin-bottom:4px">Últimos movimientos</div>${mv.length?
mv.map(x=>`<div class="row xs" style="padding:5px 0;border-top:1px solid var(--line)">
<span>${dtstr(x.t)}</span>
<span class="sp">${x.type} · ${esc(userOf(x.user).name)}</span>
<b class="${x.qty>0?
'up':
'dn'}">${x.qty>0?
'+':
''}
${x.qty}</b>
</div>`).join(''):
'<div class="muted sm">Sin movimientos recientes.</div>'}`,
    true)
}
ACT.prod = el => openProduct(el.dataset.id);
ACT.loc = el => {
  closeModal();
  ctx.hl = el.dataset.id;
  go('inventory')
};
ACT.mv = el => moveModal(el.dataset.id, el.dataset.t);

function moveModal(id, t) {
  const p = prodOf(id),
    isIn = t === 'in';
  const rs = isIn ? ['Compra a proveedor', 'Devolución de cliente', 'Ajuste de inventario'] : [
    'Merma / deterioro', 'Consumo interno', 'Devolución a proveedor', 'Ajuste de inventario'
  ];
  openModal(
    `${mhead((isIn?
'Registrar entrada':
'Registrar salida'),

esc(p.name)+
' · stock actual '+
p.stock)}<div class="col">
<label class="f">Cantidad<input id="mq" type="number" min="1" value="1" inputmode="numeric" autofocus>
</label>
<label class="f">Motivo<select id="mr">${rs.map(r=>`<option>${r}</option>`).join('')}</select>
</label>
 <div class="row" style="justify-content:flex-end;margin-top:6px">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn ${isIn?
'ok':
''}" data-act="mvok" data-id="${id}" data-t="${t}">Guardar ${isIn?
'entrada':
'salida'}</button>
</div>
</div>`
    )
}
ACT.mvok = el => {
  const q = parseInt($('#mq')
    .value, 10);
  if (!(q > 0)) {
    toast('Escribe una cantidad mayor a 0.', 'error');
    return
  }
  const isIn = el.dataset.t === 'in',
    r = $('#mr')
    .value;
  if (applyMove(el.dataset.id, isIn ? q : -q, isIn ? 'Entrada' : 'Salida', r)) {
    closeModal();
    toast(`${isIn?
'Entrada':
'Salida'} registrada: ${q} × ${prodOf(el.dataset.id).name}.`, 'ok');
    rerender()
  }
};

function pickProduct(title, cb) {
  CB = cb;
  openModal(
    `${mhead(title)}<input id="pk" placeholder="Buscar producto o código…" data-in="pk" autofocus>
<div id="pkl" style="margin-top:10px;max-height:52vh;overflow:auto">
</div>`
    );
  INP.pk();
}
INP.pk = () => {
  const q = nrm($('#pk') ? $('#pk')
    .value : '');
  const L = db.products.filter(p => !q || nrm(p.name + p.code + p.cat)
      .includes(q))
    .slice(0, 30);
  $('#pkl')
    .innerHTML = L.map(p =>
      `<button class="li" data-act="pkok" data-id="${p.id}">${photo(p)}<span style="flex:1">
<b>${esc(p.name)}</b>
<br>
<span class="muted xs">${p.stock} en stock · ${money(p.price)}</span>
</span>${stChip(p)}</button>`
      )
    .join('') || '<div class="empty">Sin resultados</div>'
};
ACT.pkok = el => {
  const f = CB;
  closeModal();
  f && f(el.dataset.id)
};

function cartAdd(pid, q = 1) {
  const p = prodOf(pid),
    e = cart.find(x => x.pid === pid),
    n = (e ? e.qty : 0) + q;
  if (p.stock <= 0) {
    toast(`${p.name} está agotado.`, 'error');
    return false
  }
  if (n > p.stock) {
    toast(`Solo quedan ${p.stock} de ${p.name}.`, 'warn');
    return false
  }
  if (n <= 0) {
    cart = cart.filter(x => x !== e);
    return true
  }
  if (e) e.qty = n;
  else cart.push({
    pid,
    qty: n
  });
  return true
}
const cartTotal = () => cart.reduce((s, l) => s + l.qty * prodOf(l.pid)
  .price, 0);

function cartHTML() {
  if (!cart.length)
  return `<div class="empty">
<div class="e"></div>Aún no hay productos.<br>Toca un producto o escanea un código.</div>`;
  return cart.map(l => {
      const p = prodOf(l.pid);
      return `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line)">${photo(p)}<div style="flex:1;min-width:0">
<b class="sm">${esc(p.name)}</b>
<div class="muted xs">${money(p.price)} c/u</div>
</div>
<div class="row" style="gap:4px">
<button class="ibtn" style="width:34px;height:34px" data-act="cq" data-id="${p.id}" data-d="-1" aria-label="Quitar uno">−</button>
<b class="mono" style="min-width:24px;text-align:center">${l.qty}</b>
<button class="ibtn" style="width:34px;height:34px" data-act="cq" data-id="${p.id}" data-d="1" aria-label="Agregar uno">+</button>
</div>
<b class="mono sm" style="min-width:68px;text-align:right">${money(l.qty*p.price)}</b>
</div>`
    })
    .join('') +
    `<div class="row" style="padding-top:12px">
<span class="muted">${cart.reduce((s,

l)=>s+
l.qty,

0)} artículos</span>
<span class="sp">
</span>
<b style="font:700 22px Sora">${money(cartTotal())}</b>
</div>`
}
ACT.cq = el => {
  if (cartAdd(el.dataset.id, +el.dataset.d)) refreshCart()
};

function refreshCart() {
  const c = $('#cartbox');
  if (c) c.innerHTML = cartHTML();
  const b = $('#cartbar');
  if (b) b.innerHTML = cart.length ?
    `${cart.reduce((s,

l)=>s+
l.qty,

0)} art. · ${money(cartTotal())}` : 'Carrito vacío';
  $$('[data-needcart]')
    .forEach(x => x.disabled = !cart.length)
}
ACT.checkout = () => {
  if (!cart.length) {
    toast('Agrega al menos un producto a la venta.', 'warn');
    return
  }
  openModal(
    `${mhead('Confirmar venta')}<div style="max-height:30vh;overflow:auto">${cartHTML()}</div>
<div class="g g2" style="margin-top:12px;gap:10px">
<label class="f">Cliente<select id="cc">${db.customers.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
</label>
<label class="f">Medio de pago<select id="cp">
<option>Efectivo</option>
<option>Yape</option>
<option>Plin</option>
<option>Tarjeta</option>
</select>
</label>
</div>
<div class="row" style="justify-content:flex-end;margin-top:16px">
<button class="btn ghost" data-act="mclose">Seguir editando</button>
<button class="btn ok lg" data-act="checkoutok">Cobrar ${money(cartTotal())}</button>
</div>`
    )
};
let selling = false;
ACT.checkoutok = () => {
  if (selling) return;
  selling = true;
  setTimeout(() => selling = false, 800);
  const lines = cart.map(l => ({
    pid: l.pid,
    qty: l.qty,
    price: prodOf(l.pid)
      .price
  }));
  for (const l of lines) {
    if (prodOf(l.pid)
      .stock < l.qty) {
      toast(`Stock insuficiente de ${prodOf(l.pid).name}.`, 'error');
      return
    }
  }
  const id = 'V-' + (++db.seq.v);
  lines.forEach(l => applyMove(l.pid, -l.qty, 'Venta', id));
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  db.tickets.push({
    id,
    t: Date.now(),
    lines,
    user: user.id,
    cust: $('#cc')
      .value,
    pay: $('#cp')
      .value,
    total
  });
  cart = [];
  save();
  closeModal();
  toast(`Venta ${id} registrada por ${money(total)}. Inventario actualizado.`, 'ok');
  rerender()
};
/* ============ SHELL, NAVEGACIÓN, LOGIN ============ */
const PAGES = {},
  AFTER = {};
const ALL = 'admin,gerente,vendedor,almacenero';
const NAV = [
  ['Operación'],
  ['dashboard', 'Inicio', 'home', ALL],
  ['seller', 'Modo vendedor', 'cart', 'admin,gerente'],
  ['inventory', 'Inventario', 'box', ALL],
  ['scanner', 'Escáner inteligente', 'scan', ALL],
  ['pos', 'Nueva venta', 'cart', 'admin,gerente,vendedor'],
  ['movements', 'Entradas y salidas', 'in', 'admin,gerente,almacenero'],
  ['customorders', 'Pedidos personalizados', 'truck', ALL],
  ['Inteligencia'],
  ['predict', 'Predicciones', 'trend', 'admin,gerente,almacenero'],
  ['purchases', 'Compras inteligentes', 'truck', 'admin,gerente,almacenero'],
  ['expiry', 'Vencimientos', 'clock', 'admin,gerente,almacenero'],
  ['guardian', 'Guardián de stock', 'shield', 'admin,gerente,almacenero'],
  ['ai', 'AIGO', 'bot', 'admin,gerente'],
  ['sim', '¿Qué pasaría si…?', 'flask', 'admin,gerente'],
  ['profit', 'Rentabilidad', 'chart', 'admin,gerente'],
  ['alerts', 'Alertas', 'bell', ALL],
  ['Gestión'],
  ['catalog', 'Catálogos', 'tag', 'admin,gerente'],
  ['sales', 'Ventas', 'list', 'admin,gerente,vendedor'],
  ['reports', 'Reportes', 'file', 'admin,gerente'],
  ['settings', 'Configuración', 'cog', 'admin']
];
const canSee = pg => {
  const n = NAV.find(x => x[0] === pg);
  return n && n[3] && n[3].split(',')
    .includes(user.role)
};
const pending = () => alerts()
  .filter(a => !db.attended.includes(a.key));

function chrome() {
  const pa = pending(),
    hi = pa.filter(a => a.pri === 1)
    .length;
  const crit = db.products.filter(p => ['crit', 'out'].includes(p.m.status))
    .length,
    exn = db.products.filter(p => p.exp && p.stock > 0 && p.m.dl <= db.settings.expWin)
    .length,
    BD = {
      alerts: hi,
      purchases: crit,
      expiry: exn
    };
  $('#side')
    .innerHTML =
    `<div class="logo"><img class="brand-logo" src="img/logo.png" alt="AIGO">
<div class="lt">
<small>${esc(db.settings.store||
'Mi tienda')}</small>
</div>
</div>
 <label class="nfwrap lt">${ic('search',

16)}<input class="nsearch" data-in="nfilter" placeholder="Filtrar menú…" aria-label="Filtrar menú">
</label>` +
    NAV.filter(n => n.length === 1 || canSee(n[0]))
    .map(n => n.length === 1 ? `<div class="navg lt">${n[0]}</div>` :
      `<button class="nav tip ${ctx.page===n[0]?
'on':
''}" data-tip="${n[1]}" data-act="nav" data-p="${n[0]}">${ic(n[2],

19)}<span class="lt">${n[1]}</span>${BD[n[0]]?
`<span class="badge">${BD[n[0]]}</span>`:
''}</button>`
      )
    .join('') +
    `<div class="sp">
</div>
<div class="sfoot">
<div class="row lt" style="padding:8px 10px">
<span class="av">${esc(user.name[0])}</span>
<span>
<b class="sm">${esc(user.name)}</b>
<br>
<span class="muted xs">${ROLES[user.role]}</span>
</span>
</div>
<button class="nav" data-act="shortcuts">${ic('help',

19)}<span class="lt">Ayuda y atajos</span>
</button>
<button class="nav" data-act="logout">${ic('logout',

19)}<span class="lt">Cerrar sesión</span>
</button>
</div>`;
  $('#topbar')
    .innerHTML =
    `<button class="ibtn menu-btn" data-act="menu" aria-label="Menú">${ic('menu')}</button>
<button class="sbtn" data-act="search">${ic('search',

18)}<span class="sm">¿Qué estás buscando?</span>
<span class="kbd">Ctrl K</span>
</button>
<span class="sp">
</span>
 <div class="qa">
<button class="btn sm" data-act="nav" data-p="pos">${ic('cart',

16)}<span>Vender</span>
</button>
<button class="btn ok sm" data-act="vin">${ic('in',

16)}<span>Entrada</span>
</button>
<button class="btn ghost sm" data-act="vout">${ic('out',

16)}<span>Salida</span>
</button>
<button class="btn ghost sm" data-act="nav" data-p="scanner">${ic('scan',

16)}<span>Escanear</span>
</button>
</div>
 <button class="ibtn tip" data-tip="Pantalla completa" data-act="fs" aria-label="Pantalla completa">${ic('map',

18)}</button>
<button class="ibtn tip" data-tip="Alertas" data-act="nav" data-p="alerts" aria-label="Alertas">${ic('bell')}
${pa.length?
`<span class="badge">${pa.length}</span>`:
''}</button>
<button class="ibtn tip" data-tip="Tema" data-act="theme" aria-label="Cambiar tema">${ic(document.documentElement.dataset.theme==='dark'?
'sun':
'moon')}</button>
<button class="uchip" data-act="umenu" aria-label="Mi cuenta">
<span class="av">${esc(user.name[0])}</span>
<span class="un">
<b class="sm">${esc(user.name)}</b>
<br>
<span class="muted xs">${ROLES[user.role]}</span>
</span>
</button>`;
  const sh = $('.shell');
  if (sh) sh.classList.toggle('mini', !!db.settings.mini);
  const bn = [
    ['dashboard', 'Inicio', 'home'],
    ['pos', 'Vender', 'cart'],
    ['scanner', 'Escanear', 'scan', 'mid'],
    ['alerts', 'Alertas', 'bell'],
    ['menu', 'Más', 'menu']
  ];
  $('#bnav')
    .innerHTML = bn.map(b =>
      `<button class="${b[3]||

''} ${ctx.page===b[0]?
'on':
''}" data-act="${b[0]==='menu'?
'menu':
'nav'}" data-p="${b[0]}">${ic(b[2],

b[3]?
26:
22)}<span>${b[1]}</span>
</button>`
      )
    .join('')
}

function rerender() {
  if (!user) return;
  if (!canSee(ctx.page)) ctx.page = 'dashboard';
  chrome();
  const v = $('#view');
  v.innerHTML = (PAGES[ctx.page] || PAGES.dashboard)();
  (AFTER[ctx.page] || (() => {}))();
  initCharts()
}

function go(pg, arg) {
  stopCam();
  ctx.page = pg;
  ctx.arg = arg ?? null;
  closeModal();
  $('#side') && $('#side')
    .classList.remove('open');
  const s = $('.scrim');
  if (s) s.remove();
  rerender();
  window.scrollTo(0, 0)
}
ACT.nav = el => go(el.dataset.p);
ACT.go = el => {
  closeModal();
  go(el.dataset.p, el.dataset.id)
};
ACT.menu = () => {
  $('#side')
    .classList.add('open');
  if (!$('.scrim')) {
    const s = document.createElement('div');
    s.className = 'scrim';
    s.onclick = () => {
      $('#side')
        .classList.remove('open');
      s.remove()
    };
    document.body.appendChild(s)
  }
};
ACT.theme = () => {
  db.settings.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  save();
  rerender()
};

INP.nfilter = el => {
  const q = nrm(el.value);
  $$('#side .nav[data-p]')
    .forEach(b => b.classList.toggle('hide', !!q && !nrm(b.textContent)
      .includes(q)))
};
ACT.fs = () => {
  try {
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement
      .requestFullscreen()
  } catch (e) {
    toast('Tu navegador no permite pantalla completa aquí.', 'warn')
  }
};
ACT.umenu = () => openModal(
  `${mhead('Mi cuenta',

esc(user.name)+
' · '+
ROLES[user.role])}<div class="col" style="gap:8px">${[['cpw',

'Cambiar contraseña',

'shield'],

['bkfile',

'Descargar respaldo (archivo)',

'file'],

['bkcopy',

'Copiar respaldo de datos',

'file'],

['bkrest',

'Restaurar respaldo',

'in'],

['tutorial0',

'Ver tutorial',

'help'],

['shortcuts',

'Atajos de teclado',

'help'],

['nav',

'Configuración',

'cog']].map(x=>`<button class="btn ghost" style="justify-content:flex-start" data-act="${x[0]}" data-p="settings">${ic(x[2],

18)} ${x[1]}</button>`).join('')}<button class="btn bad" style="justify-content:flex-start" data-act="logout">${ic('logout',

18)}
Cerrar sesión</button>
</div>`
  );
ACT.cpw = () => openModal(
  `${mhead('Cambiar contraseña')}<div class="col">
<label class="f">Contraseña actual<input id="pw0" type="password" autofocus>
</label>
<label class="f">Nueva contraseña (mínimo 6)<input id="pw1" type="password">
</label>
<label class="f">Repetir nueva contraseña<input id="pw2" type="password">
</label>
</div>
<div class="row" style="justify-content:flex-end;margin-top:16px">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn" data-act="cpwok">Guardar</button>
</div>`
  );
ACT.cpwok = async () => {
  const v = i => $('#pw' + i)
    .value;
  if (!(await checkPw(user, v(0)))) {
    toast('La contraseña actual no es correcta.', 'error');
    return
  }
  if (v(1)
    .length < 6) {
    toast('La nueva contraseña debe tener al menos 6 caracteres.', 'error');
    return
  }
  if (v(1) !== v(2)) {
    toast('Las contraseñas nuevas no coinciden.', 'error');
    return
  }
  const u = db.users.find(x => x.id === user.id);
  await setPw(u || user, v(1));
  if (u) user = u;
  save();
  closeModal();
  toast('Contraseña actualizada.', 'ok')
};
const bkText = () => JSON.stringify(db, (k, v) => k === 'm' || k === 'users' ? undefined : v);
ACT.bkfile = () => {
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bkText()], { type: 'application/json' }));
    a.download = 'AIGO-respaldo-' + isoDay(Date.now()) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast('Respaldo generado. Guárdalo en un lugar seguro.', 'ok')
  } catch (e) { toast('No se pudo crear el archivo. Prueba con “Copiar respaldo”.', 'warn') }
};
ACT.bkcopy = async () => {
  const t = bkText();
  try {
    await navigator.clipboard.writeText(t);
    toast('Respaldo copiado. Pégalo y guárdalo en un lugar seguro.', 'ok')
  } catch (e) {
    toast('Tu navegador bloqueó el copiado.', 'warn')
  }
};
ACT.bkrest = () => openModal(
  `${mhead('Restaurar respaldo',

'Pega aquí el texto del respaldo.')}<textarea id="bkt" rows="8" style="width:100%" class="f">
</textarea>
<div class="row" style="justify-content:flex-end;margin-top:16px">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn" data-act="bkok">Restaurar</button>
</div>`
  );
ACT.bkok = () => {
  try {
    const d = JSON.parse($('#bkt')
      .value);
    const okP = x => x && typeof x.id !== 'undefined' && Number.isFinite(+x.stock) && Number.isFinite(+x.price);
    if (!d || d.v !== 3 || !Array.isArray(d.products) || !d.products.every(okP) || !Array.isArray(d.tickets) ||
      !Array.isArray(d.customers) || !Array.isArray(d.suppliers) || !d.seq || !d.settings) throw 0;
    try { localStorage.setItem(LS + '.before-restore', JSON.stringify(db, (k, v) => k === 'm' ? undefined : v)) } catch (x) {}
    d.users = db.users;
    db = d;
    refresh();
    save();
    closeModal();
    toast('Respaldo restaurado.', 'ok');
    rerender()
  } catch (e) {
    toast('El respaldo no es válido.', 'error')
  }
};
ACT.logout = () => confirmDlg('Cerrar sesión', '¿Quieres salir de AIGO?', () => {
  try {
    localStorage.removeItem(LSS);
    sessionStorage.removeItem(LSS)
  } catch (e) {}
  user = null;
  cart = [];
  stopCam();
  loginView()
}, 'Cerrar sesión');
ACT.ia = el => {
  const a = el.dataset.a,
    g = el.dataset.arg;
  if (a === 'buyfor') go('purchases', g);
  else if (a === 'pred') go('predict', g);
  else if (a === 'sim') go('sim', g);
  else go(g)
};
ACT.aa = el => {
  const a = el.dataset.a,
    id = el.dataset.id;
  if (a === 'buy') go('purchases', id);
  else if (a === 'exp') go('expiry');
  else if (a === 'pred') go('predict', id);
  else if (a === 'sim') go('sim', id);
  else if (a === 'view') openProduct(id);
  else if (a === 'guard') go('guardian', id)
};

function shell() {
  root.innerHTML =
    `<div class="shell">
<aside class="side" id="side">
</aside>
<div class="mainw">
<header class="top" id="topbar">
</header>
<main id="view" tabindex="-1">
</main>
</div>
<nav class="bnav" id="bnav">
</nav>
</div>`;
  rerender()
}
/* ---- login ---- */
let fails = 0,
  lockUntil = 0;
try { lockUntil = +localStorage.getItem(LS + '.fails') || 0 } catch (x) {}

const PORTAL_STORES = [
  {
    id: 'urban-kicks',
    name: 'Urban Kicks',
    category: 'Zapatillas',
    location: 'Miraflores, Lima',
    hours: 'Lun-Sáb · 10:00 a 20:00',
    products: [
      { id: 'runner', name: 'Zapatilla Runner', price: 189.90 },
      { id: 'classic', name: 'Zapatilla Classic', price: 149.90 },
      { id: 'street', name: 'Zapatilla Street', price: 219.90 }
    ]
  },
  {
    id: 'moda-aigo',
    name: 'Moda AIGO',
    category: 'Ropa',
    location: 'San Isidro, Lima',
    hours: 'Lun-Dom · 09:00 a 19:00',
    products: [
      { id: 'polo', name: 'Polo urbano', price: 49.90 },
      { id: 'casaca', name: 'Casaca ligera', price: 129.90 },
      { id: 'mochila', name: 'Mochila diaria', price: 89.90 }
    ]
  },
  {
    id: 'bodega-central',
    name: 'Bodega Central',
    category: 'Bodega',
    location: 'Surquillo, Lima',
    hours: 'Todos los días · 07:00 a 22:00',
    products: [
      { id: 'bebida', name: 'Bebida personal', price: 3.50 },
      { id: 'snack', name: 'Snack del día', price: 2.50 },
      { id: 'despensa', name: 'Producto de despensa', price: 8.90 }
    ]
  }
];
const portalState = {
  page: 'stores',
  storeId: '',
  cart: [],
  demoOrders: []
};

function renderPortal() {
  const host = $('#lauth-stores');
  if (!host) return;
  const store = PORTAL_STORES.find(item => item.id === portalState.storeId);
  const cart = portalState.cart.filter(item => item.storeId === portalState.storeId);
  const count = cart.reduce((total, item) => total + item.qty, 0);
  const total = cart.reduce((sum, item) => {
    const product = store?.products.find(product => product.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  let content = '';

  if (portalState.page === 'confirmation' && portalState.demoOrder) {
    const order = portalState.demoOrder;
    content = `<section class="portal-confirmation">
<span class="chip s-warn">Pedido de demostración</span>
<h3>Así vería el cliente la confirmación</h3>
<p class="muted">No se envió un pedido real ni se verificó el correo. Al conectar el servicio central se activarán los pedidos y la validación.</p>
<div class="portal-order-keys"><div><small>Código</small><b>${esc(order.code)}</b></div><div><small>Clave</small><b>${esc(order.key)}</b></div></div>
<button class="btn" data-act="portaltrack">Ver rastreo de demostración</button>
<button class="btn ghost" data-act="portalhome">Volver a las tiendas</button>
</section>`;
  } else if (portalState.page === 'cart' && store) {
    content = `<div class="portal-heading">
<button class="btn ghost sm" data-act="portalstore" data-id="${store.id}">${ic('search', 16)} Seguir comprando</button>
<h3>Tu pedido · ${esc(store.name)}</h3>
</div>
${cart.length ? `<div class="portal-cart-list">${cart.map(item => {
  const product = store.products.find(entry => entry.id === item.productId);
  return product ? `<div class="portal-cart-item">${esc(product.name)}<span>${item.qty} × ${money(product.price)}</span>
<button class="btn ghost sm" data-act="portalremove" data-id="${product.id}">Quitar</button></div>` : '';
}).join('')}</div>
<div class="portal-total"><b>Total estimado</b><b>${money(total)}</b></div>
<button class="btn lg" data-act="portalcheckout">Continuar</button>`
  : `<p class="muted">Aún no agregas productos.</p>`}`;
  } else if (store) {
    content = `<div class="portal-heading">
<button class="btn ghost sm" data-act="portalhome">${ic('grid', 16)} Ver todos los negocios</button>
<div><h3>${esc(store.name)}</h3><p class="muted sm">${esc(store.category)} · ${esc(store.location)} · ${esc(store.hours)}</p></div>
<button class="btn sm" data-act="portalcart">${ic('cart', 16)} Pedido (${count})</button>
</div>
<div class="portal-products">${store.products.map(product => `<article class="portal-product">
${productImage(DEFAULT_PRODUCT_IMAGE)}
<div><span class="muted xs">${esc(store.category)}</span><b>${esc(product.name)}</b><strong>${money(product.price)}</strong><small class="muted xs">Disponibilidad de ejemplo</small></div>
<button class="btn sm" data-act="portaladd" data-id="${product.id}">Agregar</button>
</article>`).join('')}</div>`;
  } else {
    content = `<div class="portal-heading"><div><h3>Negocios AIGO</h3><p class="muted sm">Explora tiendas y descubre lo que puedes pedir cerca de ti.</p></div></div>
<div class="portal-stores">${PORTAL_STORES.map(item => `<button class="portal-store-card" data-act="portalstore" data-id="${item.id}">
<span class="portal-store-icon">${ic(item.category === 'Zapatillas' ? 'box' : item.category === 'Ropa' ? 'tag' : 'home', 24)}</span>
<span><b>${esc(item.name)}</b><small>${esc(item.category)} · ${esc(item.location)}</small><small>${esc(item.hours)}</small></span>
${ic('search', 18)}
</button>`).join('')}</div>`;
  }

  host.innerHTML = `<section class="portal-screen">
<div class="portal-top"><div><span class="portal-kicker">AIGO · COMUNIDAD</span><h2>Encuentra tu próxima tienda</h2></div>
<span class="chip s-warn">Vista previa</span></div>
${content}
</section>`;
}

function loginView() {
  let rem = '';
  try {
    rem = localStorage.getItem('stockia.remember') || ''
  } catch (e) {}
  root.innerHTML =
    `<div class="login">
<section class="lbrand">
<img class="login-brand-logo" src="img/logo.png" alt="AIGO">
 <p class="lbrand-copy">Inventario inteligente para llevar tu negocio más lejos.</p>
</section>
 <section class="lform">
<div class="lauth">
<nav class="lauth-tabs" aria-label="Acceso a AIGO">
<button class="lauth-tab active" type="button" data-auth-tab="login">Iniciar sesión</button>
<button class="lauth-tab" type="button" data-auth-tab="tracking">Rastrear</button>
<button class="lauth-tab" type="button" data-auth-tab="stores">Tiendas</button>
</nav>
<div id="lauth-login">
<form id="lf" novalidate>
<div>
<h2 style="font-size:26px">BIENVENIDO(A) A AIGO, EL SISTEMA ADAPTADO A TI</h2>
<p class="muted">Ingresa tus datos o consulta tu pedido.</p>
</div>
 <label class="f">Usuario<input id="le" type="text" autocomplete="username" value="${esc(rem)}"
autofocus>
</label>
 <label class="f">Contraseña<span class="row" style="gap:6px">
<input id="lp" type="password" autocomplete="current-password">
<button type="button" class="ibtn" data-act="showpw" aria-label="Mostrar contraseña" style="flex:none">${ic('eye',

18)}</button>
</span>
</label>
 <div class="row sm">
<label class="row" style="gap:8px;cursor:pointer">
<input id="lr" type="checkbox" ${rem?
'checked':
''}> Recordarme</label>
<span class="sp">
</span>
<button type="button" class="b" style="color:var(--blue2)" data-act="recover">¿Olvidaste tu contraseña?</button>
</div>
 <div id="lerr" class="sm dn" role="alert" style="min-height:20px">
</div>
<button class="btn lg" type="submit">Iniciar sesión</button>
</form>
</div>
<div id="lauth-stores" hidden></div>
<div id="lauth-tracking" class="tracking-panel" hidden>
<div><h2 style="font-size:26px">Rastrear pedido</h2><p class="muted">Consulta el estado de tu pedido con el código y la clave que te proporcionó el administrador.</p></div>
<div id="tracking-consult">
<label class="f">Código de rastreo<input id="tracking-code" type="text" autocomplete="off"></label>
<label class="f">Clave de acceso<input id="tracking-key" type="password" autocomplete="off"></label>
<button class="btn lg" type="button" id="tracking-submit">Consultar rastreo</button>
</div>
<div id="tracking-status" class="tracking-status" role="status"></div>
<div id="tracking-result" class="tracking-result" hidden>
<div class="tracking-result-head"><span>Código</span><strong id="tracking-code-result"></strong></div>
<div class="tracking-steps">
<div class="tracking-step complete"><span class="tracking-dot green"></span><div><b>Pedido recibido</b><small>Registrado</small></div></div>
<div class="tracking-step active"><span class="tracking-dot orange"></span><div><b>En proceso</b><small>Preparación y tránsito</small></div></div>
<div class="tracking-step"><span class="tracking-dot red"></span><div><b>Entregado</b><small>Entrega pendiente</small></div></div>
</div>
</div>
</div>
</div>
</section>
</div>`;
  $('#lf')
    .addEventListener('submit', e => {
      e.preventDefault();
      doLogin()
    });
  $$('.lauth-tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.lauth-tab').forEach(item => item.classList.toggle('active', item === tab));
    const mode = tab.dataset.authTab;
    $('#lauth-login').hidden = mode !== 'login';
    $('#lauth-tracking').hidden = mode !== 'tracking';
    $('#lauth-stores').hidden = mode !== 'stores';
    $('.lauth').classList.toggle('portal-active', mode === 'stores');
    $('.lform').classList.toggle('portal-active', mode === 'stores');
    if (mode === 'stores') renderPortal()
  }));
  $('#tracking-submit').addEventListener('click', () => {
    const code = $('#tracking-code').value.trim().toUpperCase();
    const key = $('#tracking-key').value.trim().toUpperCase();
    if (!code || !key) {
      $('#tracking-status').textContent = 'Ingresa el código y la clave de acceso.';
      $('#tracking-result').hidden = true;
      (!code ? $('#tracking-code') : $('#tracking-key')).focus();
      return;
    }
    let orders = [];
    try { orders = JSON.parse(localStorage.getItem('aigo.custom-orders') || '[]') } catch (e) {}
    const order = portalState.demoOrders.find(item => item.code === code && item.key === key) ||
      orders.find(item => item.code === code && item.key === key);
    if (!order) {
      $('#tracking-status').textContent = 'El código o la clave no son válidos.';
      $('#tracking-result').hidden = true;
      return;
    }
    $('#tracking-code-result').textContent = code;
    $('#tracking-status').textContent = order.demo
      ? 'Pedido de demostración en preparación.'
      : order.status === 'green'
      ? 'Pedido entregado.'
      : order.status === 'red'
        ? 'Pedido retrasado. Revisa el seguimiento.'
        : 'Pedido en proceso.';
    $('#tracking-result').hidden = false;
  });
  $('#tracking-code').addEventListener('keydown', event => {
    if (event.key === 'Enter') $('#tracking-submit').click();
  });
}
ACT.portalstore = el => {
  portalState.storeId = el.dataset.id;
  portalState.page = 'store';
  renderPortal()
};
ACT.portalhome = () => {
  portalState.storeId = '';
  portalState.page = 'stores';
  renderPortal()
};
ACT.portaladd = el => {
  const store = PORTAL_STORES.find(item => item.id === portalState.storeId);
  if (!store || !store.products.some(item => item.id === el.dataset.id)) return;
  const line = portalState.cart.find(item =>
    item.storeId === store.id && item.productId === el.dataset.id
  );
  if (line) line.qty++;
  else portalState.cart.push({
    storeId: store.id,
    productId: el.dataset.id,
    qty: 1
  });
  renderPortal()
};
ACT.portalremove = el => {
  const line = portalState.cart.find(item =>
    item.storeId === portalState.storeId && item.productId === el.dataset.id
  );
  if (line) line.qty--;
  portalState.cart = portalState.cart.filter(item => item.qty > 0);
  renderPortal()
};
ACT.portalcart = () => {
  portalState.page = 'cart';
  renderPortal()
};
ACT.portalcheckout = () => {
  const store = PORTAL_STORES.find(item => item.id === portalState.storeId);
  const cart = portalState.cart.filter(item => item.storeId === portalState.storeId);
  if (!store || !cart.length) return;
  const total = cart.reduce((sum, item) => {
    const product = store.products.find(entry => entry.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  openModal(`${mhead('Confirmar pedido de demostración', esc(store.name))}
<p class="muted sm">Escribe un correo para mostrar el paso de confirmación. La demo no verifica el correo ni envía una compra real.</p>
<label class="f">Correo electrónico<input id="portal-email" type="email" autocomplete="email" placeholder="nombre@correo.com"></label>
<div class="portal-total"><b>Total estimado</b><b>${money(total)}</b></div>
<div class="row wrap" style="justify-content:flex-end;margin-top:12px">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn" data-act="portalsubmit">Simular pedido</button>
</div>`, true)
};
ACT.portalsubmit = () => {
  const email = $('#portal-email').value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    toast('Escribe un correo electrónico válido.', 'error');
    $('#portal-email').focus();
    return
  }
  const random = max => Math.floor(Math.random() * max);
  const code = `DEMO-${new Date().getFullYear()}-${String(random(900000) + 100000)}`;
  const key = Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[random(32)]).join('');
  portalState.demoOrder = { code, key, email, status: 'orange', demo: true };
  portalState.demoOrders.push(portalState.demoOrder);
  portalState.cart = portalState.cart.filter(item => item.storeId !== portalState.storeId);
  portalState.page = 'confirmation';
  closeModal();
  renderPortal()
};
ACT.portaltrack = () => {
  const order = portalState.demoOrder;
  if (!order) return;
  const tab = $('.lauth-tab[data-auth-tab="tracking"]');
  tab.click();
  $('#tracking-code').value = order.code;
  $('#tracking-key').value = order.key;
  $('#tracking-submit').click()
};
ACT.showpw = el => {
  const i = $('#lp');
  i.type = i.type === 'password' ? 'text' : 'password'
};

ACT.recover = () => openModal(
  `${mhead('Recuperar acceso', 'Esta cuenta es de uso exclusivo del administrador.')}
<p class="muted">
  Si olvidaste tu contraseña, usa el botón de restablecer datos en el equipo
  donde instalaste el sistema o contacta a soporte.
</p>
<div class="row" style="justify-content:flex-end;margin-top:16px">
<button class="btn" data-act="mclose">Entendido</button>
</div>`
  );
ACT.recok = () => {
  const v = $('#rc')
    .value.trim();
  if (!/^\S+@\S+\.\S+$/.test(v)) {
    toast('Escribe un correo válido, por ejemplo nombre@tienda.pe.', 'error');
    return
  }
  closeModal();
  toast('Por ahora no se envían correos: restablece desde el equipo o contacta a soporte.', 'ok')
};

async function doLogin() {
  const err = $('#lerr');
  if (Date.now() < lockUntil) {
    err.textContent =
      `Demasiados intentos. Espera ${Math.ceil((lockUntil-
Date.now())/1000)} s e inténtalo otra vez.`;
    return
  }
  const e = $('#le')
    .value.trim()
    .toLowerCase(),
    p = $('#lp')
    .value;
  if (!e || !p) {
    err.textContent = 'Escribe tu usuario y tu contraseña.';
    return
  }
  const cand = db.users.find(x => x.email === e);
  const u = cand && (await checkPw(cand, p)) ? cand : null;
  if (!u) {
    fails++;
    if (fails >= 5) {
      lockUntil = Date.now() + 30000;
      fails = 0;
      try { localStorage.setItem(LS + '.fails', String(lockUntil)) } catch (x) {}
      err.textContent = 'Cuenta bloqueada 30 segundos por seguridad.'
    } else err.textContent = `Usuario o contraseña incorrectos. Intentos restantes: ${5-
fails}.`;
    return
  }
  fails = 0;
  try { localStorage.removeItem(LS + '.fails') } catch (x) {}
  if (u.pass !== undefined && hasCrypto) { await setPw(u, p); save() }
  const rem = $('#lr')
    .checked;
  try {
    rem ? localStorage.setItem('stockia.remember', e) : localStorage.removeItem('stockia.remember');
    (rem ? localStorage : sessionStorage)
    .setItem(LSS, u.id)
  } catch (x) {}
  user = u;
  ctx = makeCtx();
  applyTheme();
  shell();
  toast(`Hola, ${u.name.split(' ')[0]}. Qué bueno verte por aquí.`, 'ok');
  if (dbNotice) { setTimeout(() => toast(dbNotice, 'warn'), 1200); dbNotice = '' }
  if (!db.settings.tutorial) setTimeout(() => tutorial(0), 500)
}
/* ---- tutorial ---- */
const TUT = [
  ['', 'Bienvenido a AIGO',
    'Este sistema no solo guarda tu inventario: lo vigila, lo entiende y te dice qué hacer. Te mostramos lo esencial en un minuto.'
  ],
  ['', 'Centro de inteligencia',
    'En Inicio verás mensajes como “se agotará en 3 días, compra 48 unidades”. Cada mensaje trae un botón para actuar.'
  ],
  ['', 'Inventario visual',
    'Cada producto muestra una barra de días de cobertura y su ubicación dentro del inventario.'
  ],
  ['', 'Escanea y vende',
    'Escanea con la cámara del celular o con un lector externo. En “Escanear y vender” armas la venta sin escribir nada.'
  ],
  ['', 'Pregunta y simula',
    'AIGO responde con tus datos reales. “¿Qué pasaría si…?” te deja probar un precio, una compra o un descuento antes de decidir.'
  ],
  ['', 'Atajos útiles',
    'Pulsa / o Ctrl+K para buscar cualquier cosa. N abre una nueva venta, S el escáner, A las alertas y ? muestra todos los atajos.'
  ]
];

function tutorial(i) {
  const t = TUT[i],
    last = i === TUT.length - 1;
  openModal(
    `<div style="text-align:center;padding:6px 0">
<div style="font-size:54px">${t[0]}</div>
<h3 style="font-size:21px;margin:10px 0 8px">${t[1]}</h3>
<p class="muted" style="max-width:42ch;margin:0 auto">${t[2]}</p>
<div class="row" style="justify-content:center;margin:18px 0 6px">${TUT.map((_,

k)=>`<i class="dot" style="background:${k===i?
'var(--blue)':
'var(--line)'}">
</i>`).join('')}</div>
</div>
<div class="row" style="justify-content:space-between;margin-top:10px">
<button class="btn ghost" data-act="tutend">Saltar</button>
<button class="btn" data-act="tutn" data-i="${last?
-
1:
i+
1}">${last?
'Empezar':
'Siguiente'}</button>
</div>`
    )
}
ACT.tutn = el => {
  const i = +el.dataset.i;
  if (i < 0) ACT.tutend();
  else tutorial(i)
};
ACT.tutend = () => {
  db.settings.tutorial = true;
  save();
  closeModal()
};
/* ---- atajos ---- */
ACT.shortcuts = () => openModal(
  `${mhead('Atajos de teclado')}<div class="col sm">${[['/  o  Ctrl K',

'Buscar en todo el sistema'],

['N',

'Nueva venta'],

['S',

'Escáner inteligente'],

['I',

'Inventario'],

['A',

'Alertas'],

['D',

'Inicio'],

['T',

'Cambiar modo claro/oscuro'],

['F',

'Pantalla completa'],

['?',

'Ver esta ayuda'],

['Esc',

'Cerrar ventanas']].map(r=>`<div class="row">
<span class="kbd" style="margin:0;min-width:96px;text-align:center">${r[0]}</span>
<span>${r[1]}</span>
</div>`).join('')}</div>
<div class="row" style="margin-top:16px">
<button class="btn ghost" data-act="tutorial0">Ver tutorial otra vez</button>
</div>`
  );
ACT.tutorial0 = () => tutorial(0);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (modalEl.classList.contains('on')) closeModal();
    return
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (user) openSearch();
    return
  }
  if (!user || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target.tagName;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(t) || modalEl.classList.contains('on')) return;
  const k = e.key.toLowerCase(),
    m = {
      n: 'pos',
      s: 'scanner',
      i: 'inventory',
      a: 'alerts',
      d: 'dashboard'
    };
  if (k === '/') {
    e.preventDefault();
    openSearch()
  } else if (k === '?') ACT.shortcuts();
  else if (k === 't') ACT.theme();
  else if (k === 'f') ACT.fs();
  else if (m[k] && canSee(m[k])) go(m[k])
});
/* ---- buscador global ---- */
ACT.search = () => openSearch();

function openSearch() {
  openModal(
    `<div class="row" style="margin-bottom:10px">${ic('search',

20)}<input id="gs" data-in="gs" placeholder="¿Qué estás buscando?  Productos, ventas, compras, clientes, proveedores…"
autofocus style="border:0;background:transparent;font-size:16px;padding-left:4px">
<button class="ibtn" data-act="mclose" aria-label="Cerrar">${ic('x',

18)}</button>
</div>
<div id="gsr" style="max-height:60vh;overflow:auto">
</div>`,
    true);
  INP.gs()
}

function searchAll(q) {
  q = nrm(q.trim());
  const R = [];
  const has = s => nrm(s)
    .includes(q);
  const P = db.products.filter(p => !q || has(p.name + ' ' + p.code + ' ' + p.sku + ' ' + p.cat))
    .slice(0, q ? 8 : 5);
  if (P.length) R.push(['Productos', P.map(p => ({
    ico: ic('box', 20),
    t: p.name,
    s: `${p.cat} · ${p.stock} en stock · ${locTxt(p)}`,
    a: 'prod',
    id: p.id
  }))]);
  if (q) {
    const S = db.tickets.filter(t => has(t.id + ' ' + (db.customers.find(c => c.id === t.cust) ||
          {})
        .name + ' ' + t.pay))
      .slice(-5)
      .reverse();
    if (S.length) R.push(['Ventas', S.map(t => ({
      ico: '',
      t: t.id + ' · ' + money(t.total),
      s: dtstr(t.t) + ' · ' + esc((db.customers.find(c => c.id === t.cust) || {})
        .name),
      a: 'tk',
      id: t.id
    }))]);
    const O = db.pos.filter(o => has(o.id + ' ' + supOf(o.sup)
        .name))
      .slice(0, 4);
    if (O.length) R.push(['Compras', O.map(o => ({
      ico: '',
      t: o.id + ' · ' + money(o.total),
      s: supOf(o.sup)
        .name + ' · ' + o.status,
      a: 'go',
      id: 'purchases'
    }))]);
    const C = db.customers.filter(c => has(c.name + c.type))
      .slice(0, 4);
    if (C.length) R.push(['Clientes', C.map(c => ({
      ico: '',
      t: c.name,
      s: c.type + ' · ' + c.phone,
      a: 'go',
      id: 'catalog'
    }))]);
    const V = db.suppliers.filter(s => has(s.name + s.contact + s.cat))
      .slice(0, 4);
    if (V.length) R.push(['Proveedores', V.map(s => ({
      ico: '',
      t: s.name,
      s: s.contact + ' · entrega ' + s.lead + ' días',
      a: 'go',
      id: 'catalog'
    }))]);
    const M = db.mov.filter(m => has((prodOf(m.pid) || {})
        .name + ' ' + userOf(m.user)
        .name + ' ' + m.type))
      .slice(0, 5);
    if (M.length) R.push(['Movimientos', M.map(m => ({
      ico: m.qty > 0 ? '' : '',
      t: `${m.type}: ${(prodOf(m.pid)||

{}).name}`,
      s: `${m.qty>0?
'+':
''}
${m.qty} · ${userOf(m.user).name} · ${dtstr(m.t)}`,
      a: 'go',
      id: 'guardian'
    }))])
  }
  return R
}
INP.gs = () => {
  const R = searchAll($('#gs')
    .value);
  $('#gsr')
    .innerHTML = R.length ? R.map(([g, L]) =>
      `<div class="muted xs" style="padding:10px 4px 4px;font-weight:700">${g}</div>` + L.map(r =>
        `<button class="li" data-act="sr" data-a="${r.a}" data-id="${r.id}">
<span class="search-icon">${r.ico || ic('file', 20)}</span>
<span style="flex:1;min-width:0">
<b>${esc(r.t)}</b>
<br>
<span class="muted xs">${r.s}</span>
</span>
</button>`
        )
      .join(''))
    .join('') :
    `<div class="empty">
<div class="e"></div>No encontramos nada. Prueba con otro nombre, código o cliente.</div>`
};
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'gs') {
    const b = $('#gsr [data-act=sr]');
    if (b) b.click()
  }
});
ACT.sr = el => {
  const a = el.dataset.a,
    id = el.dataset.id;
  closeModal();
  if (a === 'prod') openProduct(id);
  else if (a === 'tk') ticketModal(id);
  else go(id)
};

function ticketModal(id) {
  const t = db.tickets.find(x => x.id === id);
  if (!t) return;
  openModal(
    `${mhead('Venta '+
t.id,

dtstr(t.t)+
' · '+
esc(userOf(t.user).name))}<div class="sm">${t.lines.map(l=>`<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)">
<span style="flex:1">${esc((prodOf(l.pid)||

{}).name)} × ${l.qty}</span>
<b class="mono">${money(l.qty*l.price)}</b>
</div>`).join('')}<div class="row" style="padding-top:10px">
<span class="muted">${esc((db.customers.find(c=>c.id===t.cust)||

{}).name)} · ${t.pay}</span>
<span class="sp">
</span>
<b style="font:700 20px Sora">${money(t.total)}</b>
</div>
</div>`
    )
}
ACT.tk = el => ticketModal(el.dataset.id);
/* ============ PÁGINAS: INICIO ============ */
const greet = () => {
  const h = new Date()
    .getHours();
  return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'
};
const kpi = (l, v, s, i, act, p) =>
  `<${act?
`button data-act="nav" data-p="${act}"`:
'div'} class="kpi">
<span class="l">${ic(i,

16)} ${l}</span>
<span class="v">${v}</span>
<span class="s">${s}</span>
</${act?
'button':
'div'}>`;

function insHTML(list, light) {
  return list.map(i =>
      `<div class="ins">
<div>
<p>${i.t}</p>
<div class="acts">${i.acts.map(a=>`<button class="btn sm ${light?
'':
'soft'}" ${light?
'style="background:rgba(255,255,255,.16);color:#fff"':
''} data-act="ia" data-a="${a[1]}" data-arg="${a[2]}">${a[0]}</button>`).join('')}</div>
</div>
</div>`
      )
    .join('')
}

function health(T) {
  const n = db.products.length;
  let s = 100;
  s -= T.out / n * 60 + T.crit / n * 45 + T.low / n * 15 + T.over / n * 20;
  s -= Math.min(15, T.expV / Math.max(1, T.inv) * 100);
  s -= db.products.filter(p => p.lastDiff < 0)
    .length * 2;
  return Math.round(clamp(s, 12, 99))
}
PAGES.dashboard = () => {
  if (user.role === 'vendedor') return PAGES.seller();
  if (user.role === 'almacenero') return pageWhHome();
  if (user.role === 'admin' && ctx.dash !== 'full') return pageControl();
  return pageFull()
};

PAGES.customorders = () => {
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem('aigo.custom-orders') || '[]') } catch (e) {}
  const statusClass = status => status === 'green' ? 'ok' : status === 'red' ? 'bad' : 'warn';
  const statusLabel = status => status === 'green' ? 'Entregado' : status === 'red' ? 'Retrasado' : 'En proceso';
  return `<div class="page">
<div class="row" style="align-items:flex-end"><div><h1>Pedidos personalizados</h1><p class="muted">Crea pedidos y comparte el código con su clave privada.</p></div></div>
<div class="g g2" style="margin-top:16px">
<section class="card"><h2>Nuevo pedido</h2>
<label class="f">Descripción<textarea id="co-description" rows="4" placeholder="Describe el producto o servicio personalizado"></textarea></label>
<label class="f">Contacto<input id="co-contact" type="text" placeholder="Nombre o teléfono"></label>
<button class="btn lg" type="button" data-act="createcustomorder">Crear pedido</button>
</section>
<section class="card"><h2>Acceso generado</h2><div id="co-generated" class="empty">Completa el pedido para generar el código y la clave.</div></section>
</div>
<section class="card" style="margin-top:16px"><h2>Pedidos registrados</h2>
${orders.length ? `<div class="tablewrap"><table><thead><tr><th>Código</th><th>Cliente</th><th>Descripción</th><th>Estado</th></tr></thead><tbody>${orders.map(o => `<tr><td><b>${esc(o.code)}</b></td><td>${esc(o.contact)}</td><td>${esc(o.description)}</td><td><span class="chip s-${statusClass(o.status)}">${statusLabel(o.status)}</span></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">Aún no hay pedidos personalizados registrados.</div>`}
</section>
</div>`;
};

ACT.createcustomorder = () => {
  const description = $('#co-description')?.value.trim();
  const contact = $('#co-contact')?.value.trim();
  if (!description || !contact) {
    toast('Completa la descripción y el contacto.', 'error');
    return;
  }
  const random = max => Math.floor(Math.random() * max);
  const code = `AIGO-${new Date().getFullYear()}-${String(random(900000) + 100000)}`;
  const key = Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[random(32)]).join('');
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem('aigo.custom-orders') || '[]') } catch (e) {}
  orders.unshift({ code, key, description, contact, status: 'orange', createdAt: new Date().toISOString() });
  try { localStorage.setItem('aigo.custom-orders', JSON.stringify(orders)); } catch (e) {}
  $('#co-generated').innerHTML = `<div class="row" style="justify-content:space-between"><span>Código de rastreo</span><b>${esc(code)}</b></div><div class="row" style="justify-content:space-between;margin-top:12px"><span>Clave privada</span><b>${esc(key)}</b></div><p class="muted xs" style="margin-top:14px">Entrega ambos datos al cliente.</p>`;
  toast('Pedido personalizado creado.', 'ok');
};
const dashSwitch = () => user.role === 'admin' ?
  `<div class="seg" style="margin-left:auto">
<button class="${ctx.dash!=='full'?
'on':
''}" data-act="dash" data-v="ctl">Centro de control</button>
<button class="${ctx.dash==='full'?
'on':
''}" data-act="dash" data-v="full">Panel completo</button>
</div>` :
  '';
ACT.dash = el => {
  ctx.dash = el.dataset.v;
  rerender()
};

function pageFull() {
  const T = totals(),
    I = insights();
  const ser = [];
  const labs = [];
  for (let d = 13; d >= 0; d--) {
    labs.push(dstr(addDays(day0(), -d)));
    ser.push(Math.round(db.products.reduce((s, p) => s + (p.h[d] || 0) * p.price, 0)))
  }
  return `<div class="ph">
<div>
<h1>${greet()}, ${esc(user.name.split(' ')[0])}</h1>
<p>${esc(db.settings.store)} · así está tu inventario ahora mismo.</p>
</div>${dashSwitch()}</div>
 <div class="g" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));align-items:stretch">
<section class="hero">
<div class="muted sm">Valor total del inventario (a costo)</div>
<div class="big" style="margin:6px 0 4px">${money0(T.inv)}</div>
<div class="muted sm">Valor de venta potencial ${money0(T.invSale)} · ${money0(T.idle)} inmovilizados en exceso</div>
  <div class="row wrap" style="margin-top:18px;gap:18px;align-items:center">
<div style="width:140px;color:#fff">${donut([{v:
T.ok,

color:
'#1fc98a',

label:
'Saludable'},

{v:
T.low,

color:
'#f2b23c',

label:
'Bajo'},

{v:
T.crit,

color:
'#ff5468',

label:
'Crítico'},

{v:
T.out,

color:
'#8590a8',

label:
'Agotado'},

{v:
T.over,

color:
'#b07cff',

label:
'Sobre-stock'}],

db.products.length,

'productos')}</div>
  <div class="col sm" style="gap:6px">${['ok',

'low',

'crit',

'out',

'over'].map(k=>`<div class="row">
<i class="dot ${k}">
</i>${ST[k][0]} <b style="margin-left:auto;padding-left:18px">${T[k]}</b>
</div>`).join('')}</div>
</div>
</section>
 <section class="card">
<h2 class="sec" style="margin-top:0">
<span class="pulse">
</span> Centro de inteligencia</h2>
<div class="col" style="max-height:430px;overflow:auto">${insHTML(I.slice(0,

5))}</div>
</section>
</div>
 <h2 class="sec">Resumen del día</h2>
<div class="g g4">
 ${kpi('Disponibles',

T.avail,

'de '+
db.products.length+
' productos',

'box',

'inventory')}
${kpi('Agotados',

T.out,

'sin stock hoy',

'box',

'inventory')}
${kpi('Stock crítico',

T.crit+
T.low,

T.crit+
' críticos · '+
T.low+
' bajos',

'bell',

'alerts')}
${kpi('Por vencer',

T.exp.length,

money0(T.expV)+
' en riesgo',

'clock',

'expiry')}
 ${kpi('Ventas del día',

money0(T.sales),

T.nTk+
' tickets',

'cart',

'sales')}
${kpi('Compras del día',

money0(T.buys),

db.pos.filter(o=>o.status==='Pendiente').length+
' pedidos por recibir',

'truck',

'purchases')}
${kpi('Ganancia estimada',

money0(T.profit),

'hoy, hasta ahora',

'chart',

'profit')}
${kpi('Rotación baja',

db.products.filter(p=>p.m.cover>30).length,

'productos con +30 días de stock',

'trend',

'radar')}</div>
 <div class="g g3" style="margin-top:14px">
<section class="card">
<h3 style="margin-bottom:8px">Más vendidos (7 días)</h3>${hbars(T.top.map(p=>({label:
esc(p.name),

v:
p.m.units7,

text:
p.m.units7+
' u.',

act:
'prod',

id:
p.id})))}</section>
 <section class="card">
<h3 style="margin-bottom:8px">Baja rotación</h3>${hbars(T.slow.map(p=>({label:
esc(p.name),

v:
Math.min(p.m.cover,

120),

text:
Math.round(p.m.cover)+
' días',

act:
'prod',

id:
p.id,

color:
'linear-gradient(90deg,#b07cff,#7a5cff)'})),

120)}</section>
 <section class="card flat">
<h3 style="padding:18px 18px 6px">Alertas prioritarias</h3>${pending().slice(0,

4).map(a=>`<button class="li" data-act="nav" data-p="alerts">
${ic(alertIcon(a.type), 20)}
<span style="flex:1">
<b class="sm">${a.title}</b>
<br>
<span class="muted xs">${esc(prodOf(a.pid).name)}</span>
</span>
</button>`).join('')||

'<div class="empty">Todo en orden </div>'}</section>
</div>
 <section class="card" style="margin-top:14px">
<h3 style="margin-bottom:6px">Ventas de los últimos 14 días</h3>${lineChart('dash',

labs,

[{values:
ser,

color:
'var(--blue2)',

area:
true,

name:
'Ventas'}],

{fmt:
v=>money0(v),

label:
'Ventas diarias'})}</section>`
}

function pageControl() {
  const T = totals(),
    I = insights()
    .slice(0, 3),
    sc = health(T);
  const p30 = db.products.reduce((s, p) => s + p.m.profit30, 0),
    r30 = db.products.reduce((s, p) => s + p.m.rev30, 0),
    dow = new Date()
    .getDay(),
    same = db.products.reduce((s, p) => s + p.m.dow[dow] * p.price, 0);
  const prob = T.out + T.crit,
    msg = sc >= 75 ? 'Tu negocio está sano.' : sc >= 55 ?
    'Tu negocio va bien, pero hay puntos que atender.' : 'Tu negocio necesita atención hoy.';
  return `<div class="ph">
<div>
<h1>Centro de control</h1>
<p>Lo esencial de tu negocio, para entenderlo en 30 segundos.</p>
</div>${dashSwitch()}</div>
 <section class="hero">
<div class="row wrap" style="gap:24px">
<div style="position:relative;width:128px;height:128px;flex:none">
<svg viewBox="0 0 120 120" width="128" height="128">
<circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="11"/>
<circle cx="60" cy="60" r="50" fill="none" stroke="${sc>=75?
'#39e6a2':
sc>=55?
'#f2b23c':
'#ff5468'}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${sc*3.14} 400"
transform="rotate(-90 60 60)"/>
</svg>
<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center">
<div>
<b style="font:800 34px Sora">${sc}</b>
<div style="font-size:11px;opacity:.75;margin-top:-4px">de 100</div>
</div>
</div>
</div>
 <div style="flex:1;min-width:240px">
<h2 style="font-size:22px">${msg}</h2>
<p style="margin-top:8px;opacity:.88;max-width:60ch">Hoy vendiste <b>${money0(T.sales)}</b> y ganaste cerca de <b>${money0(T.profit)}</b>.
${prob?
`Hay <b>${prob} productos</b> agotados o en nivel crítico.`:
'No hay productos críticos.'} ${T.exp.length?
`Tienes <b>${money0(T.expV)}</b> próximos a vencer.`:
''}</p>
</div>
</div>
</section>
 <div class="g g3" style="margin-top:14px">${kpi(' Dinero invertido',

money0(T.inv),

money0(T.idle)+
' inmovilizados en exceso',

'box',

'inventory')}
${kpi(' Ganancias (30 días)',

money0(p30),

'margen '+
Math.round(p30/Math.max(1,

r30)*100)+
'% sobre '+
money0(r30),

'chart',

'profit')}
${kpi(' Inventario',

T.ok+
' de '+
db.products.length+
' saludables',

T.out+
' agotados · '+
T.over+
' en exceso',

'box',

'inventory')}
 ${kpi(' Alertas',

pending().filter(a=>a.pri===1).length+
' urgentes',

pending().length+
' pendientes en total',

'bell',

'alerts')}
${kpi(' Ventas hoy',

money0(T.sales),

T.nTk+
' tickets · un día como hoy suele cerrar ~'+
money0(same),

'cart',

'sales')}
${kpi(' Rendimiento',

sc+
'/100',

'Salud del inventario',

'trend',

'radar')}</div>
 <h2 class="sec"> Recomendaciones de AIGO</h2>
<div class="card">
<div class="col">${insHTML(I)}</div>
</div>`
}

function pageWhHome() {
  const T = totals(),
    pend = db.pos.filter(o => o.status === 'Pendiente'),
    rep = db.products.filter(p => ['crit', 'low', 'out'].includes(p.m.status))
    .sort((a, b) => a.m.cover - b.m.cover);
  return `<div class="ph">
<div>
<h1>${greet()}, ${esc(user.name.split(' ')[0])}</h1>
<p>Tu panel de almacén: qué recibir, qué reponer y qué revisar.</p>
</div>
</div>
 <div class="g g4">${kpi('Pedidos por recibir',

pend.length,

'de proveedores',

'truck',

'purchases')}
${kpi('Por reponer',

rep.length,

'en estante o almacén',

'box',

'inventory')}
${kpi('Por vencer',

T.exp.length,

money0(T.expV)+
' en riesgo',

'clock',

'expiry')}
${kpi('Diferencias',

db.products.filter(p=>p.lastDiff<0).length,

'en último conteo',

'shield',

'guardian')}</div>
 <div class="g g3" style="margin-top:14px">
<button class="vbtn" data-act="nav" data-p="scanner">
 ${ic('scan', 24)}Escanear</button>
<button class="vbtn" data-act="nav" data-p="customorders">
 ${ic('truck', 24)}Pedidos personalizados</button>
<button class="vbtn" data-act="nav" data-p="guardian">
 ${ic('shield', 24)}Conteo físico</button>
</div>
 <div class="g g2" style="margin-top:14px">
<section class="card flat">
<h3 style="padding:18px 18px 6px">Pedidos por recibir</h3>${pend.map(o=>`<div class="li">
<span style="flex:1">
<b>${o.id}</b> · ${esc(supOf(o.sup).name)}<br>
<span class="muted xs">${o.items.length} productos · ${money0(o.total)} · llega ${o.eta?
dstr(o.eta+
'T00:00:00'):
'pronto'}</span>
</span>
<button class="btn sm ok" data-act="recv" data-id="${o.id}">Recibir</button>
</div>`).join('')||

'<div class="empty">No hay pedidos pendientes.</div>'}</section>
 <section class="card flat">
<h3 style="padding:18px 18px 6px">Reponer primero</h3>${rep.slice(0,

6).map(p=>prow(p,

`<span class="muted xs">${locTxt(p).replace('Pasillo ',

'P.').replace(' · Estante ',

'-')}</span>`)).join('')||

'<div class="empty">Todo repuesto </div>'}</section>
</div>`
}
PAGES.seller = () => {
  const T = totals(),
    mine = db.tickets.filter(t => t.user === user.id && t.t >= day0()
      .getTime());
  return `<div class="ph">
<div>
<h1>${greet()}, ${esc(user.name.split(' ')[0])}</h1>
<p>Modo vendedor · hoy llevas ${mine.length||

T.nTk} ventas.</p>
</div>
</div>
 <div class="g" style="grid-template-columns:repeat(2,minmax(0,1fr))">
<button class="vbtn pri" data-act="nav" data-p="pos">
 ${ic('cart', 26)}Nueva venta</button>
 <button class="vbtn" data-act="vlook">
 ${ic('search', 24)}Consultar producto</button>
<button class="vbtn" data-act="vscan">
 ${ic('scan', 24)}Escanear</button>
<button class="vbtn" data-act="vin">
 ${ic('in', 24)}Entrada</button>
<button class="vbtn" data-act="vout">
 ${ic('out', 24)}Salida</button>
<button class="vbtn" data-act="search" style="grid-column:1/-1;min-height:84px">
 ${ic('search', 24)}Buscar</button>
</div>
 ${pending().filter(a=>a.pri===1).slice(0,

3).length?
`<h2 class="sec">Ojo con esto</h2>
<div class="card flat">${pending().filter(a=>a.pri===1).slice(0,

3).map(a=>`<button class="li" data-act="prod" data-id="${a.pid}">
${ic(alertIcon(a.type), 20)}
<span style="flex:1">
<b class="sm">${a.title}</b>
<br>
<span class="muted xs">${esc(a.text)}</span>
</span>
</button>`).join('')}</div>`:
''}`
};
ACT.vlook = () => pickProduct('Consultar producto', id => openProduct(id));
ACT.vscan = () => go('scanner');
ACT.vin = () => pickProduct('¿Qué producto ingresa?', id => moveModal(id, 'in'));
ACT.vout = () => pickProduct('¿Qué producto sale?', id => moveModal(id, 'out'));
ACT.recv = el => {
  const o = db.pos.find(x => x.id === el.dataset.id);
  confirmDlg('Recibir mercadería',
    `Se sumarán ${o.items.reduce((s,

i)=>s+
i.qty,

0)} unidades al inventario (${o.id}).`, () => {
      o.items.forEach(i => applyMove(i.pid, i.qty, 'Compra', o.id));
      o.status = 'Recibida';
      o.recvT = Date.now();
      save();
      toast(`Pedido ${o.id} recibido. Stock actualizado.`, 'ok');
      rerender()
    }, 'Recibir')
};
/* ============ INVENTARIO ============ */
ctx.inv = {
  q: '',
  cat: '',
  st: '',
  sort: 'urg',
  view: 'cards'
};

function invFiltered() {
  const f = ctx.inv,
    q = nrm(f.q);
  let L = db.products.filter(p => (!q || nrm(p.name + p.code + p.sku + p.cat)
    .includes(q)) && (!f.cat || p.cat === f.cat) && (!f.st || p.m.status === f.st));
  const so = {
    urg: (a, b) => a.m.cover - b.m.cover,
    name: (a, b) => a.name.localeCompare(b.name),
    val: (a, b) => b.m.cost$ - a.m.cost$,
    mar: (a, b) => b.m.margin - a.m.margin,
    sold: (a, b) => b.m.units7 - a.m.units7
  };
  return L.sort(so[f.sort])
}

function invBody() {
  const L = invFiltered(),
    v = ctx.inv.view;
  if (!L.length)
  return `<div class="empty">
<div class="e"></div>Ningún producto coincide con estos filtros.<br>
<button class="btn ghost sm" style="margin-top:10px" data-act="invclr">Limpiar filtros</button>
</div>`;
  if (v === 'cards') return `<div class="pgrid">${L.map(pcard).join('')}</div>`;
  if (v === 'table')
  return `<div class="card flat tscroll">
<table class="tbl">
<thead>
<tr>
<th>Producto</th>
<th>Categoría</th>
<th class="num">Stock</th>
<th class="num">Mín.</th>
<th class="num">Recom.</th>
<th class="num">Compra</th>
<th class="num">Venta</th>
<th class="num">Ganancia</th>
<th>Cobertura</th>
<th>Estado</th>
</tr>
</thead>
<tbody>${L.map(p=>`<tr style="cursor:pointer" data-act="prod" data-id="${p.id}">
<td>
<div class="row">${photo(p)}<div>
<b>${esc(p.name)}</b>
<div class="muted xs">${p.code}</div>
</div>
</div>
</td>
<td>${esc(p.cat)}</td>
<td class="num">
<b>${p.stock}</b>
</td>
<td class="num">${p.min}</td>
<td class="num">${p.m.recStock}</td>
<td class="num">${money(p.cost)}</td>
<td class="num">${money(p.price)}</td>
<td class="num up">${money(p.m.unitProfit)}</td>
<td>${p.stock<=0?
'—':
p.m.cover>=60?
'60+ d':
p.m.cover.toFixed(1)+
' d'}</td>
<td>${stChip(p)}</td>
</tr>`).join('')}</tbody>
</table>
</div>`;
  const by = {};
  L.forEach(p => {
    const s = p.loc.split('-')[0];
    (by[s] = by[s] || [])
    .push(p)
  });
  return `<div class="g g3">${Object.keys(by).sort().map(s=>`<section class="card">
<div class="row">
<b style="font:700 16px Sora">Estante ${s}</b>
<span class="sp">
</span>
<span class="muted xs">Pasillo ${s[0]} · ${AISLES[s[0]]}</span>
</div>${[1,

2,

3].map(n=>{const ps=by[s].filter(p=>p.loc===s+
'-'+
n);return ps.length?
`<div class="muted xs" style="margin:10px 0 2px">Nivel ${n}</div>`+
ps.map(p=>`<button class="row sm" style="width:100%;padding:5px 0;text-align:left" data-act="prod" data-id="${p.id}">
<i class="dot ${p.m.status}">
</i>
<span style="flex:1">${esc(p.name)}</span>
<b>${p.stock}</b>
</button>`).join(''):
''}).join('')}</section>`).join('')}</div>`
}
PAGES.inventory = () => {
  const f = ctx.inv,
    can = ['admin', 'gerente'].includes(user.role),
    T = totals();
  return `<div class="ph">
<div>
<h1>Inventario</h1>
<p>${db.products.length} productos · ${money0(T.inv)} a costo. La barra de cada producto muestra cuántos días te alcanza el stock.</p>
</div>
<span class="sp">
</span>${can?
`<button class="btn" data-act="padd">${ic('plus',

18)} Nuevo producto</button>`:
''}</div>
 <div class="row wrap" style="margin-bottom:14px">
<div style="flex:1;min-width:200px">
<input id="iq" data-in="iq" placeholder="Buscar por nombre, código o categoría…" value="${esc(f.q)}">
</div>
 <select data-in="icat" style="width:auto">
<option value="">Todas las categorías</option>${db.cats.map(c=>`<option ${f.cat===c.name?
'selected':
''}>${esc(c.name)}</option>`).join('')}</select>
 <select data-in="ist" style="width:auto">
<option value="">Todos los estados</option>${Object.keys(ST).map(k=>`<option value="${k}" ${f.st===k?
'selected':
''}>${ST[k][0]}</option>`).join('')}</select>
 <select data-in="isort" style="width:auto">${[['urg',

'Más urgentes primero'],

['name',

'Nombre A-Z'],

['val',

'Mayor valor'],

['mar',

'Mayor margen'],

['sold',

'Más vendidos']].map(o=>`<option value="${o[0]}" ${f.sort===o[0]?
'selected':
''}>${o[1]}</option>`).join('')}</select>
 <div class="seg">${[['cards',

'Tarjetas',

'grid'],

['table',

'Tabla',

'list'],

['wh',

'Almacén',

'map']].map(v=>`<button class="${f.view===v[0]?
'on':
''}" data-act="iview" data-v="${v[0]}">${ic(v[2],

16)}<span>${v[1]}</span>
</button>`).join('')}</div>
</div>
 <div id="invb">${invBody()}</div>`
};
const upInv = () => {
  $('#invb')
    .innerHTML = invBody()
};
INP.iq = el => {
  ctx.inv.q = el.value;
  upInv()
};
INP.icat = el => {
  ctx.inv.cat = el.value;
  upInv()
};
INP.ist = el => {
  ctx.inv.st = el.value;
  upInv()
};
INP.isort = el => {
  ctx.inv.sort = el.value;
  upInv()
};
ACT.iview = el => {
  ctx.inv.view = el.dataset.v;
  rerender()
};
ACT.invclr = () => {
  ctx.inv = {
    ...ctx.inv,
    q: '',
    cat: '',
    st: ''
  };
  rerender()
};
/* producto: alta / edición */
function pform(p, barcode = '') {
  p = p || {
    id: '',
    name: '',
    cat: db.cats[0].name,
    cost: '',
    price: '',
    stock: 0,
    min: 5,
    exp: '',
    sup: db.suppliers[0].id,
    loc: 'A3-1',
    code: ''
  };
  return `<div class="g g2" style="gap:10px">
<label class="f">Nombre<input id="f_n" value="${esc(p.name)}">
</label>
<label class="f">Código de barras<input id="f_c" data-ch="pbarcode" value="${esc(p.code || barcode)}" placeholder="Escanea o escribe el código">
</label>
 <label class="f">Categoría<select id="f_cat">${db.cats.map(c=>`<option ${c.name===p.cat?
'selected':
''}>${esc(c.name)}</option>`).join('')}</select>
</label>
 <label class="f">Precio de compra<input id="f_co" type="number" step="0.01" min="0" value="${p.cost}">
</label>
<label class="f">Precio de venta<input id="f_pr" type="number" step="0.01" min="0" value="${p.price}">
</label>
 <label class="f">${p.id?
'Stock actual':
'Stock inicial'}<input id="f_s" type="number" min="0" value="${p.stock}" ${p.id?
'disabled':
''}>
</label>
<label class="f">Stock mínimo<input id="f_m" type="number" min="0" value="${p.min}">
</label>
 <label class="f">Proveedor<select id="f_su">${db.suppliers.map(s=>`<option value="${s.id}" ${s.id===p.sup?
'selected':
''}>${esc(s.name)}</option>`).join('')}</select>
</label>
<label class="f">Ubicación (ej. A1-2)<select id="f_l">${SHELVES.flatMap(s=>[1,

2,

3].map(n=>`<option ${s+
'-'+
n===p.loc?
'selected':
''}>${s}-${n}</option>`)).join('')}</select>
</label>
 <label class="f">Fecha de vencimiento<input id="f_x" type="date" value="${p.exp||

''}">
</label>
<div class="product-image-field">
<label class="f">Foto del producto<input id="f_i" type="file" accept="image/*" data-ch="pimg"></label>
<img id="f_preview" class="product-image-preview" src="${esc(p.img || DEFAULT_PRODUCT_IMAGE)}" alt="Vista previa del producto" onerror="this.onerror=null;this.src='${DEFAULT_PRODUCT_IMAGE}'">
<small id="f_img_status" class="muted" role="status">Busca automáticamente en Open Food Facts (alimentos); para ropa, calzado u otros productos puedes subir tu propia foto.</small>
</div>
</div>`
}
let pendingImg = null;
let barcodeLookupId = 0;
async function lookupProductImage(rawCode) {
  const code = String(rawCode || '').trim();
  const status = $('#f_img_status');
  if (!code || !status) return;
  const lookupId = ++barcodeLookupId;
  if (!/^\d{8,14}$/.test(code)) {
    status.textContent = 'La búsqueda automática admite códigos EAN/UPC de 8 a 14 dígitos. Puedes subir una foto manualmente.';
    return;
  }
  status.textContent = 'Buscando producto e imagen en el catálogo público…';
  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,image_front_url,image_url`,
      { headers: { Accept: 'application/json' } }
    );
    if (!response.ok) throw new Error(`Catálogo de productos respondió ${response.status}.`);
    const data = await response.json();
    if (lookupId !== barcodeLookupId || !$('#f_img_status')) return;
    if (data.status !== 1 || !data.product) {
      status.textContent = 'No encontramos una imagen para este código. Puedes subir la foto del producto.';
      return;
    }
    const name = String(data.product.product_name || '').trim();
    const image = data.product.image_front_url || data.product.image_url;
    if (name && !$('#f_n').value.trim()) $('#f_n').value = name;
    if (image) {
      pendingImg = image;
      $('#f_preview').src = image;
      status.textContent = name
        ? `Producto encontrado: ${name}. Puedes cambiar la foto si no corresponde.`
        : 'Imagen encontrada. Puedes cambiarla si no corresponde.';
    } else {
      status.textContent = 'Producto encontrado, pero no tiene imagen. Puedes subir una foto.';
    }
  } catch (error) {
    if (lookupId !== barcodeLookupId || !$('#f_img_status')) return;
    status.textContent = `No se pudo consultar el catálogo: ${error.message} Puedes completar el producto y subir una foto.`;
  }
}
INP.pbarcode = el => lookupProductImage(el.value);
INP.pimg = el => {
  const f = el.files[0];
  if (!f) return;
  if (!f.type.startsWith('image/')) {
    toast('Selecciona un archivo de imagen.', 'error');
    return
  }
  if (f.size > 10 * 1024 * 1024) {
    toast('La imagen debe pesar menos de 10 MB.', 'error');
    return
  }
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'),
        s = Math.min(1, 500 / Math.max(im.width, im.height));
      c.width = im.width * s;
      c.height = im.height * s;
      const context = c.getContext('2d');
      if (!context) {
        toast('No se pudo preparar la imagen seleccionada.', 'error');
        return
      }
      context.drawImage(im, 0, 0, c.width, c.height);
      pendingImg = c.toDataURL('image/jpeg', .8);
      $('#f_preview').src = pendingImg;
      $('#f_img_status').textContent = 'Foto lista. Guarda el producto para conservarla.';
    };
    im.onerror = () => toast('No se pudo abrir la imagen seleccionada.', 'error');
    im.src = r.result
  };
  r.onerror = () => toast('No se pudo leer el archivo de imagen.', 'error');
  r.readAsDataURL(f)
};
ACT.padd = el => {
  pendingImg = null;
  const barcode = el?.dataset.code || '';
  openModal(mhead('Nuevo producto') + pform(null, barcode) +
    `<div class="row" style="justify-content:flex-end;margin-top:16px">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn" data-act="psave" data-id="">Guardar producto</button>
</div>`,
    true);
  if (barcode) lookupProductImage(barcode)
};
ACT.pedit = el => {
  pendingImg = null;
  openModal(mhead('Editar producto') + pform(prodOf(el.dataset.id)) +
    `<div class="row" style="justify-content:flex-end;margin-top:16px">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn" data-act="psave" data-id="${el.dataset.id}">Guardar cambios</button>
</div>`,
    true)
};
ACT.psave = el => {
  const n = $('#f_n')
    .value.trim(),
    co = parseFloat($('#f_co')
      .value),
    pr = parseFloat($('#f_pr')
      .value);
  if (!n) {
    toast('Escribe el nombre del producto.', 'error');
    return
  }
  if (!(co >= 0) || !(pr > 0)) {
    toast('Revisa los precios: la venta debe ser mayor a 0.', 'error');
    return
  }
  if (pr < co) toast('Ojo: vendes por debajo de tu costo.', 'warn');
  const id = el.dataset.id;
  let p = id ? prodOf(id) : null;
  const code = $('#f_c')
    .value.trim();
  if (code && db.products.some(x => x.code === code && x.id !== id)) {
    toast('Ese código ya pertenece a otro producto.', 'error');
    return
  }
  if (!p) {
    const k = db.seq.p++;
    p = {
      id: 'P' + String(k)
        .padStart(2, '0'),
      sku: 'STK-' + String(k)
        .padStart(4, '0'),
      h: Array(60)
        .fill(0),
      lastDiff: 0,
      img: ''
    };
    db.products.push(p);
    p.stock = Math.max(0, parseInt($('#f_s')
      .value, 10) || 0)
  }
  Object.assign(p, {
    name: n,
    code: code || p.code || ('775' + String(Date.now())
      .slice(-10)),
    cat: $('#f_cat')
      .value,
    cost: co,
    price: pr,
    min: parseInt($('#f_m')
      .value, 10) || 0,
    sup: $('#f_su')
      .value,
    loc: $('#f_l')
      .value,
    exp: $('#f_x')
      .value || null
  });
  if (pendingImg) p.img = pendingImg;
  p.m = metrics(p);
  save();
  closeModal();
  toast(id ? 'Cambios guardados.' : 'Producto creado. Ya aparece en tu inventario.', 'ok');
  rerender()
};
/* ============ MAPA 3D DEL ALMACÉN ============ */
ctx.wh = {
  flat: null,
  rz: -32,
  sel: null
};
const RANK = {
  crit: 5,
  out: 4,
  low: 3,
  over: 2,
  ok: 1
};
PAGES.warehouse = () => {
  const w = ctx.wh;
  if (w.flat === null) w.flat = window.innerWidth < 700;
  const hl = ctx.hl ? prodOf(ctx.hl) : null,
    hs = hl ? hl.loc.split('-')[0] : null;
  const sh = s => {
    const ps = db.products.filter(p => p.loc.split('-')[0] === s);
    const lv = [1, 2, 3].map(n => {
        const L = ps.filter(p => p.loc === s + '-' + n);
        const worst = L.reduce((a, p) => RANK[p.m.status] > RANK[a] ? p.m.status : a, 'ok');
        const c = L.length ? STC[worst] : 'var(--line)';
        const inner = w.flat ? (L.length ? L.map(p => `${ic('box', 12)} ${p.stock}`)
            .join('  ') : '<span class="muted xs">vacío</span>') : L.slice(0, 3)
          .map(() => ic('box', 14))
          .join('') + (L.length ?
            `<b style="font-size:11px;margin-left:3px">${L.reduce((a,


p)=>a+
p.stock,


0)}</b>` :
            '');
        return `<div class="lv" style="--n:${n-
1};--lc:${c}">${inner}</div>`
      })
      .join('');
    return `<button class="sh ${hs===s?
'hl':
''} ${w.sel===s?
'sel':
''}" data-act="shelf" data-id="${s}" aria-label="Estante ${s}">
<span class="lab">${s}</span>${lv}</button>`
  };
  const sel = w.sel,
    selP = sel ? db.products.filter(p => p.loc.split('-')[0] === sel) : [];
  return `<div class="ph">
<div>
<h1>Mapa 3D del inventario</h1>
<p>Toca un estante para ver qué hay en cada nivel. El color muestra el estado más urgente de lo que
contiene.</p>
</div>
<span class="sp">
</span>
<button class="btn" data-act="whfind">${ic('search',


18)} ¿Dónde está…?</button>
</div>
 ${hl?
`<div class="card row wrap" style="margin-bottom:14px;border-color:var(--blue2)">${photo(hl)}<div style="flex:1">
<b>${esc(hl.name)}</b>
<div class="sm">${ic('pin',


15)} <b>${locTxt(hl)}</b> · ${hl.stock} unidades</div>
</div>
<button class="btn ghost sm" data-act="whclr">Quitar marca</button>
</div>`:
''}
 <div class="row wrap" style="margin-bottom:12px">
<div class="seg">
<button class="${!w.flat?
'on':
''}" data-act="whmode" data-v="3d">Vista 3D</button>
<button class="${w.flat?
'on':
''}" data-act="whmode" data-v="flat">Vista plana</button>
</div>${!w.flat?
`<label class="row sm muted" style="gap:8px">Girar<input type="range" min="-70" max="10" value="${w.rz}"
data-in="whrot" style="width:140px">
</label>`:
''}<span class="sp">
</span>
<span class="row xs wrap muted">${Object.keys(ST).map(k=>`<span class="row" style="gap:5px">
<i class="dot ${k}">
</i>${ST[k][0].replace('Stock ',


'')}</span>`).join('')}</span>
</div>
 <div class="whs ${w.flat?
'flat':
''}" id="whs">
<div class="whsc" id="whsc" style="--rz:${w.rz}deg">${SHELVES.map(sh).join('')}</div>
</div>
 <div class="muted xs" style="margin:8px 2px">${Object.entries(AISLES).map(([k,


v])=>`Pasillo ${k}: ${v}`).join(' · ')}</div>
 ${sel?
`<section class="card" style="margin-top:14px">
<div class="row">
<h3>Estante ${sel}</h3>
<span class="muted sm">Pasillo ${sel[0]} · ${AISLES[sel[0]]}</span>
<span class="sp">
</span>
<button class="ibtn" data-act="shelf" data-id="" aria-label="Cerrar">${ic('x',


16)}</button>
</div>${[3,


2,


1].map(n=>{const L=selP.filter(p=>p.loc===sel+
'-'+
n);return`<div class="muted xs" style="margin:12px 0 2px;font-weight:700">Nivel ${n}</div>`+
(L.map(p=>prow(p,


`<b>${p.stock}</b>${stChip(p)}`)).join('')||

'<div class="muted sm" style="padding:6px 0">Espacio libre</div>')}).join('')}</section>`:
''}`
};
ACT.shelf = el => {
  ctx.wh.sel = el.dataset.id || null;
  rerender()
};
ACT.whmode = el => {
  ctx.wh.flat = el.dataset.v === 'flat';
  rerender()
};
ACT.whclr = () => {
  ctx.hl = null;
  rerender()
};
INP.whrot = el => {
  ctx.wh.rz = +el.value;
  const s = $('#whsc');
  if (s) s.style.setProperty('--rz', el.value + 'deg')
};
ACT.whfind = () => pickProduct('¿Qué producto buscas?', id => {
  ctx.hl = id;
  ctx.wh.sel = prodOf(id)
    .loc.split('-')[0];
  rerender()
});
/* ============ ESCÁNER ============ */
ctx.scan = {
  mode: 'consult',
  last: null,
  code: '',
  qty: 1,
  undo: null,
  msg: ''
};

function beep(ok) {
  try {
    const a = new(window.AudioContext || window.webkitAudioContext)(),
      o = a.createOscillator(),
      g = a.createGain();
    o.frequency.value = ok ? 880 : 220;
    g.gain.value = .05;
    o.connect(g);
    g.connect(a.destination);
    o.start();
    setTimeout(() => {
      o.stop();
      a.close()
    }, ok ? 90 : 220)
  } catch (e) {}
}
const CAM = {
  det: null,
  zx: null,
  devs: [],
  idx: -1,
  track: null,
  canvas: null,
  ctx2: null,
  timer: 0,
  busy: false,
  pend: '',
  pendN: 0,
  lastCode: '',
  lastT: 0,
  tick: 0,
  torch: false,
  gen: 0
};

function stopCam(full) {
  CAM.gen++;
  if (CAM.timer) clearTimeout(CAM.timer);
  CAM.timer = 0;
  camTimer = null;
  CAM.track = null;
  CAM.torch = false;
  CAM.pend = '';
  CAM.pendN = 0;
  if (camStream) {
    camStream.getTracks()
      .forEach(t => t.stop());
    camStream = null
  }
  const v = $('#scv');
  if (v) v.srcObject = null;
  if (full) {
    const ph = $('#scph');
    ph && ph.classList.remove('hide');
    const b = $('#camb');
    if (b) b.textContent = 'Activar cámara';
    ['#camctl', '#chint'].forEach(q => {
      const e = $(q);
      e && e.classList.add('hide')
    })
  }
}
PAGES.scanner = () => {
  const s = ctx.scan,
    modes = [
      ['consult', 'Consultar', 'search'],
      ['in', 'Entrada', 'in'],
      ['out', 'Salida', 'out'],
      ['sell', 'Escanear y vender', 'cart']
    ];
  return `<div class="ph">
<div>
<h1>Escáner inteligente</h1>
<p>Escanea con la cámara del celular, con un lector externo o escribe el código. Detecta el producto
y actualiza el inventario al instante.</p>
</div>
</div>
 <div class="seg" style="margin-bottom:14px">${modes.map(m=>`<button class="${s.mode===m[0]?
'on':
''}" data-act="scmode" data-v="${m[0]}">${ic(m[2],


16)}<span>${m[1]}</span>
</button>`).join('')}</div>
 <div class="g g2" style="align-items:start">
<section class="card">
<div class="cam">
<video id="scv" playsinline muted>
</video>
<div id="scph" class="col" style="align-items:center;text-align:center;padding:20px;z-index:1">${ic('camera',


44)}<span
class="sm">La cámara está apagada</span>
</div>
<div class="frame">
</div>
<div class="fpt" id="fpt">
</div>
<div class="chint hide" id="chint">Toca la pantalla para enfocar</div>
</div>
  <div class="camctl hide" id="camctl">
<button class="btn ghost sm hide" id="camsw" data-act="camsw">Cambiar cámara</button>
<button class="btn ghost sm hide" id="camtorch" data-act="camtorch">Linterna</button>
<label class="row sm hide" id="camzw" style="gap:8px;flex:1">Zoom<input type="range" id="camzoom"
min="1" max="1" step="0.1" value="1">
</label>
</div>
  <div class="row wrap" style="margin-top:12px">
<button class="btn" id="camb" data-act="cam">Activar cámara</button>
<button class="btn ghost" data-act="scsim">${ic('spark',


16)} Simular escaneo</button>
</div>
  <label class="f" style="margin-top:12px">
    Lector externo o código manual
    <input
      id="scin"
      placeholder="Escanea o escribe el código y presiona Enter"
      autocomplete="off"
      inputmode="numeric"
      autofocus
    >
</label>
  ${['in',


'out'].includes(s.mode)?
`<label class="f" style="margin-top:10px">Cantidad por escaneo<input type="number" min="1" value="${s.qty}"
data-in="scq">
</label>`:
''}
  <p class="muted xs" style="margin-top:8px">Prueba con un código de ejemplo: ${db.products.slice(0,


3).map(p=>`<button class="b" style="color:var(--blue2)" data-act="sccode" data-id="${p.code}">${p.code}</button>`).join(' · ')}</p>
</section>
 <section class="col">
<div id="scres">
</div>${s.mode==='sell'?
`<div class="card">
<h3 style="margin-bottom:6px">Venta en curso</h3>
<div id="cartbox">${cartHTML()}</div>
<div class="row" style="margin-top:12px">
<button class="btn ghost" data-act="cclear">Vaciar</button>
<span class="sp">
</span>
<button class="btn ok" data-needcart data-act="checkout" ${cart.length?
'':
'disabled'}>Cobrar</button>
</div>
</div>`:
''}</section>
</div>`
};
AFTER.scanner = () => {
  renderScanRes();
  const i = $('#scin');
  if (i && window.innerWidth > 900) i.focus()
};
ACT.scmode = el => {
  ctx.scan.mode = el.dataset.v;
  ctx.scan.last = null;
  ctx.scan.msg = '';
  stopCam();
  rerender()
};
INP.scq = el => {
  ctx.scan.qty = Math.max(1, parseInt(el.value, 10) || 1)
};
ACT.cclear = () => {
  cart = [];
  refreshCart()
};
ACT.sccode = el => onScan(el.dataset.id);
ACT.scsim = () => onScan(db.products[Math.floor(Math.random() * db.products.length)].code);
/* ---- cámara de alta precisión ---- */
const BC_FORMATS = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'itf', 'codabar',
  'qr_code', 'data_matrix'
];

function gtinOk(c) {
  if (!/^\d+$/.test(c) || ![8, 12, 13].includes(c.length)) return true;
  const d = c.split('')
    .map(Number),
    k = d.pop();
  let t = 0;
  for (let i = d.length - 1, w = 3; i >= 0; i--, w = 4 - w) t += d[i] * w;
  return (10 - t % 10) % 10 === k
}

function camVideoConstraints(devId) {
  const v = {
    width: {
      ideal: 1920
    },
    height: {
      ideal: 1080
    },
    frameRate: {
      ideal: 30,
      max: 30
    }
  };
  if (devId) v.deviceId = {
    exact: devId
  };
  else v.facingMode = {
    ideal: 'environment'
  };
  return {
    video: v,
    audio: false
  }
}
async function camPickBest(first) {
  /* evita la cámara ultra gran angular (enfoca mal de cerca) */
  try {
    const all = (await navigator.mediaDevices.enumerateDevices())
      .filter(d => d.kind === 'videoinput');
    CAM.devs = all;
    const cur = first.getVideoTracks()[0],
      curId = cur.getSettings()
      .deviceId;
    CAM.idx = all.findIndex(d => d.deviceId === curId);
    if (/ultra|0[.,]5|wide-angle|gran angular/i.test(cur.label || '')) {
      const good = all.find(d => d.deviceId !== curId && /back|rear|trasera|environment/i.test(d
        .label) && !/ultra|0[.,]5|tele|zoom|gran angular/i.test(d.label));
      if (good) {
        const st = await navigator.mediaDevices.getUserMedia(camVideoConstraints(good.deviceId));
        first.getTracks()
          .forEach(t => t.stop());
        CAM.idx = all.indexOf(good);
        return st
      }
    }
  } catch (e) {}
  return first
}
async function camOpen(devId) {
  const gen = ++CAM.gen;
  let st;
  try {
    st = await navigator.mediaDevices.getUserMedia(camVideoConstraints(devId))
  } catch (e) {
    try {
      st = await navigator.mediaDevices.getUserMedia({
        video: devId ? {
          deviceId: {
            exact: devId
          }
        } : {
          facingMode: 'environment'
        },
        audio: false
      })
    } catch (e2) {
      throw e2
    }
  }
  if (!devId) st = await camPickBest(st);
  if (gen !== CAM.gen) {
    st.getTracks()
      .forEach(t => t.stop());
    return
  }
  camStream = st;
  const v = $('#scv');
  v.srcObject = st;
  await v.play();
  CAM.track = st.getVideoTracks()[0];
  await camTune();
  camControls();
  $('#scph')
    .classList.add('hide');
  $('#camb')
    .textContent = 'Apagar cámara';
  const h = $('#chint');
  h && h.classList.remove('hide');
  camLoop()
}
async function camTune() {
  /* enfoque, exposición y balance de blancos continuos */
  const t = CAM.track;
  if (!t || !t.getCapabilities) return;
  const c = t.getCapabilities(),
    adv = {};
  if (c.focusMode && c.focusMode.includes('continuous')) adv.focusMode = 'continuous';
  if (c.exposureMode && c.exposureMode.includes('continuous')) adv.exposureMode = 'continuous';
  if (c.whiteBalanceMode && c.whiteBalanceMode.includes('continuous')) adv.whiteBalanceMode =
    'continuous';
  if (Object.keys(adv)
    .length) {
    try {
      await t.applyConstraints({
        advanced: [adv]
      })
    } catch (e) {}
  }
}

function camControls() {
  const t = CAM.track,
    c = (t && t.getCapabilities) ? t.getCapabilities() : {},
    bar = $('#camctl');
  if (!bar) return;
  let any = false;
  const sw = $('#camsw');
  if (CAM.devs.length > 1) {
    sw.classList.remove('hide');
    any = true
  } else sw.classList.add('hide');
  const tb = $('#camtorch');
  if (c.torch) {
    tb.classList.remove('hide');
    tb.textContent = 'Linterna';
    any = true
  } else tb.classList.add('hide');
  const zw = $('#camzw'),
    z = $('#camzoom');
  if (c.zoom && c.zoom.max > c.zoom.min) {
    z.min = c.zoom.min;
    z.max = Math.min(c.zoom.max, 8);
    z.step = c.zoom.step || 0.1;
    z.value = (t.getSettings()
      .zoom) || c.zoom.min;
    zw.classList.remove('hide');
    any = true
  } else zw.classList.add('hide');
  bar.classList.toggle('hide', !any)
}
INP.camzoom = el => {
  const t = CAM.track;
  if (t) t.applyConstraints({
      advanced: [{
        zoom: parseFloat(el.value)
      }]
    })
    .catch(() => {})
};
document.addEventListener('input', e => {
  if (e.target && e.target.id === 'camzoom') INP.camzoom(e.target)
});
ACT.camtorch = async () => {
  const t = CAM.track;
  if (!t) return;
  CAM.torch = !CAM.torch;
  try {
    await t.applyConstraints({
      advanced: [{
        torch: CAM.torch
      }]
    });
    $('#camtorch')
      .textContent = CAM.torch ? 'Apagar linterna' : 'Linterna'
  } catch (e) {
    CAM.torch = false;
    toast('Este dispositivo no permite usar la linterna.', 'warn')
  }
};
ACT.camsw = async () => {
  if (CAM.devs.length < 2) return;
  const n = (CAM.idx + 1) % CAM.devs.length;
  stopCam();
  try {
    await camOpen(CAM.devs[n].deviceId);
    CAM.idx = n
  } catch (e) {
    toast('No pudimos cambiar de cámara.', 'error')
  }
};
/* toque para enfocar: reajusta el enfoque sobre el punto tocado */
document.addEventListener('click', async e => {
  const box = e.target.closest && e.target.closest('.cam');
  if (!box || !CAM.track) return;
  const r = box.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width,
    y = (e.clientY - r.top) / r.height,
    pt = $('#fpt');
  if (pt) {
    pt.style.left = (x * 100) + '%';
    pt.style.top = (y * 100) + '%';
    pt.classList.add('on');
    setTimeout(() => pt.classList.remove('on'), 700)
  }
  const t = CAM.track,
    c = t.getCapabilities ? t.getCapabilities() : {};
  try {
    if (c.focusMode && c.focusMode.includes('single-shot')) {
      await t.applyConstraints({
        advanced: [{
          focusMode: 'single-shot',
          pointsOfInterest: [{
            x,
            y
          }]
        }]
      });
      setTimeout(() => camTune(), 900)
    } else if (c.focusMode && c.focusMode.includes('continuous')) {
      await t.applyConstraints({
        advanced: [{
          focusMode: 'manual'
        }]
      });
      setTimeout(() => camTune(), 250)
    }
    if (c.pointsOfInterest !== undefined) {
      try {
        await t.applyConstraints({
          advanced: [{
            pointsOfInterest: [{
              x,
              y
            }]
          }]
        })
      } catch (_) {}
    }
  } catch (err) {}
});
/* zona de lectura = recuadro visible (en píxeles reales del video) */
function camROI(v) {
  const box = v.parentElement,
    cw = box.clientWidth,
    ch = box.clientHeight,
    vw = v.videoWidth,
    vh = v.videoHeight;
  if (!vw || !vh || !cw || !ch) return null;
  const sc = Math.max(cw / vw, ch / vh),
    ox = (cw - vw * sc) / 2,
    oy = (ch - vh * sc) / 2,
    f = $('.frame', box),
    fr = f.getBoundingClientRect(),
    br = box.getBoundingClientRect();
  const m = 0.06,
    fx = fr.left - br.left,
    fy = fr.top - br.top,
    pad = Math.max(fr.width, fr.height) * m;
  let x = (fx - pad - ox) / sc,
    y = (fy - pad - oy) / sc,
    w = (fr.width + 2 * pad) / sc,
    h = (fr.height + 2 * pad) / sc;
  x = Math.max(0, x);
  y = Math.max(0, y);
  w = Math.min(vw - x, w);
  h = Math.min(vh - y, h);
  return {
    x,
    y,
    w,
    h
  }
}
async function camLoadZX() {
  if (CAM.zx) return CAM.zx;
  if (window.ZXing) {
    CAM.zx = window.ZXing;
    return CAM.zx
  }
  await new Promise((ok, no) => {
    const sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';
    sc.onload = ok;
    sc.onerror = no;
    document.head.appendChild(sc)
  });
  CAM.zx = window.ZXing;
  return CAM.zx
}
async function camDetect(src) {
  /* devuelve {code,fmt} o null */
  if (CAM.det) {
    const r = await CAM.det.detect(src);
    if (r && r[0]) return {
      code: r[0].rawValue,
      fmt: r[0].format
    };
    return null
  }
  if (CAM.zx) {
    try {
      const Z = CAM.zx,
        h = new Map();
      h.set(Z.DecodeHintType.TRY_HARDER, true);
      const rd = new Z.MultiFormatReader();
      rd.setHints(h);
      const c = CAM.canvas,
        lum = new Z.HTMLCanvasElementLuminanceSource(c),
        bmp = new Z.BinaryBitmap(new Z.HybridBinarizer(lum));
      const r = rd.decode(bmp);
      return {
        code: r.getText(),
        fmt: (Z.BarcodeFormat[r.getBarcodeFormat()] || '')
          .toLowerCase()
      }
    } catch (e) {
      return null
    }
  }
  return null
}

function camAccept(code, fmt) {
  /* exige lecturas repetidas; los códigos conocidos o con dígito verificador válido pasan más rápido */
  const clean = String(code)
    .trim()
    .replace(/^STOCKIA:/i, '');
  if (!clean) return false;
  const known = db.products.some(x => x.code === clean || x.sku.toLowerCase() === clean
  .toLowerCase());
  const gt = /ean|upc/i.test(fmt || '');
  const valid = !gt || gtinOk(clean);
  if (clean === CAM.pend) CAM.pendN++;
  else {
    CAM.pend = clean;
    CAM.pendN = 1
  }
  const need = (known || (valid && /qr|data_matrix/i.test(fmt || ''))) ? 1 : (valid ? 2 : 3);
  if (CAM.pendN < need) return false;
  const now = Date.now();
  if (clean === CAM.lastCode && now - CAM.lastT < 2500) {
    CAM.lastT = now;
    return false
  }
  CAM.lastCode = clean;
  CAM.lastT = now;
  CAM.pend = '';
  CAM.pendN = 0;
  return clean
}

function camLoop() {
  const gen = CAM.gen,
    v = $('#scv');
  if (!v || !camStream) return;
  const step = async () => {
    if (gen !== CAM.gen || !camStream) return;
    if (!CAM.busy && v.readyState >= 2) {
      CAM.busy = true;
      try {
        const roi = camROI(v);
        if (roi && roi.w > 10) {
          const cv = CAM.canvas || (CAM.canvas = document.createElement('canvas'));
          const k = Math.min(1, 1280 / Math.max(roi.w, roi.h));
          cv.width = Math.round(roi.w * k);
          cv.height = Math.round(roi.h * k);
          const g = cv.getContext('2d', {
            willReadFrequently: true
          });
          g.imageSmoothingEnabled = false;
          g.drawImage(v, roi.x, roi.y, roi.w, roi.h, 0, 0, cv.width, cv.height);
          let res = await camDetect(cv);
          CAM.tick++;
          if (!res && CAM.det && CAM.tick % 4 === 0) res = await camDetect(
          v); /* cada 4 intentos prueba el cuadro completo */
          if (res) {
            const ok = camAccept(res.code, res.fmt);
            if (ok) {
              const box = v.parentElement;
              box.classList.add('ok');
              setTimeout(() => box.classList.remove('ok'), 450);
              if (navigator.vibrate) navigator.vibrate(40);
              onScan(ok)
            }
          }
        }
      } catch (e) {}
      CAM.busy = false
    }
    CAM.timer = setTimeout(step, CAM.det ? 90 : 160)
  };
  step()
}
ACT.cam = async () => {
  if (camStream) {
    stopCam(true);
    return
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    toast('Este navegador no permite usar la cámara. Usa HTTPS o un lector externo.', 'error');
    return
  }
  try {
    if ('BarcodeDetector' in window) {
      let f = BC_FORMATS;
      try {
        const sup = await BarcodeDetector.getSupportedFormats();
        f = BC_FORMATS.filter(x => sup.includes(x))
      } catch (e) {}
      CAM.det = new BarcodeDetector({
        formats: f.length ? f : ['ean_13', 'ean_8', 'upc_a', 'code_128', 'qr_code']
      })
    } else {
      CAM.det = null;
      try {
        await camLoadZX()
      } catch (e) {
        toast(
          'Tu navegador no lee códigos con la cámara y no se pudo cargar el ' +
            'lector de respaldo. Usa un lector externo o escribe el código.',
          'warn')
      }
    }
    await camOpen()
  } catch (e) {
    stopCam(true);
    toast(
      'No pudimos abrir la cámara. Revisa los permisos del navegador o usa el lector externo.',
      'error')
  }
};
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'f_c') {
    e.preventDefault();
    lookupProductImage(e.target.value);
    return
  }
  if (e.key === 'Enter' && e.target.id === 'scin') {
    const v = e.target.value.trim();
    e.target.value = '';
    if (v) onScan(v)
  }
});

function onScan(raw) {
  const code = String(raw)
    .trim()
    .replace(/^STOCKIA:/i, ''),
    s = ctx.scan;
  const p = db.products.find(x => x.code === code || x.sku.toLowerCase() === code.toLowerCase());
  if (!p) {
    beep(false);
    s.last = null;
    s.code = code;
    s.msg = '';
    renderScanRes();
    return
  }
  beep(true);
  s.last = p.id;
  s.code = '';
  s.undo = null;
  s.msg = '';
  if (s.mode === 'in' || s.mode === 'out') {
    const q = s.qty,
      sg = s.mode === 'in' ? q : -q;
    if (applyMove(p.id, sg, s.mode === 'in' ? 'Entrada' : 'Salida', 'Escáner')) {
      s.undo = {
        pid: p.id,
        qty: sg
      };
      s.msg =
        `<span class="${s.mode==='in'?
'up':
'wn'}">
<b>${s.mode==='in'?
'Entrada':
'Salida'} registrada:</b> ${s.mode==='in'?
'+':
'−'}
${q} · stock ahora ${p.stock}.</span>`;
      chrome()
    }
  } else if (s.mode === 'sell') {
    if (cartAdd(p.id, 1)) {
      s.msg =
        `<span class="up">
<b>Agregado a la venta.</b> ${cart.find(l=>l.pid===p.id).qty} × ${esc(p.name)}.</span>`
    } else s.msg = `<span class="dn">No se pudo agregar: revisa el stock de ${esc(p.name)}.</span>`;
    refreshCart()
  }
  renderScanRes()
}

function renderScanRes() {
  const el = $('#scres');
  if (!el) return;
  const s = ctx.scan,
    p = s.last ? prodOf(s.last) : null;
  if (!p) {
    const canCreateProduct = ['admin', 'gerente'].includes(user.role);
    el.innerHTML = s.code ? `<section class="card">
<h3>No encontramos este código</h3>
<p class="muted sm" style="margin:8px 0 14px">Código: <b>${esc(s.code)}</b>. Puedes registrar el producto y buscar su imagen por código de barras.</p>
${canCreateProduct ?
`<button class="btn" data-act="padd" data-code="${esc(s.code)}">${ic('plus', 18)} Agregar producto</button>`
:
`<p class="muted sm">Pide al administrador que registre este producto en el inventario.</p>`}
</section>` : s.msg ? `<div class="card">${s.msg}</div>` :
      `<div class="card empty">
<div class="e"></div>Esperando un código…<br>
<span class="xs">El producto aparecerá aquí con su stock, precio y ubicación.</span>
</div>`;
    return
  }
  el.innerHTML =
    `<div class="card">
<div class="row" style="align-items:flex-start;gap:14px">${photo(p,


'mini',


'width:64px;height:64px;font-size:34px')}<div style="flex:1">
<h3>${esc(p.name)}</h3>
<div class="muted xs">${p.code}</div>
<div style="margin-top:6px">${stChip(p)}</div>
</div>
</div>
 ${s.msg?
`<div class="sm" style="margin-top:12px;padding:10px;border-radius:10px;background:var(--panel2)">${s.msg}
${s.undo?
` <button class="b" style="color:var(--blue2)" data-act="scundo">Deshacer</button>`:
''}</div>`:
''}
 <div class="g g3" style="margin:12px 0;gap:8px">
<div class="kpi">
<span class="l">Stock</span>
<b style="font:700 22px Sora">${p.stock}</b>
</div>
<div class="kpi">
<span class="l">Precio</span>
<b style="font:700 22px Sora">${money(p.price)}</b>
</div>
<div class="kpi">
<span class="l">Cobertura</span>
<b style="font:700 22px Sora">${p.stock<=0?
'0':
p.m.cover>=60?
'60+':
p.m.cover.toFixed(1)} d</b>
</div>
</div>
 <div class="sm">${ic('pin',


16)} <b>${locTxt(p)}</b>
</div>
<p class="muted sm" style="margin:8px 0">${smartLine(p)}</p>
 <div class="row wrap">
<button class="btn sm ghost" data-act="loc" data-id="${p.id}">Ver en inventario</button>${s.mode==='consult'?
`<button class="btn sm" data-act="mv" data-id="${p.id}" data-t="in">Entrada</button>
<button class="btn sm ghost" data-act="mv" data-id="${p.id}" data-t="out">Salida</button>
<button class="btn sm ok" data-act="scadd" data-id="${p.id}">Agregar a venta</button>`:
''}</div>
</div>`
}
ACT.scundo = () => {
  const u = ctx.scan.undo;
  if (!u) return;
  if (applyMove(u.pid, -u.qty, 'Ajuste de inventario', 'Deshacer escaneo')) {
    ctx.scan.undo = null;
    ctx.scan.msg = '<span class="muted">Movimiento deshecho.</span>';
    renderScanRes();
    chrome()
  }
};
ACT.scadd = el => {
  ctx.scan.mode = 'sell';
  if (cartAdd(el.dataset.id, 1)) {
    toast('Agregado. Cambiamos a “Escanear y vender”.', 'ok');
    rerender()
  }
};
/* ============ NUEVA VENTA (POS) ============ */
ctx.pos = {
  q: '',
  cat: ''
};
PAGES.pos = () =>
  `<div class="ph">
<div>
<h1>Nueva venta</h1>
<p>Toca los productos para agregarlos. También puedes <button class="b" style="color:var(--blue2)"
data-act="nav" data-p="scanner">escanearlos</button>.</p>
</div>
</div>
 <div class="pos">
<section>
<input id="pq" data-in="pq" placeholder="Buscar producto o código…" value="${esc(ctx.pos.q)}">
<div class="row wrap" style="margin:10px 0">${[''].concat(db.cats.map(c=>c.name)).map(c=>`<button class="chip ${ctx.pos.cat===c?
's-ok':
''}" style="border:1px solid var(--line)" data-act="poscat" data-v="${esc(c)}">${c||

'Todos'}</button>`).join('')}</div>
<div class="g" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px" id="posl">${posList()}</div>
</section>
 <section class="card" style="position:sticky;top:76px">
<h3 style="margin-bottom:6px">Venta actual</h3>
<div id="cartbox">${cartHTML()}</div>
<div class="row" style="margin-top:12px">
<button class="btn ghost" data-act="cclear">Vaciar</button>
<span class="sp">
</span>
<button class="btn ok lg" data-needcart data-act="checkout" ${cart.length?
'':
'disabled'}>Cobrar</button>
</div>
</section>
</div>
 <div class="cartbar">
<span id="cartbar" style="flex:1">${cart.length?
cart.reduce((s,


l)=>s+
l.qty,


0)+
' art. · '+
money(cartTotal()):
'Carrito vacío'}</span>
<button data-act="checkout">Cobrar</button>
</div>`;

function posList() {
  const q = nrm(ctx.pos.q);
  return db.products.filter(p => (!q || nrm(p.name + p.code)
      .includes(q)) && (!ctx.pos.cat || p.cat === ctx.pos.cat))
    .sort((a, b) => b.m.units7 - a.m.units7)
    .map(p =>
      `<button class="posp" data-act="padd1" data-id="${p.id}" ${p.stock<=0?
'disabled':
''}>${photo(p)}<b class="sm" style="line-height:1.25">${esc(p.name)}</b>
<span class="row xs" style="width:100%">
<b>${money(p.price)}</b>
<span class="sp">
</span>
<span class="muted">${p.stock<=0?
'Agotado':
p.stock+
' disp.'}</span>
</span>
</button>`
      )
    .join('') || '<div class="empty" style="grid-column:1/-1">Sin resultados</div>'
}
INP.pq = el => {
  ctx.pos.q = el.value;
  $('#posl')
    .innerHTML = posList()
};
ACT.poscat = el => {
  ctx.pos.cat = el.dataset.v;
  rerender()
};
ACT.padd1 = el => {
  if (cartAdd(el.dataset.id, 1)) refreshCart()
};
/* ============ PREDICCIONES ============ */
function related(p) {
  const tk = db.tickets.filter(t => t.lines.some(l => l.pid === p.id));
  if (tk.length < 5) return [];
  const c = {};
  tk.forEach(t => t.lines.forEach(l => {
    if (l.pid !== p.id) c[l.pid] = (c[l.pid] || 0) + 1
  }));
  return Object.entries(c)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id, n]) => ({
      p: prodOf(id),
      pct: n / tk.length
    }))
}
PAGES.predict = () => {
  const L = [...db.products].sort((a, b) => a.m.cover - b.m.cover);
  const p = prodOf(ctx.arg) || L[0],
    m = p.m,
    DN = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const labs = [],
    vals = [];
  for (let d = 27; d >= 1; d--) {
    labs.push(dstr(addDays(day0(), -d)));
    vals.push(p.h[d] || 0)
  }
  const pl = [],
    pv = [];
  let st = p.stock;
  for (let d = 0; d <= 14; d++) {
    pl.push(d === 0 ? 'Hoy' : dstr(addDays(day0(), d)));
    pv.push(Math.round(Math.max(0, st)));
    st -= m.fc * DOWF[addDays(day0(), d)
      .getDay()] / 1.047
  }
  const best = m.dow.indexOf(Math.max(...m.dow)),
    rel = related(p),
    out = p.stock <= 0;
  return `<div class="ph">
<div>
<h1>Inventario predictivo</h1>
<p>Analizamos tu historial, los días de mayor venta, la temporada y la velocidad de rotación para
anticiparnos.</p>
</div>
</div>
 <label class="f" style="max-width:420px;margin-bottom:14px">
  Producto
  <select data-in="predsel">
    ${L.map(x => {
      const selected = x.id === p.id ? 'selected' : '';
      const stock = x.stock <= 0
        ? 'agotado'
        : `alcanza ${x.m.cover >= 60 ? '60+' : x.m.cover.toFixed(1)} d`;

      return `<option value="${x.id}" ${selected}>${esc(x.name)} — ${stock}</option>`;
    }).join('')}
  </select>
</label>
 <div class="g g2">
<section class="hero">
<div class="muted sm">¿Cuándo se agotará?</div>
<div class="big" style="margin:8px 0">${out?
'Ya está agotado':
m.cover>=60?
'Más de 60 días':
days1(m.cover)}</div>
<p style="opacity:.9">${esc(p.name)} · stock actual <b>${p.stock}</b> · venta promedio diaria <b>${m.fc.toFixed(1)}</b>.${out?
'':
m.cover<60?
` Se agotará aproximadamente el <b>${dstr(addDays(Date.now(),


m.cover))}</b>.`:
' No hay riesgo de quiebre cercano.'}</p>
</section>
 <section class="hero" style="background:linear-gradient(140deg,#0b4a3a,#0a2a2a)">
<div class="muted sm">¿Cuánto debo comprar?</div>
<div class="big" style="margin:8px 0">${m.buy?
m.buy+
' unidades':
'Nada por ahora'}</div>
<p style="opacity:.9">${m.buy?
`Cubre el tiempo de entrega (${m.lead} días) más ${db.settings.cover} días de venta. `+
`Inversión estimada <b>${money0(m.buy*p.cost)}</b>.`:
'Tu stock cubre la entrega y el colchón de seguridad configurado.'}</p>${m.buy?
`<button class="btn sm" style="margin-top:12px;background:#fff;color:#0a2a2a" data-act="ia" data-a="buyfor"
data-arg="${p.id}">Crear pedido</button>`:
''}</section>
</div>
 <div class="g g4" style="margin-top:14px">${kpi('Tendencia',


pctS(m.trend),


'vs. semana anterior',


'trend')}
${kpi('Mejor día de venta',


DN[best],


m.dow[best].toFixed(1)+
' unidades en promedio',


'chart')}
${kpi('Rotación mensual',


m.units30+
' u.',


p.stock?
'= '+
(m.units30/p.stock).toFixed(1)+
' veces tu stock actual':
'sin stock',


'box')}
${kpi('Temporada',


m.season>1.02?
'Sube '+
Math.round((m.season-
1)*100)+
'%':
m.season<.98?
'Baja '+
Math.round((1-
m.season)*100)+
'%':
'Estable',


'factor aplicado el próximo mes',


'sun')}</div>
 <div class="g g2" style="margin-top:14px">
<section class="card">
<h3 style="margin-bottom:6px">Ventas diarias · últimos 27 días</h3>${lineChart('pr1',


labs,


[{values:
vals,


color:
'var(--blue2)',


area:
true,


name:
'Unidades'}],


{h:
180})}</section>
 <section class="card">
<h3 style="margin-bottom:6px">Stock proyectado · próximos 14 días</h3>${lineChart('pr2',


pl,


[{values:
pv,


color:
m.status==='ok'?
'var(--ok)':
m.status==='over'?
'var(--over)':
'var(--bad)',


area:
true,


name:
'Stock'}],


{h:
180})}</section>
</div>
 <section class="card" style="margin-top:14px">
<h3 style="margin-bottom:8px">Productos relacionados</h3>${rel.length?
rel.map(r=>`<div class="row" style="padding:6px 0">${photo(r.p)}<span style="flex:1">
<b class="sm">${esc(r.p.name)}</b>
<br>
<span class="muted xs">Aparece en ${Math.round(r.pct*100)}% de las ventas donde se vende ${esc(p.name)}</span>
</span>
<button class="btn sm ghost" data-act="prod" data-id="${r.p.id}">Ver</button>
</div>`).join(''):
'<p class="muted sm">Aún hay pocas ventas para detectar relaciones.</p>'}
${rel[0]&&

rel[0].p.m.cover<m.cover?
`<p class="sm" style="margin-top:8px"> Si repones ${esc(p.name)}, `+
`revisa también <b>${esc(rel[0].p.name)}</b>: se vende junto y le queda
menos stock.</p>`:
''}</section>
 <h2 class="sec">Los que se agotan primero</h2>
<div class="card flat">${L.filter(x=>x.stock>0).slice(0,


6).map(x=>prow(x,


`<span class="chip ${ST[x.m.status][1]}">${days1(x.m.cover)}</span>`)).join('')}</div>`
};
INP.predsel = el => {
  ctx.arg = el.value;
  rerender()
};
/* ============ COMPRAS INTELIGENTES ============ */
ctx.buy = {
  sel: null,
  q: {}
};

function buyList() {
  return db.products.filter(p => p.m.buy > 0 && p.m.cover < p.m.lead + db.settings.cover)
    .sort((a, b) => a.m.cover - b.m.cover)
}
PAGES.purchases = () => {
  const L = buyList(),
    b = ctx.buy;
  if (!b.sel) {
    b.sel = {};
    L.forEach(p => {
      if (['crit', 'low', 'out'].includes(p.m.status)) b.sel[p.id] = 1
    })
  }
  if (ctx.arg && prodOf(ctx.arg)) {
    b.sel[ctx.arg] = 1;
    ctx.arg = null
  }
  const canBuy = ['admin', 'gerente'].includes(user.role),
    pend = db.pos.filter(o => o.status === 'Pendiente'),
    recent = db.pos.filter(o => o.status !== 'Pendiente')
    .sort((a, b) => b.t - a.t)
    .slice(0, 4);
  return `<div class="ph">
<div>
<h1>Lista inteligente de compras</h1>
<p>Productos que se acabarán antes de que llegue tu próxima mercadería, con la cantidad que conviene
pedir.</p>
</div>
</div>
 <section class="card flat">${L.map(p=>{const q=b.q[p.id]??p.m.buy;return`<div class="li" style="flex-wrap:wrap">
<input type="checkbox" data-ch="bsel" data-id="${p.id}" ${b.sel[p.id]?
'checked':
''} aria-label="Incluir ${esc(p.name)}" ${canBuy?
'':
'disabled'}>${photo(p)}<div style="flex:1;min-width:170px">
<b>${esc(p.name)}</b>
<div class="muted xs">Stock ${p.stock} · Consumo <b>${p.m.consumo}</b> (${p.m.fc.toFixed(1)}/día) · alcanza ${days1(p.m.cover)}</div>
<div class="muted xs">${esc(supOf(p.sup).name)} · llega en ${p.m.lead} días</div>
</div>
<div class="right">
<label class="muted xs">Comprar<br>
<input class="qin" type="number" min="0" step="${p.m.pack}" value="${q}" data-in="bq" data-id="${p.id}" ${canBuy?
'':
'disabled'}>
</label>
<div class="xs muted mono" id="bt_${p.id}">${money0(q*p.cost)}</div>
</div>
</div>`}).join('')||

'<div class="empty"><div class="e"></div>No necesitas comprar nada por ahora.</div>'}</section>
 ${canBuy&&

L.length?
`<div class="card row wrap" style="margin-top:12px;position:sticky;bottom:${window.innerWidth<900?
84:
12}px;border-color:var(--blue2)">
<div>
<b id="bsum">
</b>
<div class="muted xs">Se creará un pedido por proveedor.</div>
</div>
<span class="sp">
</span>
<button class="btn lg" data-act="genpo">GENERAR PEDIDO</button>
</div>`:
''}
 <h2 class="sec">Pedidos a proveedores</h2>
<div class="card flat">${pend.concat(recent).map(o=>`<div class="li">
<span style="flex:1">
<b>${o.id}</b> · ${esc(supOf(o.sup).name)}<br>
<span class="muted xs">${dstr(o.t)} · ${o.items.length} productos · ${money0(o.total)}</span>
</span>
<span class="chip ${o.status==='Pendiente'?
's-low':
's-ok'}">${o.status}</span>${o.status==='Pendiente'?
`<button class="btn sm ok" data-act="recv" data-id="${o.id}">Recibir</button>`:
''}<button class="btn sm ghost" data-act="podet" data-id="${o.id}">Detalle</button>
</div>`).join('')||

'<div class="empty">Aún no hay pedidos.</div>'}</section>`
};
AFTER.purchases = () => sumBuy();

function sumBuy() {
  const e = $('#bsum');
  if (!e) return;
  let n = 0,
    t = 0;
  buyList()
    .forEach(p => {
      if (ctx.buy.sel[p.id]) {
        const q = ctx.buy.q[p.id] ?? p.m.buy;
        if (q > 0) {
          n++;
          t += q * p.cost
        }
      }
    });
  e.textContent = `${n} productos seleccionados · ${money0(t)}`
}
INP.bsel = el => {
  ctx.buy.sel[el.dataset.id] = el.checked ? 1 : 0;
  sumBuy()
};
INP.bq = el => {
  const p = prodOf(el.dataset.id);
  ctx.buy.q[p.id] = Math.max(0, parseInt(el.value, 10) || 0);
  $('#bt_' + p.id)
    .textContent = money0(ctx.buy.q[p.id] * p.cost);
  sumBuy()
};
ACT.podet = el => {
  const o = db.pos.find(x => x.id === el.dataset.id);
  openModal(
    `${mhead('Pedido '+
o.id,


esc(supOf(o.sup).name)+
' · '+
o.status)}
${o.items.map(i=>`<div class="row sm" style="padding:6px 0;border-bottom:1px solid var(--line)">
<span style="flex:1">${esc(prodOf(i.pid).name)} × ${i.qty}</span>
<b class="mono">${money(i.qty*i.cost)}</b>
</div>`).join('')}<div class="row" style="padding-top:10px">
<span class="sp">
</span>
<b style="font:700 20px Sora">${money(o.total)}</b>
</div>`
    )
};
ACT.genpo = () => {
  const by = {};
  buyList()
    .forEach(p => {
      const q = ctx.buy.q[p.id] ?? p.m.buy;
      if (ctx.buy.sel[p.id] && q > 0)(by[p.sup] = by[p.sup] || [])
        .push({
          pid: p.id,
          qty: q,
          cost: p.cost
        })
    });
  const ks = Object.keys(by);
  if (!ks.length) {
    toast('Selecciona al menos un producto con cantidad mayor a 0.', 'warn');
    return
  }
  const tot = ks.reduce((s, k) => s + by[k].reduce((a, i) => a + i.qty * i.cost, 0), 0);
  confirmDlg(
    'Generar pedidos',
    `Se crearán <b>${ks.length}</b> órdenes de compra por <b>${money0(tot)}</b>:
      <ul style="margin:8px 0 0 18px">
        ${ks.map(k => `<li>${esc(supOf(k).name)} — ${by[k].length} productos</li>`).join('')}
      </ul>`,
    () => {
      ks.forEach(k => {
        const items = by[k];
        db.pos.push({
          id: 'OC-' + (db.seq.oc++),
          sup: k,
          t: Date.now(),
          status: 'Pendiente',
          items,
          total: items.reduce((a, i) => a + i.qty * i.cost, 0),
          eta: isoDay(addDays(day0(), supOf(k)
            .lead))
        })
      });
      ctx.buy = {
        sel: null,
        q: {}
      };
      save();
      toast(`${ks.length} orden(es) de compra creadas. Aparecen como pendientes.`, 'ok');
      rerender()
    }, 'Generar pedido')
};
/* ============ RADAR ============ */
const RISK = ['', 'Bajo', 'Medio', 'Alto'];
const riskChip = l => `<span class="risk r${l}">${l===3?
'':
l===2?
'':
''} ${RISK[l]}</span>`;
ctx.rd = {
  f: 0
};
PAGES.radar = () => {
  const R = radar(),
    by = {};
  R.forEach(r => {
    by[r.pid] = Math.max(by[r.pid] || 0, r.lvl)
  });
  const cnt = l => Object.values(by)
    .filter(v => v === l)
    .length,
    low = db.products.length - Object.keys(by)
    .length;
  const shown = R.filter(r => !ctx.rd.f || r.lvl === ctx.rd.f)
    .sort((a, b) => b.lvl - a.lvl);
  const flagged = Object.keys(by);
  const blips = flagged.map((id, i) => {
      const l = by[id],
        ang = (i / flagged.length) * Math.PI * 2 - 1.2,
        rad = l === 3 ? 60 : l === 2 ? 112 : 155,
        x = 200 + Math.cos(ang) * rad,
        y = 200 + Math.sin(ang) * rad,
        c = l === 3 ? '#ff5468' : l === 2 ? '#f2b23c' : '#1fc98a';
      return `<g class="blip" data-act="prod" data-id="${id}">
<circle cx="${x}" cy="${y}" r="13" fill="${c}" opacity=".22"/>
<circle cx="${x}" cy="${y}" r="5.5" fill="${c}">
<title>${esc(prodOf(id).name)}</title>
</circle>
</g>`
    })
    .join('');
  return `<div class="ph">
<div>
<h1>Radar de inventario</h1>
<p>Detecta solo los productos que necesitan tu atención: no se venden, se venden demasiado rápido,
pierden dinero o están por vencer.</p>
</div>
</div>
 <div class="g g2" style="align-items:center">
<section class="card">
<div class="radar">
<svg viewBox="0 0 400 400" role="img" aria-label="Radar de productos problemáticos">
<defs>
<linearGradient id="sw" gradientTransform="rotate(90)">
<stop offset="0" stop-color="var(--blue)" stop-opacity=".5"/>
<stop offset="1" stop-color="var(--blue)" stop-opacity="0"/>
</linearGradient>
</defs>
${[190, 140, 90, 40]
  .map(r => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="var(--line)"/>`)
  .join('')}
<path d="M200 10V390M10 200H390" stroke="var(--line)"/>
<g class="rsw">
<path d="M200 200 L200 10 A190 190 0 0 1 335 65 Z" fill="url(#sw)"/>
</g>${blips}<circle cx="200" cy="200" r="5" fill="var(--blue2)"/>
</svg>
</div>
 <div class="row wrap" style="justify-content:center;margin-top:8px">
<span class="risk r3"> Alto · centro</span>
<span class="risk r2"> Medio</span>
<span class="risk r1"> Bajo · borde</span>
</div>
</section>
 <section class="g g3" style="gap:10px">
<button class="kpi" data-act="rdf" data-v="3">
<span class="l"> Riesgo alto</span>
<span class="v">${cnt(3)}</span>
<span class="s">productos</span>
</button>
<button class="kpi" data-act="rdf" data-v="2">
<span class="l"> Riesgo medio</span>
<span class="v">${cnt(2)}</span>
<span class="s">productos</span>
</button>
<button class="kpi" data-act="rdf" data-v="0">
<span class="l"> Sin problemas</span>
<span class="v">${low}</span>
<span class="s">productos en orden</span>
</button>
</section>
</div>
 <h2 class="sec">Hallazgos ${ctx.rd.f?
`<button class="btn sm ghost" data-act="rdf" data-v="0">Ver todos</button>`:
''}</h2>
<div class="card flat">
${shown.map(r => {
  const p = prodOf(r.pid);

  return `
    <div class="li" style="flex-wrap:wrap">
      ${photo(p)}
      <div style="flex:1;min-width:200px">
        <b>${esc(p.name)}</b>
        <span class="muted sm">· ${r.kind}</span>
        <div class="sm muted">${r.txt}</div>
        <div class="sm"> ${r.adv}</div>
      </div>
      ${riskChip(r.lvl)}
      <button class="btn sm ghost" data-act="prod" data-id="${p.id}">Ver</button>
    </div>
  `;
}).join('') || '<div class="empty">Nada que mostrar en este nivel.</div>'}
</div>`
};
ACT.rdf = el => {
  ctx.rd.f = +el.dataset.v;
  rerender()
};
/* ============ VENCIMIENTOS ============ */
function expAdvice(p) {
  const m = p.m,
    o = [];
  if (m.dl < 0) return ['Retirar de venta y registrar merma'];
  if (m.unsold <= 0) return ['Priorizar venta: ubícalo al frente del estante'];
  if (m.dl <= 3) o.push('Descuento de 30–40%', 'Retirar si no se vende y registrar merma');
  else if (m.dl <= 7) o.push('Descuento de 20–25%', 'Combo o 2×1', 'Priorizar venta');
  else o.push('Promoción de 10–15%', 'Priorizar venta');
  if (m.dl > 5 && m.unsold > p.stock * .4) o.push('Devolución al proveedor');
  return o
}
ctx.ex = {
  w: 30
};
PAGES.expiry = () => {
  const w = ctx.ex.w,
    L = db.products.filter(p => p.exp && p.stock > 0 && p.m.dl <= w)
    .sort((a, b) => a.m.dl - b.m.dl),
    rk = L.filter(p => p.m.dl <= db.settings.expWin),
    rv = rk.reduce((s, p) => s + p.stock * p.cost, 0),
    ud = L.reduce((s, p) => s + Math.min(p.stock, p.m.unsold) * p.cost, 0);
  return `<div class="ph">
<div>
<h1>Control de vencimientos</h1>
<p>Cuánto dinero tienes en riesgo y qué hacer con cada producto antes de perderlo.</p>
</div>
<span class="sp">
</span>
<div class="seg">${[7,


15,


30,


120].map(d=>`<button class="${w===d?
'on':
''}" data-act="exw" data-v="${d}">${d===120?
'Todos':
d+
' días'}</button>`).join('')}</div>
</div>
 ${rv>0?
`<div class="hero" style="margin-bottom:14px;background:linear-gradient(140deg,#6b1627,#2a0c18)">
<div class="row wrap">
<span style="font-size:34px"></span>
<div style="flex:1;min-width:220px">
<h2 style="font-size:20px">Tienes ${money0(rv)} en productos que podrían vencer en menos de ${db.settings.expWin} días.</h2>
<p style="opacity:.85;margin-top:4px">De eso, aproximadamente <b>${money0(ud)}</b> no alcanzarías a venderlos
al ritmo actual.</p>
</div>
</div>
</div>`:
''}
 <div class="g g2">${L.map(p=>{const m=p.m,


adv=expAdvice(p),


c=m.dl<=7?
's-crit':
m.dl<=db.settings.expWin?
's-low':
's-ok';return`<article class="card">
<div class="row">${photo(p)}<div style="flex:1;min-width:0">
<b>${esc(p.name)}</b>
<div class="muted xs">${locTxt(p)}</div>
</div>
<span class="chip ${c}">${m.dl<0?
'Vencido':
m.dl+
' días'}</span>
</div>
 <div class="g g3" style="gap:8px;margin:12px 0">
<div class="kpi">
<span class="l">Vence</span>
<b>${dstr(p.exp+
'T00:00:00')}</b>
</div>
<div class="kpi">
<span class="l">Disponible</span>
<b>${p.stock} u.</b>
</div>
<div class="kpi">
<span class="l">Valor en riesgo</span>
<b class="${m.risk?
'wn':
''}">${money0(p.stock*p.cost)}</b>
</div>
</div>
 <div class="sm muted">Al ritmo actual se venderían ${Math.min(p.stock,


Math.floor(m.fc*Math.max(0,


m.dl)))} de ${p.stock}
${m.unsold>0?
` y sobrarían <b class="wn">${m.unsold}</b>`:
''}.</div>
 <div class="row wrap" style="margin-top:10px">${adv.map(a=>`<span class="chip">${a}</span>`).join('')}</div>
<div class="row" style="margin-top:12px">
<button class="btn sm soft" data-act="ia" data-a="sim" data-arg="${p.id}">Simular descuento</button>
<button class="btn sm ghost" data-act="loc" data-id="${p.id}">Ubicar</button>
</div>
</article>`}).join('')||

'<div class="card empty" style="grid-column:1/-1"><div class="e"></div>No hay productos por vencer en este plazo.</div>'}</div>`
};
ACT.exw = el => {
  ctx.ex.w = +el.dataset.v;
  rerender()
};
/* ============ GUARDIÁN / MOVIMIENTOS ============ */
ctx.gd = {
  pid: null,
  real: '',
  u: '',
  t: '',
  q: ''
};

function movTable(lim) {
  const g = ctx.gd,
    q = nrm(g.q);
  const L = db.mov.filter(x => (!g.u || x.user === g.u) && (!g.t || x.type === g.t) && (!q || nrm((
          prodOf(x.pid) || {})
        .name + x.note)
      .includes(q)))
    .slice(0, lim);
  const types = [...new Set(db.mov.map(m => m.type))];
  return `<div class="row wrap" style="margin-bottom:10px">
<input style="flex:1;min-width:160px" placeholder="Buscar producto o nota…" value="${esc(g.q)}" data-in="gq">
<select style="width:auto" data-in="gu">
<option value="">Todos los usuarios</option>${db.users.map(u=>`<option value="${u.id}" ${g.u===u.id?
'selected':
''}>${esc(u.name)}</option>`).join('')}</select>
<select style="width:auto" data-in="gt">
<option value="">Todos los tipos</option>${types.map(t=>`<option ${g.t===t?
'selected':
''}>${t}</option>`).join('')}</select>
</div>
 <div class="card flat tscroll">
<table class="tbl">
<thead>
<tr>
<th>Fecha</th>
<th>Hora</th>
<th>Usuario</th>
<th>Producto</th>
<th class="num">Cantidad</th>
<th>Tipo</th>
<th>Detalle</th>
</tr>
</thead>
<tbody>${L.map(x=>`<tr>
<td>${dstr(x.t)}</td>
<td>${tstr(x.t)}</td>
<td>${esc(userOf(x.user).name)}</td>
<td>${esc((prodOf(x.pid)||

{name:
'—'}).name)}</td>
<td class="num">
<b class="${x.qty>0?
'up':
'dn'}">${x.qty>0?
'+':
''}
${x.qty}</b>
</td>
<td>
<span class="chip">${x.type}</span>
</td>
<td class="muted">${esc(x.note)}</td>
</tr>`).join('')||

'<tr><td colspan="7" class="empty">Sin movimientos con estos filtros.</td></tr>'}</tbody>
</table>
</div>`
}
const gUp = () => {
  const e = $('#movt');
  if (e) e.innerHTML = movTable(80)
};
INP.gq = el => {
  ctx.gd.q = el.value;
  gUp()
};
INP.gu = el => {
  ctx.gd.u = el.value;
  gUp()
};
INP.gt = el => {
  ctx.gd.t = el.value;
  gUp()
};
PAGES.guardian = () => {
  const g = ctx.gd;
  if (ctx.arg) {
    g.pid = ctx.arg;
    ctx.arg = null
  }
  const p = g.pid ? prodOf(g.pid) : null;
  const real = g.real === '' ? null : parseInt(g.real, 10);
  const diff = p && real !== null && !isNaN(real) ? real - p.stock : null;
  return `<div class="ph">
<div>
<h1>Guardián de stock</h1>
<p>Compara lo que el sistema dice que existe contra lo que realmente cuentas en el estante. Cada
movimiento queda registrado.</p>
</div>
</div>
 <div class="g g2" style="align-items:start">
<section class="card">
<h3 style="margin-bottom:10px">Conteo físico</h3>
<div class="col">
<label class="f">Producto<select data-in="gpid">
<option value="">Elige un producto…</option>${db.products.map(x=>`<option value="${x.id}" ${g.pid===x.id?
'selected':
''}>${esc(x.name)}</option>`).join('')}</select>
</label>
 ${p?
`<div class="card" style="background:var(--panel2)">
<div class="muted sm">El sistema dice que deberían existir</div>
<div class="big" style="font-size:36px">${p.stock} <span class="muted" style="font-size:16px">unidades</span>
</div>
<div class="xs muted" style="margin-top:4px">${locTxt(p)}</div>
</div>
<label class="f">Inventario físico (lo que contaste)<input id="greal" type="number" min="0" value="${g.real}"
data-in="greal" placeholder="Ej. ${Math.max(0,


p.stock-
3)}">
</label>
<div id="gres">${gRes(p,


diff)}</div>`:
'<p class="muted sm">Elige un producto, cuenta lo que hay en el estante y compáralo.</p>'}</div>
</section>
 <section class="card">
<h3 style="margin-bottom:10px">Diferencias recientes</h3>${db.counts.slice().reverse().slice(0,


5).map(c=>`<div class="row sm" style="padding:8px 0;border-bottom:1px solid var(--line)">
<span style="flex:1">
<b>${esc(prodOf(c.pid).name)}</b>
<br>
<span class="muted xs">${dtstr(c.t)} · ${esc(userOf(c.user).name)} · debían ser ${c.expected}, había ${c.real}</span>
</span>
<b class="${c.diff<0?
'dn':
'up'}">${c.diff>0?
'+':
''}
${c.diff}</b>
</div>`).join('')||

'<div class="muted sm">Aún no hay conteos.</div>'}</section>
</div>
 <h2 class="sec">Historial de auditoría</h2>
<div id="movt">${movTable(80)}</div>`
};

function gRes(p, d) {
  if (d === null) return '';
  if (d === 0)
  return `<div class="chip s-ok" style="padding:8px 14px"> Coincide: no hay diferencias.</div>`;
  return `<div class="card" style="border-color:${d<0?
'var(--bad)':
'var(--warn)'}">
<b class="${d<0?
'dn':
'wn'}">${d<0?
' Posible pérdida detectada':
' Hay más stock del esperado'}</b>
<div style="font:700 26px Sora;margin:4px 0">${d>0?
'+':
''}
${d} unidades</div>
<div class="sm muted">Valor ${d<0?
'perdido':
'sobrante'}: ${money(Math.abs(d)*p.cost)}. Revisa ventas sin registrar, mermas o errores de ingreso.</div>
<button class="btn ${d<0?
'bad':
''}" style="margin-top:10px" data-act="gfix">Registrar diferencia y ajustar</button>
</div>`
}
INP.gpid = el => {
  ctx.gd.pid = el.value || null;
  ctx.gd.real = '';
  rerender()
};
INP.greal = el => {
  ctx.gd.real = el.value;
  const p = prodOf(ctx.gd.pid),
    r = parseInt(el.value, 10);
  $('#gres')
    .innerHTML = gRes(p, el.value === '' || isNaN(r) ? null : r - p.stock)
};
ACT.gfix = () => {
  const p = prodOf(ctx.gd.pid),
    r = parseInt(ctx.gd.real, 10),
    d = r - p.stock;
  confirmDlg('Ajustar inventario',
    `El stock de <b>${esc(p.name)}</b> pasará de ${p.stock} a ${r} (${d>0?
'+':
''}
${d}). Quedará registrado a nombre de ${esc(user.name)}.`,
    () => {
      const ex = p.stock;
      applyMove(p.id, d, 'Ajuste por conteo', 'Diferencia detectada en conteo');
      db.counts.push({
        t: Date.now(),
        user: user.id,
        pid: p.id,
        expected: ex,
        real: r,
        diff: d
      });
      p.lastDiff = d;
      ctx.gd.real = '';
      save();
      toast('Ajuste registrado en la auditoría.', 'ok');
      rerender()
    }, 'Ajustar', d < 0)
};
PAGES.movements = () =>
  `<div class="ph">
<div>
<h1>Entradas y salidas</h1>
<p>Registra mercadería que entra o sale. Todo queda en el historial con usuario, fecha y hora.</p>
</div>
<span class="sp">
</span>
<button class="btn ok" data-act="vin">${ic('in',


18)} Entrada</button>
<button class="btn ghost" data-act="vout">${ic('out',


18)} Salida</button>
</div>
<div id="movt">${movTable(80)}</div>`;
/* ============ ASISTENTE IA ============ */
ctx.chat = [];
const SUG = ['¿Qué productos debería comprar hoy?', '¿Cuál es mi producto más rentable?',
  '¿Qué productos están vendiéndose menos?', '¿Cuánto dinero tengo inmovilizado en inventario?',
  '¿Qué productos podrían agotarse esta semana?', '¿Qué productos debería promocionar?'
];
const li = a => '<ul>' + a.map(x => `<li>${x}</li>`)
  .join('') + '</ul>';

function askAI(q) {
  const n = nrm(q),
    P = db.products,
    T = totals();
  const named = P.find(p => {
    const w = nrm(p.name)
      .split(/[^a-z0-9]+/)
      .filter(x => x.length > 3);
    return w.length && n.includes(w[0])
  });
  if (/comprar|reponer|pedir|reposicion|pedido/.test(n)) {
    const products = buyList().slice(0, 6);
    const investment = products.reduce(
      (total, product) => total + product.m.buy * product.cost,
      0
    );
    const items = products.map(product =>
      `<b>${esc(product.name)}</b>: comprar ${product.m.buy} ` +
      `(stock ${product.stock}, alcanza ${days1(product.m.cover)})`
    );

    return products.length
      ? `Hoy te conviene reponer <b>${products.length} productos</b>
        (inversión ≈ ${money0(investment)}):
        ${li(items)}
        Puedes convertirlo en pedido desde <b>Compras inteligentes</b>.`
      : 'Hoy no necesitas comprar nada: tu stock cubre las entregas.';
  }
  if (/rentab|ganancia|margen|utilidad/.test(n) && !/hoy/.test(n)) {
    const products = [...P]
      .sort((a, b) => b.m.profit30 - a.m.profit30)
      .slice(0, 3);
    const items = products.slice(1).map(product =>
      `<b>${esc(product.name)}</b>: ${money0(product.m.profit30)}`
    );

    return `Tu producto más rentable es <b>${esc(products[0].name)}</b>:
      dejó ${money0(products[0].m.profit30)} en 30 días
      (margen ${Math.round(products[0].m.margin * 100)}%).
      Le siguen: ${li(items)}`;
  }
  if (/menos vend|vendiendo\w* menos|poco vend|baja rotacion|no se vende|lento|rotacion/.test(n)) {
    const products = P.filter(p => p.stock > 0)
      .sort((a, b) => a.m.units30 - b.m.units30)
      .slice(0, 5);
    const items = products.map(product =>
      `<b>${esc(product.name)}</b>: ${product.m.units30} unidades, ` +
      `stock para ${Math.round(product.m.cover)} días`
    );

    return `Los que menos se venden (30 días): ${li(items)}
      Evita recomprarlos y revisa promociones.`;
  }
  if (/inmoviliz|dinero|capital|invertid|valor/.test(n)) {
    return `Tienes <b>${money0(T.inv)}</b> invertidos en inventario (a costo).
      De eso, <b>${money0(T.idle)}</b> están en productos con más de 30 días de stock:
      dinero que podrías liberar vendiendo con promoción.`;
  }
  if (/agot|acab|falta|quiebre|semana/.test(n) && !/vence/.test(n)) {
    const products = P.filter(p => p.stock > 0 && p.m.cover <= 7)
      .sort((a, b) => a.m.cover - b.m.cover);
    const outOfStock = P.filter(p => p.stock <= 0);
    const items = products.map(product =>
      `<b>${esc(product.name)}</b>: ${days1(product.m.cover)} ` +
      `(stock ${product.stock})`
    );
    const demandText = products.length
      ? `Podrían agotarse esta semana: ${li(items)}`
      : 'Ningún producto se agotaría esta semana.';
    const outOfStockText = outOfStock.length
      ? `Ya están agotados: ${outOfStock.map(p => esc(p.name)).join(', ')}.`
      : '';

    return demandText + outOfStockText;
  }
  if (/promocion|promocionar|descuento|oferta|liquidar/.test(n)) {
    const products = P.filter(p => p.m.cover > 30 || (
      p.m.dl !== null &&
      p.m.unsold > 0 &&
      p.m.dl <= db.settings.expWin
    ))
      .sort((a, b) => b.m.cost$ - a.m.cost$)
      .slice(0, 5);
    const items = products.map(product => {
      if (product.m.dl !== null && product.m.unsold > 0 &&
          product.m.dl <= db.settings.expWin) {
        return `<b>${esc(product.name)}</b>: vence en ${product.m.dl} días ` +
          `y sobrarían ${product.m.unsold}`;
      }

      return `<b>${esc(product.name)}</b>: ${Math.round(product.m.cover)} días ` +
        `de stock (${money0(product.m.cost$)} inmovilizados)`;
    });

    return products.length
      ? `Te conviene promocionar: ${li(items)}
        Prueba el descuento en <b>¿Qué pasaría si…?</b>`
      : 'No hay productos que necesiten promoción ahora.';
  }
  if (/venc|caduc/.test(n)) {
    const items = T.exp
      .sort((a, b) => a.m.dl - b.m.dl)
      .map(product =>
        `<b>${esc(product.name)}</b>: ${product.m.dl} días, ${product.stock} u.`
      );

    return T.exp.length
      ? `Tienes <b>${money0(T.expV)}</b> en ${T.exp.length} productos que vencen
        en menos de ${db.settings.expWin} días: ${li(items)}`
      : 'No tienes productos próximos a vencer.';
  }
  if (/perdida|diferencia|faltante|robo|merma/.test(n)) {
    const products = P.filter(p => p.lastDiff < 0);
    const items = products.map(product =>
      `<b>${esc(product.name)}</b>: ${product.lastDiff} u. ` +
      `(${money0(-product.lastDiff * product.cost)})`
    );

    return products.length
      ? `El Guardián detectó diferencias en: ${li(items)}`
      : 'No hay diferencias de stock registradas.';
  }
  if (/hoy|vendi|ventas/.test(n) && !named) {
    return `Hoy llevas <b>${money0(T.sales)}</b> en ${T.nTk} ventas,
      con una ganancia estimada de <b>${money0(T.profit)}</b>.
      Compras de hoy: ${money0(T.buys)}.`;
  }
  if (named) {
    const p = named,
      m = p.m;
    return `<b>${esc(p.name)}</b>: ${smartLine(p)}<br>
      Ubicación: ${locTxt(p)}. Margen ${Math.round(m.margin * 100)}%
      (${money(m.unitProfit)} por unidad). Estado: ${ST[m.status][0]}.`;
  }
  if (/resumen|como voy|como va|estado|negocio/.test(n)) {
    const recommendation = insights()[0].t.replace(/<[^>]+>/g, '');

    return `Resumen: inventario ${money0(T.inv)}; ${T.out} agotados,
      ${T.crit} críticos y ${T.low} con stock bajo; ${money0(T.expV)} por vencer;
      ventas de hoy ${money0(T.sales)}. Mi recomendación principal:
      ${recommendation}`;
  }
  return `Puedo responder con tus datos reales. Prueba preguntarme por
    <b>qué comprar</b>, <b>rentabilidad</b>, <b>baja rotación</b>,
    <b>dinero inmovilizado</b>, <b>productos por agotarse</b>,
    <b>promociones</b>, <b>vencimientos</b> o por un producto,
    por ejemplo “¿cómo va el arroz?”.`;
}
PAGES.ai = () =>
  `<div class="ph">
<div>
<h1>AIGO</h1>
<p>Tu asistente de inventario. Responde con los datos reales de tu tienda.</p>
</div>
</div>
 <section class="card">
<div class="chat" id="chat">${ctx.chat.length?
ctx.chat.map(m=>`<div class="msg ${m.r}">${m.r==='u'?
esc(m.t):
m.t}</div>`).join(''):
`<div class="msg a">Hola, soy <b>AIGO</b>  Conozco tu inventario, tus ventas y tus precios. ¿Qué
quieres saber?</div>`}</div>
 <div class="row wrap" style="margin:12px 0">
${SUG.map(s => `
  <button
    class="chip"
    style="border:1px solid var(--line);cursor:pointer;padding:6px 12px"
    data-act="aiq"
    data-q="${esc(s)}"
  >${s}</button>
`).join('')}
</div>
 <div class="row">
<input id="aiin" placeholder="Pregúntame lo que quieras sobre tu inventario…" autocomplete="off">
<button class="btn" data-act="aisend">Enviar</button>
</div>
</section>
 <p class="muted xs" style="margin-top:10px">Motor local conectado a tus datos. La arquitectura está
lista para enchufar un modelo de lenguaje en el servicio de IA.</p>`;
AFTER.ai = () => {
  const c = $('#chat');
  c.scrollTop = c.scrollHeight
};

function aiAsk(q) {
  q = q.trim();
  if (!q) return;
  ctx.chat.push({
    r: 'u',
    t: q
  });
  const c = $('#chat');
  c.insertAdjacentHTML('beforeend',
    `<div class="msg u">${esc(q)}</div>
<div class="msg a" id="aityp">…</div>`);
  c.scrollTop = c.scrollHeight;
  setTimeout(() => {
    const a = askAI(q);
    ctx.chat.push({
      r: 'a',
      t: a
    });
    const e = $('#aityp');
    if (e) {
      e.id = '';
      e.innerHTML = a
    }
    c.scrollTop = c.scrollHeight
  }, 450)
}
ACT.aiq = el => aiAsk(el.dataset.q);
ACT.aisend = () => {
  const i = $('#aiin');
  const v = i.value;
  i.value = '';
  aiAsk(v)
};
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'aiin') {
    const v = e.target.value;
    e.target.value = '';
    aiAsk(v)
  }
});
/* ============ SIMULADOR ============ */
ctx.sm = {
  pid: null,
  dp: 0,
  disc: 0,
  buy: 0,
  gr: 0
};

function simulate(p, o) {
  const m = p.m,
    H = 30,
    p0 = p.price,
    p1 = p0 * (1 + o.dp / 100) * (1 - o.disc / 100),
    d0 = m.fc,
    d1 = d0 * (1 + o.gr / 100) * Math.max(0, 1 + (-1.3) * (p1 / p0 - 1)),
    s1 = p.stock + o.buy;
  const sold0 = Math.min(p.stock, d0 * H),
    sold1 = Math.min(s1, d1 * H),
    out0 = p.stock / d0,
    out1 = d1 > 0 ? s1 / d1 : 999;
  let risk = 1,
    why = 'Escenario equilibrado.';
  if (out1 < m.lead + 1) {
    risk = 3;
    why = 'Se agotaría antes de que llegue tu próxima reposición.'
  } else if (p1 < p.cost) {
    risk = 3;
    why = 'Venderías por debajo de tu costo.'
  } else if (out1 > 75) {
    risk = 2;
    why = 'Quedaría mucho stock inmovilizado.'
  } else if ((p1 - p.cost) / p1 < .08) {
    risk = 2;
    why = 'El margen quedaría muy bajo.'
  }
  return {
    p0,
    p1,
    d0,
    d1,
    sold0,
    sold1,
    profit0: sold0 * (p0 - p.cost),
    profit1: sold1 * (p1 - p.cost),
    stock0: p.stock,
    stock1: s1,
    out0,
    out1,
    inv: o.buy * p.cost,
    m0: (p0 - p.cost) / p0,
    m1: (p1 - p.cost) / p1,
    end1: Math.max(0, s1 - sold1),
    risk,
    why
  }
}
PAGES.sim = () => {
  const s = ctx.sm;
  if (ctx.arg) {
    s.pid = ctx.arg;
    if (prodOf(ctx.arg)
      .m.dl !== null && prodOf(ctx.arg)
      .m.dl <= db.settings.expWin) s.disc = 20;
    else if (prodOf(ctx.arg)
      .m.cover > 30) s.disc = 15;
    ctx.arg = null
  }
  const p = prodOf(s.pid) || [...db.products].sort((a, b) => a.m.cover - b.m.cover)
    .find(x => x.stock > 0);
  s.pid = p.id;
  const r = simulate(p, s),
    dl = (a, b, f) => {
      const d = b - a;
      return `<span class="${d>0?
'up':
d<0?
'dn':
'muted'}">${d>0?
'+':
''}
${f(d)}</span>`
    };
  const verdict = r.profit1 > r.profit0 * 1.05 ?
    `Con este escenario ganarías ~${money0(r.profit1-
r.profit0)} más en 30 días.` : r.profit1 < r
    .profit0 * .95 ?
    `Con este escenario ganarías ~${money0(r.profit0-
r.profit1)} menos en 30 días.` :
    'La ganancia a 30 días casi no cambia.';
  const sl = (k, l, mn, mx, st, fmt) =>
    `<label class="f">
<span class="row">
<span>${l}</span>
<span class="sp">
</span>
<b style="color:var(--tx)" id="sv_${k}">${fmt(s[k])}</b>
</span>
<input type="range" min="${mn}" max="${mx}" step="${st}" value="${s[k]}" data-in="simv" data-k="${k}">
</label>`;
  return `<div class="ph">
<div>
<h1>¿Qué pasaría si…?</h1>
<p>Prueba una decisión antes de tomarla: precio, descuento, compra o cambio en las ventas.</p>
</div>
</div>
 <div class="g g2" style="align-items:start">
<section class="card col" style="gap:16px">
<label class="f">Producto<select data-in="simp">${db.products.map(x=>`<option value="${x.id}" ${x.id===p.id?
'selected':
''}>${esc(x.name)}</option>`).join('')}</select>
</label>
 ${sl('dp',


'Cambio de precio',


-
30,


40,


1,


v=>(v>0?
'+':
'')+
v+
'%')}
${sl('disc',


'Descuento',


0,


50,


1,


v=>v+
'%')}
${sl('buy',


'Comprar unidades',


0,


400,


p.m.pack,


v=>v+
' u.')}
${sl('gr',


'Cambio en las ventas',


-
40,


80,


1,


v=>(v>0?
'+':
'')+
v+
'%')}<button class="btn ghost" data-act="simrst">Reiniciar escenario</button>
</section>
 <section class="card" id="simout">${simOut(p,


r,


dl,


verdict)}</section>
</div>`
};

function simOut(p, r, dl, verdict) {
  dl = dl || ((a, b, f) => {
    const d = b - a;
    return `<span class="${d>0?
'up':
d<0?
'dn':
'muted'}">${d>0?
'+':
''}
${f(d)}</span>`
  });
  verdict = verdict || '';
  const row = (l, a, b, d) =>
    `<tr>
<td>${l}</td>
<td class="num">${a}</td>
<td class="num">
<b>${b}</b>
</td>
<td class="num">${d}</td>
</tr>`;
  return `<h3 style="margin-bottom:4px">${esc(p.name)}</h3>
<div class="muted sm" style="margin-bottom:10px">Estimación a 30 días con elasticidad de precio moderada.</div>
<div class="tscroll">
<table class="tbl">
<thead>
<tr>
<th>
</th>
<th class="num">Hoy</th>
<th class="num">Escenario</th>
<th class="num">Cambio</th>
</tr>
</thead>
<tbody>
 ${row('Precio de venta',


money(r.p0),


money(r.p1),


dl(r.p0,


r.p1,


v=>money(v)))}
${row('Margen',


Math.round(r.m0*100)+
'%',


Math.round(r.m1*100)+
'%',


dl(r.m0*100,


r.m1*100,


v=>Math.round(v)+
' pts'))}
${row('Ventas por día',


r.d0.toFixed(1),


r.d1.toFixed(1),


dl(r.d0,


r.d1,


v=>v.toFixed(1)))}
${row('Ganancia a 30 días',


money0(r.profit0),


money0(r.profit1),


dl(r.profit0,


r.profit1,


v=>money0(v)))}
${row('Stock disponible',


r.stock0,


r.stock1,


dl(r.stock0,


r.stock1,


v=>Math.round(v)))}
${row('Tiempo de agotamiento',


days1(r.out0),


r.out1>=100?
'+100 días':
days1(r.out1),


dl(r.out0,


Math.min(r.out1,


120),


v=>Math.round(v)+
' d'))}
${row('Inversión nueva',


'—',


money0(r.inv),


'')}</tbody>
</table>
</div>
 <div class="row wrap" style="margin-top:14px">
<span class="risk r${r.risk}">${r.risk===3?
'':
r.risk===2?
'':
''} Riesgo ${RISK[r.risk].toLowerCase()}</span>
<span class="sm muted">${r.why}</span>
</div>
<p style="margin-top:10px;font-weight:600" id="simv">${verdict}</p>`
}
INP.simp = el => {
  ctx.sm.pid = el.value;
  ctx.sm.dp = ctx.sm.disc = ctx.sm.buy = ctx.sm.gr = 0;
  rerender()
};
INP.simv = el => {
  const s = ctx.sm,
    k = el.dataset.k;
  s[k] = +el.value;
  const f = {
    dp: v => (v > 0 ? '+' : '') + v + '%',
    disc: v => v + '%',
    buy: v => v + ' u.',
    gr: v => (v > 0 ? '+' : '') + v + '%'
  } [k];
  $('#sv_' + k)
    .textContent = f(s[k]);
  const p = prodOf(s.pid),
    r = simulate(p, s);
  const verdict = r.profit1 > r.profit0 * 1.05 ?
    `Con este escenario ganarías ~${money0(r.profit1-
r.profit0)} más en 30 días.` : r.profit1 < r
    .profit0 * .95 ?
    `Con este escenario ganarías ~${money0(r.profit0-
r.profit1)} menos en 30 días.` :
    'La ganancia a 30 días casi no cambia.';
  $('#simout')
    .innerHTML = simOut(p, r, null, verdict)
};
ACT.simrst = () => {
  Object.assign(ctx.sm, {
    dp: 0,
    disc: 0,
    buy: 0,
    gr: 0
  });
  rerender()
};
/* ============ RENTABILIDAD ============ */
ctx.pf = {
  d: 30
};
PAGES.profit = () => {
  const D = ctx.pf.d,
    P = db.products,
    pr = p => sumA(p.h, 1, D) * (p.price - p.cost),
    rv = P.reduce((s, p) => s + sumA(p.h, 1, D) * p.price, 0),
    ct = P.reduce((s, p) => s + sumA(p.h, 1, D) * p.cost, 0),
    ut = rv - ct;
  const labs = [],
    ser = [];
  for (let d = D; d >= 1; d--) {
    labs.push(dstr(addDays(day0(), -d)));
    ser.push(Math.round(P.reduce((s, p) => s + (p.h[d] || 0) * (p.price - p.cost), 0)))
  }
  const cat = {};
  P.forEach(p => {
    cat[p.cat] = (cat[p.cat] || 0) + pr(p)
  });
  const cl = Object.entries(cat)
    .sort((a, b) => b[1] - a[1]);
  const sp = [...P].sort((a, b) => pr(b) - pr(a));
  const mm = P.filter(p => sumA(p.h, 1, D) > 0);
  return `<div class="ph">
<div>
<h1>Panel de rentabilidad</h1>
<p>Dónde ganas dinero y dónde no.</p>
</div>
<span class="sp">
</span>
<div class="seg">${[7,


30,


60].map(d=>`<button class="${D===d?
'on':
''}" data-act="pfd" data-v="${d}">${d} días</button>`).join('')}</div>
</div>
 <div class="g g4">${kpi('Ventas',


money0(rv),


'últimos '+
D+
' días',


'cart')}
${kpi('Costos',


money0(ct),


'costo de lo vendido',


'tag')}
${kpi('Utilidad',


money0(ut),


'ganancia bruta',


'chart')}
${kpi('Margen promedio',


Math.round(ut/Math.max(1,


rv)*100)+
'%',


'sobre ventas',


'trend')}</div>
 <section class="card" style="margin-top:14px">
<h3 style="margin-bottom:6px">Ganancia diaria</h3>${lineChart('pf1',


labs,


[{values:
ser,


color:
'var(--ok)',


area:
true,


name:
'Ganancia'}],


{fmt:
v=>money0(v),


label:
'Ganancia diaria'})}</section>
 <div class="g g2" style="margin-top:14px">
<section class="card">
<h3 style="margin-bottom:8px">Ganancia por categoría</h3>${hbars(cl.map(([n,


v])=>({label:
catEmoji(n)+
' '+
esc(n),


v:
Math.max(v,


0),


text:
money0(v)})))}</section>
 <section class="card">
<h3 style="margin-bottom:8px">Productos más rentables</h3>${hbars(sp.slice(0,


6).map(p=>({label:
esc(p.name),


v:
pr(p),


text:
money0(pr(p)),


act:
'prod',


id:
p.id})))}</section>
 <section class="card">
<h3 style="margin-bottom:8px">Menos rentables</h3>${hbars(sp.filter(p=>sumA(p.h,


1,


D)>0).slice(-
6).reverse().map(p=>({label:
esc(p.name),


v:
Math.max(pr(p),


0),


text:
money0(pr(p)),


act:
'prod',


id:
p.id,


color:
'linear-gradient(90deg,#f2b23c,#ff8a4c)'})))}</section>
 <section class="card">
<h3 style="margin-bottom:8px">Mejor y peor margen</h3>${hbars([...mm].sort((a,


b)=>b.m.margin-
a.m.margin).slice(0,


3).concat([...mm].sort((a,


b)=>a.m.margin-
b.m.margin).slice(0,


3)).map(p=>({label:
esc(p.name),


v:
p.m.margin*100,


text:
Math.round(p.m.margin*100)+
'%',


act:
'prod',


id:
p.id,


color:
p.m.margin<.12?
'linear-gradient(90deg,#ff5468,#ff8a4c)':
''})),


60)}</section>
</div>`
};
ACT.pfd = el => {
  ctx.pf.d = +el.dataset.v;
  rerender()
};
/* ============ ALERTAS ============ */
ctx.al = {
  tab: 'p'
};
PAGES.alerts = () => {
  const A = alerts(),
    pa = A.filter(a => !db.attended.includes(a.key)),
    at = A.filter(a => db.attended.includes(a.key)),
    L = ctx.al.tab === 'p' ? pa : at,
    PR = ['', 'Alta', 'Media', 'Baja'];
  return `<div class="ph">
<div>
<h1>Alertas inteligentes</h1>
<p>Se generan solas a partir de tus ventas, stock, vencimientos y conteos. Márcalas como atendidas
cuando las resuelvas.</p>
</div>
<span class="sp">
</span>
<div class="seg">
<button class="${ctx.al.tab==='p'?
'on':
''}" data-act="alt" data-v="p">Pendientes (${pa.length})</button>
<button class="${ctx.al.tab==='a'?
'on':
''}" data-act="alt" data-v="a">Atendidas (${at.length})</button>
</div>
</div>
 <div class="card flat">${L.map(a=>{const p=prodOf(a.pid);return`<div class="li" style="flex-wrap:wrap;align-items:flex-start">
${ic(alertIcon(a.type), 24)}
<div style="flex:1;min-width:210px">
<div class="row wrap" style="gap:8px">
<b>${a.title}</b>
<span class="chip ${a.pri===1?
's-crit':
a.pri===2?
's-low':
''}">${PR[a.pri]}</span>
</div>
<div class="sm muted">${esc(a.text)}</div>
</div>
<div class="row wrap">${a.act==='buy'&&

user.role!=='vendedor'?
`<button class="btn sm" data-act="aa" data-a="buy" data-id="${a.pid}">Crear pedido</button>`:
''}
${a.act==='exp'?
`<button class="btn sm" data-act="aa" data-a="exp" data-id="${a.pid}">Ver vencimientos</button>`:
''}
${a.act==='pred'&&

user.role!=='vendedor'?
`<button class="btn sm ghost" data-act="aa" data-a="pred" data-id="${a.pid}">Predicción</button>`:
''}
${a.act==='sim'&&

['admin',


'gerente'].includes(user.role)?
`<button class="btn sm ghost" data-act="aa" data-a="sim" data-id="${a.pid}">Simular</button>`:
''}
${a.act==='guard'&&

user.role!=='vendedor'?
`<button class="btn sm" data-act="aa" data-a="guard" data-id="${a.pid}">Ir al Guardián</button>`:
''}<button class="btn sm ghost" data-act="prod" data-id="${p.id}">Producto</button>${ctx.al.tab==='p'?
`<button class="btn sm ok" data-act="attend" data-k="${a.key}">${ic('check',


15)} Atendida</button>`:
`<button class="btn sm ghost" data-act="reopen" data-k="${a.key}">Reabrir</button>`}</div>
</div>`}).join('')||

`<div class="empty">
<div class="e"></div>${ctx.al.tab==='p'?
'No tienes alertas pendientes. Buen trabajo.':
'Aún no marcaste alertas como atendidas.'}</div>`}</div>`
};
ACT.alt = el => {
  ctx.al.tab = el.dataset.v;
  rerender()
};
ACT.attend = el => {
  db.attended.push(el.dataset.k);
  save();
  toast('Alerta marcada como atendida.', 'ok');
  rerender()
};
ACT.reopen = el => {
  db.attended = db.attended.filter(k => k !== el.dataset.k);
  save();
  rerender()
};
/* ============ CATÁLOGOS ============ */
ctx.ct = {
  tab: 'cats'
};
PAGES.catalog = () => {
  const t = ctx.ct.tab,
    tabs = [
      ['cats', 'Categorías'],
      ['sups', 'Proveedores'],
      ['custs', 'Clientes']
    ];
  let body = '';
  if (t === 'cats') body =
    `<div class="g g3">${db.cats.map(c=>{const n=db.products.filter(p=>p.cat===c.name);return`<div class="card">
<div class="row">
${ic('tag', 26)}
<div>
<b>${esc(c.name)}</b>
<div class="muted xs">${n.length} productos · ${money0(n.reduce((s,


p)=>s+
p.m.cost$,


0))}</div>
</div>
</div>
</div>`}).join('')}</div>`;
  if (t === 'sups') body =
    `<div class="g g2">${db.suppliers.map(s=>`<div class="card">
<b>${esc(s.name)}</b>
<div class="muted sm">${esc(s.cat)}</div>
<div class="row sm" style="margin-top:8px">
<span> ${esc(s.contact)}</span>
<span> ${esc(s.phone)}</span>
</div>
<div class="row xs muted" style="margin-top:6px">
<span>Entrega en ${s.lead} días</span>
<span>· ${db.products.filter(p=>p.sup===s.id).length} productos</span>
</div>
</div>`).join('')}</div>`;
  if (t === 'custs') body =
    `<div class="card flat">${db.customers.map(c=>{const n=db.tickets.filter(x=>x.cust===c.id);return`<div class="li">
<span class="av">${esc(c.name[0])}</span>
<span style="flex:1">
<b>${esc(c.name)}</b>
<br>
<span class="muted xs">${esc(c.type)} · ${esc(c.phone)}</span>
</span>
<span class="muted sm">${n.length} compras · ${money0(n.reduce((s,


x)=>s+
x.total,


0))}</span>
</div>`}).join('')}</div>`;
  return `<div class="ph">
<div>
<h1>Catálogos</h1>
<p>Productos, categorías, proveedores y clientes en un solo lugar.</p>
</div>
<span class="sp">
</span>
<button class="btn" data-act="cadd">${ic('plus',


18)} ${t==='cats'?
'Nueva categoría':
t==='sups'?
'Nuevo proveedor':
'Nuevo cliente'}</button>
</div>
 <div class="tabs">${tabs.map(x=>`<button class="${t===x[0]?
'on':
''}" data-act="ctab" data-v="${x[0]}">${x[1]}</button>`).join('')}<button data-act="nav" data-p="inventory">Productos →</button>
</div>${body}`
};
ACT.ctab = el => {
  ctx.ct.tab = el.dataset.v;
  rerender()
};
ACT.cadd = () => {
  const t = ctx.ct.tab;
  const f = t === 'cats' ?
    `<label class="f">Nombre<input id="n1" autofocus>
</label>
` :
    t === 'sups' ?
    `<label class="f">Razón social<input id="n1" autofocus>
</label>
<label class="f">Contacto<input id="n2">
</label>
<label class="f">Teléfono<input id="n3">
</label>
<label class="f">Días de entrega<input id="n4" type="number" min="1" value="3">
</label>
<label class="f">Qué vende<input id="n5">
</label>` :
    `<label class="f">Nombre<input id="n1" autofocus>
</label>
<label class="f">Teléfono<input id="n2">
</label>
<label class="f">Tipo<select id="n3">
<option>Frecuente</option>
<option>Mayorista</option>
<option>Empresa</option>
</select>
</label>`;
  openModal(
    `${mhead(t==='cats'?
'Nueva categoría':
t==='sups'?
'Nuevo proveedor':
'Nuevo cliente')}<div class="col">${f}</div>
<div class="row" style="justify-content:flex-end;margin-top:16px">
<button class="btn ghost" data-act="mclose">Cancelar</button>
<button class="btn" data-act="csave">Guardar</button>
</div>`
    )
};
ACT.csave = () => {
  const t = ctx.ct.tab,
    v = i => ($('#n' + i) || {
      value: ''
    })
    .value.trim();
  if (!v(1)) {
    toast('Escribe un nombre.', 'error');
    return
  }
  if (t === 'cats') {
    if (db.cats.some(c => nrm(c.name) === nrm(v(1)))) {
      toast('Esa categoría ya existe.', 'error');
      return
    }
    db.cats.push({
      name: v(1)
    })
  } else if (t === 'sups') db.suppliers.push({
    id: 'S' + (db.suppliers.length + 1),
    name: v(1),
    contact: v(2) || '—',
    phone: v(3) || '—',
    lead: Math.max(1, parseInt(v(4), 10) || 3),
    cat: v(5) || 'General'
  });
  else db.customers.push({
    id: 'C' + (db.customers.length + 10),
    name: v(1),
    phone: v(2) || '—',
    type: v(3)
  });
  save();
  closeModal();
  toast('Guardado correctamente.', 'ok');
  rerender()
};
/* ============ VENTAS ============ */
PAGES.sales = () => {
  const T = totals(),
    L = db.tickets.slice(-60)
    .reverse();
  return `<div class="ph">
<div>
<h1>Ventas</h1>
<p>Historial reciente de tickets.</p>
</div>
<span class="sp">
</span>
<button class="btn" data-act="nav" data-p="pos">${ic('plus',


18)} Nueva venta</button>
</div>
 <div class="g g4">${kpi('Ventas de hoy',


money0(T.sales),


T.nTk+
' tickets',


'cart')}
${kpi('Ticket promedio',


money0(T.sales/Math.max(1,


T.nTk)),


'por venta',


'tag')}
${kpi('Ganancia de hoy',


money0(T.profit),


'estimada',


'chart')}
${kpi('Medio más usado',


(()=>{const c={};db.tickets.forEach(t=>c[t.pay]=(c[t.pay]||

0)+
1);return Object.entries(c).sort((a,


b)=>b[1]-
a[1])[0][0]})(),


'últimos 5 días',


'users')}</div>
 <div class="card flat tscroll" style="margin-top:14px">
<table class="tbl">
<thead>
<tr>
<th>Ticket</th>
<th>Fecha</th>
<th>Cliente</th>
<th>Vendedor</th>
<th>Pago</th>
<th class="num">Artículos</th>
<th class="num">Total</th>
</tr>
</thead>
<tbody>${L.map(t=>`<tr style="cursor:pointer" data-act="tk" data-id="${t.id}">
<td>
<b>${t.id}</b>
</td>
<td>${dtstr(t.t)}</td>
<td>${esc((db.customers.find(c=>c.id===t.cust)||

{}).name)}</td>
<td>${esc(userOf(t.user).name)}</td>
<td>${t.pay}</td>
<td class="num">${t.lines.reduce((s,


l)=>s+
l.qty,


0)}</td>
<td class="num">
<b>${money(t.total)}</b>
</td>
</tr>`).join('')}</tbody>
</table>
</div>`
};
/* ============ REPORTES ============ */
const REP = {
  inv: ['Inventario valorizado', () => [
    ['Producto', 'Categoría', 'Stock', 'Costo', 'Precio', 'Valor a costo', 'Estado'], ...db
    .products.map(p => [p.name, p.cat, p.stock, p.cost, p.price, +(p.stock * p.cost)
      .toFixed(2), ST[p.m.status][0]
    ])
  ]],
  sal: ['Ventas (últimos tickets)', () => [
    ['Ticket', 'Fecha', 'Cliente', 'Pago', 'Total'], ...db.tickets.slice(-100)
    .reverse()
    .map(t => [t.id, dtstr(t.t), (db.customers.find(c => c.id === t.cust) || {})
      .name, t.pay, +t.total.toFixed(2)
    ])
  ]],
  pur: ['Compras a proveedores', () => [
    ['Orden', 'Fecha', 'Proveedor', 'Estado', 'Total'], ...db.pos.slice()
    .reverse()
    .map(o => [o.id, dstr(o.t), supOf(o.sup)
      .name, o.status, +o.total.toFixed(2)
    ])
  ]],
  exp: ['Vencimientos', () => [
    ['Producto', 'Vence', 'Días', 'Stock', 'Valor en riesgo'], ...db.products.filter(p => p
      .exp)
    .sort((a, b) => a.m.dl - b.m.dl)
    .map(p => [p.name, p.exp, p.m.dl, p.stock, +(p.stock * p.cost)
      .toFixed(2)
    ])
  ]],
  aud: ['Auditoría de movimientos', () => [
    ['Fecha', 'Hora', 'Usuario', 'Producto', 'Cantidad', 'Tipo', 'Detalle'], ...db.mov.slice(
      0, 200)
    .map(x => [dstr(x.t), tstr(x.t), userOf(x.user)
      .name, (prodOf(x.pid) || {})
      .name, x.qty, x.type, x.note
    ])
  ]],
  rent: ['Rentabilidad por producto (30 días)', () => [
    ['Producto', 'Unidades', 'Ventas', 'Ganancia', 'Margen'], ...[...db.products].sort((a,
      b) => b.m.profit30 - a.m.profit30)
    .map(p => [p.name, p.m.units30, +p.m.rev30.toFixed(2), +p.m.profit30.toFixed(2), Math
      .round(p.m.margin * 100) + '%'
    ])
  ]]
};
ctx.rp = {
  k: 'inv'
};
PAGES.reports = () => {
  const [t, fn] = REP[ctx.rp.k], rows = fn();
  return `<div class="ph">
<div>
<h1>Reportes</h1>
<p>Elige un reporte, revísalo en pantalla y cópialo a Excel o imprímelo.</p>
</div>
</div>
 <div class="row wrap" style="margin-bottom:14px">${Object.entries(REP).map(([k,


v])=>`<button class="chip ${ctx.rp.k===k?
's-ok':
''}" style="border:1px solid var(--line);padding:7px 14px;cursor:pointer" data-act="rpk"
data-v="${k}">${v[0]}</button>`).join('')}</div>
 <div class="row wrap noprint" style="margin-bottom:10px">
<h3 style="flex:1">${t}</h3>
<button class="btn ghost sm" data-act="rpcopy">Copiar para Excel</button>
<button class="btn ghost sm" data-act="rpprint">Imprimir</button>
</div>
 <div class="card flat tscroll">
<table class="tbl">
<thead>
<tr>${rows[0].map(h=>`<th>${h}</th>`).join('')}</tr>
</thead>
<tbody>${rows.slice(1,


201).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
</table>
</div>`
};
ACT.rpk = el => {
  ctx.rp.k = el.dataset.v;
  rerender()
};
ACT.rpcopy = async () => {
  const rows = REP[ctx.rp.k][1](),
    tsv = rows.map(r => r.join('\t'))
    .join('\n');
  try {
    await navigator.clipboard.writeText(tsv);
    toast('Reporte copiado. Pégalo en Excel o Google Sheets.', 'ok')
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = tsv;
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy')
    } catch (x) {}
    ta.remove();
    toast(ok ? 'Reporte copiado. Pégalo en Excel o Google Sheets.' :
      'Tu navegador bloqueó el copiado. Selecciona la tabla y cópiala manualmente.', ok ?
      'ok' : 'warn')
  }
};
ACT.rpprint = () => {
  try {
    window.print()
  } catch (e) {
    toast('No se pudo abrir la impresión desde aquí.', 'warn')
  }
};
/* ============ CONFIGURACIÓN ============ */
PAGES.settings = () => {
  const s = db.settings;
  return `<div class="ph">
<div>
<h1>Configuración</h1>
<p>Ajusta cómo piensa AIGO en tu negocio.</p>
</div>
</div>
 <div class="g g2" style="align-items:start">
<section class="card col" style="gap:14px">
<h3>Tienda y apariencia</h3>
<label class="f">Nombre de la tienda<input data-in="sstore" value="${esc(s.store)}">
</label>
 <div>
<div class="muted sm b" style="margin-bottom:6px">Tema</div>
<div class="seg">${[['dark',


'Oscuro'],


['light',


'Claro'],


['auto',


'Automático']].map(t=>`<button class="${s.theme===t[0]?
'on':
''}" data-act="stheme" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>
</div>
</section>
 <section class="card col" style="gap:14px">
<h3>Reglas de inteligencia</h3>
<label class="f">Días de venta que quieres cubrir al reponer<input type="number" min="1" max="60"
value="${s.cover}" data-in="scover">
</label>
<label class="f">Avisar vencimientos con (días)<input type="number" min="3" max="90" value="${s.expWin}" data-in="sexp">
</label>
<label class="f">Margen mínimo aceptable (%)<input type="number" min="1" max="60" value="${Math.round(s.lowMargin*100)}" data-in="smar">
</label>
</section>
</div>
 <section class="card" style="margin-top:14px">
<h3 style="margin-bottom:8px">Usuarios y roles</h3>
${db.users.map(u => `
  <div class="row" style="padding:8px 0;border-bottom:1px solid var(--line)">
    <span class="av">${esc(u.name[0])}</span>
    <span style="flex:1">
      <b>${esc(u.name)}</b><br>
      <span class="muted xs">${u.email}</span>
    </span>
    <span class="chip">${ROLES[u.role]}</span>
  </div>
`).join('')}
</section>
 <section class="card" style="margin-top:14px">
<h3 style="margin-bottom:6px">Servicios para una versión multiusuario</h3>
<p class="muted sm">Esta instalación guarda sus datos en este equipo. Para compartirlos
entre dispositivos, se necesita una API, una base de datos y autenticación en un servidor:</p>
<div class="tscroll">
<table class="tbl" style="margin-top:8px">
<tbody>${[['POST /api/auth/login',


'JWT + rol'],


['GET /api/products · POST · PUT',


'Productos'],


['GET /api/dashboard/insights',


'Centro de inteligencia'],


['GET /api/predictions/:productId',


'Cuándo se agota y cuánto comprar'],


['POST /api/sales · /api/purchases',


'Ventas y compras'],


['POST /api/movements · GET /api/audit',


'Movimientos y auditoría'],


['POST /api/ai/ask',


'Servicio de IA (conectable a un LLM)']].map(r=>`<tr>
<td class="mono">
<code>${r[0]}</code>
</td>
<td class="muted">${r[1]}</td>
</tr>`).join('')}</tbody>
</table>
</div>
</section>
 <div class="row wrap" style="margin-top:14px">
<button class="btn ghost" data-act="tutorial0">Ver tutorial</button>
<button class="btn bad" data-act="reset">Restablecer datos de demostración</button>
</div>`
};
INP.sstore = el => {
  db.settings.store = el.value;
  save()
};
INP.scover = el => {
  db.settings.cover = clamp(parseInt(el.value, 10) || 7, 1, 60);
  refresh();
  save()
};
INP.sexp = el => {
  db.settings.expWin = clamp(parseInt(el.value, 10) || 15, 3, 90);
  refresh();
  save()
};
INP.smar = el => {
  db.settings.lowMargin = clamp((parseInt(el.value, 10) || 12) / 100, .01, .6);
  save()
};
ACT.stheme = el => {
  db.settings.theme = el.dataset.v;
  applyTheme();
  save();
  rerender()
};
ACT.reset = () => confirmDlg('Restablecer demo',
  'Se borrarán los cambios que hiciste y volverán los datos de ejemplo.', () => {
    try {
      localStorage.removeItem(LS)
    } catch (e) {}
    db = seed();
    ctx = makeCtx();
    refresh();
    cart = [];
    applyTheme();
    toast('Datos de demostración restablecidos.', 'ok');
    rerender()
  }, 'Restablecer', true);
/* ============ ARRANQUE ============ */
(function boot() {
  db = loadDB();
  rollDays();
  refresh();
  applyTheme();
  matchMedia('(prefers-color-scheme: dark)')
    .addEventListener && matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', () => {
      if (db.settings.theme === 'auto') {
        applyTheme();
        user && rerender()
      }
    });
  let uid = null;
  try {
    uid = localStorage.getItem(LSS) || sessionStorage.getItem(LSS)
  } catch (e) {}
  const u = db.users.find(x => x.id === uid);
  if (u) {
    user = u;
    shell()
  } else loginView()
})();
