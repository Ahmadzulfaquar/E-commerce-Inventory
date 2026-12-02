/* E-Commerce Inventory Dashboard — app.js
 * Loads stock data from the API when it is available, otherwise falls back to
 * the built-in sample. Derived values (available qty, reorder point, EOQ, ABC
 * class) are computed here so the backend only needs to store raw figures.
 */
(function () {
  'use strict';

  const CONFIG = {
    apiUrl: '/api/inventory',  // expected: { products: [...], orders: [...], ledger: [...] }
    orderingCost: 150,         // S: cost per purchase order (₹)
    holdingRate: 0.25          // annual holding cost as a share of unit cost
  };

  const SAMPLE = {
    products: [
      { sku: 'ELC-1001', name: 'Wireless Earbuds Pro',   category: 'Electronics',    variant: 'Black',        unitCost: 1450, price: 2499, onHand: 48,  reserved: 10, annualDemand: 620,  leadTime: 7,  safety: 12, reorderLevel: 30,  supplier: 'SoundCore Traders' },
      { sku: 'ELC-1002', name: 'Smart Watch Series 2',   category: 'Electronics',    variant: 'Silver 44mm',  unitCost: 3200, price: 5999, onHand: 9,   reserved: 6,  annualDemand: 260,  leadTime: 12, safety: 6,  reorderLevel: 10,  supplier: 'TechNova Distributors' },
      { sku: 'ELC-1003', name: 'Bluetooth Speaker',      category: 'Electronics',    variant: 'Blue',         unitCost: 900,  price: 1799, onHand: 0,   reserved: 0,  annualDemand: 410,  leadTime: 9,  safety: 10, reorderLevel: 20,  supplier: 'SoundCore Traders' },
      { sku: 'APP-2001', name: 'Cotton Crew T-Shirt',    category: 'Apparel',        variant: 'M / White',    unitCost: 180,  price: 499,  onHand: 220, reserved: 24, annualDemand: 1900, leadTime: 5,  safety: 60, reorderLevel: 150, supplier: 'Loom & Thread Co.' },
      { sku: 'APP-2002', name: 'Slim Fit Denim Jeans',   category: 'Apparel',        variant: '32 / Indigo',  unitCost: 620,  price: 1299, onHand: 34,  reserved: 5,  annualDemand: 540,  leadTime: 10, safety: 20, reorderLevel: 40,  supplier: 'Denim Works Ltd.' },
      { sku: 'APP-2003', name: 'Hooded Sweatshirt',      category: 'Apparel',        variant: 'L / Grey',     unitCost: 520,  price: 1099, onHand: 90,  reserved: 12, annualDemand: 380,  leadTime: 8,  safety: 15, reorderLevel: 35,  supplier: 'Loom & Thread Co.' },
      { sku: 'HK-3001',  name: 'Stainless Steel Kettle', category: 'Home & Kitchen', variant: '1.5 L',        unitCost: 550,  price: 999,  onHand: 62,  reserved: 4,  annualDemand: 300,  leadTime: 6,  safety: 10, reorderLevel: 25,  supplier: 'Hearth Supplies' },
      { sku: 'HK-3002',  name: 'Non-stick Fry Pan',      category: 'Home & Kitchen', variant: '26 cm',        unitCost: 410,  price: 849,  onHand: 15,  reserved: 8,  annualDemand: 220,  leadTime: 7,  safety: 8,  reorderLevel: 20,  supplier: 'Hearth Supplies' },
      { sku: 'HK-3003',  name: 'Vacuum Flask',           category: 'Home & Kitchen', variant: '750 ml',       unitCost: 260,  price: 599,  onHand: 140, reserved: 9,  annualDemand: 260,  leadTime: 4,  safety: 12, reorderLevel: 40,  supplier: 'Pinnacle Home Goods' },
      { sku: 'STA-4001', name: 'Gel Pen Set',            category: 'Stationery',     variant: '12 pcs',       unitCost: 90,   price: 249,  onHand: 310, reserved: 20, annualDemand: 1500, leadTime: 3,  safety: 80, reorderLevel: 200, supplier: 'PaperLine Wholesale' },
      { sku: 'STA-4002', name: 'A5 Hardcover Notebook',  category: 'Stationery',     variant: 'Ruled',        unitCost: 75,   price: 199,  onHand: 180, reserved: 15, annualDemand: 1100, leadTime: 4,  safety: 50, reorderLevel: 120, supplier: 'PaperLine Wholesale' },
      { sku: 'STA-4003', name: 'Desk Organiser',         category: 'Stationery',     variant: 'Bamboo',       unitCost: 340,  price: 699,  onHand: 22,  reserved: 3,  annualDemand: 130,  leadTime: 11, safety: 6,  reorderLevel: 12,  supplier: 'Pinnacle Home Goods' },
      { sku: 'BTY-5001', name: 'Vitamin C Face Serum',   category: 'Beauty',         variant: '30 ml',        unitCost: 230,  price: 649,  onHand: 76,  reserved: 18, annualDemand: 700,  leadTime: 6,  safety: 25, reorderLevel: 60,  supplier: 'GlowLab Imports' },
      { sku: 'BTY-5002', name: 'Hydrating Face Cream',   category: 'Beauty',         variant: '50 g',         unitCost: 190,  price: 499,  onHand: 58,  reserved: 2,  annualDemand: 620,  leadTime: 6,  safety: 22, reorderLevel: 55,  supplier: 'GlowLab Imports' },
      { sku: 'BTY-5003', name: 'Herbal Shampoo',         category: 'Beauty',         variant: '340 ml',       unitCost: 150,  price: 349,  onHand: 44,  reserved: 11, annualDemand: 460,  leadTime: 9,  safety: 18, reorderLevel: 45,  supplier: 'Botanica Naturals' }
    ],
    orders: [
      { id: 'ORD-9098', customer: 'Ayesha Khan',   total: 1099, status: 'Cancelled',  date: '2026-12-02' },
      { id: 'ORD-9101', customer: 'Rahul Verma',   total: 2499, status: 'Dispatched', date: '2026-12-01' },
      { id: 'ORD-9104', customer: 'Neha Gupta',    total: 1799, status: 'Dispatched', date: '2026-12-01' },
      { id: 'ORD-9107', customer: 'Imran Siddiqui', total: 5999, status: 'Reserved',  date: '2026-12-02' },
      { id: 'ORD-9110', customer: 'Priya Nair',    total: 849,  status: 'Reserved',   date: '2026-12-02' },
      { id: 'ORD-9112', customer: 'Arjun Mehta',   total: 1298, status: 'Placed',     date: '2026-12-02' },
      { id: 'ORD-9113', customer: 'Sana Ali',      total: 648,  status: 'Placed',     date: '2026-12-02' },
      { id: 'ORD-9115', customer: 'Karan Singh',   total: 499,  status: 'Placed',     date: '2026-12-02' },
      { id: 'ORD-9089', customer: 'Meera Joshi',   total: 349,  status: 'Returned',   date: '2026-11-29' },
      { id: 'ORD-9092', customer: 'Dev Patel',     total: 999,  status: 'Dispatched', date: '2026-11-30' },
      { id: 'ORD-9095', customer: 'Farah Khan',    total: 1450, status: 'Dispatched', date: '2026-11-30' },
      { id: 'ORD-9102', customer: 'Vikram Rao',    total: 748,  status: 'Cancelled',  date: '2026-12-01' }
    ],
    ledger: [
      { at: '2026-12-02T08:30:00+05:30', sku: 'ELC-1003', type: 'Dispatch',   units: 22, reason: 'Dispatch ORD-9104',          user: 'warehouse.1' },
      { at: '2026-12-02T08:52:00+05:30', sku: 'ELC-1002', type: 'Reserve',    units: 4,  reason: 'Order ORD-9107 placed',      user: 'system' },
      { at: '2026-12-02T09:15:00+05:30', sku: 'APP-2002', type: 'Stock-in',   units: 40, reason: 'PO-447 received',            user: 'inv.manager' },
      { at: '2026-12-02T09:40:00+05:30', sku: 'BTY-5001', type: 'Return',     units: 2,  reason: 'RT-212 restocked',           user: 'warehouse.2' },
      { at: '2026-12-02T10:05:00+05:30', sku: 'HK-3002',  type: 'Reserve',    units: 3,  reason: 'Order ORD-9110 placed',      user: 'system' },
      { at: '2026-12-02T10:30:00+05:30', sku: 'ELC-1003', type: 'Adjustment', units: 3,  reason: 'Cycle-count variance',       user: 'inv.manager' },
      { at: '2026-12-02T10:48:00+05:30', sku: 'STA-4002', type: 'Release',    units: 5,  reason: 'ORD-9098 cancelled',         user: 'system' },
      { at: '2026-12-02T11:10:00+05:30', sku: 'HK-3001',  type: 'Dispatch',   units: 8,  reason: 'Dispatch ORD-9101',          user: 'warehouse.1' },
      { at: '2026-12-02T11:20:00+05:30', sku: 'BTY-5003', type: 'Stock-in',   units: 25, reason: 'PO-448 received',            user: 'inv.manager' },
      { at: '2026-12-01T16:45:00+05:30', sku: 'ELC-1001', type: 'Reserve',    units: 6,  reason: 'Order ORD-9112 placed',      user: 'system' }
    ]
  };

  const STATUS_RANK  = { out: 0, low: 1, ok: 2 };
  const STATUS_LABEL = { out: 'Out of stock', low: 'Low stock', ok: 'In stock' };
  const ORDER_STEPS  = ['Placed', 'Reserved', 'Dispatched', 'Returned', 'Cancelled'];

  const state = {
    items: [],
    orders: [],
    ledger: [],
    filter: { q: '', category: 'all', status: 'all' },
    sort: { key: 'status', dir: 'asc' }
  };

  /* ---------- helpers ---------- */
  const $ = (sel) => document.querySelector(sel);

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const fmtInt   = (n) => Math.round(Number(n) || 0).toLocaleString('en-IN');
  const fmtMoney = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');
  const slug     = (s) => String(s).toLowerCase().replace(/[^a-z]+/g, '-');

  const fmtDate = (iso) => new Date(iso).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
  });

  function statusBadge(status) {
    return `<span class="badge badge-${status}">${STATUS_LABEL[status]}</span>`;
  }

  /* ---------- data ---------- */
  async function loadData() {
    try {
      const res = await fetch(CONFIG.apiUrl, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (!Array.isArray(json.products)) throw new Error('Unexpected response shape');
      return { data: json, source: 'Live data' };
    } catch (err) {
      console.info('Live data unavailable, showing sample data:', err.message);
      return { data: SAMPLE, source: 'Sample data' };
    }
  }

  // Derived fields for one variant
  function enrich(p) {
    const onHand      = Number(p.onHand) || 0;
    const reserved    = Number(p.reserved) || 0;
    const available   = Math.max(onHand - reserved, 0);
    const dailyDemand = (Number(p.annualDemand) || 0) / 365;
    const holdingCost = p.unitCost * CONFIG.holdingRate;
    const eoq         = Math.round(Math.sqrt((2 * p.annualDemand * CONFIG.orderingCost) / holdingCost));
    const reorderPoint = Math.ceil(dailyDemand * p.leadTime + p.safety);
    const status      = available <= 0 ? 'out' : available <= p.reorderLevel ? 'low' : 'ok';
    const suggested   = status === 'ok' ? 0 : Math.max(eoq, reorderPoint - available);

    return {
      ...p,
      onHand,
      reserved,
      available,
      value: onHand * p.unitCost,
      annualValue: p.annualDemand * p.unitCost,
      eoq,
      reorderPoint,
      status,
      suggested,
      abc: 'C'
    };
  }

  // ABC classes by annual sales value: A = first 80%, B = next 15%, C = last 5%
  function assignABC(items) {
    const total = items.reduce((s, i) => s + i.annualValue, 0) || 1;
    const sorted = [...items].sort((a, b) => b.annualValue - a.annualValue);
    let before = 0;
    sorted.forEach((i) => {
      const share = before / total;
      i.abc = share < 0.8 ? 'A' : share < 0.95 ? 'B' : 'C';
      before += i.annualValue;
    });
  }

  /* ---------- renderers ---------- */
  function renderKPIs(all) {
    const sum = (k) => all.reduce((s, i) => s + i[k], 0);
    const inStock = all.filter((i) => i.status === 'ok').length;
    const out     = all.filter((i) => i.status === 'out').length;
    const attention = all.length - inStock;

    const cards = [
      ['Active SKUs',      fmtInt(all.length),         `${inStock} in stock`],
      ['Units on hand',    fmtInt(sum('onHand')),      'Physical stock in warehouse'],
      ['Units reserved',   fmtInt(sum('reserved')),    'Held for open orders'],
      ['Units available',  fmtInt(sum('available')),   'On hand minus reserved'],
      ['Stock value',      fmtMoney(sum('value')),     'Valued at unit cost'],
      ['Needs attention',  fmtInt(attention),          `${out} out of stock`, attention ? 'warn' : '']
    ];

    $('#kpis').innerHTML = cards.map(([label, value, hint, tone = '']) => `
      <div class="kpi ${tone}">
        <span class="kpi-label">${label}</span>
        <span class="kpi-value">${value}</span>
        <span class="kpi-hint">${hint}</span>
      </div>`).join('');
  }

  function renderAlerts(all) {
    const list = all
      .filter((i) => i.status !== 'ok')
      .sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status] || a.available - b.available);

    $('#alertCount').textContent = list.length;

    $('#alerts').innerHTML = list.length
      ? list.map((i) => `
        <li class="alert">
          <div>
            <strong>${esc(i.name)}</strong>
            <div class="muted small">${esc(i.sku)} · ${esc(i.supplier)} · ${i.leadTime}-day lead time</div>
          </div>
          <div class="alert-side">
            ${statusBadge(i.status)}
            <div class="small">${fmtInt(i.available)} left · reorder at ${fmtInt(i.reorderLevel)}</div>
            <div class="small strong">Suggest order ${fmtInt(i.suggested)}</div>
          </div>
        </li>`).join('')
      : '<li class="empty">No stock alerts. Everything is above its reorder level.</li>';
  }

  function renderCategoryChart(all) {
    const byCat = {};
    all.forEach((i) => { byCat[i.category] = (byCat[i.category] || 0) + i.value; });
    const rows = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
    const max = Math.max(...rows.map((r) => r[1]), 1);

    const labelW = 120, barW = 230, rowH = 38;
    const W = labelW + barW + 110;
    const H = rows.length * rowH + 4;

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Stock value by category">`;
    rows.forEach(([name, value], idx) => {
      const y = idx * rowH + 4;
      const w = (value / max) * barW;
      svg += `
        <text x="0" y="${y + 17}" class="svg-label">${esc(name)}</text>
        <rect x="${labelW}" y="${y + 6}" width="${barW}" height="16" rx="8" class="svg-track"/>
        <rect x="${labelW}" y="${y + 6}" width="${Math.max(w, 2)}" height="16" rx="8" class="svg-bar" style="fill:var(--chart-${idx % 5})"/>
        <text x="${labelW + barW + 10}" y="${y + 19}" class="svg-value">${fmtMoney(value)}</text>`;
    });
    svg += '</svg>';
    $('#catChart').innerHTML = svg;
  }

  function renderABC(all) {
    const classes = { A: { count: 0, value: 0 }, B: { count: 0, value: 0 }, C: { count: 0, value: 0 } };
    all.forEach((i) => { classes[i.abc].count++; classes[i.abc].value += i.annualValue; });

    const total = Object.values(classes).reduce((s, c) => s + c.value, 0) || 1;
    const r = 62, circ = 2 * Math.PI * r;
    let offset = 0;
    let rings = '';

    ['A', 'B', 'C'].forEach((k, idx) => {
      const len = (classes[k].value / total) * circ;
      rings += `<circle cx="85" cy="85" r="${r}" fill="none" stroke="var(--chart-${idx})" stroke-width="26"
        stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 85 85)"/>`;
      offset += len;
    });

    const legend = ['A', 'B', 'C'].map((k, idx) => `
      <li>
        <span class="swatch" style="background:var(--chart-${idx})"></span>
        <span><strong>Class ${k}</strong> <span class="muted">· ${classes[k].count} SKUs</span></span>
        <span class="strong">${((classes[k].value / total) * 100).toFixed(1)}%</span>
      </li>`).join('');

    $('#abcChart').innerHTML = `
      <svg viewBox="0 0 170 170" role="img" aria-label="ABC classification by annual sales value">
        <circle cx="85" cy="85" r="${r}" fill="none" stroke="var(--track)" stroke-width="26"/>
        ${rings}
        <text x="85" y="84" text-anchor="middle" class="abc-donut-center">${all.length}</text>
        <text x="85" y="102" text-anchor="middle" class="abc-donut-sub">SKUs</text>
      </svg>
      <ul class="legend">${legend}</ul>`;
  }

  function renderPipeline() {
    const counts = Object.fromEntries(ORDER_STEPS.map((s) => [s, 0]));
    state.orders.forEach((o) => { if (o.status in counts) counts[o.status]++; });
    const max = Math.max(...Object.values(counts), 1);

    $('#pipeline').innerHTML = ORDER_STEPS.map((s) => `
      <li class="pipe-row">
        <span>${s}</span>
        <span class="pipe-track"><span class="pipe-bar" style="width:${(counts[s] / max) * 100}%"></span></span>
        <span class="pipe-count">${counts[s]}</span>
      </li>`).join('');
  }

  function populateCategories(all) {
    const cats = [...new Set(all.map((i) => i.category))].sort();
    $('#category').insertAdjacentHTML('beforeend', cats.map((c) => `<option>${esc(c)}</option>`).join(''));
  }

  function visibleItems() {
    const { q, category, status } = state.filter;
    const term = q.trim().toLowerCase();
    const { key, dir } = state.sort;
    const sign = dir === 'asc' ? 1 : -1;
    const valueOf = (i) => (key === 'status' ? STATUS_RANK[i.status] : i[key]);

    return state.items
      .filter((i) => category === 'all' || i.category === category)
      .filter((i) => status === 'all' || i.status === status)
      .filter((i) => !term || [i.name, i.sku, i.supplier, i.variant]
        .some((t) => String(t).toLowerCase().includes(term)))
      .sort((a, b) => {
        const x = valueOf(a), y = valueOf(b);
        return (x > y ? 1 : x < y ? -1 : 0) * sign;
      });
  }

  function rowHTML(i) {
    return `
      <tr>
        <td class="mono">${esc(i.sku)}</td>
        <td><strong>${esc(i.name)}</strong><div class="muted small">${esc(i.variant)}</div></td>
        <td>${esc(i.category)}</td>
        <td class="num">${fmtInt(i.onHand)}</td>
        <td class="num">${fmtInt(i.reserved)}</td>
        <td class="num strong">${fmtInt(i.available)}</td>
        <td class="num">${fmtInt(i.reorderLevel)}</td>
        <td><span class="abc abc-${i.abc}">${i.abc}</span></td>
        <td class="num">${fmtMoney(i.value)}</td>
        <td>${statusBadge(i.status)}</td>
      </tr>`;
  }

  function renderTable() {
    const rows = visibleItems();
    $('#rowCount').textContent = `${rows.length} of ${state.items.length} SKUs`;
    $('#stockBody').innerHTML = rows.length
      ? rows.map(rowHTML).join('')
      : '<tr><td colspan="10" class="empty">No products match these filters.</td></tr>';

    document.querySelectorAll('th[data-key]').forEach((th) => {
      const active = th.dataset.key === state.sort.key;
      th.setAttribute('aria-sort', active ? (state.sort.dir === 'asc' ? 'ascending' : 'descending') : 'none');
    });
  }

  function renderLedger() {
    const rows = [...state.ledger]
      .sort((a, b) => b.at.localeCompare(a.at))
      .slice(0, 10);

    $('#ledgerBody').innerHTML = rows.length
      ? rows.map((m) => `
        <tr>
          <td class="small">${fmtDate(m.at)}</td>
          <td><span class="type type-${slug(m.type)}">${esc(m.type)}</span></td>
          <td class="mono">${esc(m.sku)}</td>
          <td class="num">${fmtInt(m.units)}</td>
          <td>${esc(m.reason)}</td>
          <td class="small muted">${esc(m.user)}</td>
        </tr>`).join('')
      : '<tr><td colspan="6" class="empty">No stock movements recorded yet.</td></tr>';
  }

  /* ---------- export ---------- */
  function exportCSV() {
    const header = [
      'SKU', 'Product', 'Variant', 'Category', 'Supplier', 'On hand', 'Reserved', 'Available',
      'Reorder level', 'Safety stock', 'Lead time (days)', 'Unit cost', 'Stock value',
      'ABC class', 'Status', 'Suggested order qty'
    ];
    const lines = visibleItems().map((i) => [
      i.sku, i.name, i.variant, i.category, i.supplier, i.onHand, i.reserved, i.available,
      i.reorderLevel, i.safety, i.leadTime, i.unitCost, Math.round(i.value),
      i.abc, STATUS_LABEL[i.status], i.suggested
    ]);

    const csv = [header, ...lines]
      .map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventory-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------- events ---------- */
  function bindEvents() {
    $('#search').addEventListener('input', (e) => {
      state.filter.q = e.target.value;
      renderTable();
    });

    $('#category').addEventListener('change', (e) => {
      state.filter.category = e.target.value;
      renderTable();
    });

    const chips = document.querySelectorAll('[data-status]');
    chips.forEach((btn) => btn.addEventListener('click', () => {
      state.filter.status = btn.dataset.status;
      chips.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderTable();
    }));

    document.querySelectorAll('th[data-key]').forEach((th) => {
      th.tabIndex = 0;
      const sortBy = () => {
        const key = th.dataset.key;
        const dir = state.sort.key === key && state.sort.dir === 'asc' ? 'desc' : 'asc';
        state.sort = { key, dir };
        renderTable();
      };
      th.addEventListener('click', sortBy);
      th.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sortBy(); }
      });
    });

    $('#exportBtn').addEventListener('click', exportCSV);
  }

  /* ---------- init ---------- */
  async function init() {
    const { data, source } = await loadData();

    state.items  = data.products.map(enrich);
    state.orders = Array.isArray(data.orders) ? data.orders : [];
    state.ledger = Array.isArray(data.ledger) ? data.ledger : [];
    assignABC(state.items);

    $('#dataSource').textContent = source;
    $('#updated').textContent = 'Updated ' + new Date().toLocaleString('en-IN', {
      dateStyle: 'medium', timeStyle: 'short'
    });

    renderKPIs(state.items);
    renderAlerts(state.items);
    renderCategoryChart(state.items);
    renderABC(state.items);
    renderPipeline();
    renderLedger();
    populateCategories(state.items);
    renderTable();
    bindEvents();
  }

  init();
})();
