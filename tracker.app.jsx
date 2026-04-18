// diagram.app.js — technical integration schematic
(function() {
'use strict';

// ============ DATA: nodes, ports, edges ============
// Each node: id, label, part, category, pos{x,y}, size{w,h},
//   specs[[k,v]], notes, ports[{id, side, offset, kind, label}]
// 'side' = N/E/S/W; 'offset' = 0..1 along that side.

const NODES = [
  // ---------- POWER SOURCES ----------
  {
    id: 'wall', label: 'Wall outlet', part: 'UAE Type G · 220V 50Hz',
    category: 'Power source',
    pos: {x: 40, y: 520}, size: {w: 160, h: 80},
    specs: [['Voltage','220 V ±10%'], ['Freq','50 Hz'], ['Max','13 A / 2860 W'], ['Earth','PE present']],
    notes: 'Ensure a surge-protected extension. PSU is auto-sensing 100–240V so this is safe.',
    ports: [{ id: 'wall-out', side: 'E', offset: 0.5, kind: 'power', label: 'AC' }],
    meter: null
  },
  {
    id: 'psu', label: 'PSU', part: 'Lian Li RS1000G',
    category: 'Power supply',
    pos: {x: 260, y: 460}, size: {w: 220, h: 200},
    specs: [['Rated','1000 W'],['Cert','80+ Gold · Cybenetics Pt'],['Modular','Full'],['ATX','3.1'],['Replaced','Deepcool PN1000M (failed)']],
    notes: 'Swapped in after PN1000M RMA. Monitor HWiNFO for any Kernel-Power Event 41 recurrence under sustained load.',
    ports: [
      { id: 'psu-ac',   side: 'W', offset: 0.5, kind: 'power', label: 'AC IN' },
      { id: 'psu-24',   side: 'E', offset: 0.15, kind: 'power', label: '24-pin' },
      { id: 'psu-eps',  side: 'E', offset: 0.40, kind: 'power', label: 'EPS 8-pin' },
      { id: 'psu-pcie', side: 'E', offset: 0.65, kind: 'power', label: '12V-2x6' },
      { id: 'psu-sata', side: 'E', offset: 0.88, kind: 'power', label: 'SATA' }
    ],
    meter: { label: 'Load', value: 52, max: 100, unit: '%', hint: '≈ 440 W of 850 W' }
  },

  // ---------- MOTHERBOARD (central) ----------
  {
    id: 'mobo', label: 'Motherboard', part: 'ASUS PRIME B660-PLUS D4',
    category: 'Motherboard',
    pos: {x: 620, y: 300}, size: {w: 460, h: 520},
    specs: [['Chipset','Intel B660'],['Socket','LGA 1700'],['RAM slots','4 × DDR4 (max 3200)'],['M.2','2 × (PCIe 4.0 · PCIe 3.0)'],['PCIe','×16 Gen4 · ×4 Gen3 · ×1'],['Rear I/O','HDMI · DP · USB-C 10G · 2.5G LAN']],
    notes: 'B-chipset = no CPU overclock, XMP only. Primary M.2 is PCIe 4.0 — put the fastest NVMe there.',
    ports: [
      // Power in (left edge)
      { id: 'mb-24',   side: 'W', offset: 0.30, kind: 'power', label: '24-pin' },
      { id: 'mb-eps',  side: 'N', offset: 0.25, kind: 'power', label: 'EPS' },
      { id: 'mb-fan1', side: 'N', offset: 0.55, kind: 'power', label: 'SYS_FAN1' },
      { id: 'mb-fan2', side: 'N', offset: 0.70, kind: 'power', label: 'SYS_FAN2' },
      { id: 'mb-fan3', side: 'N', offset: 0.85, kind: 'power', label: 'CPU_FAN' },

      // Data / compute (right edge)
      { id: 'mb-cpu',  side: 'E', offset: 0.08, kind: 'socket', label: 'CPU' },
      { id: 'mb-ram',  side: 'E', offset: 0.22, kind: 'socket', label: 'DIMM' },
      { id: 'mb-pcie', side: 'E', offset: 0.45, kind: 'socket', label: 'PCIe ×16' },
      { id: 'mb-m2a',  side: 'E', offset: 0.65, kind: 'socket', label: 'M.2_1' },
      { id: 'mb-m2b',  side: 'E', offset: 0.80, kind: 'socket', label: 'M.2_2' },

      // I/O (bottom edge)
      { id: 'mb-sata', side: 'S', offset: 0.25, kind: 'data',    label: 'SATA' },
      { id: 'mb-usb',  side: 'S', offset: 0.50, kind: 'data',    label: 'USB3 HDR' },
      { id: 'mb-lan',  side: 'S', offset: 0.72, kind: 'network', label: 'LAN' },
      { id: 'mb-hdmi', side: 'S', offset: 0.88, kind: 'display', label: 'HDMI (iGPU)' }
    ],
    meter: { label: 'VRM temp', value: 48, max: 100, unit: '°C' }
  },

  // ---------- CPU ----------
  {
    id: 'cpu', label: 'CPU', part: 'Intel Core i5-13600KF',
    category: 'Processor',
    pos: {x: 1180, y: 290}, size: {w: 200, h: 140},
    specs: [['Arch','Raptor Lake-S'],['Cores','6 P + 8 E · 20 threads'],['Clocks','3.5 → 5.1 GHz'],['TDP','125 W base · 181 W MTP'],['iGPU','None (KF SKU)']],
    notes: 'Win 11 25H2 hybrid scheduler handles P/E placement. MTP spikes to ~200 W briefly — LE720 sized for it.',
    ports: [
      { id: 'cpu-socket', side: 'W', offset: 0.5, kind: 'socket', label: 'LGA1700' },
      { id: 'cpu-pcie',   side: 'N', offset: 0.5, kind: 'bus',    label: 'PCIe lanes' },
      { id: 'cpu-dmi',    side: 'S', offset: 0.5, kind: 'bus',    label: 'DMI 4.0' },
      { id: 'cpu-ihs',    side: 'E', offset: 0.5, kind: 'thermal', label: 'IHS' }
    ],
    meter: { label: 'Pkg load', value: 38, max: 100, unit: '%', hint: 'idle ≈ 12 %' }
  },

  // ---------- RAM ----------
  {
    id: 'ram', label: 'Memory', part: 'Corsair CMK 4×16 GB',
    category: 'RAM',
    pos: {x: 1180, y: 460}, size: {w: 200, h: 100},
    specs: [['Capacity','64 GB (4 × 16 GB)'],['Speed','DDR4-3200 · 17-18-18-36'],['Voltage','1.35 V (XMP)'],['Config','all 4 DIMM slots populated']],
    notes: 'XMP at 4 DIMMs can destabilise memory-sensitive games (Battlefield). If pattern crashes return, test with XMP off first.',
    ports: [
      { id: 'ram-dimm', side: 'W', offset: 0.5, kind: 'socket', label: 'DIMM ×2' }
    ],
    meter: { label: 'Used', value: 34, max: 100, unit: '%' }
  },

  // ---------- GPU ----------
  {
    id: 'gpu', label: 'GPU', part: 'XFX AMD Radeon RX 7900 XTX',
    category: 'Graphics card',
    pos: {x: 1180, y: 600}, size: {w: 200, h: 170},
    specs: [['Die','Navi 31 (RDNA 3)'],['Memory','24 GB GDDR6 · 384-bit'],['Bus','PCIe 4.0 ×16'],['Idle clocks','GPU 1568 · Mem 2487 MHz'],['Undervolt','1125 mV (Adrenaline)']],
    notes: 'Pending: driver update to 26.2.2 WHQL, then reapply undervolt preset. Supported by XFX lit anti-sag cube.',
    ports: [
      { id: 'gpu-pcie',  side: 'W', offset: 0.5,  kind: 'socket',  label: 'PCIe ×16' },
      { id: 'gpu-pwr',   side: 'N', offset: 0.5,  kind: 'power',   label: '2×8-pin' },
      { id: 'gpu-dp1',   side: 'E', offset: 0.28, kind: 'display', label: 'DP 2.1' },
      { id: 'gpu-dp2',   side: 'E', offset: 0.48, kind: 'display', label: 'DP 2.1' },
      { id: 'gpu-hdmi',  side: 'E', offset: 0.70, kind: 'display', label: 'HDMI 2.1' }
    ],
    meter: { label: 'Util', value: 0, max: 100, unit: '%', hint: 'idle' }
  },

  // ---------- STORAGE ----------
  {
    id: 'nvme1', label: 'NVMe primary', part: 'Lexar 1 TB NVMe',
    category: 'Storage',
    pos: {x: 1180, y: 780}, size: {w: 200, h: 60},
    specs: [['Capacity','1 TB'],['Interface','PCIe 4.0 ×4 · 8 GT/s'],['Slot','M.2_1 (Gen4)']],
    notes: 'Fastest slot — good OS target if 120 GB Kingston retires.',
    ports: [ { id: 'nvme1-m2', side: 'W', offset: 0.5, kind: 'socket', label: 'M.2' } ],
    meter: { label: 'Used', value: 45, max: 100, unit: '%' }
  },
  {
    id: 'nvme2', label: 'NVMe secondary', part: 'Crucial P3 (CT1000P3SSD8) 1 TB',
    category: 'Storage',
    pos: {x: 1180, y: 855}, size: {w: 200, h: 60},
    specs: [['Capacity','1 TB'],['Interface','PCIe 3.0 ×2 · 8 GT/s'],['Slot','M.2_2 (shared)']],
    notes: 'Half-speed PCIe 3.0 ×2 link. Fine for games, not ideal for OS.',
    ports: [ { id: 'nvme2-m2', side: 'W', offset: 0.5, kind: 'socket', label: 'M.2' } ],
    meter: { label: 'Used', value: 18, max: 100, unit: '%' }
  },
  {
    id: 'nvme3', label: 'NVMe — external', part: 'Lexar NM620 2 TB',
    category: 'Storage',
    pos: {x: 1180, y: 930}, size: {w: 200, h: 60},
    specs: [['Capacity','2 TB'],['Now','USB via UGREEN RTL9210'],['Target','internal M.2'],['Health','95% · 5% wear'],['Errors','6 228 NTFS flush timeouts']],
    notes: 'Drive is healthy — enclosure is the failure point. Back up, then reseat internally.',
    ports: [ { id: 'nvme3-usb', side: 'W', offset: 0.5, kind: 'data', label: 'USB 3.2' } ],
    meter: { label: 'Used', value: 62, max: 100, unit: '%' }
  },
  {
    id: 'sata1', label: 'SATA boot', part: 'Kingston SH103S3 120 GB',
    category: 'Storage',
    pos: {x: 700, y: 890}, size: {w: 200, h: 60},
    specs: [['Capacity','120 GB'],['Interface','SATA III · 6 Gb/s'],['Role','Boot / OS (likely)']],
    notes: '120 GB is tight for Win 11 25H2. Consider moving OS to 1 TB Lexar NVMe.',
    ports: [ { id: 'sata1-sata', side: 'N', offset: 0.5, kind: 'data', label: 'SATA' } ],
    meter: { label: 'Used', value: 82, max: 100, unit: '%' }
  },
  {
    id: 'sata2', label: 'SATA storage', part: 'Kingston SA400S37 480 GB',
    category: 'Storage',
    pos: {x: 920, y: 890}, size: {w: 200, h: 60},
    specs: [['Capacity','480 GB'],['Interface','SATA III · 6 Gb/s'],['Role','Storage']],
    notes: 'General storage — not a bottleneck.',
    ports: [ { id: 'sata2-sata', side: 'N', offset: 0.5, kind: 'data', label: 'SATA' } ],
    meter: { label: 'Used', value: 34, max: 100, unit: '%' }
  },

  // ---------- COOLING ----------
  {
    id: 'aio', label: 'AIO liquid cooler', part: 'Deepcool LE720 ARGB',
    category: 'Cooling',
    pos: {x: 1470, y: 260}, size: {w: 120, h: 220},
    specs: [['Type','360 mm AIO liquid'],['Fans','3 × 120 mm ARGB'],['Mount','top · exhaust'],['Status','pump rotated 90° off-axis']],
    notes: 'Correct pump orientation on next case open — rotate retention bracket so tubes exit downward. Pump 100% · rad fans 30% under 50°C → linear to 80% at 75°C.',
    ports: [
      { id: 'aio-cpu', side: 'W', offset: 0.15, kind: 'thermal', label: 'cold plate' },
      { id: 'aio-fan', side: 'W', offset: 0.55, kind: 'power',   label: 'PWM' },
      { id: 'aio-air', side: 'N', offset: 0.5,  kind: 'thermal', label: 'exhaust' }
    ],
    meter: { label: 'Pump', value: 78, max: 100, unit: '%' }
  },
  {
    id: 'fans', label: 'Front intake', part: 'Lian Li 120 mm × 3',
    category: 'Cooling',
    pos: {x: 40, y: 100}, size: {w: 220, h: 100},
    specs: [['Count','3 × 120 mm'],['Role','front intake · filtered'],['Hub','daisy-chain PWM']],
    notes: 'Mildly positive pressure with front intake + rear/top exhaust. Dust settles on filter, not heatsinks.',
    ports: [
      { id: 'fans-pwr', side: 'E', offset: 0.5, kind: 'power', label: 'PWM' }
    ],
    meter: { label: 'RPM', value: 40, max: 100, unit: '%', hint: '≈ 820 RPM' }
  },
  {
    id: 'rearfan', label: 'Rear exhaust', part: 'Corsair 120 mm',
    category: 'Cooling',
    pos: {x: 40, y: 230}, size: {w: 220, h: 80},
    specs: [['Count','1 × 120 mm'],['Role','rear exhaust']],
    notes: 'Visible cable across rear — route through nearest grommet.',
    ports: [
      { id: 'rear-pwr', side: 'E', offset: 0.5, kind: 'power', label: 'PWM' }
    ]
  },

  // ---------- DISPLAY / USER ----------
  {
    id: 'monitor', label: 'Monitor 1', part: 'Primary display',
    category: 'Display',
    pos: {x: 1470, y: 570}, size: {w: 120, h: 90},
    specs: [['Input','DisplayPort'],['Source','GPU (7900 XTX)']],
    notes: 'DP preferred for refresh rate headroom.',
    ports: [ { id: 'mon-dp', side: 'W', offset: 0.5, kind: 'display', label: 'DP in' } ]
  },
  {
    id: 'monitor2', label: 'Monitor 2', part: 'Secondary display',
    category: 'Display',
    pos: {x: 1470, y: 680}, size: {w: 120, h: 90},
    specs: [['Input','DisplayPort or HDMI'],['Source','GPU (7900 XTX)']],
    notes: 'Second output on the 7900 XTX.',
    ports: [ { id: 'mon2-in', side: 'W', offset: 0.5, kind: 'display', label: 'in' } ]
  },

  // ---------- NETWORK ----------
  {
    id: 'router', label: 'Router', part: 'Home router',
    category: 'Network',
    pos: {x: 40, y: 360}, size: {w: 220, h: 80},
    specs: [['LAN','Gigabit']],
    ports: [
      { id: 'rt-lan', side: 'E', offset: 0.5, kind: 'network', label: 'LAN' }
    ]
  }
];

// ============ EDGES ============
// { layer, from: 'node.port', to: 'node.port', label?, note? }
const EDGES = [
  // ---- POWER ----
  { layer: 'power', from: 'wall.wall-out',    to: 'psu.psu-ac',    label: '220 V AC' },
  { layer: 'power', from: 'psu.psu-24',       to: 'mobo.mb-24',    label: '24-pin · up to 360 W' },
  { layer: 'power', from: 'psu.psu-eps',      to: 'mobo.mb-eps',   label: 'EPS 8-pin · 235 W' },
  { layer: 'power', from: 'psu.psu-pcie',     to: 'gpu.gpu-pwr',   label: '12V-2x6 · 355 W' },
  { layer: 'power', from: 'psu.psu-sata',     to: 'fans.fans-pwr', label: 'SATA · fan hub' },
  { layer: 'power', from: 'mobo.mb-fan1',     to: 'rearfan.rear-pwr', label: 'PWM' },
  { layer: 'power', from: 'mobo.mb-fan3',     to: 'aio.aio-fan',   label: 'CPU_FAN PWM' },

  // ---- DATA ----
  { layer: 'data', from: 'cpu.cpu-socket', to: 'mobo.mb-cpu',  label: '' },
  { layer: 'data', from: 'ram.ram-dimm',   to: 'mobo.mb-ram',  label: '2 × 25.6 GB/s' },
  { layer: 'data', from: 'gpu.gpu-pcie',   to: 'mobo.mb-pcie', label: 'PCIe 4.0 ×16 · 32 GB/s' },
  { layer: 'data', from: 'nvme1.nvme1-m2', to: 'mobo.mb-m2a',  label: 'PCIe 4.0 ×4 · 8 GB/s' },
  { layer: 'data', from: 'nvme2.nvme2-m2', to: 'mobo.mb-m2b',  label: 'PCIe 3.0 ×2 · 2 GB/s' },
  { layer: 'data', from: 'nvme3.nvme3-usb', to: 'mobo.mb-usb', label: 'USB 3.2 · 10 Gbps' },
  { layer: 'data', from: 'sata1.sata1-sata', to: 'mobo.mb-sata', label: 'SATA III · 6 Gb/s' },
  { layer: 'data', from: 'sata2.sata2-sata', to: 'mobo.mb-sata', label: 'SATA III · 6 Gb/s' },

  // ---- THERMAL ----
  { layer: 'thermal', from: 'cpu.cpu-ihs', to: 'aio.aio-cpu', label: 'heat · up to 181 W' },
  { layer: 'thermal', from: 'aio.aio-air', to: 'aio.aio-air', label: '', hidden: true }, // placeholder

  // ---- DISPLAY ----
  { layer: 'display', from: 'gpu.gpu-dp1', to: 'monitor.mon-dp', label: 'DP 2.1' },
  { layer: 'display', from: 'gpu.gpu-dp2', to: 'monitor2.mon2-in', label: 'DP / HDMI' },

  // ---- NETWORK ----
  { layer: 'network', from: 'router.rt-lan', to: 'mobo.mb-lan', label: 'Gigabit Ethernet' }
];

// remove placeholder (mutable — call rebuildCleanEdges() after mutating EDGES)
let cleanEdges = EDGES.filter(e => !e.hidden);
function rebuildCleanEdges() { cleanEdges = EDGES.filter(e => !e.hidden); }

// ============ CHAMBERS (visual backing) ============
const CHAMBERS = [
  { id: 'main',  x: 600,  y: 90,  w: 1010, h: 900, label: 'MAIN CHAMBER' },
  { id: 'psu',   x: 220,  y: 430, w: 370,  h: 260, label: 'PSU SHROUD' },
  { id: 'front', x: 25,   y: 80,  w: 260,  h: 170, label: 'FRONT INTAKE' }
];

const LAYERS = [
  { id: 'power',   name: 'Power',   sub: 'AC · DC · rails',           color: '#d4a24a' },
  { id: 'data',    name: 'Data',    sub: 'PCIe · DDR · USB',          color: '#6b8fa8' },
  { id: 'thermal', name: 'Thermal', sub: 'heat · airflow · coolant',  color: '#c9665a' },
  { id: 'display', name: 'Display', sub: 'DP · HDMI',                 color: '#a88fc9' },
  { id: 'network', name: 'Network', sub: 'Ethernet',          color: '#7fae7d' }
];

// ============ STATE ============
const state = {
  active: new Set(LAYERS.map(l => l.id)),
  selectedNodeId: null,
  showLabels: true,
  showMeters: true,
  showChambers: true,
  editMode: false,
  zoom: 1
};

// ============ UTIL ============
const $ = sel => document.querySelector(sel);
const svg = $('#diag-svg');
const SVGNS = 'http://www.w3.org/2000/svg';
function el(tag, attrs = {}, children = []) {
  const n = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    n.setAttribute(k, v);
  }
  (Array.isArray(children) ? children : [children]).forEach(c => {
    if (c == null) return;
    n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return n;
}
function nodeById(id) { return NODES.find(n => n.id === id); }
function portById(nodeId, portId) {
  const n = nodeById(nodeId);
  return n && n.ports.find(p => p.id === portId);
}
function portAbsPos(nodeId, portId) {
  const n = nodeById(nodeId);
  const p = portById(nodeId, portId);
  if (!n || !p) return null;
  let x = n.pos.x, y = n.pos.y;
  if (p.side === 'N') { x += n.size.w * p.offset; y += 0; }
  else if (p.side === 'S') { x += n.size.w * p.offset; y += n.size.h; }
  else if (p.side === 'W') { x += 0; y += n.size.h * p.offset; }
  else if (p.side === 'E') { x += n.size.w; y += n.size.h * p.offset; }
  return { x, y, side: p.side, label: p.label };
}

// ============ RENDER LAYER LIST ============
function renderLayerList() {
  const host = $('#layer-list');
  host.innerHTML = '';
  LAYERS.forEach(L => {
    const count = cleanEdges.filter(e => e.layer === L.id).length;
    const active = state.active.has(L.id);
    const row = document.createElement('div');
    row.className = 'layer-row' + (active ? ' active' : '');
    row.innerHTML = `
      <div class="swatch" style="background:${L.color};"></div>
      <div class="meta">
        <div class="name">${L.name}</div>
        <div class="sub">${L.sub}</div>
      </div>
      <div class="count">${count}</div>
    `;
    row.onclick = () => {
      if (state.active.has(L.id)) state.active.delete(L.id);
      else state.active.add(L.id);
      renderLayerList();
      applyLayerVisibility();
    };
    host.appendChild(row);
  });
}

function applyLayerVisibility() {
  svg.querySelectorAll('.layer').forEach(g => {
    const id = g.getAttribute('data-layer');
    g.classList.toggle('off', !state.active.has(id));
  });
}

// ============ RENDER CHAMBERS ============
function renderChambers() {
  const g = $('#g-chambers');
  g.innerHTML = '';
  if (!state.showChambers) return;
  CHAMBERS.forEach(ch => {
    const gg = el('g');
    gg.appendChild(el('rect', {
      x: ch.x, y: ch.y, width: ch.w, height: ch.h,
      rx: 6, class: 'chamber'
    }));
    gg.appendChild(el('text', {
      x: ch.x + 10, y: ch.y + 16, class: 'chamber-label'
    }, ch.label));
    g.appendChild(gg);
  });
}

// ============ RENDER NODES ============
function renderNodes() {
  const g = $('#g-nodes');
  g.innerHTML = '';

  NODES.forEach(n => {
    const nodeG = el('g', {
      class: 'node clickable',
      'data-id': n.id,
      transform: `translate(${n.pos.x},${n.pos.y})`
    });

    // body rect
    nodeG.appendChild(el('rect', {
      x: 0, y: 0, width: n.size.w, height: n.size.h,
      rx: 4, class: 'body'
    }));

    // top label strip
    nodeG.appendChild(el('rect', {
      x: 0, y: 0, width: n.size.w, height: 20,
      rx: 4, fill: 'rgba(217,119,87,0.08)', stroke: 'none'
    }));
    nodeG.appendChild(el('text', {
      x: 10, y: 14, class: 'sublabel',
      style: 'fill: #d97757; letter-spacing: 0.1em; text-transform: uppercase;'
    }, n.category));

    // main label
    nodeG.appendChild(el('text', {
      x: 10, y: 38, class: 'label'
    }, n.label));
    // part line
    nodeG.appendChild(el('text', {
      x: 10, y: 52, class: 'sublabel'
    }, n.part));

    // meter bar at bottom
    if (n.meter && state.showMeters) {
      const by = n.size.h - 22;
      nodeG.appendChild(el('text', {
        x: 10, y: by, class: 'meter',
        style: 'fill:#7a7974;'
      }, n.meter.label.toUpperCase()));
      const bw = n.size.w - 20;
      nodeG.appendChild(el('rect', {
        x: 10, y: by + 4, width: bw, height: 4,
        rx: 2, fill: 'rgba(255,255,255,0.04)', stroke: 'none'
      }));
      const frac = Math.min(1, n.meter.value / n.meter.max);
      nodeG.appendChild(el('rect', {
        x: 10, y: by + 4, width: bw * frac, height: 4,
        rx: 2, fill: n.meter.value > 80 ? '#c9665a' : n.meter.value > 60 ? '#d4a24a' : '#7fae7d',
        stroke: 'none'
      }));
      nodeG.appendChild(el('text', {
        x: n.size.w - 10, y: by, 'text-anchor': 'end', class: 'meter'
      }, `${n.meter.value}${n.meter.unit || ''}`));
    }

    // ports
    n.ports.forEach(p => {
      let px = 0, py = 0;
      if (p.side === 'N') { px = n.size.w * p.offset; py = 0; }
      else if (p.side === 'S') { px = n.size.w * p.offset; py = n.size.h; }
      else if (p.side === 'W') { px = 0; py = n.size.h * p.offset; }
      else if (p.side === 'E') { px = n.size.w; py = n.size.h * p.offset; }

      nodeG.appendChild(el('circle', {
        cx: px, cy: py, r: 3, class: 'port'
      }));

      // port label (inside, small)
      let lx = px, ly = py, anchor = 'middle';
      if (p.side === 'W') { lx = px + 6; ly = py + 3; anchor = 'start'; }
      if (p.side === 'E') { lx = px - 6; ly = py + 3; anchor = 'end'; }
      if (p.side === 'N') { lx = px; ly = py + 11; anchor = 'middle'; }
      if (p.side === 'S') { lx = px; ly = py - 5; anchor = 'middle'; }
      nodeG.appendChild(el('text', {
        x: lx, y: ly, class: 'port-label', 'text-anchor': anchor
      }, p.label));
    });

    nodeG.addEventListener('click', (e) => {
      e.stopPropagation();
      selectNode(n.id);
    });

    g.appendChild(nodeG);
  });
}

// ============ ROUTING: orthogonal path between two port positions ============
function routePath(a, b) {
  // pull points away from the node edge along their side
  const off = 24;
  function pull(p) {
    let x = p.x, y = p.y;
    if (p.side === 'E') x += off;
    if (p.side === 'W') x -= off;
    if (p.side === 'N') y -= off;
    if (p.side === 'S') y += off;
    return { x, y };
  }
  const ap = pull(a), bp = pull(b);

  // simple S-curve: from port, elbow, elbow, to port
  // choose midpoint based on sides
  let mid1, mid2;
  const horizontal = (a.side === 'E' || a.side === 'W') && (b.side === 'E' || b.side === 'W');
  const vertical   = (a.side === 'N' || a.side === 'S') && (b.side === 'N' || b.side === 'S');

  if (horizontal) {
    const mx = (ap.x + bp.x) / 2;
    mid1 = { x: mx, y: ap.y };
    mid2 = { x: mx, y: bp.y };
  } else if (vertical) {
    const my = (ap.y + bp.y) / 2;
    mid1 = { x: ap.x, y: my };
    mid2 = { x: bp.x, y: my };
  } else {
    // mixed — L-shape via ap.x, bp.y (or vice versa depending)
    if (a.side === 'E' || a.side === 'W') {
      mid1 = { x: bp.x, y: ap.y };
      mid2 = mid1;
    } else {
      mid1 = { x: ap.x, y: bp.y };
      mid2 = mid1;
    }
  }

  return `M ${a.x} ${a.y} L ${ap.x} ${ap.y} L ${mid1.x} ${mid1.y} L ${mid2.x} ${mid2.y} L ${bp.x} ${bp.y} L ${b.x} ${b.y}`;
}

// ============ RENDER EDGES ============
function renderEdges() {
  const g = $('#g-layers');
  g.innerHTML = '';
  LAYERS.forEach(L => {
    const layerG = el('g', { class: `layer layer-${L.id}`, 'data-layer': L.id });
    const edges = cleanEdges.filter(e => e.layer === L.id);
    edges.forEach(e => {
      const [fn, fp] = e.from.split('.');
      const [tn, tp] = e.to.split('.');
      const a = portAbsPos(fn, fp);
      const b = portAbsPos(tn, tp);
      if (!a || !b) return;
      const d = routePath(a, b);
      const path = el('path', {
        d,
        class: 'edge',
        'marker-end': `url(#arr-${L.id})`
      });
      layerG.appendChild(path);

      if (state.showLabels && e.label) {
        // place label at midpoint of path
        const mid = midOfPath(a, b);
        layerG.appendChild(el('text', {
          x: mid.x, y: mid.y,
          'text-anchor': 'middle',
          class: 'edge-label'
        }, e.label));
      }
    });
    g.appendChild(layerG);
  });
  applyLayerVisibility();
}

function midOfPath(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 3 };
}

// ============ INSPECTOR ============
function selectNode(id) {
  state.selectedNodeId = id;
  // highlight
  svg.querySelectorAll('.node').forEach(n => n.classList.remove('highlighted'));
  const target = svg.querySelector(`.node[data-id="${id}"]`);
  if (target) target.classList.add('highlighted');

  const n = nodeById(id);
  const empty = $('#info-empty'), detail = $('#info-detail');
  empty.style.display = 'none';
  detail.style.display = 'block';

  // Connections touching this node
  const conns = cleanEdges
    .filter(e => e.from.startsWith(id + '.') || e.to.startsWith(id + '.'))
    .map(e => {
      const [fn, fp] = e.from.split('.');
      const [tn, tp] = e.to.split('.');
      const isOut = fn === id;
      const other = isOut ? tn : fn;
      const otherPort = isOut ? tp : fp;
      const otherNode = nodeById(other);
      const layer = LAYERS.find(L => L.id === e.layer);
      return {
        layer,
        dir: isOut ? 'out' : 'in',
        myPort: (isOut ? fp : tp),
        other: otherNode ? otherNode.label : other,
        otherPort,
        spec: e.label || ''
      };
    });

  const specsHtml = n.specs.map(([k,v]) =>
    `<div class="k">${k}</div><div class="v">${v}</div>`).join('');

  const connHtml = conns.map(c => `
    <div class="conn">
      <div class="pin" style="background:${c.layer.color};"></div>
      <div class="txt">
        <div>${c.myPort} ${c.dir === 'out' ? '→' : '←'} <span class="to">${c.other} · ${c.otherPort}</span></div>
        <div class="spec">${c.spec || c.layer.name}</div>
      </div>
      <div class="spec" style="text-transform:uppercase; color:${c.layer.color};">${c.layer.name}</div>
    </div>
  `).join('') || '<div style="color:var(--fg-2); font-size:11px;">No connections wired yet.</div>';

  detail.innerHTML = `
    <div class="cat">${n.category}</div>
    ${state.editMode ? `
      <input class="edit-name" id="ed-label" value="${escAttr(n.label)}">
      <input class="edit-part" id="ed-part" value="${escAttr(n.part)}">
      <div class="edit-hint">⚙ EDIT MODE · changes save automatically</div>
    ` : `
      <h2>${n.label}</h2>
      <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--fg-2); margin-bottom: 14px;">${n.part}</div>
    `}

    <div class="specs">${specsHtml}</div>

    <div class="section-title" style="margin-bottom:6px;">Connections (${conns.length})</div>
    <div class="conns">${connHtml}</div>

    ${n.notes ? `<div class="notes"><b>Note.</b> ${n.notes}</div>` : ''}

    <div style="margin-top:18px; display:flex; gap:6px;">
      <button class="btn ghost" onclick="window.__isolate('${n.id}')">Isolate connections</button>
      <button class="btn ghost" onclick="window.__clearSel()">Close</button>
    </div>
  `;

  // wire up inline editors if in edit mode
  if (state.editMode) {
    const lblInp = document.getElementById('ed-label');
    const partInp = document.getElementById('ed-part');
    const commit = () => {
      n.label = lblInp.value;
      n.part  = partInp.value;
      STORE.labels[n.id] = { label: n.label, part: n.part };
      persist();
      renderNodes();
      // update the "tray" row too if open
      if ($('#tray-nodes')) {
        const row = $('#tray-nodes').querySelector(`tr[data-id="${n.id}"]`);
        if (row) {
          const li = row.querySelector('input[data-f="label"]');
          const pi = row.querySelector('input[data-f="part"]');
          if (li) li.value = n.label;
          if (pi) pi.value = n.part;
        }
      }
    };
    lblInp.oninput = commit;
    partInp.oninput = commit;
  }
}

window.__isolate = (id) => {
  // dim all edges not touching this node
  svg.querySelectorAll('#g-layers path.edge').forEach(p => {
    p.style.opacity = 0.15;
  });
  const layerG = svg.querySelectorAll('.layer');
  cleanEdges.forEach((e, i) => {
    const hits = e.from.startsWith(id + '.') || e.to.startsWith(id + '.');
    if (!hits) return;
    // find by index within its layer
    const sameLayer = cleanEdges.filter(x => x.layer === e.layer);
    const idx = sameLayer.indexOf(e);
    const g = svg.querySelector(`.layer[data-layer="${e.layer}"]`);
    if (g) {
      const paths = g.querySelectorAll('path.edge');
      if (paths[idx]) paths[idx].style.opacity = 1;
    }
  });
};
window.__clearSel = () => {
  state.selectedNodeId = null;
  svg.querySelectorAll('.node').forEach(n => n.classList.remove('highlighted'));
  svg.querySelectorAll('#g-layers path.edge').forEach(p => p.style.opacity = '');
  $('#info-empty').style.display = 'block';
  $('#info-detail').style.display = 'none';
};

// ============ ZOOM + PAN ============
const VIEW_BASE = { w: 1600, h: 1100 };
state.panX = 0;  // pan offset in viewBox units (center of view)
state.panY = 0;

function applyZoom() {
  const z = state.zoom;
  const vw = VIEW_BASE.w / z;
  const vh = VIEW_BASE.h / z;
  const cx = VIEW_BASE.w / 2 + state.panX;
  const cy = VIEW_BASE.h / 2 + state.panY;
  svg.setAttribute('viewBox', `${cx - vw/2} ${cy - vh/2} ${vw} ${vh}`);
  $('#z-label').textContent = `${Math.round(z * 100)}%`;
}
$('#z-in').onclick  = () => { state.zoom = Math.min(2.5, state.zoom + 0.15); applyZoom(); };
$('#z-out').onclick = () => { state.zoom = Math.max(0.4, state.zoom - 0.15); applyZoom(); };
$('#z-fit').onclick = () => { state.zoom = 1; state.panX = 0; state.panY = 0; applyZoom(); };

// ---- pan + edit drag ----
let dragging = false;       // panning OR node-dragging
let dragMode = null;        // 'pan' | 'node'
let dragNodeId = null;
let dragStart = null;

const panWrap = document.getElementById('diag-wrap');
panWrap.style.touchAction = 'none';

// sanity test — log ANY mousedown on the wrap, regardless of gating
panWrap.addEventListener('mousedown', (e) => {
  if (window.__dlog) window.__dlog('[RAW mousedown]', e.target.tagName, e.clientX, e.clientY);
}, true);
panWrap.addEventListener('pointerdown', (e) => {
  if (window.__dlog) window.__dlog('[RAW pointerdown]', e.target.tagName, e.pointerType, e.clientX, e.clientY);
}, true);
svg.addEventListener('pointerdown', (e) => {
  if (window.__dlog) window.__dlog('[SVG pointerdown]', e.target.tagName, e.clientX);
}, true);

function updateCursor() {
  if (state.editMode) panWrap.style.cursor = dragging ? 'grabbing' : 'default';
  else panWrap.style.cursor = dragging ? 'grabbing' : 'grab';
}
updateCursor();

// ============ PERSISTENCE (layout + label overrides + added edges) ============
const STORE_KEY = 'diag-data-v2';
// Shape: { layout: {id:{x,y}}, labels: {id:{label,part}}, chamberLabels:{id:label}, edges: [{layer,from,to,label}], removedEdges: [signature] }
let STORE = { layout: {}, labels: {}, chamberLabels: {}, edges: [], removedEdges: [] };
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) STORE = Object.assign(STORE, JSON.parse(raw));

  // legacy layout-only key
  const legacy = localStorage.getItem('diag-layout');
  if (legacy && Object.keys(STORE.layout).length === 0) {
    try { STORE.layout = JSON.parse(legacy) || {}; } catch(e) {}
  }
} catch(e) { if (window.__dwarn) window.__dwarn('store load failed', e.message); }

// Apply persisted state onto in-memory data
NODES.forEach(n => {
  const p = STORE.layout[n.id]; if (p) { n.pos.x = p.x; n.pos.y = p.y; }
  const lbl = STORE.labels[n.id];
  if (lbl) {
    if (lbl.label) n.label = lbl.label;
    if (lbl.part)  n.part  = lbl.part;
  }
});
CHAMBERS.forEach(c => { if (STORE.chamberLabels[c.id]) c.label = STORE.chamberLabels[c.id]; });

// Remove edges in removedEdges
const edgeSig = (e) => `${e.layer}|${e.from}|${e.to}`;
EDGES.splice(0, EDGES.length, ...EDGES.filter(e => !STORE.removedEdges.includes(edgeSig(e))));
// Append user-added edges (avoid dup with built-ins)
STORE.edges.forEach(e => {
  if (!EDGES.find(x => edgeSig(x) === edgeSig(e))) EDGES.push({ ...e });
});

function persist() {
  // layout
  STORE.layout = {};
  NODES.forEach(n => { STORE.layout[n.id] = { x: Math.round(n.pos.x), y: Math.round(n.pos.y) }; });
  try { localStorage.setItem(STORE_KEY, JSON.stringify(STORE)); }
  catch(e) { if (window.__dwarn) window.__dwarn('persist failed', e.message); }
  // keep legacy key for backwards-compat
  try { localStorage.setItem('diag-layout', JSON.stringify(STORE.layout)); } catch(e) {}
}

// keep old name alive
function saveLayout() { persist(); }

// convert client px → viewBox units
function clientToVb(cx, cy) {
  const rect = svg.getBoundingClientRect();
  const vw = VIEW_BASE.w / state.zoom;
  const vh = VIEW_BASE.h / state.zoom;
  const cxVb = VIEW_BASE.w / 2 + state.panX;
  const cyVb = VIEW_BASE.h / 2 + state.panY;
  return {
    x: (cxVb - vw/2) + ((cx - rect.left) / rect.width) * vw,
    y: (cyVb - vh/2) + ((cy - rect.top) / rect.height) * vh
  };
}

panWrap.addEventListener('pointerdown', (e) => {
  const nodeEl = e.target.closest('.node');
  const onChrome = e.target.closest('.canvas-chrome');
  if (window.__dlog) window.__dlog('pointerdown', {
    tag: e.target.tagName, node: nodeEl?.getAttribute('data-id') || null,
    onChrome: !!onChrome, btn: e.button, edit: state.editMode
  });
  if (onChrome) return;
  if (e.button !== 0) return;

  if (state.editMode && nodeEl) {
    // drag a node
    dragging = true; dragMode = 'node'; dragNodeId = nodeEl.getAttribute('data-id');
    const vb = clientToVb(e.clientX, e.clientY);
    const n = NODES.find(nn => nn.id === dragNodeId);
    dragStart = { offX: vb.x - n.pos.x, offY: vb.y - n.pos.y };
    nodeEl.style.opacity = '0.7';
    try { panWrap.setPointerCapture(e.pointerId); } catch(_) {}
    e.preventDefault();
    updateCursor();
    return;
  }

  if (nodeEl && !state.editMode) return;   // normal click-to-select handled elsewhere

  // pan
  dragging = true; dragMode = 'pan';
  dragStart = { x: e.clientX, y: e.clientY, panX: state.panX, panY: state.panY };
  try { panWrap.setPointerCapture(e.pointerId); } catch(_) {}
  e.preventDefault();
  updateCursor();
});

panWrap.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  if (dragMode === 'pan') {
    const rect = svg.getBoundingClientRect();
    const vbScale = (VIEW_BASE.w / state.zoom) / rect.width;
    state.panX = dragStart.panX - (e.clientX - dragStart.x) * vbScale;
    state.panY = dragStart.panY - (e.clientY - dragStart.y) * vbScale;
    applyZoom();
  } else if (dragMode === 'node' && dragNodeId) {
    const vb = clientToVb(e.clientX, e.clientY);
    const n = NODES.find(nn => nn.id === dragNodeId);
    if (!n) return;
    n.pos.x = Math.round(vb.x - dragStart.offX);
    n.pos.y = Math.round(vb.y - dragStart.offY);
    // move the SVG group without a full re-render
    const nodeEl = document.querySelector(`.node[data-id="${dragNodeId}"]`);
    if (nodeEl) nodeEl.setAttribute('transform', `translate(${n.pos.x},${n.pos.y})`);
    renderEdges();  // re-draw edges attached to this node
  }
});

function endDrag(e) {
  if (!dragging) return;
  if (dragMode === 'node' && dragNodeId) {
    const nodeEl = document.querySelector(`.node[data-id="${dragNodeId}"]`);
    if (nodeEl) nodeEl.style.opacity = '';
    saveLayout();
    if (window.__dlog) window.__dlog('saved node pos', dragNodeId);
  }
  dragging = false; dragMode = null; dragNodeId = null; dragStart = null;
  updateCursor();
  if (e && e.pointerId != null) try { panWrap.releasePointerCapture(e.pointerId); } catch(_) {}
}
panWrap.addEventListener('pointerup', endDrag);
panWrap.addEventListener('pointercancel', endDrag);

// ---- scroll to zoom (centered on cursor) ----
panWrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  const rect = svg.getBoundingClientRect();
  const mxFrac = (e.clientX - rect.left) / rect.width;
  const myFrac = (e.clientY - rect.top) / rect.height;

  const oldZ = state.zoom;
  const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
  const newZ = Math.max(0.4, Math.min(2.5, oldZ * factor));
  if (newZ === oldZ) return;

  // keep the point under cursor stationary in viewBox space
  const vwOld = VIEW_BASE.w / oldZ, vhOld = VIEW_BASE.h / oldZ;
  const cxOld = VIEW_BASE.w / 2 + state.panX;
  const cyOld = VIEW_BASE.h / 2 + state.panY;
  const cursorVbX = (cxOld - vwOld/2) + mxFrac * vwOld;
  const cursorVbY = (cyOld - vhOld/2) + myFrac * vhOld;

  state.zoom = newZ;
  const vwNew = VIEW_BASE.w / newZ, vhNew = VIEW_BASE.h / newZ;
  const cxNew = cursorVbX - (mxFrac - 0.5) * vwNew;
  const cyNew = cursorVbY - (myFrac - 0.5) * vhNew;
  state.panX = cxNew - VIEW_BASE.w / 2;
  state.panY = cyNew - VIEW_BASE.h / 2;
  applyZoom();
}, { passive: false });

// ============ LAYER TOOL BUTTONS ============
$('#btn-all').onclick = () => {
  state.active = new Set(LAYERS.map(L => L.id));
  renderLayerList(); applyLayerVisibility();
};
$('#btn-none').onclick = () => {
  state.active = new Set();
  renderLayerList(); applyLayerVisibility();
};
$('#btn-print').onclick = () => window.print();

$('#showLabels').onchange = (e) => {
  state.showLabels = e.target.checked;
  renderEdges();
};
$('#showMeters').onchange = (e) => {
  state.showMeters = e.target.checked;
  renderNodes();
};
$('#showChambers').onchange = (e) => {
  state.showChambers = e.target.checked;
  renderChambers();
};
$('#editMode').onchange = (e) => {
  state.editMode = e.target.checked;
  document.body.classList.toggle('edit-mode', state.editMode);
  updateCursor();
  if (window.__dlog) window.__dlog('edit mode', state.editMode);
};
$('#exportLayout').onclick = () => {
  const lines = NODES.map(n => `  ${n.id.padEnd(10)} → pos: {x: ${Math.round(n.pos.x)}, y: ${Math.round(n.pos.y)}}`).join('\n');
  const txt = '// Current diagram layout — paste into NODES data if you want it permanent\n' + lines;
  navigator.clipboard.writeText(txt).then(() => {
    const b = $('#exportLayout');
    const orig = b.textContent;
    b.textContent = 'COPIED ✓';
    setTimeout(() => b.textContent = orig, 1400);
  });
  if (window.__dlog) window.__dlog('exported layout', NODES.length + ' nodes');
};
$('#resetLayout').onclick = () => {
  if (!confirm('Reset ALL edits — positions, names, added/removed connections, and chamber labels — to defaults?')) return;
  localStorage.removeItem('diag-layout');
  localStorage.removeItem(STORE_KEY);
  location.reload();
};

// ============ TOAST ============
function toast(msg, kind) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg;
  t.classList.toggle('err', kind === 'err');
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 1800);
}

// ============ SAFE COPY / EXPORT ============
// Clipboard API is blocked in iframes; fall back to a hidden textarea + execCommand,
// and finally to a data: URL download.
function safeCopy(text, label) {
  (async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast((label || 'Copied') + ' to clipboard');
      return;
    } catch(e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:-1000px;left:0;width:10px;height:10px;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) { toast((label || 'Copied') + ' to clipboard'); return; }
    } catch(e) {}
    // fall back: offer a download
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (label || 'diagram-export') + '.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Clipboard blocked — downloaded as file', 'err');
  })();
}

// Re-wire Export Layout to use safeCopy
$('#exportLayout').onclick = () => {
  const lines = NODES.map(n => `  ${n.id.padEnd(10)} → pos: {x: ${Math.round(n.pos.x)}, y: ${Math.round(n.pos.y)}}`).join('\n');
  const txt = '// Diagram layout — paste into NODES data if you want it permanent\n' + lines;
  safeCopy(txt, 'layout');
  if (window.__dlog) window.__dlog('exported layout', NODES.length + ' nodes');
};

// ============ EDIT TRAY ============
const tray = $('#edit-tray');
const trayNodes = $('#tray-nodes');
const trayEdges = $('#tray-edges');
const trayChambers = $('#tray-chambers');

// tab switching
tray.querySelectorAll('.tab').forEach(btn => {
  btn.onclick = () => {
    tray.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const t = btn.dataset.tab;
    $('#tray-nodes').style.display    = t === 'nodes'    ? 'block' : 'none';
    $('#tray-edges').style.display    = t === 'edges'    ? 'block' : 'none';
    $('#tray-chambers').style.display = t === 'chambers' ? 'block' : 'none';
  };
});

// minimize
$('#btn-tray-min').onclick = () => {
  const body = tray.querySelector('.body');
  const minned = body.style.display === 'none';
  body.style.display = minned ? '' : 'none';
  $('#btn-tray-min').textContent = minned ? '—' : '+';
};

function renderTrayNodes() {
  try {
  const rows = NODES.map(n => `
    <tr data-id="${n.id}">
      <td class="id-cell">${n.id}</td>
      <td><input type="text" data-f="label" value="${escAttr(n.label)}" placeholder="Label"></td>
      <td><input type="text" data-f="part"  value="${escAttr(n.part)}"  placeholder="Part #"></td>
      <td class="cat-cell">${n.category}</td>
      <td><button class="del" data-focus>Locate</button></td>
    </tr>
  `).join('');
  trayNodes.innerHTML = `
    <table class="node-tbl">
      <thead><tr>
        <th>ID</th><th>Label</th><th>Part / Model</th><th>Category</th><th></th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
  trayNodes.querySelectorAll('tbody tr[data-id]').forEach(tr => {
    const id = tr.dataset.id;
    if (!id) return;
    tr.querySelectorAll('input').forEach(inp => {
      inp.oninput = () => {
        const n = nodeById(id); if (!n) return;
        const field = inp.dataset.f;
        n[field] = inp.value;
        STORE.labels[id] = STORE.labels[id] || {};
        STORE.labels[id][field] = inp.value;
        persist();
        // re-render just this node + inspector
        renderNodes();
        if (state.selectedNodeId === id) selectNode(id);
      };
    });
    tr.querySelector('[data-focus]').onclick = () => {
      const n = nodeById(id);
      // pan to it
      state.panX = (n.pos.x + n.size.w/2) - VIEW_BASE.w/2;
      state.panY = (n.pos.y + n.size.h/2) - VIEW_BASE.h/2;
      applyZoom();
      selectNode(id);
    };
  });
  } catch(err) { console.error('[renderTrayNodes]', err.message, err.stack); }
}

function renderTrayEdges() {
  const layerOpts = LAYERS.map(L => `<option value="${L.id}">${L.name}</option>`).join('');
  const portOpts = NODES.map(n => {
    const opts = (n.ports || []).map(p =>
      `<option value="${n.id}.${p.id}">${n.label} · ${p.label || p.id}</option>`
    ).join('');
    return `<optgroup label="${escAttr(n.label)}">${opts}</optgroup>`;
  }).join('');

  const rows = cleanEdges.map((e, i) => {
    const L = LAYERS.find(L => L.id === e.layer);
    const color = L ? L.color : '#888';
    return `
      <tr data-idx="${i}">
        <td>
          <select data-f="layer">
            ${LAYERS.map(LL => `<option value="${LL.id}" ${LL.id===e.layer?'selected':''}>${LL.name}</option>`).join('')}
          </select>
          <span class="layer-dot" style="background:${color};"></span>
        </td>
        <td>
          <select data-f="from" style="min-width:180px;">
            ${portsSelect(e.from)}
          </select>
        </td>
        <td style="color:var(--fg-3);">→</td>
        <td>
          <select data-f="to" style="min-width:180px;">
            ${portsSelect(e.to)}
          </select>
        </td>
        <td><input type="text" data-f="label" value="${escAttr(e.label || '')}" placeholder="spec" style="width:100px;"></td>
        <td><button class="del">✕</button></td>
      </tr>
    `;
  }).join('');
  trayEdges.innerHTML = `
    <table class="edge-tbl">
      <thead><tr>
        <th>Layer</th><th>From</th><th></th><th>To</th><th>Label</th><th></th>
      </tr></thead>
      <tbody>${rows || `<tr><td colspan="6" style="text-align:center; color:var(--fg-3); padding:18px;">No connections. Click + Add connection above.</td></tr>`}</tbody>
    </table>
  `;
  trayEdges.querySelectorAll('tbody tr[data-idx]').forEach(tr => {
    const idx = +tr.dataset.idx;
    const e = cleanEdges[idx];
    if (!e) return;
    tr.querySelectorAll('select, input').forEach(inp => {
      inp.onchange = inp.oninput = () => {
        const f = inp.dataset.f;
        // find in EDGES array and update
        const targetIdx = EDGES.findIndex(x => edgeSig(x) === edgeSig(e));
        if (targetIdx < 0) return;
        EDGES[targetIdx][f] = inp.value;
        // If from/to/layer changed, need to update STORE.edges or STORE.removedEdges
        syncEdgesToStore();
        rebuildCleanEdges();
        renderEdges();
        if (inp.dataset.f !== 'label') renderTrayEdges(); // re-render the table dots
      };
    });
    tr.querySelector('.del').onclick = () => {
      const targetIdx = EDGES.findIndex(x => edgeSig(x) === edgeSig(e));
      if (targetIdx >= 0) EDGES.splice(targetIdx, 1);
      syncEdgesToStore();
      rebuildCleanEdges();
      renderEdges();
      renderTrayEdges();
    };
  });

  function portsSelect(val) {
    // allow free port id typed in (keep current selected even if unknown)
    let selHtml = '';
    let matched = false;
    NODES.forEach(n => {
      (n.ports || []).forEach(p => {
        const v = `${n.id}.${p.id}`;
        if (v === val) matched = true;
      });
    });
    if (!matched && val) selHtml = `<option value="${escAttr(val)}" selected>⚠ ${escAttr(val)}</option>`;
    const groups = NODES.map(n => {
      const opts = (n.ports || []).map(p => {
        const v = `${n.id}.${p.id}`;
        return `<option value="${v}" ${v===val?'selected':''}>${n.label} · ${p.label || p.id}</option>`;
      }).join('');
      return `<optgroup label="${escAttr(n.label)}">${opts}</optgroup>`;
    }).join('');
    return selHtml + groups;
  }
}

function renderTrayChambers() {
  const rows = CHAMBERS.map(c => `
    <tr data-id="${c.id}">
      <td style="color:var(--fg-3); width:80px;">${c.id}</td>
      <td><input type="text" data-f="label" value="${escAttr(c.label)}"></td>
    </tr>
  `).join('');
  trayChambers.innerHTML = `
    <table class="chamber-tbl">
      <thead><tr><th>ID</th><th>Label</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
  trayChambers.querySelectorAll('tbody tr[data-id]').forEach(tr => {
    const id = tr.dataset.id;
    if (!id) return;
    tr.querySelector('input').oninput = (e) => {
      const c = CHAMBERS.find(cc => cc.id === id); if (!c) return;
      c.label = e.target.value;
      STORE.chamberLabels[id] = e.target.value;
      persist();
      renderChambers();
    };
  });
}

function syncEdgesToStore() {
  // Rebuild STORE.edges + STORE.removedEdges based on current EDGES vs original set.
  // We treat EDGES as the source of truth right now; we don't have the original list
  // in memory anymore (it was mutated at load). So instead: store the FULL current
  // set as STORE.edges and clear removedEdges; next reload will load this set
  // minus the built-ins. Simplest safe approach: always store the current set.
  STORE.edges = EDGES.map(e => ({ layer: e.layer, from: e.from, to: e.to, label: e.label || '' }));
  STORE.removedEdges = []; // unused in this simpler model
  // Flag so reload logic knows to use STORE.edges directly
  STORE.edgesAuthoritative = true;
  persist();
}

// If a prior save made edges authoritative, replace EDGES wholesale on next load
if (STORE.edgesAuthoritative && Array.isArray(STORE.edges) && STORE.edges.length) {
  EDGES.splice(0, EDGES.length, ...STORE.edges.map(e => ({ ...e })));
  rebuildCleanEdges();
}

function escAttr(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Add-edge button: insert a blank row for user to wire up
$('#btn-add-edge').onclick = () => {
  // pick a sensible default: first layer, first two nodes' first ports
  const firstLayer = LAYERS[0].id;
  const a = NODES.find(n => n.ports && n.ports.length);
  const b = NODES.slice().reverse().find(n => n.ports && n.ports.length && n !== a);
  if (!a || !b) return toast('Need components with ports', 'err');
  EDGES.push({
    layer: firstLayer,
    from: `${a.id}.${a.ports[0].id}`,
    to:   `${b.id}.${b.ports[0].id}`,
    label: ''
  });
  syncEdgesToStore();
  rebuildCleanEdges();
  renderEdges();
  // switch to edges tab and render
  tray.querySelector('.tab[data-tab="edges"]').click();
  renderTrayEdges();
  toast('Connection added — set layer + endpoints');
};

// Export-data: dump full editable state (layout + labels + chambers + edges)
$('#btn-export-data').onclick = () => {
  const out = {
    layout: STORE.layout,
    labels: STORE.labels,
    chamberLabels: STORE.chamberLabels,
    edges: STORE.edges,
    exportedAt: new Date().toISOString()
  };
  const txt = JSON.stringify(out, null, 2);
  safeCopy(txt, 'diagram-state');
};

// Re-render tray whenever edit mode toggles on
const origEditHandler = $('#editMode').onchange;
$('#editMode').onchange = (e) => {
  if (origEditHandler) origEditHandler(e);
  if (e.target.checked) {
    renderTrayNodes();
    renderTrayEdges();
    renderTrayChambers();
    // ensure all layers are visually addressable
    svg.querySelectorAll('.layer').forEach(g => g.classList.remove('off'));
  } else {
    applyLayerVisibility();
    // clear selection highlight from inspector
    if (state.selectedNodeId) selectNode(state.selectedNodeId);
  }
};

// click outside nodes clears selection
svg.addEventListener('click', (e) => {
  if (e.target === svg || e.target.tagName === 'rect' && !e.target.closest('.node')) {
    window.__clearSel();
  }
});

// ============ INIT ============
renderLayerList();
renderChambers();
renderNodes();
renderEdges();
applyZoom();

})();
