// Slide 10: FlowCV Figure Studio live gallery of 12 representative plot types (from 30 production plots),
// Compare Groups multi-plot sync, and parameter / export controls.
(function () {
  const FIGS = (window.FIGS = window.FIGS || {});
  const FONT = "'Source Sans 3', system-ui, sans-serif";
  const INK = "#0f172a", MUTED = "#64748b", LINE = "#e2e8f0";
  const BLOOD = "#dc2626", TUMOR = "#2563eb";

  // Deterministic PRNG so scatter/violin/volcano mini-plots look crisp and never jitter
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function gauss(r) {
    return Math.sqrt(-2 * Math.log(Math.max(1e-6, r()))) * Math.cos(2 * Math.PI * r());
  }

  // FlowCV rainbow density stops & Viridis/Magma ramps
  const RAINBOW = [[0, [2, 12, 76]], [0.22, [0, 68, 200]], [0.44, [0, 205, 245]], [0.62, [0, 198, 96]], [0.78, [255, 224, 0]], [0.91, [255, 128, 0]], [1, [224, 0, 0]]];
  const VIRIDIS = [[0, [68, 1, 84]], [0.25, [59, 82, 139]], [0.5, [33, 145, 140]], [0.75, [94, 201, 98]], [1, [253, 231, 37]]];
  const MAGMA = [[0, [14, 11, 36]], [0.28, [88, 22, 124]], [0.55, [182, 54, 121]], [0.8, [251, 136, 97]], [1, [252, 253, 191]]];
  function ramp(stops, t) {
    t = Math.max(0, Math.min(1, t));
    let i = 0;
    while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
    const [s0, a] = stops[i], [s1, b] = stops[i + 1], f = (t - s0) / (s1 - s0);
    return `rgb(${Math.round(a[0] + (b[0] - a[0]) * f)},${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)})`;
  }

  function axesBox(x, px, py, pw, ph) {
    x.strokeStyle = "#94a3b8"; x.lineWidth = 1.2;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px, py + ph); x.lineTo(px + pw, py + ph); x.stroke();
  }

  // 12 crisp cytometry plot drawers (each draws inside inner plot rect px,py,pw,ph)
  function drawDensity(x, px, py, pw, ph) {
    axesBox(x, px, py, pw, ph);
    const r = rng(101);
    const centers = [[0.24, 0.24, 0.08, 0.08, 260], [0.74, 0.25, 0.11, 0.07, 170], [0.26, 0.72, 0.08, 0.11, 160], [0.72, 0.72, 0.10, 0.10, 95]];
    const pts = [];
    centers.forEach(([cx, cy, sx, sy, n]) => {
      for (let i = 0; i < n; i++) {
        const u = cx + gauss(r) * sx, v = cy + gauss(r) * sy;
        if (u > 0.04 && u < 0.96 && v > 0.04 && v < 0.96) {
          const d = Math.hypot((u - cx) / sx, (v - cy) / sy);
          pts.push([u, v, Math.exp(-0.55 * d * d)]);
        }
      }
    });
    pts.sort((a, b) => a[2] - b[2]);
    for (const [u, v, d] of pts) {
      x.fillStyle = ramp(RAINBOW, d);
      x.beginPath(); x.arc(px + u * pw, py + (1 - v) * ph, 1.85, 0, 2 * Math.PI); x.fill();
    }
  }

  function drawContour(x, px, py, pw, ph) {
    axesBox(x, px, py, pw, ph);
    const r = rng(202);
    for (let i = 0; i < 110; i++) {
      const u = 0.08 + r() * 0.84, v = 0.08 + r() * 0.84;
      x.fillStyle = "rgba(100,116,139,0.28)";
      x.beginPath(); x.arc(px + u * pw, py + (1 - v) * ph, 1.3, 0, 2 * Math.PI); x.fill();
    }
    const blobs = [
      { cx: 0.30, cy: 0.34, rx: 0.19, ry: 0.16, rot: -0.25, col: "#2563eb" },
      { cx: 0.70, cy: 0.66, rx: 0.21, ry: 0.15, rot: 0.35, col: "#7c3aed" },
    ];
    blobs.forEach((b) => {
      [1.0, 0.74, 0.50, 0.28].forEach((k, idx) => {
        x.save();
        x.translate(px + b.cx * pw, py + (1 - b.cy) * ph);
        x.rotate(b.rot);
        x.fillStyle = b.col;
        x.globalAlpha = 0.07 + idx * 0.08;
        x.beginPath(); x.ellipse(0, 0, b.rx * pw * k, b.ry * ph * k, 0, 0, 2 * Math.PI); x.fill();
        x.globalAlpha = 0.45 + idx * 0.16;
        x.strokeStyle = b.col; x.lineWidth = 1.25; x.stroke();
        x.restore();
      });
    });
  }

  function draw3dUmap(x, px, py, pw, ph) {
    // Subtle 3D axes triad
    const ox = px + pw * 0.18, oy = py + ph * 0.82;
    x.strokeStyle = "#cbd5e1"; x.lineWidth = 1.2;
    [[ox, oy - ph * 0.64], [ox + pw * 0.66, oy + ph * 0.08], [ox + pw * 0.26, oy - ph * 0.24]].forEach(([tx, ty]) => {
      x.beginPath(); x.moveTo(ox, oy); x.lineTo(tx, ty); x.stroke();
    });
    const r = rng(303);
    const clusters = [
      [0.34, 0.34, "#0891b2", 120], [0.52, 0.54, "#2563eb", 110],
      [0.72, 0.64, "#16a34a", 120], [0.78, 0.34, "#7c3aed", 130], [0.46, 0.76, "#d97706", 75],
    ];
    clusters.forEach(([cx, cy, col, n]) => {
      x.fillStyle = col;
      for (let i = 0; i < n; i++) {
        const u = cx + gauss(r) * 0.075, v = cy + gauss(r) * 0.075;
        if (u > 0.08 && u < 0.94 && v > 0.08 && v < 0.94) {
          x.globalAlpha = 0.45 + r() * 0.5;
          x.beginPath(); x.arc(px + u * pw, py + (1 - v) * ph, 1.9, 0, 2 * Math.PI); x.fill();
        }
      }
    });
    x.globalAlpha = 1;
  }

  function drawHistogram(x, px, py, pw, ph) {
    axesBox(x, px, py, pw, ph);
    const drawCurve = (peaks, col) => {
      const N = 64, ys = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        let val = 0;
        peaks.forEach(([m, s, a]) => { val += a * Math.exp(-0.5 * ((u - m) / s) ** 2); });
        ys.push(val);
      }
      x.beginPath(); x.moveTo(px, py + ph);
      ys.forEach((v, i) => x.lineTo(px + (i / N) * pw, py + ph - v * ph * 0.84));
      x.lineTo(px + pw, py + ph); x.closePath();
      x.fillStyle = col; x.globalAlpha = 0.22; x.fill();
      x.globalAlpha = 1; x.strokeStyle = col; x.lineWidth = 2;
      x.beginPath();
      ys.forEach((v, i) => { const gx = px + (i / N) * pw, gy = py + ph - v * ph * 0.84; i ? x.lineTo(gx, gy) : x.moveTo(gx, gy); });
      x.stroke();
    };
    drawCurve([[0.24, 0.09, 0.92], [0.68, 0.12, 0.22]], BLOOD);
    drawCurve([[0.26, 0.09, 0.34], [0.72, 0.13, 0.88]], TUMOR);
    x.strokeStyle = "#334155"; x.lineWidth = 1.2; x.setLineDash([4, 3]);
    x.beginPath(); x.moveTo(px + pw * 0.47, py + 4); x.lineTo(px + pw * 0.47, py + ph); x.stroke();
    x.setLineDash([]);
  }

  function drawHeatmap(x, px, py, pw, ph, useMagma) {
    const rows = 5, cols = 6, cw = (pw - 18) / cols, ch = ph / rows;
    const mat = [
      [0.88, 0.18, 0.20, 0.15, 0.12, 0.10],
      [0.18, 0.82, 0.65, 0.22, 0.35, 0.18],
      [0.10, 0.22, 0.92, 0.28, 0.25, 0.15],
      [0.12, 0.78, 0.32, 0.86, 0.78, 0.26],
      [0.08, 0.85, 0.26, 0.82, 0.96, 0.90],
    ];
    const stops = useMagma ? MAGMA : VIRIDIS;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      x.fillStyle = ramp(stops, mat[r][c]);
      x.fillRect(px + c * cw, py + r * ch, cw - 1.5, ch - 1.5);
    }
    const bx = px + pw - 10;
    for (let i = 0; i < ph; i++) {
      x.fillStyle = ramp(stops, 1 - i / ph);
      x.fillRect(bx, py + i, 8, 1.5);
    }
  }

  function drawDotPlot(x, px, py, pw, ph, useMagma) {
    const rows = 4, cols = 6, cw = pw / cols, ch = ph / rows;
    const vals = [
      [[0.9, 0.9], [0.2, 0.2], [0.3, 0.2], [0.1, 0.2], [0.2, 0.1], [0.1, 0.1]],
      [[0.2, 0.3], [0.8, 0.8], [0.7, 0.6], [0.3, 0.2], [0.4, 0.4], [0.2, 0.2]],
      [[0.1, 0.1], [0.7, 0.7], [0.3, 0.3], [0.9, 0.85], [0.8, 0.82], [0.3, 0.3]],
      [[0.1, 0.1], [0.85, 0.8], [0.2, 0.3], [0.85, 0.8], [0.98, 0.95], [0.92, 0.9]],
    ];
    const stops = useMagma ? MAGMA : VIRIDIS;
    x.strokeStyle = "#f1f5f9"; x.lineWidth = 1;
    for (let r = 0; r < rows; r++) {
      const cy = py + (r + 0.5) * ch;
      x.beginPath(); x.moveTo(px, cy); x.lineTo(px + pw, cy); x.stroke();
      for (let c = 0; c < cols; c++) {
        const [expr, pct] = vals[r][c];
        x.fillStyle = ramp(stops, expr);
        x.beginPath(); x.arc(px + (c + 0.5) * cw, cy, 2.5 + pct * 7.8, 0, 2 * Math.PI); x.fill();
      }
    }
  }

  function drawViolin(x, px, py, pw, ph) {
    axesBox(x, px, py, pw, ph);
    const groups = [
      { cx: 0.22, col: BLOOD, m: 0.30, s: 0.14 },
      { cx: 0.48, col: "#0891b2", m: 0.52, s: 0.16 },
      { cx: 0.76, col: TUMOR, m: 0.72, s: 0.13 },
    ];
    groups.forEach((g) => {
      const gx = px + g.cx * pw, mw = pw * 0.11;
      x.beginPath();
      for (let i = 0; i <= 28; i++) {
        const u = 0.06 + (i / 28) * 0.88;
        const w = mw * Math.exp(-0.5 * ((u - g.m) / g.s) ** 2);
        const y = py + (1 - u) * ph;
        i ? x.lineTo(gx + w, y) : x.moveTo(gx + w, y);
      }
      for (let i = 28; i >= 0; i--) {
        const u = 0.06 + (i / 28) * 0.88;
        const w = mw * Math.exp(-0.5 * ((u - g.m) / g.s) ** 2);
        x.lineTo(gx - w, py + (1 - u) * ph);
      }
      x.closePath();
      x.fillStyle = g.col; x.globalAlpha = 0.24; x.fill();
      x.globalAlpha = 1; x.strokeStyle = g.col; x.lineWidth = 1.6; x.stroke();
      const my = py + (1 - g.m) * ph;
      x.fillStyle = "#fff"; x.fillRect(gx - 4, my - 10, 8, 20);
      x.strokeStyle = INK; x.lineWidth = 1.4; x.strokeRect(gx - 4, my - 10, 8, 20);
      x.beginPath(); x.moveTo(gx - 4, my); x.lineTo(gx + 4, my); x.stroke();
    });
  }

  function drawStacked(x, px, py, pw, ph) {
    const cols = ["#7199c3", "#d88a16", "#087f98", "#245ebe", "#288e5d", "#7c3aed"];
    const rows = [
      [0.08, 0.12, 0.45, 0.20, 0.10, 0.05],
      [0.04, 0.06, 0.14, 0.12, 0.32, 0.32],
      [0.03, 0.05, 0.08, 0.09, 0.34, 0.41],
    ];
    const bh = 24, gap = 14, y0 = py + (ph - (rows.length * bh + (rows.length - 1) * gap)) / 2;
    rows.forEach((vals, r) => {
      let cur = px + 6;
      const totW = pw - 12, ry = y0 + r * (bh + gap);
      vals.forEach((v, i) => {
        const w = v * totW;
        x.fillStyle = cols[i];
        x.fillRect(cur, ry, Math.max(1, w - 1.5), bh);
        cur += w;
      });
    });
  }

  function drawDumbbell(x, px, py, pw, ph) {
    axesBox(x, px, py, pw, ph);
    const items = [[0.78, 0.18], [0.10, 0.86], [0.46, 0.24], [0.22, 0.56]];
    items.forEach(([b, t], i) => {
      const cy = py + ph * (0.18 + i * 0.22);
      const xb = px + 8 + b * (pw - 16), xt = px + 8 + t * (pw - 16);
      x.strokeStyle = t > b ? "rgba(37,99,235,0.55)" : "rgba(220,38,38,0.55)";
      x.lineWidth = 3.2; x.lineCap = "round";
      x.beginPath(); x.moveTo(xb, cy); x.lineTo(xt, cy); x.stroke();
      [[xb, BLOOD], [xt, TUMOR]].forEach(([cx, col]) => {
        x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 5.2, 0, 2 * Math.PI); x.fill();
        x.strokeStyle = "#fff"; x.lineWidth = 1.5; x.stroke();
      });
    });
  }

  function drawVolcano(x, px, py, pw, ph) {
    axesBox(x, px, py, pw, ph);
    x.strokeStyle = "#cbd5e1"; x.lineWidth = 1; x.setLineDash([3, 3]);
    x.beginPath();
    x.moveTo(px + pw * 0.5, py); x.lineTo(px + pw * 0.5, py + ph);
    x.moveTo(px, py + ph * 0.62); x.lineTo(px + pw, py + ph * 0.62);
    x.stroke(); x.setLineDash([]);
    const r = rng(404);
    for (let i = 0; i < 120; i++) {
      const fc = gauss(r) * 0.24;
      const u = 0.5 + fc;
      const v = Math.min(0.94, Math.abs(fc) * 1.45 + r() * 0.42);
      if (u < 0.04 || u > 0.96 || v < 0.04) continue;
      const sig = v > 0.38 && Math.abs(fc) > 0.14;
      x.fillStyle = sig ? (fc > 0 ? "#dc2626" : "#2563eb") : "#94a3b8";
      x.globalAlpha = sig ? 0.9 : 0.45;
      x.beginPath(); x.arc(px + u * pw, py + (1 - v) * ph, sig ? 2.5 : 1.7, 0, 2 * Math.PI); x.fill();
    }
    x.globalAlpha = 1;
  }

  function drawForest(x, px, py, pw, ph) {
    const mid = px + pw * 0.46;
    x.strokeStyle = "#94a3b8"; x.lineWidth = 1.2; x.setLineDash([4, 3]);
    x.beginPath(); x.moveTo(mid, py + 4); x.lineTo(mid, py + ph - 4); x.stroke(); x.setLineDash([]);
    const rows = [
      [0.64, 0.88, 0.76, "#2563eb"], [0.54, 0.78, 0.66, "#2563eb"],
      [0.36, 0.58, 0.47, "#64748b"], [0.16, 0.38, 0.27, "#dc2626"], [0.12, 0.32, 0.22, "#dc2626"],
    ];
    rows.forEach(([lo, hi, est, col], i) => {
      const cy = py + ph * (0.14 + i * 0.18);
      x.strokeStyle = col; x.lineWidth = 2;
      x.beginPath(); x.moveTo(px + lo * pw, cy); x.lineTo(px + hi * pw, cy); x.stroke();
      x.fillStyle = col;
      x.fillRect(px + est * pw - 4.5, cy - 4.5, 9, 9);
    });
  }

  function drawSomTree(x, px, py, pw, ph) {
    const nodes = [
      [0.50, 0.50, 12, "#2563eb"], [0.28, 0.32, 10, "#0891b2"], [0.16, 0.56, 8, "#67e8f9"],
      [0.32, 0.76, 9, "#7199c3"], [0.72, 0.34, 11, "#7c3aed"], [0.84, 0.58, 12, "#8551c5"],
      [0.70, 0.76, 10, "#288e5d"], [0.52, 0.20, 8, "#d97706"], [0.86, 0.22, 7, "#db2777"],
    ];
    const edges = [[0, 1], [1, 2], [1, 3], [0, 4], [4, 5], [4, 6], [0, 7], [4, 8]];
    x.strokeStyle = "#94a3b8"; x.lineWidth = 2;
    edges.forEach(([a, b]) => {
      x.beginPath();
      x.moveTo(px + nodes[a][0] * pw, py + nodes[a][1] * ph);
      x.lineTo(px + nodes[b][0] * pw, py + nodes[b][1] * ph);
      x.stroke();
    });
    nodes.forEach(([u, v, rad, col]) => {
      x.fillStyle = col;
      x.beginPath(); x.arc(px + u * pw, py + v * ph, rad, 0, 2 * Math.PI); x.fill();
      x.strokeStyle = "#fff"; x.lineWidth = 2; x.stroke();
    });
  }

  const TILES = [
    { title: "Density Plot", fam: "Single-cell", col: "#2563eb", draw: drawDensity },
    { title: "Contour", fam: "Single-cell", col: "#2563eb", draw: drawContour },
    { title: "3D UMAP / Scatter", fam: "3D Embedding", col: "#2563eb", draw: draw3dUmap, grouped: true },
    { title: "Overlay Histogram", fam: "Expression", col: "#059669", draw: drawHistogram, grouped: true },
    { title: "Marker Heatmap", fam: "Expression", col: "#059669", draw: drawHeatmap },
    { title: "Biological Dot Plot", fam: "Expression", col: "#059669", draw: drawDotPlot },
    { title: "Violin & Boxplot", fam: "Abundance", col: "#7c3aed", draw: drawViolin, grouped: true },
    { title: "Stacked Composition", fam: "Abundance", col: "#7c3aed", draw: drawStacked, grouped: true },
    { title: "Paired Dumbbell", fam: "Abundance", col: "#7c3aed", draw: drawDumbbell },
    { title: "Volcano Plot", fam: "Differential", col: "#d97706", draw: drawVolcano },
    { title: "Forest Plot", fam: "Statistics", col: "#d97706", draw: drawForest },
    { title: "SOM / Gating Tree", fam: "Hierarchy", col: "#db2777", draw: drawSomTree },
  ];

  function drawGallery(cv, step) {
    if (!cv) return;
    const W = parseFloat(cv.style.width), H = parseFloat(cv.style.height), k = cv.width / W;
    const x = cv.getContext("2d");
    x.setTransform(k, 0, 0, k, 0, 0);
    x.clearRect(0, 0, W, H);

    // Light FlowCV studio background + dot grid
    x.fillStyle = "#f8fafc";
    x.fillRect(0, 0, W, H);
    x.fillStyle = "#dce5f0";
    for (let gx = 18; gx < W; gx += 22) for (let gy = 54; gy < H - 46; gy += 22) x.fillRect(gx, gy, 1.5, 1.5);

    // Top Studio Chrome bar
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, W, 46);
    x.strokeStyle = LINE; x.lineWidth = 1;
    x.beginPath(); x.moveTo(0, 46); x.lineTo(W, 46); x.stroke();

    x.font = `800 15px ${FONT}`; x.fillStyle = "#2563eb"; x.textAlign = "left"; x.textBaseline = "middle";
    x.fillText("FlowCV", 20, 23);
    x.fillStyle = "#94a3b8"; x.font = `600 15px ${FONT}`; x.fillText("/", 78, 23);
    x.fillStyle = INK; x.font = `700 15px ${FONT}`; x.fillText("Figure Studio · Plot Gallery", 92, 23);

    // Right status pill in studio header
    const pillTxt = step === 1 ? "Compare Group active · 4 panels synced" : step === 2 ? "All parameters editable · Ready for AI Assistant" : "30 native plot types · 6 families";
    x.font = `700 13px ${FONT}`;
    const pw0 = x.measureText(pillTxt).width + 24;
    x.fillStyle = step === 1 ? "#eff6ff" : step === 2 ? "#f0fdf4" : "#f1f5f9";
    x.strokeStyle = step === 1 ? "#93c5fd" : step === 2 ? "#86efac" : "#cbd5e1";
    x.beginPath(); x.roundRect(W - pw0 - 18, 10, pw0, 26, 999); x.fill(); x.stroke();
    x.fillStyle = step === 1 ? "#1d4ed8" : step === 2 ? "#15803d" : "#475569";
    x.textAlign = "center";
    x.fillText(pillTxt, W - pw0 / 2 - 18, 23);

    // 4 x 3 mini-plot tiles
    const COLS = 4, ROWS = 3, padX = 24, padTop = 60, padBot = 60, gapX = 16, gapY = 14;
    const tw = (W - 2 * padX - (COLS - 1) * gapX) / COLS;
    const th = (H - padTop - padBot - (ROWS - 1) * gapY) / ROWS;

    TILES.forEach((tile, idx) => {
      const c = idx % COLS, r = Math.floor(idx / COLS);
      const tx = padX + c * (tw + gapX), ty = padTop + r * (th + gapY);
      const dimmed = step === 1 && !tile.grouped;
      x.save();
      x.globalAlpha = dimmed ? 0.42 : 1;

      // Tile card
      x.shadowColor = step === 1 && tile.grouped ? "rgba(37,99,235,0.16)" : "rgba(15,23,42,0.06)";
      x.shadowBlur = step === 1 && tile.grouped ? 16 : 8;
      x.shadowOffsetY = 3;
      x.fillStyle = "#ffffff";
      x.strokeStyle = step === 1 && tile.grouped ? "#3b82f6" : "#dbe4ee";
      x.lineWidth = step === 1 && tile.grouped ? 2 : 1.2;
      x.beginPath(); x.roundRect(tx, ty, tw, th, 11); x.fill();
      x.shadowColor = "transparent"; x.stroke();

      // Tile title + tiny family pill
      x.fillStyle = tile.col;
      x.beginPath(); x.arc(tx + 14, ty + 18, 4, 0, 2 * Math.PI); x.fill();
      x.fillStyle = INK; x.font = `700 13.5px ${FONT}`; x.textAlign = "left"; x.textBaseline = "middle";
      x.fillText(tile.title, tx + 24, ty + 18);
      x.fillStyle = MUTED; x.font = `600 11px ${FONT}`; x.textAlign = "right";
      x.fillText(tile.fam, tx + tw - 11, ty + 18);

      // Draw actual mini-plot inside tile
      tile.draw(x, tx + 14, ty + 32, tw - 28, th - 42, step === 2);
      x.restore();
    });

    // Step 1: FlowCV Compare Group selection frame around the right 2x2 panels (cols 2..3, rows 0..1)
    if (step === 1) {
      const gx = padX + 2 * (tw + gapX) - 9;
      const gy = padTop - 9;
      const gw = 2 * tw + gapX + 18;
      const gh = 2 * th + gapY + 18;
      x.save();
      x.fillStyle = "rgba(37, 99, 235, 0.06)";
      x.strokeStyle = "#2563eb";
      x.lineWidth = 2.4;
      x.setLineDash([8, 5]);
      x.beginPath(); x.roundRect(gx, gy, gw, gh, 15); x.fill(); x.stroke();
      x.setLineDash([]);

      // 4 crisp corner handles
      [[gx, gy], [gx + gw, gy], [gx, gy + gh], [gx + gw, gy + gh]].forEach(([hx, hy]) => {
        x.fillStyle = "#ffffff"; x.strokeStyle = "#2563eb"; x.lineWidth = 2;
        x.fillRect(hx - 4.5, hy - 4.5, 9, 9); x.strokeRect(hx - 4.5, hy - 4.5, 9, 9);
      });

      // Floating FlowCV sync badge on top edge of group
      const label = "Compare Group · Synced palette, axes & auto-permute";
      x.font = `700 13px ${FONT}`;
      const lw = x.measureText(label).width + 22;
      const lx = gx + gw / 2 - lw / 2, ly = gy - 13;
      x.fillStyle = "#2563eb";
      x.beginPath(); x.roundRect(lx, ly, lw, 26, 999); x.fill();
      x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText(label, gx + gw / 2, ly + 13);
      x.restore();
    }

    // Bottom FlowCV parameter & export bar (subtle at steps 0-1, highlighted at step 2)
    const barY = H - 46;
    x.fillStyle = step === 2 ? "#eff6ff" : "#ffffff";
    x.fillRect(0, barY, W, 46);
    x.strokeStyle = step === 2 ? "#93c5fd" : LINE; x.lineWidth = step === 2 ? 1.5 : 1;
    x.beginPath(); x.moveTo(0, barY); x.lineTo(W, barY); x.stroke();

    const chips = [
      ["Scales", "arcsinh · logicle · linear"],
      ["Sync", "Copy palette · Lock axes"],
      ["Layouts", "Templates · PDF / sample"],
      ["Export", "SVG · PDF · .pptx · .pzfx · 3D HTML"],
    ];
    const chipW = (W - 48 - 30) / chips.length;
    chips.forEach(([kLab, vLab], i) => {
      const cx = 24 + i * (chipW + 10), cy = barY + 8;
      x.fillStyle = step === 2 ? "#ffffff" : "#f8fafc";
      x.strokeStyle = step === 2 ? "#93c5fd" : "#e2e8f0";
      x.lineWidth = 1;
      x.beginPath(); x.roundRect(cx, cy, chipW, 30, 8); x.fill(); x.stroke();
      x.font = `800 11.5px ${FONT}`; x.fillStyle = step === 2 ? "#1d4ed8" : "#64748b";
      x.textAlign = "left"; x.textBaseline = "middle";
      x.fillText(kLab.toUpperCase(), cx + 10, cy + 15);
      const kw = x.measureText(kLab.toUpperCase()).width;
      x.font = `600 12.5px ${FONT}`; x.fillStyle = INK;
      x.fillText(vLab, cx + 18 + kw, cy + 15);
    });
  }

  FIGS["s-figstudio"] = {
    init(el) {
      this.cv = el.querySelector("#fs-gallery-cv");
      this.cards = [...el.querySelectorAll(".fs-card")];
      this.n = 0;
    },
    enter() { drawGallery(this.cv, this.n); },
    step(n) {
      this.n = Math.max(0, Math.min(n, 2));
      this.cards.forEach((c, i) => { c.classList.toggle("on", i === this.n); c.classList.toggle("done", i < this.n); });
      drawGallery(this.cv, this.n);
    },
  };
})();
