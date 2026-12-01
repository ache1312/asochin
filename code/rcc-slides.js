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

  // ---------- slide 8: Spectral Unmixing Studio + Before/After canvas (step 2) ----------
  function drawUnmixBA(cv) {
    const D = window.DECK_SPECTRAL_RCC; if (!D || !cv) return;
    const [x, W, H] = ctx(cv);
    x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
    const pad = 28, mid = W * 0.49;

    // Left: BEFORE unmixing (raw 64-detector mixed spectrum)
    x.font = `700 22px ${FONT}`; x.fillStyle = "#b91c1c"; x.textAlign = "left";
    x.fillText("BEFORE unmixing · raw 64-detector signal", pad, 34);
    x.font = `15px ${FONT}`; x.fillStyle = MUTED;
    x.fillText("Mixed fluorophores + AF across UV, V, B, YG, R detectors", pad, 58);

    const bx = pad + 10, by = 84, bw = mid - pad - 36, bh = H - 150;
    const yRaw = D.example.y, mx = Math.max(...yRaw);
    const lasers = [[0, 16, "UV", "#6d28d9"], [16, 32, "Violet", "#4f46e5"], [32, 46, "Blue", "#16a34a"], [46, 56, "YG", "#ea580c"], [56, 64, "Red", "#b91c1c"]];
    const barW = bw / yRaw.length;
    lasers.forEach(([a, b, lab, col]) => {
      const lx = bx + a * barW, lw = (b - a) * barW;
      x.fillStyle = col; x.globalAlpha = 0.07; x.fillRect(lx, by, lw - 2, bh); x.globalAlpha = 1;
      x.font = `700 14px ${FONT}`; x.fillStyle = col; x.textAlign = "center";
      x.fillText(lab, lx + lw / 2, by + bh + 20);
    });
    yRaw.forEach((v, i) => {
      const h = (v / mx) * (bh - 14);
      x.fillStyle = "#334155";
      x.fillRect(bx + i * barW + 1, by + bh - h, Math.max(2, barW - 2), h);
    });
    x.strokeStyle = "#94a3b8"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(bx, by + bh); x.lineTo(bx + bw, by + bh); x.stroke();
    x.font = `600 15px ${FONT}`; x.fillStyle = "#b91c1c"; x.textAlign = "left";
    x.fillText("64 raw detector intensities · cannot gate markers directly", bx, H - 18);

    // Arrow
    const ax = mid - 10, ay = H * 0.5;
    x.fillStyle = "#2563eb"; x.font = `700 32px ${FONT}`; x.textAlign = "center"; x.fillText("→", ax, ay + 10);

    // Right: AFTER unmixing (clean fluorophore intensities)
    const rx = mid + 24, rw = W - rx - pad;
    x.font = `700 22px ${FONT}`; x.fillStyle = "#15803d"; x.textAlign = "left";
    x.fillText("AFTER unmixing · 18 clean marker channels", rx, 34);
    x.font = `16px ${FONT}`; x.fillStyle = MUTED;
    x.fillText("OLS / WLS + autofluorescence extraction · R² = 0.9996 fit on this cell", rx, 58);

    const items = D.fluors.map((f, i) => ({ ...f, amt: Math.max(0, D.example.amt[i]), pos: D.example.pos[i] }))
      .sort((a, b) => b.amt - a.amt).slice(0, 12);
    const rowH = (bh + 6) / items.length, labW = 148, maxBar = rw - labW - 22;
    items.forEach((it, i) => {
      const y = by + i * rowH;
      x.font = `${it.pos ? "700" : "500"} 15px ${FONT}`; x.fillStyle = it.pos ? INK : MUTED; x.textAlign = "right"; x.textBaseline = "middle";
      x.fillText(`${it.marker} (${it.name})`, rx + labW - 10, y + rowH / 2);
      x.fillStyle = "#f1f5f9"; x.fillRect(rx + labW, y + 5, maxBar, rowH - 10);
      x.fillStyle = it.color; x.globalAlpha = it.pos ? 0.92 : 0.3;
      x.fillRect(rx + labW, y + 5, Math.max(3, it.amt * maxBar), rowH - 10);
      x.globalAlpha = 1;
    });
    x.textBaseline = "alphabetic";
    x.font = `600 15px ${FONT}`; x.fillStyle = "#15803d"; x.textAlign = "left";
    x.fillText("Ready for arcsinh scaling, batch correction & clustering", rx, H - 18);
  }

  window.addEventListener("DOMContentLoaded", () => {
    const base = window.FIGS["s-unmixing"];
    if (!base) return;
    const origStep = base.step.bind(base);
    base.step = function (n) {
      origStep(n);
      const ba = this.el?.querySelector(".unmix-ba");
      if (ba) {
        ba.classList.toggle("on", n >= 2);
        if (n >= 2) drawUnmixBA(ba.querySelector("canvas"));
      }
    };
  });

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
