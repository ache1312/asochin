/* Presentation engine: navigation, step reveals, notes, presenter view, overview, videos. */
(function () {
  // Language: index-en.html sets <html lang="en">; the Spanish deck is the default.
  const EN = document.documentElement.lang === "en", tr = (es, en) => (EN ? en : es);
  const slides = [...document.querySelectorAll(".slide")];
  const viewport = document.getElementById("viewport");
  const stage = document.getElementById("stage");
  const FIGS = window.FIGS || {};
  let isPresenter = new URLSearchParams(location.search).has("presenter");
  let notesLang = (() => { try { return localStorage.getItem("flowcv-presenter-lang") || "en"; } catch { return "en"; } })();
  const chan = "BroadcastChannel" in window ? new BroadcastChannel("flowcv-deck") : null;
  const mainCount = slides.filter((s) => +s.dataset.time > 0).length;
  const maxStep = slides.map((s) => Math.max(0, ...[...s.querySelectorAll("[data-step]")].map((e) => +e.dataset.step)));
  const planStart = []; slides.reduce((acc, s, i) => ((planStart[i] = acc), acc + (+s.dataset.time || 0)), 0);
  const inited = new Set();
  let cur = -1, step = 0;

  const fig = (s) => FIGS[s.id];
  function ensureInit(s) { if (!inited.has(s.id)) { inited.add(s.id); fig(s)?.init?.(s); } }

  // numbering
  slides.forEach((s, i) => { const n = s.querySelector(".num"); if (n) n.textContent = i < mainCount ? `${i + 1} / ${mainCount}` : `R${i - mainCount + 1}`; });

  const isMobileViewport = () => window.matchMedia("(max-width: 900px), (max-width: 960px) and (max-height: 500px)").matches;
  let pvHidePreview = (() => { try { return localStorage.getItem("flowcv-presenter-preview") === "0"; } catch { return false; } })();

  function fit() {
    if (isPresenter) {
      const hidePreview = isMobileViewport() && document.body.classList.contains("pv-hide-preview");
      viewport.style.display = hidePreview ? "none" : "";
      if (hidePreview) return;
      const slot = document.querySelector("#presenter .pv-slot");
      if (slot) {
        const r = slot.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          viewport.style.left = `${r.left}px`;
          viewport.style.top = `${r.top}px`;
          viewport.style.width = `${r.width}px`;
          viewport.style.height = `${r.height}px`;
          const k = Math.min(r.width / 1920, r.height / 1080);
          stage.style.transform = `scale(${k})`;
          return;
        }
      }
      return;
    }
    viewport.style.display = "";
    viewport.style.left = viewport.style.top = viewport.style.width = viewport.style.height = "";
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `scale(${k})`;
  }
  addEventListener("resize", fit);
  addEventListener("orientationchange", () => setTimeout(fit, 140));
  window.visualViewport?.addEventListener("resize", fit);
  fit();

  function applySteps(s, n) {
    s.querySelectorAll("[data-step]").forEach((e) => e.classList.toggle("shown", n >= +e.dataset.step));
    // .say: show the sentence of the current click (the last span whose data-at is <= n)
    s.querySelectorAll(".say").forEach((p) => { const sp = [...p.querySelectorAll("span[data-at]")]; const c = sp.filter((e) => +e.dataset.at <= n).pop() || sp[0]; sp.forEach((e) => e.classList.toggle("cur", e === c)); });
    fig(s)?.step?.(n);
  }

  function go(i, st = 0, opts = {}) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    const prev = slides[cur];
    if (i !== cur || opts.force) {
      if (prev && i !== cur) { prev.classList.remove("active"); if (inited.has(prev.id)) fig(prev)?.leave?.(); prev.querySelectorAll("video").forEach((v) => { v.pause(); v.closest(".vid")?.classList.remove("playing"); }); }
      cur = i; const s = slides[cur]; ensureInit(s); s.classList.add("active", "entering"); fig(s)?.enter?.(s);
      s.querySelectorAll(".vid[data-video]:not([data-chapters])").forEach((v) => playVid(v, true)); // chapter videos follow the clicks (figs.js)
    }
    step = Math.max(0, Math.min(maxStep[cur], st));
    applySteps(slides[cur], step);
    // a slide revisited keeps last visit's classes: apply the new state without fading in front of the audience
    if (slides[cur].classList.contains("entering")) { const s = slides[cur]; s.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => s.classList.remove("entering"))); }
    history.replaceState(null, "", `${location.pathname}${isPresenter ? "?presenter" : ""}#${cur + 1}${step ? "." + step : ""}`);
    document.getElementById("progress").style.width = `${(Math.min(cur, mainCount - 1) + 1) / mainCount * 100}%`;
    if (document.getElementById("notes").classList.contains("on")) renderNotes();
    if (!opts.remote) chan?.postMessage({ type: "state", cur, step });
    if (isPresenter) updatePresenterContent();
  }
  function nextSlideIndex() {
    const limit = cur < mainCount ? mainCount : slides.length;
    return cur + 1 < limit ? cur + 1 : null;
  }
  function next() {
    if (step < maxStep[cur]) go(cur, step + 1);
    else {
      const index = nextSlideIndex();
      if (index !== null) go(index, 0);
    }
  }
  function prev() { if (step > 0) go(cur, step - 1); else if (cur > 0) go(cur - 1, maxStep[cur - 1]); }

  // videos
  function playVid(box, fromStart) {
    const v = box.querySelector("video"); if (!v) return;
    if (fromStart) v.currentTime = 0;
    v.play().then(() => box.classList.add("playing")).catch(() => box.classList.remove("playing"));
    v.onended = () => box.classList.remove("playing");
  }
  // every .vid[data-video] gets a control bar: −5 s, pause, +5 s and a draggable timeline (keys J / K / L)
  const fmtT = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  function seekVid(v, d) { if (!v || !isFinite(v.duration)) return; v.currentTime = Math.max(0, Math.min(v.duration - 0.05, v.currentTime + d)); v.closest(".vid")?.classList.add("playing"); }
  function toggleVid(v) { if (!v) return; const box = v.closest(".vid"); if (v.paused || v.ended) { if (box) playVid(box, v.ended); else v.play(); } else v.pause(); }
  function addVidBar(box) {
    const v = box.querySelector("video"), bar = document.createElement("div");
    bar.className = "vbar"; bar.dataset.clickable = "";
    bar.innerHTML = `<button data-d="-5" title="${tr("Retroceder", "Back")} 5 s (J)">−5 s</button><button class="pp" title="${tr("Pausa / reproducir", "Pause / play")} (K)"></button><button data-d="5" title="${tr("Adelantar", "Forward")} 5 s (L)">+5 s</button><div class="vtrack"><i></i></div><span class="vtime">0:00</span>`;
    box.appendChild(bar);
    const fill = bar.querySelector(".vtrack i"), time = bar.querySelector(".vtime"), track = bar.querySelector(".vtrack");
    const sync = () => { const p = v.duration ? v.currentTime / v.duration : 0; fill.style.width = `${p * 100}%`; time.textContent = `${fmtT(v.currentTime)} / ${fmtT(v.duration)}`; box.classList.toggle("paused", v.paused); };
    ["timeupdate", "loadedmetadata", "play", "pause", "seeked", "ended"].forEach((ev) => v.addEventListener(ev, sync));
    bar.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => seekVid(v, +b.dataset.d)));
    bar.querySelector(".pp").addEventListener("click", () => toggleVid(v));
    const seekTo = (e) => { const r = track.getBoundingClientRect(); if (isFinite(v.duration)) { v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * v.duration; box.classList.add("playing"); } };
    track.addEventListener("pointerdown", (e) => { track.setPointerCapture(e.pointerId); seekTo(e); track.onpointermove = seekTo; });
    track.addEventListener("pointerup", () => { track.onpointermove = null; });
    let t; box.addEventListener("pointermove", () => { box.classList.add("vshow"); clearTimeout(t); t = setTimeout(() => box.classList.remove("vshow"), 2500); });
    sync();
  }
  function activeVideo() { return modal?.querySelector("video") || slides[cur].querySelector(".vid[data-video] video"); }
  document.querySelectorAll(".vid[data-video]").forEach((box) => {
    // optional data-rate="0.65" slows (or speeds) a recording; browsers reset playbackRate on load, so reapply it
    const rate = parseFloat(box.dataset.rate);
    if (rate > 0 && rate !== 1) {
      const v = box.querySelector("video"), apply = () => { v.defaultPlaybackRate = rate; if (v.playbackRate !== rate) v.playbackRate = rate; };
      ["loadedmetadata", "play"].forEach((ev) => v.addEventListener(ev, apply)); apply();
    }
    box.querySelector(".play").addEventListener("click", () => playVid(box, box.querySelector("video").ended));
    box.querySelector("video").addEventListener("ended", () => box.classList.remove("playing"));
    addVidBar(box);
  });
  // modal videos
  let modal = null;
  function closeModal() { if (modal) { modal.remove(); modal = null; } }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open-video]"); if (!b) return;
    closeModal(); modal = document.createElement("div"); modal.id = "vmodal";
    modal.style.cssText = "position:fixed;inset:0;z-index:70;background:rgba(5,7,12,.86);display:grid;place-items:center;cursor:zoom-out";
    modal.innerHTML = `<video src="${b.dataset.openVideo}" autoplay muted playsinline controls style="max-width:88vw;max-height:86vh;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.5)"></video>`;
    modal.addEventListener("click", (ev) => { if (ev.target === modal) closeModal(); });
    document.body.appendChild(modal);
  });
  // Remote control with a mouse: left click = next, right click = previous.
  // Touch: the left half of the screen goes back; the right half advances.
  // Clicks on real controls (buttons, sliders, heatmap, play overlay) keep their own action; a drag never advances.
  let down = null;
  addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, type: e.pointerType }; }, true);
  addEventListener("click", (e) => {
    if (isPresenter || e.button !== 0) return;
    if (e.target.closest("#vmodal")) return;
    const moved = down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6;
    if (moved || e.target.closest("button, input, select, a, .play, [data-clickable], #overview, #notes, #help")) return;
    const touch = (e.pointerType || down?.type) === "touch";
    if (touch && e.clientX < innerWidth / 2) prev();
    else next();
  });
  addEventListener("contextmenu", (e) => { if (isPresenter) return; e.preventDefault(); if (modal) closeModal(); else prev(); });
  // hide the cursor when the mouse is idle
  let idle; addEventListener("pointermove", () => { document.body.style.cursor = ""; clearTimeout(idle); idle = setTimeout(() => (document.body.style.cursor = "none"), 2500); });

  // keep focus off buttons/sliders so Space and arrows keep driving the deck
  document.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) b.blur(); });
  document.addEventListener("change", (e) => { if (e.target.matches("input[type=range]")) e.target.blur(); });

  // notes overlay
  function cuesOf(i) {
    const s = slides[i];
    const fromData = window.DECK_NOTES?.[s.id]?.[notesLang] || window.DECK_NOTES?.[s.id]?.en || window.DECK_NOTES?.[s.id]?.es;
    if (Array.isArray(fromData) && fromData.length) return fromData;
    const raw = (s.querySelector("aside.notes")?.textContent || "").trim();
    return raw ? [raw] : [];
  }
  function quickCuesOf(i) {
    const s = slides[i];
    const q = window.DECK_NOTES?.[s.id]?.cues;
    const arr = q?.[notesLang] || q?.en || q?.es;
    return Array.isArray(arr) && arr.length ? arr : [];
  }
  function notesOf(i) { return cuesOf(i).join("\n\n"); }
  function renderNotes() {
    const s = slides[cur];
    document.getElementById("notes").innerHTML = `<div class="meta">${cur + 1}. ${s.dataset.title} · ${tr("paso", "step")} ${step}/${maxStep[cur]} · ${tr("objetivo", "target")} ${fmt(+s.dataset.time || 0)} · ${tr("inicia en", "starts at")} ${fmt(planStart[cur])}</div>${esc(notesOf(cur)).replace(/\n/g, "<br>")}`;
  }
  const esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

  // overview
  function toggleOverview() {
    const o = document.getElementById("overview");
    if (o.classList.toggle("on")) {
      const isEs = notesLang === "es";
      o.innerHTML = `<div class="ov-bar"><span>${isEs ? "Ir a lámina" : "Jump to slide"}</span><button type="button" class="ov-close" aria-label="${isEs ? "Cerrar" : "Close"}">✕</button></div>`
        + slides.map((s, i) => `<div class="t ${i === cur ? "cur" : ""}" data-i="${i}"><b>${i < mainCount ? i + 1 : "R" + (i - mainCount + 1)} · ${fmt(planStart[i])}</b>${s.dataset.title}</div>`).join("");
      o.querySelector(".ov-close").onclick = () => o.classList.remove("on");
      o.querySelectorAll(".t").forEach((t) => (t.onclick = () => { o.classList.remove("on"); go(+t.dataset.i, 0); }));
    }
  }

  // mobile entry button (hidden on desktop >= 901px, hidden in presenter & print)
  const mobileEntryBtn = document.createElement("button");
  mobileEntryBtn.id = "mobile-presenter-btn";
  mobileEntryBtn.type = "button";
  mobileEntryBtn.dataset.clickable = "";
  mobileEntryBtn.textContent = "Presenter";
  mobileEntryBtn.onclick = () => setPresenterMode(true);
  document.body.appendChild(mobileEntryBtn);

  // screen wake lock for mobile presenter rehearsals
  let wakeLock = null;
  async function requestWakeLock() {
    if (!isPresenter || !("wakeLock" in navigator) || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = null; });
    } catch {}
  }
  function releaseWakeLock() {
    if (!wakeLock) return;
    try { wakeLock.release(); } catch {}
    wakeLock = null;
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && isPresenter) requestWakeLock();
  });

  // presenter view (live slide preview + click-synced script + separate audience tab)
  let t0 = null, pvClockTimer = null, pvResizeObs = null, pvBuilt = false;
  function audienceUrl() {
    const hash = cur >= 0 ? `#${cur + 1}${step ? "." + step : ""}` : (location.hash || "#1");
    return `${location.pathname}${hash}`;
  }
  function openAudienceTab() {
    const win = window.open(audienceUrl(), "flowcv-audience");
    if (win) { try { win.focus(); } catch {} }
    return win;
  }
  function initPresenterUI() {
    if (pvBuilt) return;
    pvBuilt = true;
    const p = document.getElementById("presenter");
    p.innerHTML = `
      <div class="pv-top">
        <div class="pv-time">
          <div class="clock" id="pv-clock">0:00</div>
          <div class="plan" id="pv-plan"></div>
          <div class="plan-mini" id="pv-plan-mini"></div>
        </div>
        <div class="ctl">
          <button id="pp" type="button" title="Anterior (←)">◀</button>
          <button id="pn" type="button" title="Siguiente (→)">▶</button>
          <button id="pt" type="button">Iniciar reloj</button>
          <button id="pprev" type="button" title="Mostrar u ocultar vista previa">Slide</button>
          <button id="plaser" type="button" title="Puntero láser (Ctrl+L)">Láser</button>
          <button id="plens" type="button" title="Lupa 2× (Ctrl+M)">Lupa</button>
          <button id="plang" type="button" title="Cambiar idioma del guion">Guion: ES</button>
          <button id="paud" type="button" class="primary" title="Abrir o enfocar la pestaña del público (Ctrl+P)">Pestaña público</button>
          <button id="pexit" type="button" title="Volver a vista normal">Salir</button>
        </div>
      </div>
      <div class="pv-left">
        <div class="pv-slot-wrap"><div class="pv-slot" id="pv-slot"></div></div>
        <div class="pv-summary" id="pv-summary"></div>
        <div class="pv-bridge" id="pv-bridge"></div>
      </div>
      <div class="pv-right">
        <div class="pv-right-head">
          <span id="pv-script-label">Script</span>
          <span id="pv-slide-num"></span>
        </div>
        <div class="pv-cues" id="pv-cues"></div>
      </div>
      <div class="pv-mobile-nav">
        <button id="pm-prev" type="button">◀ Prev</button>
        <button id="pm-slides" type="button" class="pm-mid" title="All slides">1 / 17</button>
        <button id="pm-next" type="button" class="primary">Next ▶</button>
      </div>`;
    p.querySelector("#pp").onclick = () => prev();
    p.querySelector("#pn").onclick = () => next();
    p.querySelector("#pm-prev").onclick = () => prev();
    p.querySelector("#pm-next").onclick = () => next();
    p.querySelector("#pm-slides").onclick = () => toggleOverview();
    p.querySelector("#pt").onclick = () => { t0 = Date.now(); updatePresenterClock(); };
    p.querySelector("#pprev").onclick = () => {
      pvHidePreview = !pvHidePreview;
      try { localStorage.setItem("flowcv-presenter-preview", pvHidePreview ? "0" : "1"); } catch {}
      document.body.classList.toggle("pv-hide-preview", pvHidePreview);
      updatePresenterContent();
    };
    p.querySelector("#pv-summary").onclick = () => {
      if (isMobileViewport()) p.querySelector("#pv-summary").classList.toggle("expanded");
    };
    p.querySelector("#plaser").onclick = () => window.PRESENTER_TOOLS?.toggleLaser?.();
    p.querySelector("#plens").onclick = () => window.PRESENTER_TOOLS?.toggleLens?.();
    const syncToolBtns = (st) => {
      if (!st) return;
      p.querySelector("#plaser")?.classList.toggle("active", !!st.laser);
      p.querySelector("#plens")?.classList.toggle("active", !!st.lens);
    };
    window.addEventListener("flowcv:tools", (e) => syncToolBtns(e.detail));
    syncToolBtns(window.PRESENTER_TOOLS?.getState?.());
    p.querySelector("#plang").onclick = () => {
      notesLang = notesLang === "es" ? "en" : "es";
      try { localStorage.setItem("flowcv-presenter-lang", notesLang); } catch {}
      updatePresenterContent();
    };
    p.querySelector("#paud").onclick = () => openAudienceTab();
    p.querySelector("#pexit").onclick = () => setPresenterMode(false);

    // horizontal swipe navigation on touch devices without interfering with vertical script scroll
    let swipeStart = null;
    p.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || e.target.closest("button")) { swipeStart = null; return; }
      const t = e.touches[0];
      swipeStart = { x: t.clientX, y: t.clientY, time: Date.now() };
    }, { passive: true });
    p.addEventListener("touchend", (e) => {
      if (!swipeStart || e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - swipeStart.x;
      const dy = t.clientY - swipeStart.y;
      const dt = Date.now() - swipeStart.time;
      swipeStart = null;
      if (dt < 650 && Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) next();
        else prev();
      }
    }, { passive: true });

    const slot = p.querySelector("#pv-slot");
    if ("ResizeObserver" in window && slot) {
      pvResizeObs = new ResizeObserver(() => fit());
      pvResizeObs.observe(slot);
    }
  }
  function updatePresenterClock() {
    if (!isPresenter || cur < 0) return;
    const s = slides[cur], el = t0 ? (Date.now() - t0) / 1000 : 0, plan = planStart[cur], d = el - plan;
    const isEs = notesLang === "es";
    const clk = document.getElementById("pv-clock");
    const pln = document.getElementById("pv-plan");
    const plnMini = document.getElementById("pv-plan-mini");
    const btn = document.getElementById("pt");
    if (clk) clk.textContent = fmt(el);
    if (pln) pln.innerHTML = `${isEs ? "Plan lámina" : "Slide plan"}: ${fmt(plan)} → ${fmt(plan + (+s.dataset.time || 0))} · <span class="${d > 20 ? "late" : "ok"}">${t0 ? (d >= 0 ? "+" : "−") + fmt(Math.abs(d)) : (isEs ? "pulsa Iniciar reloj" : "press Start clock")}</span>`;
    if (plnMini) plnMini.innerHTML = t0
      ? `<span class="${d > 20 ? "late" : "ok"}">${(d >= 0 ? "+" : "−") + fmt(Math.abs(d))}</span>`
      : `<span>${fmt(plan)}</span>`;
    if (btn) btn.textContent = isMobileViewport()
      ? (t0 ? (isEs ? "Reiniciar" : "Reset") : (isEs ? "Iniciar" : "Start"))
      : (t0 ? (isEs ? "Reiniciar reloj" : "Restart clock") : (isEs ? "Iniciar reloj" : "Start clock"));
  }
  function updatePresenterContent() {
    if (!isPresenter || cur < 0) return;
    initPresenterUI();
    document.body.classList.toggle("pv-hide-preview", pvHidePreview);
    const s = slides[cur], isEs = notesLang === "es", mobile = isMobileViewport();
    const labelNum = cur < mainCount ? `${cur + 1} / ${mainCount}` : `R${cur - mainCount + 1}`;
    const stepText = maxStep[cur] > 0 ? ` · ${isEs ? "Clic" : "Click"} ${step}/${maxStep[cur]}` : "";
    const stepMini = maxStep[cur] > 0 ? ` · ${step}/${maxStep[cur]}` : "";
    document.getElementById("pv-script-label").textContent = isEs ? "Guion" : "Script";
    document.getElementById("pv-slide-num").textContent = `${isEs ? "Lámina" : "Slide"} ${labelNum}${stepText}`;
    document.getElementById("plang").textContent = mobile ? (isEs ? "ES" : "EN") : (isEs ? "Idioma: ES" : "Lang: EN");
    const prevBtn = document.getElementById("pprev");
    if (prevBtn) {
      prevBtn.textContent = isEs ? "Lámina" : "Slide";
      prevBtn.classList.toggle("on", !pvHidePreview);
      prevBtn.setAttribute("aria-pressed", !pvHidePreview ? "true" : "false");
    }
    document.getElementById("plaser").textContent = isEs ? "Láser" : "Laser";
    document.getElementById("plens").textContent = isEs ? "Lupa" : "Lens";
    document.getElementById("paud").textContent = isEs ? "Pestaña público" : "Audience tab";
    document.getElementById("pexit").textContent = isEs ? "Salir" : "Exit";
    const pmPrev = document.getElementById("pm-prev");
    const pmNext = document.getElementById("pm-next");
    const pmSlides = document.getElementById("pm-slides");
    if (pmPrev) pmPrev.textContent = isEs ? "◀ Ant." : "◀ Prev";
    if (pmNext) pmNext.textContent = isEs ? "Sig. ▶" : "Next ▶";
    if (pmSlides) pmSlides.textContent = `${labelNum}${stepMini}`;

    const sumBox = document.getElementById("pv-summary");
    const sumObj = window.DECK_NOTES?.[s.id]?.summary;
    const summaryText = typeof sumObj === "string" ? sumObj : (sumObj?.[notesLang] || sumObj?.en || sumObj?.es || "");
    if (sumBox) {
      sumBox.hidden = !summaryText;
      sumBox.classList.remove("expanded");
      if (summaryText) sumBox.innerHTML = `<b>${isEs ? "Mensaje clave" : "Key message"}</b><span>${esc(summaryText)}</span>`;
    }

    const quickList = quickCuesOf(cur);
    const bridgeItem = [...quickList].reverse().find((q) => q && q.bridge);
    const bridgeText = bridgeItem?.bridge || "";
    const bridgeBox = document.getElementById("pv-bridge");
    if (bridgeBox) {
      bridgeBox.hidden = !bridgeText;
      if (bridgeText) {
        const isLastMain = cur === mainCount - 1;
        const bLabel = isLastMain
          ? (isEs ? "Cierre (EN)" : "Closing")
          : (isEs ? "Puente (EN)" : "Bridge");
        bridgeBox.innerHTML = `<b>${bLabel}</b><span>“${esc(bridgeText)}”</span>`;
      }
    }

    const fullList = cuesOf(cur);
    const count = fullList.length;
    const activeCue = count ? Math.min(step, count - 1) : -1;
    const box = document.getElementById("pv-cues");
    const renderFull = (txt) => txt ? `<div class="pv-full">${txt.split(/\n\n+/).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("")}</div>` : "";
    if (!count) {
      box.innerHTML = `<div class="pv-cue cur"><p>${isEs ? "Sin notas para esta lámina." : "No notes for this slide."}</p></div>`;
    } else {
      box.innerHTML = fullList.map((txt, idx) => {
        const cls = idx === activeCue ? "cur" : idx < activeCue ? "past" : "";
        const tag = count > 1
          ? (idx === 0 ? (isEs ? "Al entrar" : "On enter") : `${isEs ? "Clic" : "Click"} ${idx}`)
          : (isEs ? "Lámina completa" : "Full slide");
        const nowTag = idx === activeCue ? ` · ${isEs ? "AHORA" : "NOW"}` : "";
        return `<div class="pv-cue ${cls}" data-cue="${idx}"><span class="pv-cue-tag">${tag}${nowTag}</span>${renderFull(txt)}</div>`;
      }).join("");
      box.querySelectorAll(".pv-cue").forEach((el) => {
        el.onclick = () => go(cur, Math.min(maxStep[cur], +el.dataset.cue));
      });
      requestAnimationFrame(scrollActiveCue);
    }
    updatePresenterClock();
    requestAnimationFrame(() => requestAnimationFrame(fit));
  }
  function scrollActiveCue() {
    if (!isPresenter) return;
    const box = document.getElementById("pv-cues");
    const activeEl = box?.querySelector(".pv-cue.cur");
    if (!box || !activeEl) return;
    const target = activeEl.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 10;
    box.scrollTo({ top: Math.max(0, target), behavior: "auto" });
  }
  document.fonts?.addEventListener?.("loadingdone", () => requestAnimationFrame(scrollActiveCue));
  function setPresenterMode(on) {
    isPresenter = !!on;
    document.body.classList.toggle("presenter", isPresenter);
    document.body.classList.toggle("pv-hide-preview", isPresenter && pvHidePreview);
    clearInterval(pvClockTimer);
    if (isPresenter) {
      initPresenterUI();
      updatePresenterContent();
      pvClockTimer = setInterval(updatePresenterClock, 1000);
      requestWakeLock();
    } else {
      releaseWakeLock();
    }
    if (cur >= 0) history.replaceState(null, "", `${location.pathname}${isPresenter ? "?presenter" : ""}#${cur + 1}${step ? "." + step : ""}`);
    requestAnimationFrame(() => requestAnimationFrame(fit));
  }
  function enterPresenterMode() {
    if (isMobileViewport()) {
      setPresenterMode(!isPresenter);
      return;
    }
    if (!isPresenter) {
      openAudienceTab();
      setPresenterMode(true);
    } else {
      openAudienceTab();
    }
  }
  if (isPresenter) setPresenterMode(true);
  if (chan) {
    chan.onmessage = (e) => {
      const m = e.data;
      if (!m) return;
      if (m.type === "state" && (m.cur !== cur || m.step !== step)) go(m.cur, m.step, { remote: true });
      else if (m.type === "hello" && cur >= 0) chan.postMessage({ type: "state", cur, step });
    };
  }

  // keyboard
  addEventListener("keydown", (e) => {
    if (e.target.matches("input,textarea")) { if (["PageDown", "PageUp"].includes(e.key)) e.target.blur(); else return; }
    const k = e.key;
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && k.toLowerCase() === "p") {
      e.preventDefault();
      e.stopImmediatePropagation();
      enterPresenterMode();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(k)) { e.preventDefault(); closeModal(); next(); }
    else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); prev(); }
    else if (k === "F5") { e.preventDefault(); if (!document.fullscreenElement) document.documentElement.requestFullscreen(); } // presenter remotes send F5 / Shift+F5 for "start"

    else if ((k === "j" || k === "J" || k === "l" || k === "L") && activeVideo()) { seekVid(activeVideo(), k.toLowerCase() === "j" ? -5 : 5); activeVideo().closest(".vid")?.classList.add("vshow"); }
    else if ((k === "k" || k === "K") && activeVideo()) toggleVid(activeVideo());
    else if (k === "Home") go(0); else if (k === "End") go(mainCount - 1);
    else if (k === "n" || k === "N") { const n = document.getElementById("notes"); if (n.classList.toggle("on")) renderNotes(); }
    else if (k === "o" || k === "O") toggleOverview();
    else if (k === "p" || k === "P") enterPresenterMode();
    else if (k === "f" || k === "F") { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (k === "b" || k === "B" || k === ".") document.getElementById("blackout").classList.toggle("on");
    else if (k === "?" || k === "h") document.getElementById("help").classList.toggle("on");
    else if (k === "Escape") { closeModal(); ["overview", "help", "blackout", "notes"].forEach((id) => document.getElementById(id).classList.remove("on")); }
  });

  // print: show every slide in its final state
  addEventListener("beforeprint", () => slides.forEach((s, i) => { ensureInit(s); s.querySelectorAll("[data-step]").forEach((e) => e.classList.add("shown")); fig(s)?.enter?.(s); fig(s)?.step?.(maxStep[i]); }));
  addEventListener("afterprint", () => go(cur, step, { force: true }));

  addEventListener("hashchange", () => { const q = location.hash.slice(1).split("."); const i = (+q[0] || 1) - 1, st = +q[1] || 0; if (i !== cur || st !== step) go(i, st); });
  const h = location.hash.slice(1).split(".");
  document.fonts.ready.then(() => { go((+h[0] || 1) - 1, +h[1] || 0, { force: true }); chan?.postMessage({ type: "hello" }); });
  window.DECK = { go, next, prev, slides, maxStep, enterPresenterMode, setPresenterMode };
})();
