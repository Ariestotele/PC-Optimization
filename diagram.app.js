<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>PC Setup — 3D Visualization</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="shared/suite.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  html, body { height: 100%; overflow: hidden; }
  .stage { height: calc(100vh - 48px); display: grid; grid-template-columns: 1fr 340px; }
  #canvas-wrap { position: relative; background: var(--bg-0); border-right: 1px solid var(--line); }
  #three-canvas { display: block; width: 100%; height: 100%; cursor: grab; }

  /* Floating controls */
  .controls-pane {
    position: absolute;
    top: 16px;
    left: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    z-index: 10;
    pointer-events: none;
  }
  .control-group {
    pointer-events: auto;
    background: rgba(17, 20, 24, 0.9);
    backdrop-filter: blur(6px);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .control-group .cg-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    color: var(--fg-3);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 2px;
  }
  .toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--fg-1);
    cursor: pointer;
    user-select: none;
    padding: 2px 0;
  }
  .toggle:hover { color: var(--fg-0); }
  .toggle input { display: none; }
  .toggle .box {
    width: 22px; height: 12px; background: var(--bg-0); border: 1px solid var(--line-2);
    border-radius: 6px; position: relative; transition: background 150ms;
  }
  .toggle .box::after {
    content: ''; position: absolute; top: 1px; left: 1px;
    width: 8px; height: 8px; background: var(--fg-2); border-radius: 50%; transition: all 150ms;
  }
  .toggle input:checked + .box { background: var(--accent-wash); border-color: var(--accent-dim); }
  .toggle input:checked + .box::after { left: 12px; background: var(--accent); }

  .pill-row { display: flex; gap: 4px; }
  .pill {
    flex: 1;
    padding: 4px 8px;
    background: var(--bg-0);
    border: 1px solid var(--line-2);
    border-radius: 3px;
    color: var(--fg-1);
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    cursor: pointer;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: all 120ms;
  }
  .pill:hover { color: var(--fg-0); }
  .pill.on { background: var(--accent); color: #1a0d08; border-color: var(--accent); font-weight: 600; }

  /* Camera preset pane */
  .cam-pane {
    position: absolute;
    bottom: 16px;
    left: 16px;
    display: flex;
    gap: 4px;
    z-index: 10;
  }

  /* Hover label */
  #hover-label {
    position: fixed;
    pointer-events: none;
    background: rgba(11, 13, 16, 0.95);
    border: 1px solid var(--accent-dim);
    border-radius: var(--radius);
    padding: 8px 10px;
    z-index: 100;
    max-width: 260px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.5);
  }
  #hover-label .lbl-eyebrow {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    letter-spacing: 0.1em;
    color: var(--accent);
    text-transform: uppercase;
  }
  #hover-label .lbl-name {
    font-size: 13px;
    color: var(--fg-0);
    margin-top: 2px;
    font-weight: 500;
  }
  #hover-label .lbl-hint {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    color: var(--fg-3);
    margin-top: 4px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* Inspector */
  .inspector {
    background: var(--bg-1);
    padding: 20px;
    overflow-y: auto;
    height: 100%;
  }
  .inspector .ins-empty { color: var(--fg-2); }
  .inspector .ins-empty p { font-size: 13px; line-height: 1.55; margin: 10px 0 18px; }
  .inspector .ins-hint {
    font-size: 11px; color: var(--fg-3); line-height: 1.8;
    padding-top: 14px; border-top: 1px solid var(--line);
  }
  .inspector h3 {
    font-size: 18px;
    font-weight: 600;
    margin: 8px 0 16px;
    letter-spacing: -0.01em;
  }
  .ins-head { display: flex; align-items: center; justify-content: space-between; }
  .ins-specs { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
  .ins-specs td {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    padding: 6px 0;
    border-bottom: 1px solid var(--line);
  }
  .ins-specs td:first-child { color: var(--fg-3); width: 40%; letter-spacing: 0.04em; }
  .ins-specs td:last-child { color: var(--fg-0); }
  .ins-notes {
    padding: 10px 12px;
    background: var(--bg-0);
    border-left: 2px solid var(--accent);
    margin-bottom: 14px;
    font-size: 12px;
    color: var(--fg-1);
    line-height: 1.55;
  }
  .ins-notes .eyebrow { color: var(--accent); margin-bottom: 4px; display: block; }

  /* Tweaks panel (host-driven edit mode) */
  .tweaks-panel {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 260px;
    background: rgba(17, 20, 24, 0.95);
    backdrop-filter: blur(8px);
    border: 1px solid var(--accent-dim);
    border-radius: var(--radius-lg);
    padding: 16px;
    z-index: 200;
    display: none;
    box-shadow: 0 10px 30px rgba(0,0,0,0.6);
  }
  .tweaks-panel.active { display: flex; flex-direction: column; gap: 12px; }
  .tweaks-panel h4 {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    margin: 0;
    color: var(--accent);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .legend {
    position: absolute;
    bottom: 16px;
    right: 16px;
    padding: 10px 12px;
    background: rgba(17, 20, 24, 0.9);
    backdrop-filter: blur(6px);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    z-index: 10;
  }
  .legend-item { display: flex; align-items: center; gap: 6px; color: var(--fg-2); }
  .legend-dot { width: 8px; height: 8px; border-radius: 2px; }
</style>
</head>
<body data-screen-label="02 3D View">

<nav class="suite-nav">
  <a class="brand" href="index.html">
    <span class="glyph"></span>
    PC.SETUP
    <span class="sub">// i5-13600KF · 7900 XTX · Lancool III</span>
  </a>
  <div class="links">
    <a href="index.html">Overview</a>
    <a href="tracker.html">Tracker</a>
    <a href="build3d.html" class="active">3D View</a>
    <a href="diagram.html">Diagram</a>
  </div>
  <div class="meta">THREE.JS · MATTE LOW-POLY</div>
</nav>

<div class="stage">
  <div id="canvas-wrap">
    <canvas id="three-canvas"></canvas>

    <div class="controls-pane">
      <div class="control-group">
        <div class="cg-label">Layers</div>
        <label class="toggle"><input type="checkbox" id="t-fans" checked><span class="box"></span>Spinning fans</label>
        <label class="toggle"><input type="checkbox" id="t-airflow" checked><span class="box"></span>Airflow arrows</label>
        <label class="toggle"><input type="checkbox" id="t-heat"><span class="box"></span>Thermal heatmap</label>
        <label class="toggle"><input type="checkbox" id="t-cables"><span class="box"></span>Cable routing</label>
        <label class="toggle"><input type="checkbox" id="t-explode"><span class="box"></span>Exploded view</label>
      </div>
      <div class="control-group">
        <div class="cg-label">Style</div>
        <div class="pill-row">
          <button class="pill on" data-style="matte">Matte</button>
          <button class="pill" data-style="wire">Wire</button>
          <button class="pill" data-style="xray">X-ray</button>
        </div>
      </div>
    </div>

    <div class="cam-pane">
      <button class="pill" onclick="window.__resetCamera()">Reset</button>
      <button class="pill" onclick="window.__snapFront()">Front</button>
      <button class="pill" onclick="window.__snapSide()">Side</button>
      <button class="pill" onclick="window.__snapTop()">Top</button>
    </div>

    <div class="legend">
      <div class="legend-item"><span class="legend-dot" style="background:#6b8fa8"></span>Intake</div>
      <div class="legend-item"><span class="legend-dot" style="background:#c9665a"></span>Exhaust</div>
      <div class="legend-item"><span class="legend-dot" style="background:#d97757"></span>Accent</div>
    </div>

    <div id="hover-label" style="display:none"></div>
  </div>

  <aside id="inspector" class="inspector"></aside>
</div>

<div class="tweaks-panel" id="tweaksPanel">
  <h4>Tweaks · 3D View</h4>
  <label class="toggle"><input type="checkbox" id="tw-dense"><span class="box"></span>Dense annotations</label>
  <label class="toggle"><input type="checkbox" id="tw-spin-fast"><span class="box"></span>Fast fan spin</label>
  <label class="toggle"><input type="checkbox" id="tw-pulse-heat" checked><span class="box"></span>Pulsing heatmap</label>
  <div>
    <div class="cg-label" style="font-family:'JetBrains Mono',monospace;font-size:9px;color:var(--fg-3);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:6px">Accent hue</div>
    <div class="pill-row">
      <button class="pill on" data-accent="#d97757">Terracotta</button>
      <button class="pill" data-accent="#7fae7d">Sage</button>
      <button class="pill" data-accent="#6b8fa8">Steel</button>
    </div>
  </div>
</div>

<script>
  // Tweak defaults (host-rewritable)
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "dense": false,
    "spinFast": false,
    "pulseHeat": true,
    "accent": "#d97757"
  }/*EDITMODE-END*/;
</script>

<script src="https://unpkg.com/three@0.128.0/build/three.min.js"></script>
<script src="https://unpkg.com/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
<script src="shared/debug-logger.js"></script>
<script src="build3d.scene.js"></script>

<script>
  // Wire up layer toggles
  const apply = (patch) => window.__applyTweaks(patch);
  document.getElementById('t-fans').addEventListener('change', e => apply({fans: e.target.checked}));
  document.getElementById('t-airflow').addEventListener('change', e => apply({airflow: e.target.checked}));
  document.getElementById('t-heat').addEventListener('change', e => apply({heatmap: e.target.checked}));
  document.getElementById('t-cables').addEventListener('change', e => apply({cables: e.target.checked}));
  document.getElementById('t-explode').addEventListener('change', e => apply({explode: e.target.checked}));

  document.querySelectorAll('.pill[data-style]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pill[data-style]').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      apply({style: btn.dataset.style});
    });
  });

  // Tweaks (edit mode)
  const panel = document.getElementById('tweaksPanel');
  window.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.type === '__activate_edit_mode') panel.classList.add('active');
    if (d.type === '__deactivate_edit_mode') panel.classList.remove('active');
  });
  window.parent.postMessage({type: '__edit_mode_available'}, '*');

  // Accent swaps
  document.querySelectorAll('.pill[data-accent]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pill[data-accent]').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const c = btn.dataset.accent;
      document.documentElement.style.setProperty('--accent', c);
      window.parent.postMessage({type: '__edit_mode_set_keys', edits: {accent: c}}, '*');
    });
  });
</script>

</body>
</html>
