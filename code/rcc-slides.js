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
  function drawUnmixStage(cv) {
    const D = window.DECK_UNMIX_CCRCC; if (!D || !cv) return;
    const [x, W, H] = ctx(cv);
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);

    // Restrained Swiss editorial header matching Slide 9 (s-batch) & Slide 11 (s-figure)
    x.textAlign = "left"; x.textBaseline = "alphabetic";
    x.font = `700 23.5px ${FONT}`; x.fillStyle = INK;
    x.fillText("Before vs After spectral unmixing: CD45RO vs CX3CR1 across 3 ccRCC patients", 28, 36);
    x.font = `16px ${FONT}`; x.fillStyle = MUTED;
    x.fillText("64-detector Cytek Aurora PBMC · FlowCV reference windows (median) + autofluorescence extraction · 5,500 live singlets / patient", 28, 60);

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
    drawRowTag(yTop, "BEFORE", "Raw detectors", "#fef2f2", "#fecaca", "#b91c1c");
    drawRowTag(yBot, "AFTER", "FlowCV unmixed", "#eff6ff", "#bfdbfe", "#1d4ed8");

    D.patients.forEach((pt, idx) => {
      const ox = xs[idx];
      // Patient column heading
      x.textAlign = "center"; x.textBaseline = "alphabetic";
      x.font = `700 16.5px ${FONT}`; x.fillStyle = INK;
      x.fillText(pt.label, ox + PW / 2, yTop - 12);

      // Top row plot (raw detectors before unmixing)
      const topSpr = getUnmixSprite(`raw:${pt.id}`, pt.rawPts, pt.rawZero, PW, PH);
      drawFlowcvAxesPlot(
        x, ox, yTop, PW, PH, topSpr,
        pt.rawTicksX, pt.rawTicksY,
        `${pt.rawX} (raw)`, `${pt.rawY} (raw)`,
        "#94a3b8"
      );

      // Clean middle connector band between rows
      const cx = ox + PW / 2, my = yTop + PH + 56;
      const pill = `↓  FlowCV unmixing  ·  spillover r = ${pt.rRaw.toFixed(2)} → orthogonal`;
      x.font = `600 12.5px ${FONT}`;
      const tw = x.measureText(pill).width;
      x.fillStyle = "#eff6ff"; x.strokeStyle = "#bfdbfe"; x.lineWidth = 1.2;
      x.beginPath(); x.roundRect(cx - tw / 2 - 12, my - 14, tw + 24, 27, 999); x.fill(); x.stroke();
      x.fillStyle = "#1d4ed8"; x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText(pill, cx, my - 0.5);

      // Bottom row plot (FlowCV unmixed)
      const botSpr = getUnmixSprite(`fc:${pt.id}`, pt.fcPts, pt.unmZero, PW, PH);
      drawFlowcvAxesPlot(
        x, ox, yBot, PW, PH, botSpr,
        pt.unmTicksX, pt.unmTicksY,
        D.markerX, D.markerY,
        "#60a5fa"
      );
    });

    // Restrained footer summary band
    x.fillStyle = "#f8fafc";
    x.strokeStyle = "#e2e8f0";
    x.lineWidth = 1.2;
    x.beginPath(); x.roundRect(22, H - 48, W - 44, 34, 8); x.fill(); x.stroke();
    x.textAlign = "center"; x.textBaseline = "middle";
    x.font = `600 14px ${FONT}`; x.fillStyle = "#1e3a8a";
    x.fillText("Reproducible across patients: strong 45° raw spillover (V13-A vs V15-A) resolves cleanly into orthogonal CD45RO⁺ / CX3CR1⁺ populations.", W / 2, H - 31);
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
      const k = Math.max(0, Math.min(n, 2));
      this.layers.forEach((img, i) => img.classList.toggle("on", i === k));
      if (this.cvWrap) this.cvWrap.classList.toggle("on", k === 2);
      if (k === 2) drawUnmixStage(this.cv);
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
          "<b>Result diagnostics:</b> normalized reference spectra across 64 detectors and cosine similarity matrix: <b>0 outputs to review · 0 very similar pairs</b>.",
          "<b>Before vs after across 3 real ccRCC patients:</b> strong 45° diagonal spillover in raw detectors (V13-A vs V15-A) resolves into clean orthogonal <b>CD45RO vs CX3CR1</b> populations.",
        ];
        this.cap.innerHTML = caps[k];
      }
    },
  };

  // ---------- slide 9: Animated Linear + Branching FlowCV DAG -> Side-by-side FlowCV vs OMIQ CD8 UMAP ----------
  function drawBatchDag(cv, elapsedMs) {
    if (!cv) return;
    const [x, W, H] = ctx(cv);
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
    const seg = (t0, dur) => easeOut((elapsedMs - t0) / dur);

    // Authentic FlowCV dot-grid canvas background
    x.fillStyle = "#f8fafc";
    x.fillRect(0, 0, W, H);
    x.fillStyle = "#dbe4f0";
    for (let gx = 20; gx < W; gx += 24) {
      for (let gy = 20; gy < H; gy += 24) {
        x.fillRect(gx, gy, 1.8, 1.8);
      }
    }

    // Subtle column lane backgrounds showing linear progression (Shared -> Batch -> Embedding -> Clustering)
    const lanes = [
      { x: 468, w: 214, title: "BATCH CORRECTION", count: "6 methods", col: "#e11d48", bg: "rgba(255,241,242,.55)", bd: "#fecdd3", t0: 950, opts: "MNN · CyCombine · Harmony · CytoNorm · gaussNorm · fdaNorm" },
      { x: 704, w: 206, title: "EMBEDDING", count: "8 methods", col: "#059669", bg: "rgba(236,253,245,.55)", bd: "#a7f3d0", t0: 2150, opts: "UMAP · t-SNE · TriMap · EmbedSOM · Isomap · PaCMAP · PHATE · PCA" },
      { x: 932, w: 204, title: "CLUSTERING", count: "4 methods", col: "#d97706", bg: "rgba(255,251,235,.55)", bd: "#fde68a", t0: 3300, opts: "FlowSOM · SPADE · PhenoGraph · PARC" },
    ];
    lanes.forEach((ln) => {
      const a = seg(ln.t0, 480);
      if (a <= 0) return;
      x.save();
      x.globalAlpha = a;
      x.fillStyle = ln.bg;
      x.strokeStyle = ln.bd;
      x.lineWidth = 1.2;
      x.beginPath();
      x.roundRect(ln.x, 66, ln.w, 558, 14);
      x.fill();
      x.stroke();

      // Column header badge
      x.fillStyle = ln.col;
      x.font = `700 12.5px ${FONT}`;
      x.textAlign = "left";
      x.textBaseline = "alphabetic";
      x.fillText(ln.title, ln.x + 12, 90);
      x.fillStyle = "#475569";
      x.font = `700 12px ${FONT}`;
      x.textAlign = "right";
      x.fillText(ln.count, ln.x + ln.w - 12, 90);

      // Subtle footer inside each lane listing available options (wrapped cleanly to 2 lines)
      x.textAlign = "left";
      x.font = `600 11px ${FONT}`;
      x.fillStyle = "#64748b";
      const words = ln.opts.split(" · ");
      const lines = [];
      let cur = "";
      for (const w of words) {
        const cand = cur ? `${cur} · ${w}` : w;
        if (x.measureText(cand).width > ln.w - 22 && cur) {
          lines.push(cur);
          cur = w;
        } else {
          cur = cand;
        }
      }
      if (cur) lines.push(cur);
      lines.slice(0, 2).forEach((line, li) => {
        x.fillText(line, ln.x + 11, 594 + li * 15);
      });
      x.restore();
    });

    // Helper: draw animated cubic Bezier curve from (x0,y0) to (x1,y1)
    const drawEdge = (x0, y0, x1, y1, prog, highlight) => {
      if (prog <= 0) return;
      const dx = Math.max(40, (x1 - x0) * 0.52);
      const cx1 = x0 + dx, cy1 = y0, cx2 = x1 - dx, cy2 = y1;
      const steps = 36;
      const maxS = Math.max(1, Math.round(steps * prog));
      x.save();
      x.strokeStyle = highlight ? "#2563eb" : "#94a3b8";
      x.lineWidth = highlight ? 2.8 : 2.1;
      x.lineCap = "round";
      x.beginPath();
      for (let i = 0; i <= maxS; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const px = mt * mt * mt * x0 + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * x1;
        const py = mt * mt * mt * y0 + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * y1;
        if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
      }
      x.stroke();
      x.restore();
    };

    // Helper: draw authentic FlowCV workflow node card
    const drawNode = (nd, prog) => {
      if (prog <= 0) return;
      const sc = 0.92 + 0.08 * prog;
      const cx = nd.x + nd.w / 2, cy = nd.y + nd.h / 2;
      x.save();
      x.globalAlpha = prog;
      x.translate(cx, cy);
      x.scale(sc, sc);
      x.translate(-cx, -cy);

      // Card shadow + white body
      x.shadowColor = nd.active ? "rgba(37,99,235,0.16)" : "rgba(15,23,42,0.08)";
      x.shadowBlur = nd.active ? 18 : 12;
      x.shadowOffsetY = 4;
      x.fillStyle = "#ffffff";
      x.strokeStyle = nd.active ? "#2563eb" : "#cbd5e1";
      x.lineWidth = nd.active ? 2.2 : 1.3;
      x.beginPath();
      x.roundRect(nd.x, nd.y, nd.w, nd.h, 12);
      x.fill();
      x.shadowColor = "transparent";
      x.stroke();

      // Module dot + title
      x.fillStyle = nd.dot;
      x.beginPath();
      x.arc(nd.x + 17, nd.y + 24, 5.2, 0, 2 * Math.PI);
      x.fill();

      x.fillStyle = "#0f172a";
      x.font = `700 15px ${FONT}`;
      x.textAlign = "left";
      x.textBaseline = "middle";
      x.fillText(nd.title, nd.x + 29, nd.y + 24);

      // Status dot top-right
      x.fillStyle = nd.done ? "#16a34a" : "#94a3b8";
      x.beginPath();
      x.arc(nd.x + nd.w - 15, nd.y + 20, 4.2, 0, 2 * Math.PI);
      x.fill();

      // Subtitle
      x.fillStyle = nd.active ? "#1d4ed8" : "#64748b";
      x.font = `${nd.active ? "700" : "500"} 13.5px ${FONT}`;
      x.fillText(nd.sub, nd.x + 14, nd.y + 54);

      // Small pill tag at bottom-left
      if (nd.tag) {
        x.font = `600 11.5px ${FONT}`;
        const tw = x.measureText(nd.tag).width;
        x.fillStyle = nd.active ? "#eff6ff" : "#f1f5f9";
        x.strokeStyle = nd.active ? "#bfdbfe" : "#e2e8f0";
        x.lineWidth = 1;
        x.beginPath();
        x.roundRect(nd.x + 13, nd.y + nd.h - 28, tw + 16, 20, 999);
        x.fill();
        x.stroke();
        x.fillStyle = nd.active ? "#1d4ed8" : "#475569";
        x.fillText(nd.tag, nd.x + 21, nd.y + nd.h - 18);
      }

      // Input / output circular ports
      const portY = nd.y + nd.h / 2;
      if (nd.inPort) {
        x.fillStyle = "#fff"; x.strokeStyle = nd.active ? "#2563eb" : "#94a3b8"; x.lineWidth = 1.8;
        x.beginPath(); x.arc(nd.x, portY, 5, 0, 2 * Math.PI); x.fill(); x.stroke();
      }
      if (nd.outPort) {
        x.fillStyle = "#fff"; x.strokeStyle = nd.active ? "#2563eb" : "#94a3b8"; x.lineWidth = 1.8;
        x.beginPath(); x.arc(nd.x + nd.w, portY, 5, 0, 2 * Math.PI); x.fill(); x.stroke();
      }
      x.restore();
    };

    const rowY = [132, 294, 456];
    const NH = 100;
    const ds = { x: 26, y: 294, w: 174, h: NH, dot: "#64748b", title: "Dataset input", sub: "6 ccRCC tumors", tag: "Raw FCS · 1×", done: true, active: true, inPort: false, outPort: true };
    const sc = { x: 244, y: 294, w: 174, h: NH, dot: "#6366f1", title: "Scaling", sub: "arcsinh · shared", tag: "0 duplicates", done: true, active: true, inPort: true, outPort: true };

    const batchNodes = [
      { x: 482, y: rowY[0], w: 186, h: NH, dot: "#e11d48", title: "Batch Correction", sub: "MNN", tag: "selected ✓", done: true, active: true, inPort: true, outPort: true },
      { x: 482, y: rowY[1], w: 186, h: NH, dot: "#e11d48", title: "Batch Correction", sub: "CyCombine", tag: "branch 2", done: true, active: false, inPort: true, outPort: true },
      { x: 482, y: rowY[2], w: 186, h: NH, dot: "#e11d48", title: "Batch Correction", sub: "Harmony", tag: "branch 3", done: true, active: false, inPort: true, outPort: true },
    ];
    const embNodes = [
      { x: 718, y: rowY[0], w: 178, h: NH, dot: "#059669", title: "Embedding", sub: "UMAP · 2D / 3D", tag: "selected ✓", done: true, active: true, inPort: true, outPort: true },
      { x: 718, y: rowY[1], w: 178, h: NH, dot: "#059669", title: "Embedding", sub: "UMAP · 2D / 3D", tag: "branch 2", done: true, active: false, inPort: true, outPort: true },
      { x: 718, y: rowY[2], w: 178, h: NH, dot: "#059669", title: "Embedding", sub: "UMAP · 2D / 3D", tag: "branch 3", done: true, active: false, inPort: true, outPort: true },
    ];
    const cluNodes = [
      { x: 946, y: rowY[0], w: 178, h: NH, dot: "#d97706", title: "Clustering", sub: "FlowSOM · 12 pop.", tag: "selected ✓", done: true, active: true, inPort: true, outPort: false },
      { x: 946, y: rowY[1], w: 178, h: NH, dot: "#d97706", title: "Clustering", sub: "FlowSOM · 12 pop.", tag: "branch 2", done: true, active: false, inPort: true, outPort: false },
      { x: 946, y: rowY[2], w: 178, h: NH, dot: "#d97706", title: "Clustering", sub: "FlowSOM · 12 pop.", tag: "branch 3", done: true, active: false, inPort: true, outPort: false },
    ];

    // Draw edges first (behind nodes)
    drawEdge(ds.x + ds.w, ds.y + NH / 2, sc.x, sc.y + NH / 2, seg(320, 460), true);
    batchNodes.forEach((bn, i) => {
      drawEdge(sc.x + sc.w, sc.y + NH / 2, bn.x, bn.y + NH / 2, seg(1020 + i * 160, 520), i === 0);
    });
    embNodes.forEach((en, i) => {
      const bn = batchNodes[i];
      drawEdge(bn.x + bn.w, bn.y + NH / 2, en.x, en.y + NH / 2, seg(2220 + i * 140, 480), i === 0);
    });
    cluNodes.forEach((cn, i) => {
      const en = embNodes[i];
      drawEdge(en.x + en.w, en.y + NH / 2, cn.x, cn.y + NH / 2, seg(3360 + i * 140, 480), i === 0);
    });

    // Draw nodes progressively
    drawNode(ds, seg(0, 420));
    drawNode(sc, seg(560, 420));
    batchNodes.forEach((bn, i) => drawNode(bn, seg(1300 + i * 170, 440)));
    embNodes.forEach((en, i) => drawNode(en, seg(2480 + i * 150, 440)));
    cluNodes.forEach((cn, i) => drawNode(cn, seg(3620 + i * 150, 440)));

    // Traveling blue pulse along the selected MNN branch once settled (> 4.3s)
    if (elapsedMs > 4300) {
      const cycle = ((elapsedMs - 4300) % 2800) / 2800;
      const segments = [
        [ds.x + ds.w, ds.y + NH / 2, sc.x, sc.y + NH / 2],
        [sc.x + sc.w, sc.y + NH / 2, batchNodes[0].x, batchNodes[0].y + NH / 2],
        [batchNodes[0].x + batchNodes[0].w, batchNodes[0].y + NH / 2, embNodes[0].x, embNodes[0].y + NH / 2],
        [embNodes[0].x + embNodes[0].w, embNodes[0].y + NH / 2, cluNodes[0].x, cluNodes[0].y + NH / 2],
      ];
      const total = cycle * segments.length;
      const si = Math.min(segments.length - 1, Math.floor(total));
      const t = total - si;
      const [x0, y0, x1, y1] = segments[si];
      const dx = Math.max(40, (x1 - x0) * 0.52);
      const cx1 = x0 + dx, cy1 = y0, cx2 = x1 - dx, cy2 = y1;
      const mt = 1 - t;
      const px = mt * mt * mt * x0 + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * x1;
      const py = mt * mt * mt * y0 + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * y1;
      x.save();
      x.fillStyle = "rgba(37,99,235,0.22)";
      x.beginPath(); x.arc(px, py, 9.5, 0, 2 * Math.PI); x.fill();
      x.fillStyle = "#2563eb";
      x.beginPath(); x.arc(px, py, 4.5, 0, 2 * Math.PI); x.fill();
      x.restore();
    }

    // Bottom phase caption bar (clean FlowCV Swiss pill)
    let statusTxt = "1. Single shared dataset enters the canvas (no file duplication)";
    if (elapsedMs >= 3300) statusTxt = "4. Linear growth + parallel branches complete: compare Batch, Embedding, and Clustering in one workflow";
    else if (elapsedMs >= 2150) statusTxt = "3. Each parallel branch grows linearly into Embedding (8 real methods available)";
    else if (elapsedMs >= 950) statusTxt = "2. Branch in parallel across Batch Correction (6 real methods available)";

    x.save();
    x.fillStyle = "#ffffff";
    x.strokeStyle = "#cbd5e1";
    x.lineWidth = 1.2;
    x.beginPath();
    x.roundRect(26, H - 58, W - 52, 40, 10);
    x.fill();
    x.stroke();
    x.fillStyle = "#1d4ed8";
    x.font = `700 15px ${FONT}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(statusTxt, W / 2, H - 38);
    x.restore();
  }

  FIGS["s-batch"] = {
    init(el) {
      this.el = el;
      this.dagCv = el.querySelector("#batch-dag-cv");
      this.omiqStage = el.querySelector(".batch-omiq-stage");
      this.badge = el.querySelector("#batch-badge");
      this.replayBtn = el.querySelector("#batch-replay");
      this.cap = el.querySelector(".tour-cap");
      this.items = [...el.querySelectorAll(".chap")];
      this.k = 0;
      this.raf = 0;
      this.t0 = 0;
      if (this.replayBtn) {
        this.replayBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.startDag(true);
        });
      }
    },
    startDag(forceAnim) {
      this.stop();
      const reduce = !forceAnim && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        drawBatchDag(this.dagCv, 4200);
        return;
      }
      this.t0 = performance.now();
      const tick = (now) => {
        if (this.k !== 0) { this.raf = 0; return; }
        drawBatchDag(this.dagCv, now - this.t0);
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    },
    stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; },
    enter() { if (this.k === 0) this.startDag(false); },
    leave() { this.stop(); },
    step(n) {
      const k = Math.max(0, Math.min(n, 1));
      this.k = k;
      this.items.forEach((e, i) => { e.classList.toggle("on", i === k); e.classList.toggle("done", i < k); });
      if (this.omiqStage) this.omiqStage.classList.toggle("on", k === 1);
      if (this.badge) this.badge.style.display = k === 1 ? "none" : "";
      if (this.replayBtn) this.replayBtn.style.display = k === 1 ? "none" : "";
      if (k === 0) this.startDag(false); else this.stop();
      if (this.cap) {
        const caps = [
          "One workflow grows linearly and branches in parallel: <b>6 Batch</b>, <b>8 Embedding</b>, and <b>4 Clustering</b> options with zero file duplication.",
          "<b>FlowCV from raw FCS vs 2025 fragmented pipeline (SpectroFlo + FlowJo + OMIQ):</b> all <b>12 / 12 CD8 tumor populations</b> recovered (<b>r = 0.999</b>).",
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
