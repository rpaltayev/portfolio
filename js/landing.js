(() => {
  "use strict";
  const canvas = document.getElementById("pointer-trail");
  const ctx = canvas?.getContext("2d");
  const home = document.getElementById("home-panel");
  const landingMain = home?.querySelector(".landing-main");
  if (!ctx || !home || !landingMain) return;

  const colors = ["#E3F2FD", "#BBDEFB", "#90CAF9", "#64B5F6", "#42A5F5", "#2196F3", "#1E88E5", "#1976D2", "#1565C0", "#0D47A1", "#FFF8E1", "#FFECB3", "#FFE082", "#FFD54F", "#FFCA28", "#CC3B58", "#C93A29", "#FF3932", "#ED2938", "#C03A4C"];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const viewport = window.visualViewport;
  const interactiveTarget = "a, button, input, textarea, select, option, label, summary, form, [role='button'], [role='link'], [contenteditable]:not([contenteditable='false'])";
  const maxParticles = 160;
  let particles = [];
  let pendingPointer = null;
  let activePointer = null;
  let animationFrame = null;
  let width = 0;
  let height = 0;
  let previousTime = null;

  const enabled = () => !reducedMotion.matches && !document.hidden && document.documentElement.dataset.view !== "work" && !document.documentElement.classList.contains("is-navigating");
  const random = (min, max) => min + Math.random() * (max - min);
  function releasePointer() {
    const pointer = activePointer;
    activePointer = null;
    home.classList.remove("is-touch-drawing");
    if (!pointer) return;
    try {
      if (landingMain.hasPointerCapture(pointer.id)) landingMain.releasePointerCapture(pointer.id);
    } catch {
      // A browser can cancel the pointer before this cleanup runs.
    }
  }
  function clear() {
    releasePointer();
    if (animationFrame !== null) cancelAnimationFrame(animationFrame);
    animationFrame = null;
    previousTime = null;
    pendingPointer = null;
    particles = [];
    ctx.clearRect(0, 0, width, height);
  }
  function updateTouchSurface() {
    // VisualViewport also detects a zoomed or keyboard-constrained viewport.
    const availableHeight = Math.min(home.clientHeight, viewport?.height || innerHeight);
    const fits = availableHeight > 0 && home.scrollHeight <= availableHeight + 1 && home.scrollWidth <= home.clientWidth + 1;
    home.classList.toggle("touch-trail-ready", fits && !reducedMotion.matches);
    if (!fits) releasePointer();
  }
  function resize() {
    clear();
    width = innerWidth;
    height = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateTouchSurface();
  }
  function spawn(x, y) {
    const theta = random(0, Math.PI * 2);
    const force = random(2, 7);
    particles.push({x, y, vx: Math.sin(theta) * force, vy: Math.cos(theta) * force, theta, radius: random(8, 28), wander: random(.5, 2), drag: random(.9, .99), color: colors[Math.floor(random(0, colors.length))]});
    if (particles.length > maxParticles) particles.shift();
  }
  function draw(time) {
    animationFrame = null;
    if (!enabled()) { clear(); return; }
    const step = previousTime === null ? 1 : Math.min((time - previousTime) / (1000 / 60), 2);
    previousTime = time;
    if (pendingPointer) {
      spawn(pendingPointer.x, pendingPointer.y);
      spawn(pendingPointer.x, pendingPointer.y);
      pendingPointer = null;
    }
    ctx.clearRect(0, 0, width, height);
    particles = particles.filter(particle => particle.radius > .5);
    for (const particle of particles) {
      particle.x += particle.vx * step;
      particle.y += particle.vy * step;
      particle.vx *= Math.pow(particle.drag, step);
      particle.vy *= Math.pow(particle.drag, step);
      particle.theta += random(-.5, .5) * particle.wander * step;
      particle.vx += Math.sin(particle.theta) * .1 * step;
      particle.vy += Math.cos(particle.theta) * .1 * step;
      particle.radius *= Math.pow(.95, step);
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = particle.color;
      ctx.fill();
    }
    if (particles.length || pendingPointer) animationFrame = requestAnimationFrame(draw);
    else previousTime = null;
  }
  function allowedTarget(target) {
    return target instanceof Element && landingMain.contains(target) && !target.closest(interactiveTarget);
  }
  function queuePointer(event) {
    const bounds = canvas.getBoundingClientRect();
    pendingPointer = {x: event.clientX - bounds.left, y: event.clientY - bounds.top};
    if (animationFrame === null) animationFrame = requestAnimationFrame(draw);
  }
  document.addEventListener("pointerdown", event => {
    if (!enabled() || activePointer || event.button !== 0 || !["touch", "pen"].includes(event.pointerType)) return;
    if (!allowedTarget(event.target) || document.querySelector("dialog[open]")) return;
    activePointer = {id: event.pointerId};
    home.classList.add("is-touch-drawing");
    try {
      landingMain.setPointerCapture(event.pointerId);
    } catch {
      // Capture may be unavailable for a pointer that has already been canceled.
    }
    queuePointer(event);
  }, {passive: true});
  document.addEventListener("pointermove", event => {
    if (!enabled() || document.querySelector("dialog[open]")) return;
    if (event.pointerType === "mouse") {
      if (activePointer || !allowedTarget(event.target)) return;
      if (event.target.closest("h1, .landing-role, .landing-company, .landing-description")) return;
    } else {
      if (event.pointerId !== activePointer?.id) return;
      // Captured events target landingMain, so hit-test to keep controls clear.
      if (!allowedTarget(document.elementFromPoint(event.clientX, event.clientY))) return;
    }
    queuePointer(event);
  }, {passive: true});
  document.addEventListener("pointerup", event => {
    if (event.pointerId === activePointer?.id) releasePointer();
  }, {passive: true});
  document.addEventListener("pointercancel", event => {
    if (event.pointerId === activePointer?.id) clear();
  }, {passive: true});
  landingMain.addEventListener("lostpointercapture", event => {
    if (event.pointerId === activePointer?.id) clear();
  }, {passive: true});
  addEventListener("resize", resize, {passive: true});
  viewport?.addEventListener("resize", resize, {passive: true});
  home.addEventListener("scroll", clear, {passive: true});
  document.addEventListener("pageviewchange", () => {
    clear();
    updateTouchSurface();
  });
  addEventListener("blur", clear);
  document.addEventListener("visibilitychange", () => { if (document.hidden) clear(); });
  reducedMotion.addEventListener("change", () => {
    clear();
    updateTouchSurface();
  });
  document.fonts?.ready.then(updateTouchSurface);
  resize();
})();
