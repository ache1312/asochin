// ccRCC slides for index-en-spectral.html (10 Nov 2026), loaded after figs.js and before deck.js.
// s-rccres  (slide 15): tumor CD8 T cells patient by patient along the exhaustion path (rcc-patients.js).
// s-rcccomp (backup):   blood vs tumor composition, each tissue clustered separately, 2D/3D maps (rcc-separate.js).
// Overrides figs.js FIGS["s-rccres"] for this deck only; the other decks keep their own slide.
(function () {
  const FIGS = (window.FIGS = window.FIGS || {});
  const FONT = "'Source Sans 3', system-ui, sans-serif";
  const INK = "#0f172a", MUTED = "#64748b", GRID = "#e2e8f0", GREY = "#cbd5e1";
  const LO = [241, 245, 249], HI = [49, 46, 129];
  const RDYLBU = [[0, [49, 54, 149]], [.25, [116, 173, 209]], [.5, [254, 224, 144]], [.75, [244, 109, 67]], [1, [165, 0, 38]]];
  const rdylbu = (t) => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < RDYLBU.length - 2 && t > RDYLBU[i + 1][0]) i++;
    const [s0, a] = RDYLBU[i], [s1, b] = RDYLBU[i + 1], f = (t - s0) / (s1 - s0); return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`; };
  const VIRIDIS = [[0, [68, 1, 84]], [.25, [59, 82, 139]], [.5, [33, 145, 140]], [.75, [94, 201, 98]], [1, [253, 231, 37]]];
  const viridis = (t) => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < VIRIDIS.length - 2 && t > VIRIDIS[i + 1][0]) i++;
    const [s0, a] = VIRIDIS[i], [s1, b] = VIRIDIS[i + 1], f = (t - s0) / (s1 - s0); return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`; };
  const ramp = (v) => `rgb(${LO.map((a, i) => Math.round(a + (HI[i] - a) * v)).join(",")})`;
  const EXH = "#4338ca", PROG = "#0d9488", OTHER = "#94a3b8";
  function ctx(c) {
    const W = parseFloat(c.style.width), H = parseFloat(c.style.height), k = c.width / W;
    const x = c.getContext("2d"); x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H);
    return [x, W, H];
  }
  function smooth(x, pts) {
    x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2;
      x.bezierCurveTo(mx, y0, mx, y1, x1, y1);
    }
  }

  // ---------- slide 13: rotating 3D CD8 UMAP with inferred exhaustion trajectory ----------
  const P = window.DECK_RCC_PATIENTS;
  FIGS["s-rccres"] = {
    init(el) {
      this.umap = el.querySelector("#rp-umap"); this.stripCv = el.querySelector("#rp-strip"); this.n = 0;
      this.mode = "3d"; this.yaw = 0.5; this.pitch = -0.28; this.raf = 0;
      el.querySelectorAll("#rp-mode button").forEach((b) => b.addEventListener("click", (e) => {
        e.stopPropagation();
        el.querySelectorAll("#rp-mode button").forEach((o) => o.classList.toggle("on", o === b));
        this.mode = b.dataset.m; this.mode === "3d" ? this.spin() : this.stop(); this.drawUmap();
      }));
      let drag = null;
      this.umap.addEventListener("pointerdown", (e) => { if (this.mode !== "3d") return; e.stopPropagation(); drag = [e.clientX, e.clientY, this.yaw, this.pitch]; this.stop(); this.umap.setPointerCapture(e.pointerId); });
      this.umap.addEventListener("pointermove", (e) => { if (!drag) return; this.yaw = drag[2] + (e.clientX - drag[0]) * 0.01; this.pitch = Math.max(-1.4, Math.min(1.4, drag[3] + (e.clientY - drag[1]) * 0.01)); this.drawUmap(); });
      this.umap.addEventListener("pointerup", () => { drag = null; });
      this.umap.addEventListener("click", (e) => { if (this.mode === "3d") e.stopPropagation(); });
    },
    enter() { this.drawStrip(); this.drawUmap(); if (this.mode === "3d") this.spin(); },
    leave() { this.stop(); },
    step(n) { this.n = n; this.drawStrip(); this.drawUmap(); if (this.mode === "3d" && !this.raf) this.spin(); },
    spin() {
      this.stop();
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tick = () => { this.yaw += 0.003; this.drawUmap(); this.raf = requestAnimationFrame(tick); };
      this.raf = requestAnimationFrame(tick);
    },
    stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; },
    drawUmap() {
      const U = window.DECK_RCC_UMAP; if (!U || !this.umap) return;
      const [x, W, H] = ctx(this.umap);
      x.font = `600 24px ${FONT}`; x.fillStyle = INK; x.textAlign = "left"; x.textBaseline = "alphabetic";
      x.fillText("CD8 T cells colored by inferred pseudotime (drag to rotate)", 14, 30);
      x.font = `19px ${FONT}`; x.fillStyle = MUTED; x.fillText("early (naive)", 14, 58);
      const gx = 14 + x.measureText("early (naive)").width + 10, gw = 160;
      for (let i = 0; i < gw; i++) { x.fillStyle = rdylbu(i / (gw - 1)); x.fillRect(gx + i, 44, 1.3, 15); }
      x.fillStyle = MUTED; x.fillText("late (resident exhausted)", gx + gw + 10, 58);

      const box = { x: 20, y: 76, w: W - 40, h: H - 94 };
      const N = U.x.length, PX = new Float32Array(N), PY = new Float32Array(N), D = new Float32Array(N);
      let proj;
      if (this.mode === "3d") {
        const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
        const s = Math.min(box.w, box.h) / 1.75, cx0 = box.x + box.w / 2, cy0 = box.y + box.h * 0.54;
        proj = (a, b, c) => { const xr = a * cy + c * sy, zr = -a * sy + c * cy; return [cx0 + xr * s, cy0 - (b * cp - zr * sp) * s, b * sp + zr * cp]; };
        for (let i = 0; i < N; i++) { const q = proj(U.p3[3 * i], U.p3[3 * i + 1], U.p3[3 * i + 2]); PX[i] = q[0]; PY[i] = q[1]; D[i] = q[2]; }
      } else {
        const sx0 = U.xr[1] - U.xr[0], sy0 = U.yr[1] - U.yr[0], s = Math.min(box.w / sx0, box.h / sy0);
        const ox = box.x + (box.w - s * sx0) / 2, oy = box.y + (box.h - s * sy0) / 2;
        proj = (a, b) => [ox + (a - U.xr[0]) * s, oy + s * sy0 - (b - U.yr[0]) * s, 0];
        for (let i = 0; i < N; i++) { const q = proj(U.x[i], U.y[i]); PX[i] = q[0]; PY[i] = q[1]; }
      }
      const order = Array.from({ length: N }, (_, i) => i);
      if (this.mode === "3d") order.sort((a, b) => D[a] - D[b]); else order.sort((a, b) => U.t[a] - U.t[b]);
      for (const i of order) {
        const t = U.t[i];
        x.globalAlpha = t < 0 ? 0.2 : 0.88; x.fillStyle = t < 0 ? "#cbd5e1" : rdylbu(t);
        x.fillRect(PX[i] - 1.7, PY[i] - 1.7, 3.4, 3.4);
      }
      x.globalAlpha = 1;
      const path = (this.mode === "3d" ? U.path3.map((q) => proj(q[0], q[1], q[2])) : U.path2.map((q) => proj(q[0], q[1])));
      [["rgba(255,255,255,.95)", 10], ["#86198f", 4.5]].forEach(([col, lw]) => { x.beginPath(); smooth(x, path); x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = "round"; x.stroke(); });
      const a = path[path.length - 2], b = path[path.length - 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      x.fillStyle = "#86198f"; x.beginPath(); x.moveTo(b[0] + 15 * Math.cos(ang), b[1] + 15 * Math.sin(ang));
      x.lineTo(b[0] + 15 * Math.cos(ang + 2.5), b[1] + 15 * Math.sin(ang + 2.5)); x.lineTo(b[0] + 15 * Math.cos(ang - 2.5), b[1] + 15 * Math.sin(ang - 2.5)); x.fill();
      x.beginPath(); x.arc(path[0][0], path[0][1], 7, 0, 2 * Math.PI); x.fill();
      x.font = `700 22px ${FONT}`; x.fillStyle = "#86198f"; x.textAlign = "right"; x.textBaseline = "middle";
      x.lineWidth = 6; x.strokeStyle = "rgba(255,255,255,.95)";
      x.strokeText("start · naive", path[0][0] - 14, path[0][1]); x.fillText("start · naive", path[0][0] - 14, path[0][1]);
      x.strokeText("end · exhausted", b[0] - 18, b[1]); x.fillText("end · exhausted", b[0] - 18, b[1]); x.textBaseline = "alphabetic";
    },
    drawStrip() {
      if (!P || !this.stripCv) return;
      const [x, W, H] = ctx(this.stripCv);
      const left = 78, right = W - 8, plotW = right - left, B = P.bins, bw = plotW / B, rowH = 34, top = 34;
      x.font = `600 18px ${FONT}`; x.fillStyle = MUTED; x.textAlign = "left"; x.textBaseline = "alphabetic";
      x.fillText("Marker progression (low → high)", left, top - 10);
      x.font = `600 19px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "right";
      P.strip.forEach((r, i) => {
        const y = top + i * rowH;
        x.fillStyle = INK; x.fillText(r.marker, left - 10, y + rowH / 2);
        r.rel.forEach((v, b) => { if (v === null) return; x.fillStyle = viridis(v); x.fillRect(left + b * bw, y + 3, bw + 0.6, rowH - 6); });
      });
      const bot = top + P.strip.length * rowH + 22;
      x.font = `600 16px ${FONT}`; x.fillStyle = MUTED; x.textBaseline = "alphabetic";
      x.textAlign = "left"; x.fillText("naive", left, bot);
      x.textAlign = "right"; x.fillText("exhausted · Ki67⁺", right, bot);
    },
  };

  // ---------- slide 8: Spectral Unmixing (4 stages: 2-method Studio -> Spectra QC -> 3-patient FlowCV Before/After -> FlowCV vs SpectroFlo) ----------
  const FC_RAINBOW = [
    [0.00, [2, 12, 76]],
    [0.20, [0, 54, 188]],
    [0.40, [0, 210, 255]],
    [0.58, [0, 196, 96]],
    [0.76, [255, 225, 0]],
    [0.90, [255, 128, 0]],
    [1.00, [224, 0, 0]],
  ];
  const fcRainbow = (t) => {
    t = Math.max(0, Math.min(1, t));
    let i = 0;
    while (i < FC_RAINBOW.length - 2 && t > FC_RAINBOW[i + 1][0]) i++;
    const [s0, a] = FC_RAINBOW[i], [s1, b] = FC_RAINBOW[i + 1], f = (t - s0) / (s1 - s0);
    return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`;
  };
  const unmixPlotCache = new Map();
  function decodeUnmixPoints(b64) {
    const raw = atob(b64), N = raw.length >> 1, B = 56;
    const h = new Float32Array(B * B), pts = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = raw.charCodeAt(2 * i) / 255, b = raw.charCodeAt(2 * i + 1) / 255;
      pts[3 * i] = a; pts[3 * i + 1] = b;
      h[Math.min(B - 1, Math.floor(b * B)) * B + Math.min(B - 1, Math.floor(a * B))]++;
    }
    const sm = new Float32Array(B * B); let mx = 0;
    for (let y = 0; y < B; y++) for (let xx = 0; xx < B; xx++) {
      let s = 0, w = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const yy = y + dy, xxx = xx + dx;
        if (yy < 0 || xxx < 0 || yy >= B || xxx >= B) continue;
        const k = dx || dy ? 1 : 2; s += k * h[yy * B + xxx]; w += k;
      }
      sm[y * B + xx] = s / w; if (sm[y * B + xx] > mx) mx = sm[y * B + xx];
    }
    const logMx = Math.log1p(mx) || 1;
    for (let i = 0; i < N; i++) {
      const c = sm[Math.min(B - 1, Math.floor(pts[3 * i + 1] * B)) * B + Math.min(B - 1, Math.floor(pts[3 * i] * B))];
      pts[3 * i + 2] = Math.log1p(c) / logMx;
    }
    const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => pts[3 * a + 2] - pts[3 * b + 2]);
    return { pts, order };
  }
  function getUnmixSprite(key, b64, zero, pw, ph) {
    const ck = `${key}:${pw}x${ph}`;
    if (unmixPlotCache.has(ck)) return unmixPlotCache.get(ck);
    const c = document.createElement("canvas");
    c.width = pw * 2; c.height = ph * 2;
    const x = c.getContext("2d"); x.scale(2, 2);
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, pw, ph);
    // Hairline zero reference guides matching FlowCV FeatureDensityPlot
    x.strokeStyle = "#e2e8f0"; x.lineWidth = 1;
    const zx = 2 + zero[0] * (pw - 4), zy = ph - 2 - zero[1] * (ph - 4);
    if (zx > 4 && zx < pw - 4) { x.beginPath(); x.moveTo(zx, 0); x.lineTo(zx, ph); x.stroke(); }
    if (zy > 4 && zy < ph - 4) { x.beginPath(); x.moveTo(0, zy); x.lineTo(pw, zy); x.stroke(); }
    const { pts, order } = decodeUnmixPoints(b64);
    const r = 1.25;
    for (const i of order) {
      x.fillStyle = fcRainbow(pts[3 * i + 2]);
      x.beginPath();
      x.arc(2 + pts[3 * i] * (pw - 4), ph - 2 - pts[3 * i + 1] * (ph - 4), r, 0, 2 * Math.PI);
      x.fill();
    }
    unmixPlotCache.set(ck, c);
    return c;
  }
  function drawFlowcvAxesPlot(x, ox, oy, pw, ph, sprite, ticksX, ticksY, lblX, lblY, frameCol) {
    x.drawImage(sprite, ox, oy, pw, ph);
    x.strokeStyle = frameCol || "#94a3b8"; x.lineWidth = 1.15;
    x.strokeRect(ox + 0.5, oy + 0.5, pw - 1, ph - 1);
    // FlowCV decade ticks outside frame
    x.strokeStyle = "#64748b"; x.fillStyle = "#475569"; x.lineWidth = 1;
    x.font = `500 11.5px ${FONT}`;
    x.textAlign = "center"; x.textBaseline = "alphabetic";
    let lastR = -1e9;
    for (const [u, t] of ticksX) {
      const tx = ox + 2 + u * (pw - 4), hw = x.measureText(t).width / 2;
      x.beginPath(); x.moveTo(tx, oy + ph); x.lineTo(tx, oy + ph + 4); x.stroke();
      if (tx - hw > lastR + 4) { x.fillText(t, tx, oy + ph + 15); lastR = tx + hw; }
    }
    x.textAlign = "right"; x.textBaseline = "middle";
    for (const [u, t] of ticksY) {
      const ty = oy + ph - 2 - u * (ph - 4);
      x.beginPath(); x.moveTo(ox, ty); x.lineTo(ox - 4, ty); x.stroke();
      x.fillText(t, ox - 6, ty);
    }
    // Axis titles cleanly outside ticks
    x.fillStyle = "#0f172a"; x.font = `600 13.5px ${FONT}`;
    x.textAlign = "center"; x.textBaseline = "alphabetic";
    x.fillText(lblX, ox + pw / 2, oy + ph + 33);
    x.save(); x.translate(ox - 36, oy + ph / 2); x.rotate(-Math.PI / 2);
    x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(lblY, 0, 0);
    x.restore();
  }
  function drawUnmixStage(cv, mode) {
    const D = window.DECK_UNMIX_CCRCC; if (!D || !cv) return;
    const [x, W, H] = ctx(cv);
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
    const isBA = mode === "ba";

    // Restrained Swiss editorial header matching Slide 9 (s-batch) & Slide 11 (s-figure)
    x.textAlign = "left"; x.textBaseline = "alphabetic";
    x.font = `700 23.5px ${FONT}`; x.fillStyle = INK;
    x.fillText(
      isBA
        ? "Before vs After spectral unmixing: CD45RO vs CX3CR1 across 3 ccRCC patients"
        : "FlowCV vs Cytek SpectroFlo reference on the exact same 3 patients",
      28, 36
    );
    x.font = `16px ${FONT}`; x.fillStyle = MUTED;
    x.fillText(
      isBA
        ? "64-detector Cytek Aurora PBMC · FlowCV reference windows (median) + autofluorescence extraction · 5,500 live singlets / patient"
        : "Independent FlowCV matrix reproduces Cytek SpectroFlo pixel-for-pixel across CD45RO (BV711) and CX3CR1 (BV785)",
      28, 60
    );

    const PW = 266, PH = 198;
    const xs = [164, 502, 840];
    const yTop = 104, yBot = 408;

    // Subtle left row-label strips (clean 1px hairline border, refined typography)
    const drawRowTag = (y, title, sub, bg, bd, fg) => {
      x.fillStyle = bg; x.strokeStyle = bd; x.lineWidth = 1.2;
      x.beginPath(); x.roundRect(22, y, 76, PH, 10); x.fill(); x.stroke();
      x.save(); x.translate(60, y + PH / 2); x.rotate(-Math.PI / 2);
      x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `700 13.5px ${FONT}`; x.fillStyle = fg; x.fillText(title, 0, -9);
      x.font = `500 12px ${FONT}`; x.fillStyle = MUTED; x.fillText(sub, 0, 9);
      x.restore();
    };
    if (isBA) {
      drawRowTag(yTop, "BEFORE", "Raw detectors", "#fef2f2", "#fecaca", "#b91c1c");
      drawRowTag(yBot, "AFTER", "FlowCV unmixed", "#eff6ff", "#bfdbfe", "#1d4ed8");
    } else {
      drawRowTag(yTop, "FLOWCV", "Open unmixing", "#eff6ff", "#bfdbfe", "#1d4ed8");
      drawRowTag(yBot, "SPECTROFLO", "Cytek reference", "#f8fafc", "#cbd5e1", "#334155");
    }

    D.patients.forEach((pt, idx) => {
      const ox = xs[idx];
      // Patient column heading
      x.textAlign = "center"; x.textBaseline = "alphabetic";
      x.font = `700 16.5px ${FONT}`; x.fillStyle = INK;
      x.fillText(pt.label, ox + PW / 2, yTop - 12);

      // Top row plot
      const topSpr = isBA
        ? getUnmixSprite(`raw:${pt.id}`, pt.rawPts, pt.rawZero, PW, PH)
        : getUnmixSprite(`fc:${pt.id}`, pt.fcPts, pt.unmZero, PW, PH);
      drawFlowcvAxesPlot(
        x, ox, yTop, PW, PH, topSpr,
        isBA ? pt.rawTicksX : pt.unmTicksX,
        isBA ? pt.rawTicksY : pt.unmTicksY,
        isBA ? `${pt.rawX} (raw)` : D.markerX,
        isBA ? `${pt.rawY} (raw)` : D.markerY,
        isBA ? "#94a3b8" : "#60a5fa"
      );

      // Clean middle connector band between rows
      const cx = ox + PW / 2, my = yTop + PH + 56;
      if (isBA) {
        const pill = `↓  FlowCV unmixing  ·  spillover r = ${pt.rRaw.toFixed(2)} → orthogonal`;
        x.font = `600 12.5px ${FONT}`;
        const tw = x.measureText(pill).width;
        x.fillStyle = "#eff6ff"; x.strokeStyle = "#bfdbfe"; x.lineWidth = 1.2;
        x.beginPath(); x.roundRect(cx - tw / 2 - 12, my - 14, tw + 24, 27, 999); x.fill(); x.stroke();
        x.fillStyle = "#1d4ed8"; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(pill, cx, my - 0.5);
      } else {
        const pill = `≡  Pearson r = ${pt.rSf.toFixed(5)}  (same events)`;
        x.font = `700 13px ${FONT}`;
        const tw = x.measureText(pill).width;
        x.fillStyle = "#f0fdf4"; x.strokeStyle = "#86efac"; x.lineWidth = 1.2;
        x.beginPath(); x.roundRect(cx - tw / 2 - 14, my - 14, tw + 28, 27, 999); x.fill(); x.stroke();
        x.fillStyle = "#15803d"; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(pill, cx, my - 0.5);
      }

      // Bottom row plot
      const botSpr = isBA
        ? getUnmixSprite(`fc:${pt.id}`, pt.fcPts, pt.unmZero, PW, PH)
        : getUnmixSprite(`sf:${pt.id}`, pt.sfPts, pt.unmZero, PW, PH);
      drawFlowcvAxesPlot(
        x, ox, yBot, PW, PH, botSpr,
        pt.unmTicksX, pt.unmTicksY,
        D.markerX, D.markerY,
        isBA ? "#60a5fa" : "#94a3b8"
      );
    });

    // Restrained footer summary band
    x.fillStyle = isBA ? "#f8fafc" : "#f0fdf4";
    x.strokeStyle = isBA ? "#e2e8f0" : "#bbf7d0";
    x.lineWidth = 1.2;
    x.beginPath(); x.roundRect(22, H - 48, W - 44, 34, 8); x.fill(); x.stroke();
    x.textAlign = "center"; x.textBaseline = "middle";
    x.font = `600 14px ${FONT}`; x.fillStyle = isBA ? "#1e3a8a" : "#166534";
    x.fillText(
      isBA
        ? "Reproducible across patients: strong 45° raw spillover (V13-A vs V15-A) resolves cleanly into orthogonal CD45RO⁺ / CX3CR1⁺ populations."
        : "✓ Verified across 12 / 12 paired ccRCC blood & tumor samples: median r = 1.000 (all 20 outputs incl. AF) · 99.9% gate concordance · CD8 Jaccard ≥ 0.998",
      W / 2, H - 31
    );
  }

  FIGS["s-unmixing"] = {
    init(el) {
      this.layers = [...el.querySelectorAll(".unmix-layer")];
      this.cvWrap = el.querySelector(".unmix-cv-wrap");
      this.cv = el.querySelector("#unmix-cv");
      this.items = [...el.querySelectorAll(".chap")];
      this.cap = el.querySelector(".tour-cap");
      this.badge = el.querySelector("#unmix-badge");
    },
    step(n) {
      const k = Math.max(0, Math.min(n, 3));
      this.layers.forEach((img, i) => img.classList.toggle("on", i === k));
      if (this.cvWrap) this.cvWrap.classList.toggle("on", k >= 2);
      if (k === 2) drawUnmixStage(this.cv, "ba");
      if (k === 3) drawUnmixStage(this.cv, "sf");
      this.items.forEach((e, i) => { e.classList.toggle("on", i === k); e.classList.toggle("done", i < k); });
      if (this.badge) {
        const badges = [
          "FlowCV · Spectral Unmixing Studio · real screen",
          "FlowCV · Spectra & Similarity QC · real screen",
        ];
        this.badge.style.display = k >= 2 ? "none" : "";
        if (k < 2) this.badge.textContent = badges[k];
      }
      if (this.cap) {
        const caps = [
          "Real FlowCV <b>Spectral Unmixing Studio</b>: <b>2 focused methods</b> (FlowCV reference windows + Honeychrome) and <b>64 / 64 Cytek Aurora detectors</b> with AF extraction.",
          "<b>Result diagnostics:</b> normalized reference spectra across 64 detectors and cosine similarity matrix—<b>0 outputs to review · 0 very similar pairs</b>.",
          "<b>Before vs after across 3 real ccRCC patients:</b> strong 45° diagonal spillover in raw detectors (V13-A vs V15-A) resolves into clean orthogonal <b>CD45RO vs CX3CR1</b> populations.",
          "<b>FlowCV vs Cytek SpectroFlo:</b> pixel-for-pixel equivalence across all 3 patients (<b>r = 0.99999–1.00000</b>) and <b>99.9% gate concordance</b> across 12 / 12 samples.",
        ];
        this.cap.innerHTML = caps[k];
      }
    },
  };

  // ---------- slide 9: Batch Correction (parallel branches -> MNN paired result -> FlowCV vs OMIQ) ----------
  function drawBatchPaired(cv) {
    const D = window.DECK_BATCH_OMIQ; if (!D || !cv) return;
    const [x, W, H] = ctx(cv);
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
    const pad = 34;

    x.font = `700 26px ${FONT}`; x.fillStyle = INK; x.textAlign = "left"; x.textBaseline = "alphabetic";
    x.fillText("Batch-correction result (MNN): paired blood vs tumor across all 6 patients", pad, 44);
    x.font = `18px ${FONT}`; x.fillStyle = MUTED;
    x.fillText("138,024 T cells · 17 markers · FlowSOM joint clustering on MNN-corrected intensities · Wilcoxon paired p = 0.031 each", pad, 72);

    const n = D.paired.length, gap = 36, cw = (W - 2 * pad - (n - 1) * gap) / n;
    const top = 122, bot = H - 102, plotH = bot - top;

    D.paired.forEach((p, k) => {
      const ox = pad + k * (cw + gap);
      // Card background
      x.fillStyle = "#f8fafc"; x.strokeStyle = "#e2e8f0"; x.lineWidth = 1.5;
      x.fillRect(ox, top - 34, cw, plotH + 92); x.strokeRect(ox, top - 34, cw, plotH + 92);

      x.font = `700 22px ${FONT}`; x.fillStyle = INK; x.textAlign = "left";
      x.fillText(p.name, ox + 16, top - 6);
      x.font = `600 17px ${FONT}`; x.fillStyle = MUTED;
      x.fillText(p.unit, ox + 16, top + 18);

      // Badge: 6 / 6 ↑ or ↓
      x.font = `700 17px ${FONT}`; x.fillStyle = p.color; x.textAlign = "right";
      x.fillText(p.summary, ox + cw - 16, top + 18);

      const gTop = top + 38, gBot = bot - 16, gH = gBot - gTop;
      const gy = (v) => gBot - (v / 100) * gH;

      // Grid lines
      [0, 25, 50, 75, 100].forEach((t) => {
        x.strokeStyle = "#e2e8f0"; x.lineWidth = 1;
        x.beginPath(); x.moveTo(ox + 48, gy(t)); x.lineTo(ox + cw - 18, gy(t)); x.stroke();
        x.fillStyle = "#64748b"; x.font = `14px ${FONT}`; x.textAlign = "right";
        x.fillText(`${t}%`, ox + 42, gy(t) + 5);
      });

      const xa = ox + 104, xb = ox + cw - 68;
      // Compute de-collided patient label y positions
      const labels = p.tumor.map((v, i) => ({ i, y: gy(v) })).sort((a, b) => a.y - b.y);
      const minGap = 15;
      for (let m = 1; m < labels.length; m++) {
        if (labels[m].y - labels[m - 1].y < minGap) labels[m].y = labels[m - 1].y + minGap;
      }
      if (labels[labels.length - 1].y > gBot + 2) {
        const shift = labels[labels.length - 1].y - (gBot + 2);
        labels.forEach((l) => { l.y -= shift; });
      }
      const labelY = new Map(labels.map((l) => [l.i, l.y]));

      // Patient lines
      for (let i = 0; i < p.blood.length; i++) {
        const ya = gy(p.blood[i]), yb = gy(p.tumor[i]);
        x.strokeStyle = p.color; x.lineWidth = 3; x.globalAlpha = 0.78;
        x.beginPath(); x.moveTo(xa, ya); x.lineTo(xb, yb); x.stroke();
        x.globalAlpha = 1;
        // Blood circle
        x.fillStyle = "#dc2626"; x.beginPath(); x.arc(xa, ya, 6.5, 0, 2 * Math.PI); x.fill();
        x.strokeStyle = "#fff"; x.lineWidth = 1.5; x.stroke();
        // Tumor square
        x.fillStyle = p.color; x.fillRect(xb - 6, yb - 6, 12, 12);
        x.strokeStyle = "#fff"; x.lineWidth = 1.5; x.strokeRect(xb - 6, yb - 6, 12, 12);
        // Patient label next to tumor point (de-collided)
        x.fillStyle = MUTED; x.font = `600 13px ${FONT}`; x.textAlign = "left";
        x.fillText(`P${i + 1}`, xb + 12, labelY.get(i) + 4);
      }

      // X axis labels + medians
      x.textAlign = "center"; x.font = `700 18px ${FONT}`;
      x.fillStyle = "#dc2626"; x.fillText("Blood", xa, gBot + 28);
      x.fillStyle = p.color; x.fillText("Tumor", xb, gBot + 28);
      x.font = `600 16px ${FONT}`; x.fillStyle = INK;
      x.fillText(`med ${p.medB.toFixed(1)}%`, xa, gBot + 50);
      x.fillText(`med ${p.medT.toFixed(1)}%`, xb, gBot + 50);
    });

    x.font = `600 17px ${FONT}`; x.fillStyle = "#166534"; x.textAlign = "left";
    x.fillText("✓ MNN aligns inter-patient technical shifts while preserving paired biological enrichment in 6 / 6 patients.", pad, H - 16);
  }

  function drawBatchOmiq(cv) {
    const D = window.DECK_BATCH_OMIQ; if (!D || !cv) return;
    const [x, W, H] = ctx(cv);
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
    const pad = 32;

    x.font = `700 26px ${FONT}`; x.fillStyle = INK; x.textAlign = "left"; x.textBaseline = "alphabetic";
    x.fillText("FlowCV (MNN + FlowSOM) vs original OMIQ analysis (Catalina Bustamante, 2025)", pad, 42);
    x.font = `17px ${FONT}`; x.fillStyle = MUTED;
    x.fillText("Cluster median marker-profile Pearson correlation across 14 phenotypic markers (all 33 matched T-cell clusters)", pad, 68);

    // Top KPI cards
    const kpis = [
      { big: "6 / 6", tx: 108, sub: "patients concordant", note: "CD8 exh ↑ · CD8 effector ↓ · Treg ↑", bg: "#ecfdf3", bd: "#4ade80", fg: "#166534" },
      { big: `r = ${D.omiq.cd8Median.toFixed(2)}`, tx: 136, sub: "median CD8 correlation", note: "17 clusters · up to r = 0.99", bg: "#eef2ff", bd: "#818cf8", fg: "#3730a3" },
      { big: `r = ${D.omiq.cd4Median.toFixed(2)}`, tx: 136, sub: "median CD4 correlation", note: "16 clusters · up to r = 1.00", bg: "#fdf2f8", bd: "#f472b6", fg: "#9d174d" },
    ];
    const kw = (W - 2 * pad - 32) / 3;
    kpis.forEach((k, i) => {
      const kx = pad + i * (kw + 16), ky = 84, kh = 84;
      x.fillStyle = k.bg; x.strokeStyle = k.bd; x.lineWidth = 1.8;
      x.fillRect(kx, ky, kw, kh); x.strokeRect(kx, ky, kw, kh);
      x.font = `800 32px ${FONT}`; x.fillStyle = k.fg; x.textAlign = "left";
      x.fillText(k.big, kx + 14, ky + 44);
      x.font = `700 17px ${FONT}`; x.fillStyle = INK;
      x.fillText(k.sub, kx + k.tx, ky + 34);
      x.font = `500 14.5px ${FONT}`; x.fillStyle = MUTED;
      x.fillText(k.note, kx + k.tx, ky + 58);
    });

    // Side-by-side correlation bar charts: CD8 (left) and CD4 (right)
    const cols = [
      { title: "CD8 T-cell clusters (17 matched to OMIQ)", rows: D.omiq.cd8, med: D.omiq.cd8Median, col: "#4f46e5", ox: pad },
      { title: "CD4 T-cell clusters (16 matched to OMIQ)", rows: D.omiq.cd4, med: D.omiq.cd4Median, col: "#db2777", ox: W / 2 + 12 },
    ];
    const colW = W / 2 - pad - 12, top = 210, bot = H - 46;

    cols.forEach((c) => {
      x.font = `700 19px ${FONT}`; x.fillStyle = INK; x.textAlign = "left";
      x.fillText(c.title, c.ox, top - 12);
      const labW = 196, barW = colW - labW - 56;
      const rh = (bot - top) / 17;
      const bx = c.ox + labW;

      // X grid (0.0, 0.5, 0.8, 1.0)
      [0.0, 0.5, 0.8, 1.0].forEach((v) => {
        const gx = bx + v * barW;
        x.strokeStyle = "#e2e8f0"; x.lineWidth = 1;
        x.beginPath(); x.moveTo(gx, top); x.lineTo(gx, top + c.rows.length * rh); x.stroke();
        x.fillStyle = "#64748b"; x.font = `13px ${FONT}`; x.textAlign = "center";
        x.fillText(v.toFixed(1), gx, bot + 18);
      });

      c.rows.forEach((row, i) => {
        const y = top + i * rh;
        x.font = `${row.r >= 0.94 ? "700" : "500"} 14.5px ${FONT}`;
        x.fillStyle = row.r >= 0.94 ? INK : "#334155";
        x.textAlign = "right"; x.textBaseline = "middle";
        x.fillText(row.label, bx - 10, y + rh / 2);

        x.fillStyle = "#f1f5f9"; x.fillRect(bx, y + 4, barW, rh - 8);
        x.fillStyle = c.col; x.globalAlpha = row.r >= c.med ? 0.92 : 0.62;
        x.fillRect(bx, y + 4, row.r * barW, rh - 8);
        x.globalAlpha = 1;

        // Place r value right-aligned inside bar when below median so it never collides with dashed median line
        if (row.r < c.med) {
          x.font = `700 13.5px ${FONT}`; x.fillStyle = "#ffffff";
          x.textAlign = "right";
          x.fillText(row.r.toFixed(2), bx + row.r * barW - 6, y + rh / 2);
        } else {
          x.font = `700 14px ${FONT}`; x.fillStyle = c.col;
          x.textAlign = "left";
          x.fillText(row.r.toFixed(2), bx + row.r * barW + 6, y + rh / 2);
        }
      });

      // Median dashed line
      const mx = bx + c.med * barW;
      x.strokeStyle = "#0f172a"; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(mx, top - 2); x.lineTo(mx, top + c.rows.length * rh + 2); x.stroke();
      x.setLineDash([]);
      x.textBaseline = "alphabetic";
      x.font = `700 14px ${FONT}`; x.fillStyle = "#0f172a"; x.textAlign = "center";
      x.fillText(`med ${c.med.toFixed(2)}`, mx, top + c.rows.length * rh + 32);
    });
  }

  FIGS["s-batch"] = {
    init(el) {
      this.el = el;
      this.wrap = el.querySelector(".batch-cv-wrap");
      this.cv = el.querySelector("#batch-cv");
      this.cap = el.querySelector(".tour-cap");
      this.items = [...el.querySelectorAll(".chap")];
    },
    step(n) {
      const k = Math.min(n, 2);
      this.items.forEach((e, i) => { e.classList.toggle("on", i === k); e.classList.toggle("done", i < k); });
      if (this.wrap) this.wrap.classList.toggle("on", k >= 1);
      if (k === 1) drawBatchPaired(this.cv);
      if (k === 2) drawBatchOmiq(this.cv);
      if (this.cap) {
        const caps = [
          "One scaled input, three parallel branches tested: <b>MNN · CyCombine · Harmony</b>, each with its own UMAP and FlowSOM.",
          "<b>MNN batch correction result:</b> removes technical inter-patient drift while preserving blood–tumor shifts in <b>6 / 6 patients</b>.",
          "<b>FlowCV vs Cata's original OMIQ analysis:</b> median cluster marker-profile correlation <b>r = 0.91 (CD8)</b> and <b>r = 0.95 (CD4)</b>.",
        ];
        this.cap.innerHTML = caps[k];
      }
    },
  };

  // ---------- backup: blood vs tumor composition, separate clustering, 2D/3D ----------
  const S = window.DECK_RCC_SEP;
  const LIN = ["#2563eb", "#16a34a"], GRP = ["#7c3aed", "#0891b2", "#db2777"], TIS = { blood: "#dc2626", tumor: "#a16207" };
  const GNAMES = ["CD8 resident, exhausted", "CD8 effector", "Regulatory CD4 (Treg)"];
  const UNITS = ["% of CD8", "% of CD8", "% of CD4"];
  FIGS["s-rcccomp"] = {
    init(el) {
      this.map = el.querySelector("#rc-map"); this.pair = el.querySelector("#rc-pair"); this.leg = el.querySelector("#rc-leg");
      this.n = 0; this.mode = "2d"; this.yaw = 0.6; this.pitch = -0.25; this.raf = 0;
      el.querySelectorAll("#rc-mode button").forEach((b) => b.addEventListener("click", (e) => {
        e.stopPropagation();
        el.querySelectorAll("#rc-mode button").forEach((o) => o.classList.toggle("on", o === b));
        this.mode = b.dataset.m; this.mode === "3d" ? this.spin() : this.stop(); this.draw();
      }));
      let drag = null;
      this.map.addEventListener("pointerdown", (e) => { if (this.mode !== "3d") return; e.stopPropagation(); drag = [e.clientX, e.clientY, this.yaw, this.pitch]; this.stop(); this.map.setPointerCapture(e.pointerId); });
      this.map.addEventListener("pointermove", (e) => { if (!drag) return; this.yaw = drag[2] + (e.clientX - drag[0]) * 0.01; this.pitch = Math.max(-1.4, Math.min(1.4, drag[3] + (e.clientY - drag[1]) * 0.01)); this.draw(); });
      this.map.addEventListener("pointerup", (e) => { if (drag) e.stopPropagation(); drag = null; });
      this.map.addEventListener("click", (e) => { if (this.mode === "3d") e.stopPropagation(); });
      el.querySelector("#rc-mode").addEventListener("click", (e) => e.stopPropagation());
    },
    enter() { this.draw(); if (this.mode === "3d") this.spin(); },
    leave() { this.stop(); },
    step(n) { this.n = n; this.draw(); },
    spin() {
      this.stop();
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tick = () => { this.yaw += 0.006; this.draw(); this.raf = requestAnimationFrame(tick); };
      this.raf = requestAnimationFrame(tick);
    },
    stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; },
    draw() {
      if (!S || !this.map) return;
      let [x, W, H] = ctx(this.map);
      const g = Math.min(this.n, 3), gap = 18, pw = (W - gap) / 2, top = 46, pad = 10;
      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
      ["blood", "tumor"].forEach((t, j) => {
        const m = S.maps[t], ox = j * (pw + gap), bw = pw - 2 * pad, bh = H - top - 2 * pad;
        let px, py, order = null, depth = null;
        if (this.mode === "3d") {
          const N = m.x.length, X2 = new Float32Array(N), Y2 = new Float32Array(N); depth = new Float32Array(N);
          for (let i = 0; i < N; i++) {
            const a = m.p3[3 * i], b = m.p3[3 * i + 1], c = m.p3[3 * i + 2];
            const xr = a * cy + c * sy, zr = -a * sy + c * cy, yr = b * cp - zr * sp; depth[i] = b * sp + zr * cp;
            X2[i] = xr; Y2[i] = yr;
          }
          const s = Math.min(bw, bh) / 1.7, cx0 = ox + pad + bw / 2, cy0 = top + pad + bh / 2;
          px = (i) => cx0 + X2[i] * s; py = (i) => cy0 - Y2[i] * s;
          order = Array.from({ length: N }, (_, i) => i).sort((a, b) => depth[a] - depth[b]);
        } else {
          const sx0 = m.xr[1] - m.xr[0], sy0 = m.yr[1] - m.yr[0], s = Math.min(bw / sx0, bh / sy0);
          const offx = ox + pad + (bw - s * sx0) / 2, offy = top + pad + (bh - s * sy0) / 2;
          px = (i) => offx + (m.x[i] - m.xr[0]) * s; py = (i) => offy + s * sy0 - (m.y[i] - m.yr[0]) * s;
        }
        x.globalAlpha = 1; x.fillStyle = TIS[t]; x.font = `700 26px ${FONT}`; x.textAlign = "left"; x.textBaseline = "alphabetic";
        x.fillText(t === "blood" ? "Blood" : "Tumor", ox + pad, 32);
        const idx = order || Array.from({ length: m.x.length }, (_, i) => i);
        const colorOf = (i) => g === 0 ? (m.l[i] === 2 ? GREY : LIN[m.l[i]]) : (m.g[i] === g ? GRP[g - 1] : GREY);
        const pass = (sel, a, r) => { for (const i of idx) { if (!sel(i)) continue; x.globalAlpha = a; x.fillStyle = colorOf(i); x.fillRect(px(i) - r, py(i) - r, 2 * r, 2 * r); } };
        if (g === 0) pass(() => true, 0.6, 1.2);
        else { pass((i) => m.g[i] !== g, 0.4, 1.1); pass((i) => m.g[i] === g, 0.9, 1.5); }
      });
      x.globalAlpha = 1; x.strokeStyle = GRID; x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(pw + gap / 2, 14); x.lineTo(pw + gap / 2, H - 14); x.stroke();
      this.leg.innerHTML = g === 0
        ? `<span style="color:${LIN[0]}">●</span> CD4 T &nbsp; <span style="color:${LIN[1]}">●</span> CD8 T &nbsp;·&nbsp; each tissue clustered on its own`
        : `<span style="color:${GRP[g - 1]}">●</span> ${GNAMES[g - 1]}`;

      // paired panels
      [x, W, H] = ctx(this.pair);
      const pw2 = (W - 40) / 3, ptop = 74, pbot = H - 78, yv = (v) => pbot - (v / 100) * (pbot - ptop);
      S.paired.forEach((p, k) => {
        const ox = k * (pw2 + 20), on = this.n >= k + 1, col = GRP[k];
        x.globalAlpha = on ? 1 : 0.25;
        x.fillStyle = INK; x.font = `600 22px ${FONT}`; x.textAlign = "left"; x.fillText(GNAMES[k], ox + 4, 26);
        x.fillStyle = MUTED; x.font = `18px ${FONT}`; x.fillText(UNITS[k], ox + 4, 50);
        x.strokeStyle = GRID; x.lineWidth = 1;
        [0, 50, 100].forEach((t) => { x.beginPath(); x.moveTo(ox + 40, yv(t)); x.lineTo(ox + pw2 - 10, yv(t)); x.stroke(); x.fillStyle = "#94a3b8"; x.textAlign = "right"; x.fillText(String(t), ox + 32, yv(t) + 6); });
        const xa = ox + 90, xb = ox + pw2 - 60;
        x.textAlign = "center"; x.font = `600 19px ${FONT}`; x.fillStyle = TIS.blood; x.fillText("blood", xa, pbot + 30);
        x.fillStyle = TIS.tumor; x.fillText("tumor", xb, pbot + 30);
        if (on) {
          p.vals.forEach(([a, b]) => {
            x.strokeStyle = col; x.lineWidth = 2.5; x.globalAlpha = 0.85; x.beginPath(); x.moveTo(xa, yv(a)); x.lineTo(xb, yv(b)); x.stroke();
            x.fillStyle = col; [[xa, a], [xb, b]].forEach(([qx, v]) => { x.beginPath(); x.arc(qx, yv(v), 5.5, 0, 2 * Math.PI); x.fill(); });
          });
          x.globalAlpha = 1;
          const up = p.vals.filter(([a, b]) => b > a).length;
          x.fillStyle = col; x.font = `600 19px ${FONT}`; x.textAlign = "right";
          x.fillText(up === 6 ? "up in 6 of 6" : up === 0 ? "down in 6 of 6" : `up in ${up} of 6`, ox + pw2 - 4, 50);
        }
        x.globalAlpha = 1;
      });
    },
  };
})();
