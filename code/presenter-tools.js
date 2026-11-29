/* Presenter tools for the audience view (load after deck.js):
   Ctrl+L  laser pointer: the mouse cursor becomes a red dot (press again to restore the cursor).
   Ctrl+M  rectangular 2× magnifier that follows the mouse and shows the live slide, charts and video included.
   The lens holds a clone of the active slide inside a shadow root (so its ids never collide with the deck's);
   every animation frame it copies the pixels of the slide's canvases and videos into the clone. */
(() => {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const chan = "BroadcastChannel" in window ? new BroadcastChannel("flowcv-deck") : null;

  const LENS_W = 560, LENS_H = 340, BORDER = 4, ZOOM = 2; // keep in sync with .pt-lens in presenter-tools.css
  let mx = innerWidth / 2, my = innerHeight / 2, ptrVisible = true;
  let remotePtr = null; // { sx, sy, visible } when driven from the other tab

  // ---------- laser pointer ----------
  const dot = document.createElement("div");
  dot.className = "pt-laser";
  dot.setAttribute("aria-hidden", "true");
  document.body.append(dot);
  let laser = false;
  function notifyUI() { window.dispatchEvent(new CustomEvent("flowcv:tools", { detail: { laser, lens } })); }
  function stageCoordsFromScreen(x, y) {
    const r = stage.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    const k = r.width / 1920;
    const sx = (x - r.left) / k, sy = (y - r.top) / k;
    const inside = sx >= 0 && sx <= 1920 && sy >= 0 && sy <= 1080;
    return { sx, sy, inside, r, k };
  }
  function screenFromStage(sx, sy) {
    const r = stage.getBoundingClientRect();
    const k = r.width / 1920;
    return { x: r.left + sx * k, y: r.top + sy * k, r, k };
  }
  function placeDot() {
    let x = mx, y = my, vis = ptrVisible;
    if (remotePtr) {
      const s = screenFromStage(remotePtr.sx, remotePtr.sy);
      x = s.x; y = s.y; vis = remotePtr.visible;
    } else if (document.body.classList.contains("presenter")) {
      const c = stageCoordsFromScreen(mx, my);
      vis = !!(c && c.inside);
    }
    dot.classList.toggle("pt-hidden", !vis);
    dot.style.transform = `translate(${x}px, ${y}px)`;
  }
  function setLaser(on, remote = false) {
    laser = !!on;
    document.body.classList.toggle("pt-laser-on", laser);
    placeDot();
    notifyUI();
    if (!remote) chan?.postMessage({ type: "tool", laser, lens });
  }

  // ---------- magnifier ----------
  const host = document.createElement("div");
  host.className = "pt-lens";
  host.setAttribute("aria-hidden", "true");
  document.body.append(host);
  const root = host.attachShadow({ mode: "open" });
  let lens = false, raf = 0, dirty = true, slideSrc = null, pairs = [], inner = null, frame = null, lastClone = 0;

  // the deck's own stylesheets, so the clone looks exactly like the slide
  function buildShell() {
    root.innerHTML = "";
    document.querySelectorAll('link[rel="stylesheet"], style').forEach((s) => {
      if (s.tagName === "LINK") { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = s.href; root.append(l); }
      else root.append(s.cloneNode(true));
    });
    const st = document.createElement("style");
    st.textContent = ":host{all:initial} .pt-frame{position:absolute;inset:0;overflow:hidden;background:var(--bg,#fafaf9)}" +
      ".pt-stage{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0}" +
      ".pt-stage .slide{display:flex}";
    root.append(st);
    frame = document.createElement("div");
    frame.className = "pt-frame " + document.body.className; // keeps body-scoped rules (e.g. .deck-spectral #s-gap …)
    inner = document.createElement("div");
    inner.className = "pt-stage";
    frame.append(inner);
    root.append(frame);
  }

  function activeSlide() { return stage.querySelector("section.slide.active"); }

  // clone the active slide; canvases and videos are paired with drawing surfaces in the clone (same order)
  function reclone() {
    dirty = false; lastClone = performance.now();
    const src = activeSlide();
    slideSrc = src; pairs = [];
    if (!inner) buildShell();
    inner.textContent = "";
    if (!src) return;
    const c = src.cloneNode(true);
    c.querySelectorAll("aside.notes").forEach((n) => n.remove());
    // inputs keep their live value, not the attribute
    const si = src.querySelectorAll("input, select, textarea"), ci = c.querySelectorAll("input, select, textarea");
    si.forEach((e, i) => { if (ci[i]) { ci[i].value = e.value; if ("checked" in e) ci[i].checked = e.checked; } });
    // iframes would load a second copy of their page: leave an empty box of the same size instead
    const sf = src.querySelectorAll("iframe"), cf = c.querySelectorAll("iframe");
    cf.forEach((f, i) => { const b = document.createElement("div"); b.className = f.className; b.style.cssText = f.style.cssText;
      if (sf[i]) { b.style.width = sf[i].offsetWidth + "px"; b.style.height = sf[i].offsetHeight + "px"; } b.style.background = "#fff"; f.replaceWith(b); });
    // videos become canvases sized like the original element (the video frame is drawn each tick)
    const sv = src.querySelectorAll("video"), cv = c.querySelectorAll("video");
    cv.forEach((v, i) => {
      const o = sv[i], k = document.createElement("canvas");
      k.className = v.className; k.style.cssText = v.style.cssText;
      if (o) { k.style.width = o.offsetWidth + "px"; k.style.height = o.offsetHeight + "px"; k.style.display = getComputedStyle(o).display; k.style.objectFit = getComputedStyle(o).objectFit; }
      v.replaceWith(k);
      if (o) pairs.push({ src: o, dst: k, video: true });
    });
    const sc = src.querySelectorAll("canvas"), cc = [...c.querySelectorAll("canvas")].filter((k) => !pairs.some((p) => p.dst === k));
    sc.forEach((o, i) => { if (cc[i]) pairs.push({ src: o, dst: cc[i], video: false }); });
    inner.append(c);
    copyPixels();
  }

  function copyPixels() {
    for (const p of pairs) {
      const o = p.src, d = p.dst;
      try {
        if (p.video) {
          const w = o.videoWidth, h = o.videoHeight; if (!w || !h) continue;
          if (d.width !== w || d.height !== h) { d.width = w; d.height = h; }
          d.getContext("2d").drawImage(o, 0, 0, w, h);
        } else {
          if (!o.width || !o.height) continue;
          if (d.width !== o.width || d.height !== o.height) { d.width = o.width; d.height = o.height; }
          const x = d.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, d.width, d.height); x.drawImage(o, 0, 0);
        }
      } catch (_) { /* a tainted or detached source: skip this frame */ }
    }
  }

  function placeLens() {
    let x = mx, y = my, sx, sy, k, vis = ptrVisible;
    if (remotePtr) {
      const s = screenFromStage(remotePtr.sx, remotePtr.sy);
      x = s.x; y = s.y; sx = remotePtr.sx; sy = remotePtr.sy; k = s.k; vis = remotePtr.visible;
    } else {
      const c = stageCoordsFromScreen(mx, my);
      if (!c) return;
      sx = c.sx; sy = c.sy; k = c.k;
      if (document.body.classList.contains("presenter")) vis = c.inside;
    }
    host.classList.toggle("pt-hidden", !vis);
    const S = k * ZOOM;
    host.style.transform = `translate(${x - LENS_W / 2}px, ${y - LENS_H / 2}px)`;
    const cw = LENS_W / 2 - BORDER, ch = LENS_H / 2 - BORDER; // centre of the lens content box
    if (inner) inner.style.transform = `translate(${cw - sx * S}px, ${ch - sy * S}px) scale(${S})`;
  }

  function tick() {
    if (!lens) return;
    if (activeSlide() !== slideSrc || (dirty && performance.now() - lastClone > 150)) reclone();
    copyPixels(); placeLens();
    raf = requestAnimationFrame(tick);
  }

  // re-clone when the deck changes slide or reveals a step (class / text changes inside the stage)
  new MutationObserver(() => { if (lens) dirty = true; })
    .observe(stage, { subtree: true, attributes: true, attributeFilter: ["class"], childList: true, characterData: true });

  function setLens(on, remote = false) {
    lens = !!on; host.classList.toggle("on", lens);
    cancelAnimationFrame(raf);
    if (lens) { dirty = true; slideSrc = null; tick(); } else { pairs = []; if (inner) inner.textContent = ""; }
    notifyUI();
    if (!remote) chan?.postMessage({ type: "tool", laser, lens });
  }

  // ---------- cross-tab sync ----------
  let sendRaf = 0;
  function broadcastPointer() {
    if (!chan || (!laser && !lens) || sendRaf) return;
    sendRaf = requestAnimationFrame(() => {
      sendRaf = 0;
      const c = stageCoordsFromScreen(mx, my);
      if (!c) return;
      chan.postMessage({ type: "ptr", sx: c.sx, sy: c.sy, visible: c.inside });
    });
  }
  if (chan) {
    chan.addEventListener("message", (e) => {
      const m = e.data;
      if (!m) return;
      if (m.type === "tool") {
        if (m.laser !== laser) setLaser(m.laser, true);
        if (m.lens !== lens) setLens(m.lens, true);
      } else if (m.type === "ptr") {
        remotePtr = { sx: m.sx, sy: m.sy, visible: !!m.visible };
        if (laser) placeDot();
        if (lens) placeLens();
      }
    });
  }

  // ---------- input ----------
  addEventListener("pointermove", (e) => {
    remotePtr = null;
    mx = e.clientX; my = e.clientY; ptrVisible = true;
    if (laser) placeDot();
    if (lens) placeLens();
    if (laser || lens) broadcastPointer();
  }, { passive: true, capture: true });
  addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
    const k = (e.key || "").toLowerCase();
    if (k !== "l" && k !== "m") return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.repeat) return;
    if (k === "l") setLaser(!laser); else setLens(!lens);
  }, true);
  addEventListener("resize", () => { if (laser) placeDot(); if (lens) placeLens(); });

  window.PRESENTER_TOOLS = {
    toggleLaser: () => setLaser(!laser),
    toggleLens: () => setLens(!lens),
    getState: () => ({ laser, lens }),
  };
})();
