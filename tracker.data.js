<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>PC Setup — Overview</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="shared/suite.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  .page { max-width: 1280px; margin: 0 auto; padding: 40px 24px 80px; }

  /* Hero */
  .hero {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 32px;
    align-items: start;
    padding-bottom: 32px;
    border-bottom: 1px solid var(--line);
  }
  .hero h1 {
    font-size: 56px;
    font-weight: 600;
    line-height: 1.02;
    letter-spacing: -0.02em;
    margin: 16px 0 20px;
  }
  .hero h1 .accent { color: var(--accent); }
  .hero .lede {
    font-size: 15px;
    color: var(--fg-1);
    max-width: 52ch;
    line-height: 1.6;
  }
  .hero-meta {
    margin-top: 28px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .hero-meta .cell {
    padding: 12px 14px;
    background: var(--bg-1);
    border: 1px solid var(--line);
    border-radius: var(--radius);
  }
  .hero-meta .cell .k {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--fg-2);
  }
  .hero-meta .cell .v {
    font-family: 'JetBrains Mono', monospace;
    font-size: 15px;
    color: var(--fg-0);
    margin-top: 4px;
  }

  /* Silhouette card */
  .silhouette {
    background: var(--bg-1);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    padding: 20px;
    aspect-ratio: 4/5;
    display: flex;
    flex-direction: column;
  }
  .silhouette .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }
  .silhouette svg {
    flex: 1;
    width: 100%;
    height: auto;
  }
  .silhouette .legend {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 12px;
    margin-top: 12px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: var(--fg-2);
  }
  .silhouette .legend span { display: flex; align-items: center; gap: 6px; }
  .silhouette .legend .dot {
    width: 6px; height: 6px; border-radius: 1px;
  }

  /* Suite cards */
  .suite-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin-top: 40px;
  }
  .suite-card {
    background: var(--bg-1);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    padding: 24px;
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    gap: 14px;
    transition: border-color 150ms, transform 150ms, background 150ms;
    position: relative;
    overflow: hidden;
  }
  .suite-card:hover {
    border-color: var(--accent-dim);
    transform: translateY(-2px);
    background: var(--bg-2);
  }
  .suite-card .num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: var(--fg-3);
    letter-spacing: 0.1em;
  }
  .suite-card h3 {
    font-size: 20px;
    font-weight: 600;
    margin: 0;
    letter-spacing: -0.01em;
  }
  .suite-card p {
    font-size: 13px;
    color: var(--fg-1);
    margin: 0;
    line-height: 1.55;
  }
  .suite-card .bottom {
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--fg-2);
  }
  .suite-card .arrow {
    color: var(--accent);
    font-size: 16px;
  }
  .suite-card .thumb {
    aspect-ratio: 16/9;
    background: var(--bg-0);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
    position: relative;
  }

  /* Spec tables */
  .spec-section {
    margin-top: 48px;
  }
  .section-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 16px;
    border-bottom: 1px solid var(--line);
    padding-bottom: 10px;
  }
  .section-head h2 {
    font-size: 13px;
    font-weight: 600;
    margin: 0;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--fg-0);
  }
  .section-head h2 .hash { color: var(--accent); margin-right: 6px; }
  .section-head .note {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: var(--fg-3);
    letter-spacing: 0.05em;
  }

  .spec-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: var(--line);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
  }
  .spec-cell {
    background: var(--bg-1);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .spec-cell .eyebrow { color: var(--fg-3); }
  .spec-cell .name {
    font-size: 13px;
    font-weight: 500;
    color: var(--fg-0);
  }
  .spec-cell .stat {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--fg-2);
    line-height: 1.45;
  }
  .spec-cell .stat b { color: var(--fg-0); font-weight: 500; }

  /* Status / issues stripe */
  .status-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .status-list { display: flex; flex-direction: column; gap: 0; }
  .status-item {
    display: grid;
    grid-template-columns: 80px 1fr auto;
    align-items: center;
    gap: 14px;
    padding: 12px 14px;
    background: var(--bg-1);
    border: 1px solid var(--line);
    border-top: none;
    font-size: 13px;
  }
  .status-item:first-child { border-top: 1px solid var(--line); border-radius: var(--radius) var(--radius) 0 0; }
  .status-item:last-child { border-radius: 0 0 var(--radius) var(--radius); }
  .status-item .label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .status-item.ok .label { color: var(--ok); }
  .status-item.warn .label { color: var(--warn); }
  .status-item.crit .label { color: var(--crit); }
  .status-item .desc { color: var(--fg-1); }
  .status-item .ts {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: var(--fg-3);
  }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }

  /* ASCII/box footer */
  .env-strip {
    margin-top: 56px;
    padding: 20px 24px;
    background: var(--bg-1);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 24px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
  }
  .env-strip .col .k { color: var(--fg-3); font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; }
  .env-strip .col .v { color: var(--fg-0); margin-top: 4px; }

  @media (max-width: 960px) {
    .hero { grid-template-columns: 1fr; }
    .suite-grid { grid-template-columns: 1fr; }
    .spec-grid { grid-template-columns: repeat(2, 1fr); }
    .status-row { grid-template-columns: 1fr; }
    .env-strip { grid-template-columns: repeat(2, 1fr); }
    .grid-2 { grid-template-columns: 1fr; }
  }
</style>
</head>
<body data-screen-label="00 Hub">

<!-- Shared nav (inlined so each page is standalone) -->
<nav class="suite-nav">
  <a class="brand" href="index.html">
    <span class="glyph"></span>
    PC.SETUP
    <span class="sub">// i5-13600KF · 7900 XTX · Lancool III</span>
  </a>
  <div class="links">
    <a href="index.html" class="active">Overview</a>
    <a href="tracker.html">Tracker</a>
    <a href="build3d.html">3D View</a>
    <a href="diagram.html">Diagram</a>
  </div>
  <div class="meta">ABU DHABI · 220V/50Hz</div>
</nav>

<main class="page">

  <!-- HERO -->
  <section class="hero">
    <div>
      <div class="eyebrow">SYSTEM PROFILE · REV 2026.04</div>
      <h1>A mid-tower built for <span class="accent">1440p 240Hz</span>,<br>tuned after a PSU failure.</h1>
      <p class="lede">
        20-thread Raptor Lake, Navi 31 at 24&nbsp;GB, 360&nbsp;mm top-mounted AIO, dual OLED/VA displays.
        Stabilised after kernel-power crashes traced to a failing PSU; currently monitored for an
        AIO pump reseat, an NVMe relocation, and a driver-level hypervisor flag.
      </p>

      <div class="hero-meta">
        <div class="cell"><div class="k">Uptime Focus</div><div class="v">Gaming · Remote Work</div></div>
        <div class="cell"><div class="k">Power Budget</div><div class="v">1000 W · 80+ Gold</div></div>
        <div class="cell"><div class="k">Thermal Profile</div><div class="v">3 in / 4 out · −Δp</div></div>
      </div>
    </div>

    <!-- SVG case silhouette -->
    <div class="silhouette">
      <div class="top">
        <span class="eyebrow">LANCOOL III · LEFT ELEVATION</span>
        <span class="tag accent">LIVE</span>
      </div>
      <svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid meet">
        <!-- Case outline -->
        <rect x="20" y="20" width="260" height="340" rx="4"
              fill="none" stroke="#2f3542" stroke-width="1.2"/>
        <!-- Top radiator bay -->
        <rect x="30" y="30" width="240" height="40" fill="#171a1f" stroke="#252a32" stroke-width="0.6"/>
        <circle cx="70" cy="50" r="14" fill="none" stroke="#3a4050" stroke-width="0.8"/>
        <circle cx="70" cy="50" r="4" fill="#d97757"/>
        <circle cx="150" cy="50" r="14" fill="none" stroke="#3a4050" stroke-width="0.8"/>
        <circle cx="150" cy="50" r="4" fill="#d97757"/>
        <circle cx="230" cy="50" r="14" fill="none" stroke="#3a4050" stroke-width="0.8"/>
        <circle cx="230" cy="50" r="4" fill="#d97757"/>
        <!-- Motherboard plate -->
        <rect x="80" y="90" width="160" height="170" fill="#13161a" stroke="#252a32" stroke-width="0.6"/>
        <!-- CPU socket -->
        <rect x="140" y="105" width="36" height="36" fill="#1d2127" stroke="#2f3542"/>
        <text x="158" y="128" fill="#7a7974" font-family="JetBrains Mono" font-size="8" text-anchor="middle">CPU</text>
        <!-- RAM slots -->
        <rect x="190" y="105" width="4" height="50" fill="#2f3542"/>
        <rect x="200" y="105" width="4" height="50" fill="#d97757"/>
        <rect x="210" y="105" width="4" height="50" fill="#2f3542"/>
        <rect x="220" y="105" width="4" height="50" fill="#d97757"/>
        <!-- GPU -->
        <rect x="85" y="170" width="150" height="38" fill="#1d2127" stroke="#2f3542"/>
        <rect x="95" y="178" width="24" height="22" fill="none" stroke="#3a4050" stroke-width="0.6"/>
        <rect x="125" y="178" width="24" height="22" fill="none" stroke="#3a4050" stroke-width="0.6"/>
        <rect x="155" y="178" width="24" height="22" fill="none" stroke="#3a4050" stroke-width="0.6"/>
        <text x="215" y="194" fill="#7a7974" font-family="JetBrains Mono" font-size="7" text-anchor="middle">7900 XTX</text>
        <!-- Front fans -->
        <circle cx="45" cy="110" r="14" fill="none" stroke="#3a4050" stroke-width="0.8"/>
        <circle cx="45" cy="110" r="3" fill="#6b8fa8"/>
        <circle cx="45" cy="175" r="14" fill="none" stroke="#3a4050" stroke-width="0.8"/>
        <circle cx="45" cy="175" r="3" fill="#6b8fa8"/>
        <circle cx="45" cy="240" r="14" fill="none" stroke="#3a4050" stroke-width="0.8"/>
        <circle cx="45" cy="240" r="3" fill="#6b8fa8"/>
        <!-- Rear fan -->
        <circle cx="258" cy="110" r="11" fill="none" stroke="#3a4050" stroke-width="0.8"/>
        <circle cx="258" cy="110" r="3" fill="#c9665a"/>
        <!-- PSU shroud -->
        <rect x="20" y="300" width="260" height="45" fill="#171a1f" stroke="#252a32" stroke-width="0.6"/>
        <rect x="200" y="310" width="60" height="25" fill="none" stroke="#3a4050" stroke-width="0.6"/>
        <text x="230" y="325" fill="#7a7974" font-family="JetBrains Mono" font-size="7" text-anchor="middle">PSU</text>

        <!-- Airflow arrows -->
        <g stroke="#6b8fa8" stroke-width="0.8" fill="none" opacity="0.7">
          <path d="M 15 110 L 28 110 M 24 106 L 28 110 L 24 114"/>
          <path d="M 15 175 L 28 175 M 24 171 L 28 175 L 24 179"/>
          <path d="M 15 240 L 28 240 M 24 236 L 28 240 L 24 244"/>
        </g>
        <g stroke="#c9665a" stroke-width="0.8" fill="none" opacity="0.7">
          <path d="M 70 28 L 70 15 M 66 19 L 70 15 L 74 19"/>
          <path d="M 150 28 L 150 15 M 146 19 L 150 15 L 154 19"/>
          <path d="M 230 28 L 230 15 M 226 19 L 230 15 L 234 19"/>
          <path d="M 272 110 L 285 110 M 281 106 L 285 110 L 281 114"/>
        </g>
      </svg>
      <div class="legend">
        <span><span class="dot" style="background:#6b8fa8"></span>Intake (3× front)</span>
        <span><span class="dot" style="background:#c9665a"></span>Exhaust (3× top + 1× rear)</span>
      </div>
    </div>
  </section>

  <!-- SUITE CARDS -->
  <section class="suite-grid">
    <a class="suite-card" href="tracker.html">
      <div class="num">01 / TOOL</div>
      <div class="thumb" id="thumb-tracker"></div>
      <h3>Optimization Tracker</h3>
      <p>20 action items across thermal, power, storage, drivers, software, cables &amp; aesthetics — with priority, status, notes, localStorage, and JSON import/export.</p>
      <div class="bottom">
        <span>TRACKER.HTML</span><span class="arrow">→</span>
      </div>
    </a>
    <a class="suite-card" href="build3d.html">
      <div class="num">02 / TOOL</div>
      <div class="thumb" id="thumb-3d"></div>
      <h3>3D Visualization</h3>
      <p>Matte low-poly Three.js scene. Spinning fans, airflow arrows, thermal heatmap, cable routing, exploded view. Click a component for live specs.</p>
      <div class="bottom">
        <span>BUILD3D.HTML</span><span class="arrow">→</span>
      </div>
    </a>
    <a class="suite-card" href="diagram.html">
      <div class="num">03 / TOOL</div>
      <div class="thumb" id="thumb-diagram"></div>
      <h3>Integration Diagram</h3>
      <p>Engineering SVG schematic with toggleable layers: power delivery, data buses (PCIe/SATA/NVMe/USB), thermal zones, display chain, network.</p>
      <div class="bottom">
        <span>DIAGRAM.HTML</span><span class="arrow">→</span>
      </div>
    </a>
  </section>

  <!-- BILL OF MATERIALS -->
  <section class="spec-section">
    <div class="section-head">
      <h2><span class="hash">§</span> BILL OF MATERIALS</h2>
      <span class="note">All clocks at idle unless noted</span>
    </div>
    <div class="spec-grid">
      <div class="spec-cell">
        <div class="eyebrow">CPU</div>
        <div class="name">Intel Core i5-13600KF</div>
        <div class="stat">
          Raptor Lake-S · LGA1700<br>
          <b>6P + 8E</b> · 20 threads<br>
          3.5 → 5.1 GHz · <b>125 W</b> TDP
        </div>
      </div>
      <div class="spec-cell">
        <div class="eyebrow">GPU</div>
        <div class="name">XFX Radeon RX 7900 XTX</div>
        <div class="stat">
          Navi 31 · 24 GB GDDR6<br>
          384-bit · PCIe 4.0 ×16<br>
          UV @ <b>1125 mV</b> (Adrenaline)
        </div>
      </div>
      <div class="spec-cell">
        <div class="eyebrow">Board</div>
        <div class="name">ASUS PRIME B660-PLUS D4</div>
        <div class="stat">
          Intel B660 · ATX<br>
          BIOS 3403 · 08/2024<br>
          XMP only (no mem OC)
        </div>
      </div>
      <div class="spec-cell">
        <div class="eyebrow">Memory</div>
        <div class="name">Corsair CMK 2×32 GB</div>
        <div class="stat">
          DDR4-3200 · PC4-25600<br>
          17-18-18-36 @ 1.35 V<br>
          XMP · dual-channel
        </div>
      </div>
      <div class="spec-cell">
        <div class="eyebrow">Cooling</div>
        <div class="name">Deepcool LE720 ARGB</div>
        <div class="stat">
          360 mm AIO · top exhaust<br>
          3× 120 mm radiator fans<br>
          <b>Pump head rotated 90°</b>
        </div>
      </div>
      <div class="spec-cell">
        <div class="eyebrow">PSU</div>
        <div class="name">Lian Li RS1000G</div>
        <div class="stat">
          1000 W · ATX 3.1<br>
          80+ Gold · Cybenetics Pt<br>
          replaced Deepcool PN1000M
        </div>
      </div>
      <div class="spec-cell">
        <div class="eyebrow">Case</div>
        <div class="name">Lian Li Lancool III</div>
        <div class="stat">
          E-ATX mid-tower<br>
          Mesh front · dual-chamber<br>
          7 fan slots populated
        </div>
      </div>
      <div class="spec-cell">
        <div class="eyebrow">OS</div>
        <div class="name">Windows 11 Pro x64</div>
        <div class="stat">
          Build 26200.8037 (25H2)<br>
          UEFI · Secure Boot · TPM<br>
          Ethernet
        </div>
      </div>
    </div>
  </section>

  <!-- STORAGE + DISPLAY -->
  <section class="spec-section">
    <div class="grid-2">
      <div>
        <div class="section-head">
          <h2><span class="hash">§</span> STORAGE STACK</h2>
          <span class="note">5 drives · ~4.6 TB total</span>
        </div>
        <div class="status-list">
          <div class="status-item ok">
            <span class="label mono">NVMe ×4</span>
            <span class="desc"><b>Lexar 1 TB</b> — 8 GT/s primary NVMe</span>
            <span class="ts">PCIe 4.0</span>
          </div>
          <div class="status-item ok">
            <span class="label mono">NVMe ×2</span>
            <span class="desc"><b>Crucial P3 1 TB</b> — CT1000P3SSD8 secondary</span>
            <span class="ts">PCIe 3.0</span>
          </div>
          <div class="status-item warn">
            <span class="label mono">USB ↦ M.2</span>
            <span class="desc"><b>Lexar NM620 2 TB</b> — reseat &amp; chkdsk pending</span>
            <span class="ts">95% SMART</span>
          </div>
          <div class="status-item ok">
            <span class="label mono">SATA III</span>
            <span class="desc"><b>Kingston 120 GB</b> — SH103S3120G · boot / OS</span>
            <span class="ts">6 Gb/s</span>
          </div>
          <div class="status-item ok">
            <span class="label mono">SATA III</span>
            <span class="desc"><b>Kingston 480 GB</b> — SA400S37480G · storage</span>
            <span class="ts">6 Gb/s</span>
          </div>
        </div>
      </div>
      <div>
        <div class="section-head">
          <h2><span class="hash">§</span> DISPLAYS &amp; I/O</h2>
          <span class="note">Dual 1440p @ 240 Hz</span>
        </div>
        <div class="status-list">
          <div class="status-item ok">
            <span class="label mono">OLED 27"</span>
            <span class="desc"><b>ASUS ROG Swift XG27AQDMG</b> — 240 Hz QHD</span>
            <span class="ts">DP 1.4</span>
          </div>
          <div class="status-item ok">
            <span class="label mono">VA 27"</span>
            <span class="desc"><b>Samsung Odyssey G6 LS27BG650</b> — curved 240 Hz</span>
            <span class="ts">DP 1.4</span>
          </div>
          <div class="status-item ok">
            <span class="label mono">AUDIO</span>
            <span class="desc">5.1 speaker system · budget</span>
            <span class="ts">3.5 mm</span>
          </div>
          <div class="status-item ok">
            <span class="label mono">NET</span>
            <span class="desc">Ethernet — wired to router</span>
            <span class="ts">1 GbE</span>
          </div>
          <div class="status-item ok">
            <span class="label mono">MAINS</span>
            <span class="desc">Direct wall connection (no strip)</span>
            <span class="ts">220 V</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ISSUE LOG -->
  <section class="spec-section">
    <div class="section-head">
      <h2><span class="hash">§</span> ISSUE LOG</h2>
      <span class="note">Full checklist in Tracker →</span>
    </div>
    <div class="status-list">
      <div class="status-item ok">
        <span class="label">RESOLVED</span>
        <span class="desc">PSU failure (Deepcool PN1000M) — Kernel-Power Event 41 loop. Replaced with Lian Li RS1000G.</span>
        <span class="ts">2026 · Q1</span>
      </div>
      <div class="status-item ok">
        <span class="label">RESOLVED</span>
        <span class="desc">GPU crash dumps at stock voltage — undervolt to 1125 mV via Adrenaline preset.</span>
        <span class="ts">stable</span>
      </div>
      <div class="status-item ok">
        <span class="label">RESOLVED</span>
        <span class="desc">Power-strip overload (PC + 2 monitors + 5.1) — moved to direct wall outlet.</span>
        <span class="ts">stable</span>
      </div>
      <div class="status-item crit">
        <span class="label">ACTIVE</span>
        <span class="desc">Denuvo Hypervisor driver (Crimson Desert) — Bugcheck 0x00020001. Should be removed / monitored.</span>
        <span class="ts">monitor</span>
      </div>
      <div class="status-item warn">
        <span class="label">ACTIVE</span>
        <span class="desc">AIO pump head rotated 90° off-axis — reseat on next case open.</span>
        <span class="ts">pending</span>
      </div>
      <div class="status-item warn">
        <span class="label">ACTIVE</span>
        <span class="desc">Lexar NM620 2 TB on USB enclosure — move internal, run chkdsk /f.</span>
        <span class="ts">pending</span>
      </div>
      <div class="status-item warn">
        <span class="label">ACTIVE</span>
        <span class="desc">AMD Adrenaline 25.9.1 — Marvel Rivals crash dumps. Update to 26.2.2 WHQL.</span>
        <span class="ts">driver</span>
      </div>
      <div class="status-item warn">
        <span class="label">MONITOR</span>
        <span class="desc">XMP may destabilise Battlefield — test XMP-off if memory-pattern crashes return.</span>
        <span class="ts">conditional</span>
      </div>
    </div>
  </section>

  <!-- ENV STRIP -->
  <div class="env-strip">
    <div class="col"><div class="k">Location</div><div class="v">Abu Dhabi, UAE</div></div>
    <div class="col"><div class="k">Mains</div><div class="v">220 V / 50 Hz · direct</div></div>
    <div class="col"><div class="k">Ambient</div><div class="v">Hot · AC-cooled room</div></div>
    <div class="col"><div class="k">Workload</div><div class="v">Games · Parsec · Work</div></div>
    <div class="col"><div class="k">Rev</div><div class="v">2026.04.18 r1</div></div>
  </div>

</main>

<!-- Tiny inline thumbs (SVG) for the three tool cards -->
<script>
(function(){
  // Tracker thumbnail — progress rings
  document.getElementById('thumb-tracker').innerHTML = `
    <svg viewBox="0 0 320 180" width="100%" height="100%">
      <rect width="320" height="180" fill="#0b0d10"/>
      <g transform="translate(40,30)">
        <rect width="240" height="18" fill="#171a1f"/>
        <rect width="24" height="18" fill="#d97757"/>
        <text x="32" y="13" fill="#b6b4ae" font-family="JetBrains Mono" font-size="9">THERMAL · 3/8</text>
      </g>
      <g transform="translate(40,60)">
        <rect width="240" height="18" fill="#171a1f"/>
        <rect width="96" height="18" fill="#7fae7d" opacity="0.6"/>
        <text x="32" y="13" fill="#b6b4ae" font-family="JetBrains Mono" font-size="9">POWER · 4/5</text>
      </g>
      <g transform="translate(40,90)">
        <rect width="240" height="18" fill="#171a1f"/>
        <rect width="60" height="18" fill="#d4a24a" opacity="0.6"/>
        <text x="32" y="13" fill="#b6b4ae" font-family="JetBrains Mono" font-size="9">STORAGE · 2/6</text>
      </g>
      <g transform="translate(40,120)">
        <rect width="240" height="18" fill="#171a1f"/>
        <rect width="180" height="18" fill="#7fae7d" opacity="0.6"/>
        <text x="32" y="13" fill="#b6b4ae" font-family="JetBrains Mono" font-size="9">DRIVERS · 5/7</text>
      </g>
    </svg>`;

  // 3D thumbnail — isometric case
  document.getElementById('thumb-3d').innerHTML = `
    <svg viewBox="0 0 320 180" width="100%" height="100%">
      <rect width="320" height="180" fill="#0b0d10"/>
      <g transform="translate(160,90)">
        <!-- front face -->
        <polygon points="-50,-60 50,-60 50,40 -50,40" fill="#171a1f" stroke="#2f3542"/>
        <!-- top face -->
        <polygon points="-50,-60 50,-60 80,-80 -20,-80" fill="#1d2127" stroke="#2f3542"/>
        <!-- side face -->
        <polygon points="50,-60 80,-80 80,20 50,40" fill="#111418" stroke="#2f3542"/>
        <!-- fans front -->
        <circle cx="-25" cy="-35" r="8" fill="none" stroke="#3a4050"/>
        <circle cx="-25" cy="-10" r="8" fill="none" stroke="#3a4050"/>
        <circle cx="-25" cy="15" r="8" fill="none" stroke="#3a4050"/>
        <!-- gpu -->
        <rect x="-10" y="0" width="55" height="14" fill="#d97757" opacity="0.4"/>
      </g>
      <text x="20" y="165" fill="#7a7974" font-family="JetBrains Mono" font-size="9">THREE.JS · ORBIT / EXPLODE / HEATMAP</text>
    </svg>`;

  // Diagram thumbnail — node graph
  document.getElementById('thumb-diagram').innerHTML = `
    <svg viewBox="0 0 320 180" width="100%" height="100%">
      <rect width="320" height="180" fill="#0b0d10"/>
      <g stroke="#2f3542" fill="none">
        <path d="M 60 90 L 140 60"/>
        <path d="M 60 90 L 140 120"/>
        <path d="M 140 60 L 230 40"/>
        <path d="M 140 60 L 230 80"/>
        <path d="M 140 120 L 230 140"/>
      </g>
      <g stroke="#d97757" fill="none" stroke-dasharray="2 3">
        <path d="M 60 90 L 230 40"/>
      </g>
      <g font-family="JetBrains Mono" font-size="9">
        <rect x="40" y="80" width="40" height="20" fill="#171a1f" stroke="#2f3542"/>
        <text x="60" y="93" fill="#e8e6e1" text-anchor="middle">PSU</text>
        <rect x="120" y="50" width="40" height="20" fill="#171a1f" stroke="#2f3542"/>
        <text x="140" y="63" fill="#e8e6e1" text-anchor="middle">MOBO</text>
        <rect x="120" y="110" width="40" height="20" fill="#171a1f" stroke="#2f3542"/>
        <text x="140" y="123" fill="#e8e6e1" text-anchor="middle">GPU</text>
        <rect x="210" y="30" width="40" height="20" fill="#171a1f" stroke="#2f3542"/>
        <text x="230" y="43" fill="#e8e6e1" text-anchor="middle">CPU</text>
        <rect x="210" y="70" width="40" height="20" fill="#171a1f" stroke="#2f3542"/>
        <text x="230" y="83" fill="#e8e6e1" text-anchor="middle">RAM</text>
        <rect x="210" y="130" width="40" height="20" fill="#171a1f" stroke="#2f3542"/>
        <text x="230" y="143" fill="#e8e6e1" text-anchor="middle">DISP</text>
      </g>
    </svg>`;
})();
</script>
</body>
</html>
