/* E-Commerce Inventory Dashboard — styles.css (professional theme) */

:root {
  --bg: #f3f5f8;
  --surface: #ffffff;
  --surface-2: #f8f9fb;
  --header: #0f1e33;
  --header-text: #e8edf5;
  --header-muted: #9fb0c8;
  --text: #111827;
  --text-2: #374151;
  --muted: #6b7280;
  --border: #e5e7eb;
  --border-strong: #d1d5db;
  --accent: #1d4ed8;
  --accent-soft: #eff4ff;

  --ok: #047857;   --ok-bg: #ecfdf5;   --ok-border: #a7f3d0;
  --low: #a16207;  --low-bg: #fefce8;  --low-border: #fde68a;
  --out: #b91c1c;  --out-bg: #fef2f2;  --out-border: #fecaca;

  --chart-0: #1d4ed8;
  --chart-1: #0f766e;
  --chart-2: #b45309;
  --chart-3: #6d28d9;
  --chart-4: #be123c;

  --track: #eef1f5;
  --radius: 10px;
  --shadow: 0 1px 2px rgba(17, 24, 39, 0.04);
  --focus: 0 0 0 3px rgba(29, 78, 216, 0.25);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0b1220;
    --surface: #111a2b;
    --surface-2: #162133;
    --header: #070d18;
    --header-text: #e6ecf5;
    --header-muted: #8795ad;
    --text: #e5e9f0;
    --text-2: #c3cad6;
    --muted: #8b95a7;
    --border: #1f2c42;
    --border-strong: #2b3a55;
    --accent: #6d93ff;
    --accent-soft: rgba(109, 147, 255, 0.12);

    --ok: #34d399;   --ok-bg: rgba(52, 211, 153, 0.1);   --ok-border: rgba(52, 211, 153, 0.3);
    --low: #fbbf24;  --low-bg: rgba(251, 191, 36, 0.1);  --low-border: rgba(251, 191, 36, 0.3);
    --out: #f87171;  --out-bg: rgba(248, 113, 113, 0.1); --out-border: rgba(248, 113, 113, 0.3);

    --track: #1f2c42;
    --shadow: none;
    --focus: 0 0 0 3px rgba(109, 147, 255, 0.35);
  }
}

:root[data-theme="dark"] {
  --bg: #0b1220;
  --surface: #111a2b;
  --surface-2: #162133;
  --header: #070d18;
  --header-text: #e6ecf5;
  --header-muted: #8795ad;
  --text: #e5e9f0;
  --text-2: #c3cad6;
  --muted: #8b95a7;
  --border: #1f2c42;
  --border-strong: #2b3a55;
  --accent: #6d93ff;
  --accent-soft: rgba(109, 147, 255, 0.12);

  --ok: #34d399;   --ok-bg: rgba(52, 211, 153, 0.1);   --ok-border: rgba(52, 211, 153, 0.3);
  --low: #fbbf24;  --low-bg: rgba(251, 191, 36, 0.1);  --low-border: rgba(251, 191, 36, 0.3);
  --out: #f87171;  --out-bg: rgba(248, 113, 113, 0.1); --out-border: rgba(248, 113, 113, 0.3);

  --track: #1f2c42;
  --shadow: none;
  --focus: 0 0 0 3px rgba(109, 147, 255, 0.35);
}

* { box-sizing: border-box; }

html, body { margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.55;
  font-feature-settings: "cv11", "ss01";
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

h1, h2 { margin: 0; line-height: 1.3; }
h1 { font-size: 1.25rem; font-weight: 600; letter-spacing: -0.01em; }
h2 { font-size: 0.95rem; font-weight: 600; color: var(--text); letter-spacing: -0.005em; }
p { margin: 0; }
code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.85em; }

.muted { color: var(--muted); }
.small { font-size: 0.8rem; }
.strong { font-weight: 600; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.82rem; color: var(--text-2); }
.num { text-align: right; font-variant-numeric: tabular-nums; }

/* ---------- Top bar ---------- */
.topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  padding: 18px clamp(16px, 4vw, 40px);
  background: var(--header);
  color: var(--header-text);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.brand { display: flex; flex-direction: column; gap: 2px; }
.brand h1 { color: #fff; }
.brand .muted { color: var(--header-muted); font-size: 0.8rem; }
.actions { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.actions .muted { color: var(--header-muted); }

.btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  font: inherit;
  font-weight: 500;
  font-size: 0.85rem;
  padding: 7px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.btn:hover { background: rgba(255, 255, 255, 0.14); border-color: rgba(255, 255, 255, 0.28); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible,
.chip:focus-visible,
th[data-key]:focus-visible { outline: none; box-shadow: var(--focus); }

/* ---------- Layout ---------- */
main {
  padding: 24px clamp(16px, 4vw, 40px) 8px;
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.grid { display: grid; gap: 16px; }
.grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 20px 22px;
  min-width: 0;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 16px;
}
.card-head.wrap { flex-wrap: wrap; }

.pill {
  background: var(--out-bg);
  color: var(--out);
  border: 1px solid var(--out-border);
  font-weight: 600;
  font-size: 0.75rem;
  padding: 1px 9px;
  border-radius: 999px;
  min-width: 26px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

/* ---------- KPIs ---------- */
.kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
}
.kpi {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 16px 18px;
  min-width: 0;
}
.kpi.warn .kpi-value { color: var(--out); }
.kpi-label {
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.kpi-value {
  font-size: 1.55rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--text);
  overflow-wrap: anywhere;
}
.kpi-hint { color: var(--muted); font-size: 0.78rem; }

/* ---------- Alerts ---------- */
.alerts { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.alert {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid var(--border);
}
.alert:first-child { border-top: none; padding-top: 0; }
.alert strong { font-weight: 600; color: var(--text); }
.alert-side {
  text-align: right;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  white-space: nowrap;
}
.empty { color: var(--muted); padding: 20px 0; text-align: center; }

/* ---------- Badges ---------- */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.74rem;
  font-weight: 500;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid transparent;
  white-space: nowrap;
}
.badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.badge-ok  { color: var(--ok);  background: var(--ok-bg);  border-color: var(--ok-border); }
.badge-low { color: var(--low); background: var(--low-bg); border-color: var(--low-border); }
.badge-out { color: var(--out); background: var(--out-bg); border-color: var(--out-border); }

.abc {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 5px;
  font-size: 0.74rem;
  font-weight: 600;
  color: #fff;
}
.abc-A { background: var(--chart-0); }
.abc-B { background: var(--chart-1); }
.abc-C { background: var(--chart-3); }

/* ---------- Charts ---------- */
.svg-label { font-size: 12.5px; fill: var(--text-2); }
.svg-value { font-size: 12.5px; fill: var(--muted); font-variant-numeric: tabular-nums; }
.svg-track { fill: var(--track); }
.svg-bar { opacity: 0.9; }

.abc-wrap {
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  justify-content: center;
  padding: 4px 0;
}
.abc-wrap svg { width: 160px; height: 160px; flex-shrink: 0; }
.abc-donut-center { font-size: 22px; font-weight: 600; fill: var(--text); }
.abc-donut-sub { font-size: 10.5px; fill: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; }
.legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  min-width: 220px;
  flex: 1;
}
.legend li {
  display: grid;
  grid-template-columns: 10px 1fr auto;
  gap: 10px;
  align-items: center;
  padding: 9px 0;
  border-top: 1px solid var(--border);
  font-size: 0.88rem;
}
.legend li:first-child { border-top: none; }
.swatch { width: 10px; height: 10px; border-radius: 3px; }
.legend .muted { font-size: 0.8rem; }

/* ---------- Pipeline ---------- */
.pipeline { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px; }
.pipe-row { display: grid; grid-template-columns: 92px 1fr 36px; gap: 12px; align-items: center; font-size: 0.86rem; color: var(--text-2); }
.pipe-track { height: 6px; background: var(--track); border-radius: 999px; overflow: hidden; }
.pipe-bar { display: block; height: 100%; background: var(--accent); border-radius: 999px; transition: width 0.4s ease; }
.pipe-count { text-align: right; font-weight: 600; color: var(--text); font-variant-numeric: tabular-nums; }

/* ---------- Toolbar & chips ---------- */
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 14px;
}
.toolbar input,
.toolbar select {
  font: inherit;
  font-size: 0.86rem;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  padding: 7px 11px;
  min-width: 0;
}
.toolbar input::placeholder { color: var(--muted); }
.toolbar input { flex: 1 1 240px; }
.toolbar select { flex: 0 1 190px; }
.toolbar input:focus,
.toolbar select:focus { outline: none; border-color: var(--accent); box-shadow: var(--focus); }

.chips {
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 9px;
}
.chip {
  font: inherit;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--muted);
  background: transparent;
  border: none;
  border-radius: 6px;
  padding: 5px 11px;
  cursor: pointer;
}
.chip:hover { color: var(--text); }
.chip[aria-pressed="true"] {
  color: var(--text);
  background: var(--surface);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

/* ---------- Tables ---------- */
.table-wrap {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border: 1px solid var(--border);
  border-radius: 8px;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.86rem;
}
thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--surface-2);
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-align: left;
  padding: 9px 12px;
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}
thead th.num { text-align: right; }
th[data-key] { cursor: pointer; user-select: none; }
th[data-key]:hover { color: var(--text); }
th[data-key]::after { content: "\2195"; margin-left: 6px; opacity: 0.3; font-size: 0.7rem; }
th[data-key][aria-sort="ascending"]::after  { content: "\2191"; opacity: 1; color: var(--accent); }
th[data-key][aria-sort="descending"]::after { content: "\2193"; opacity: 1; color: var(--accent); }

tbody td {
  padding: 11px 12px;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
  color: var(--text-2);
}
tbody td strong { color: var(--text); font-weight: 600; }
tbody tr:last-child td { border-bottom: none; }
tbody tr:hover td { background: var(--surface-2); }
tbody td.empty { padding: 28px; }

.formula {
  margin-top: 12px;
  line-height: 1.7;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

/* Ledger movement types */
.type {
  font-size: 0.73rem;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--track);
  color: var(--text-2);
  border: 1px solid var(--border);
  white-space: nowrap;
}
.type-stock-in   { color: var(--ok);  background: var(--ok-bg);  border-color: var(--ok-border); }
.type-return     { color: var(--ok);  background: var(--ok-bg);  border-color: var(--ok-border); }
.type-release    { color: var(--accent); background: var(--accent-soft); border-color: transparent; }
.type-reserve    { color: var(--low); background: var(--low-bg); border-color: var(--low-border); }
.type-dispatch   { color: var(--out); background: var(--out-bg); border-color: var(--out-border); }
.type-adjustment { color: var(--chart-3); background: var(--accent-soft); border-color: transparent; }

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .grid.two { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  body { font-size: 13.5px; }
  .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .kpi-value { font-size: 1.3rem; }
  .card { padding: 16px; }
  .topbar { padding: 16px; }
  .actions { width: 100%; justify-content: space-between; }
  .toolbar select { flex: 1 1 100%; }
  .alert { flex-direction: column; align-items: flex-start; }
  .alert-side { align-items: flex-start; text-align: left; }
  .abc-wrap { flex-direction: column; }
  .pipe-row { grid-template-columns: 80px 1fr 30px; }
}
