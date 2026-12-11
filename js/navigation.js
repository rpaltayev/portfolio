(() => {
  "use strict";

  const root = document.documentElement;
  const stage = document.getElementById("main");
  const home = document.getElementById("home-panel");
  const work = document.getElementById("work-panel");
  const reveal = document.getElementById("page-reveal");
  const primary = home?.querySelector(".button-primary");
  if (!stage || !home || !work || !reveal || !primary) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const scrollPositions = new Map();
  const animations = new Set();
  const fullClip = "inset(0px 0px 0px 0px round 0px)";
  const buttonColor = getComputedStyle(primary).backgroundColor;
  const workColor = getComputedStyle(work).backgroundColor;
  history.scrollRestoration = "manual";
  let activeView = "home";
  let currentHash = location.hash;
  let activeHash = location.hash;
  let generation = 0;
  let homeTrigger = primary;

  function destination(hash) {
    const aliases = {"#home": "#top", "#portfolio": "#work", "#resume": "#about", "#main-content": "#home-content"};
    const value = aliases[hash] || hash;
    const target = document.getElementById(value.slice(1));
    return {view: target && work.contains(target) ? "work" : "home", target};
  }

  function cancelReveal() {
    generation += 1;
    animations.forEach(animation => animation.cancel());
    animations.clear();
    reveal.hidden = true;
    root.classList.remove("is-navigating");
  }

  async function animate(frames, duration, token) {
    const animation = reveal.animate(frames, {duration, easing: "cubic-bezier(.22,.8,.2,1)", fill: "both"});
    animations.add(animation);
    try { await animation.finished; } catch { return false; }
    animations.delete(animation);
    if (token !== generation) return false;
    Object.assign(reveal.style, frames[frames.length - 1]);
    animation.cancel();
    return true;
  }

  function buttonClip() {
    let rect = primary.getBoundingClientRect();
    // Bring the return destination into view on short or zoomed screens.
    if (rect.bottom < 0 || rect.top > innerHeight) {
      home.scrollTop += rect.top - innerHeight / 2;
      rect = primary.getBoundingClientRect();
    }
    const top = Math.max(0, Math.min(innerHeight - 1, rect.top));
    const left = Math.max(0, Math.min(innerWidth - 1, rect.left));
    const right = Math.max(0, innerWidth - Math.min(innerWidth, rect.right));
    const bottom = Math.max(0, innerHeight - Math.min(innerHeight, rect.bottom));
    return `inset(${top}px ${right}px ${bottom}px ${left}px round 8px)`;
  }

  function activate(route, {restore = false, smooth = false, focus = true} = {}) {
    const incoming = route.view === "work" ? work : home;
    const outgoing = route.view === "work" ? home : work;
    incoming.classList.add("is-active");
    incoming.inert = false;
    incoming.removeAttribute("aria-hidden");
    outgoing.classList.remove("is-active");
    activeView = route.view;
    activeHash = currentHash;
    root.dataset.view = activeView;
    document.title = activeView === "work" ? "Selected work · Rovshen Paltayev" : "Rovshen Paltayev · Software Engineer";
    document.querySelector("[data-skip-link]").href = activeView === "work" ? "#work" : "#home-content";

    if (activeView === "work") {
      const saved = restore ? scrollPositions.get(currentHash) : undefined;
      const target = route.target || document.getElementById("work");
      const header = work.querySelector(".work-panel-header");
      const top = saved ?? (target.id === "work" ? 0 : target.getBoundingClientRect().top - work.getBoundingClientRect().top + work.scrollTop - header.offsetHeight - 24);
      work.scrollTo({top: Math.max(0, top), behavior: smooth && !motion.matches ? "smooth" : "instant"});
      if (focus) target.focus({preventScroll: true});
    } else if (focus) {
      (route.target?.id === "home-content" ? route.target : homeTrigger).focus({preventScroll: true});
    }

    // Focus is transferred before hiding the outgoing view from accessibility APIs.
    outgoing.inert = true;
    outgoing.setAttribute("aria-hidden", "true");
    work.querySelectorAll(".site-nav a[href^='#']").forEach(link => {
      if (activeView === "work" && link.hash === (currentHash || "#work")) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.dispatchEvent(new Event("pageviewchange"));
  }

  async function transition(route, options) {
    cancelReveal();
    const token = generation;
    if (route.view !== activeView || currentHash !== activeHash) {
      document.querySelectorAll("dialog[open]").forEach(dialog => {
        dialog.dataset.navigationClose = "true";
        dialog.close();
      });
      document.body.classList.remove("dialog-open");
    }
    if (route.view === activeView || motion.matches || typeof reveal.animate !== "function" || options.instant) {
      activate(route, {...options, smooth: route.view === activeView && !options.restore});
      return;
    }

    stage.focus({preventScroll: true});
    (activeView === "work" ? work : home).inert = true;
    root.classList.add("is-navigating");
    reveal.hidden = false;
    reveal.style.opacity = "1";

    if (route.view === "work") {
      const origin = buttonClip();
      reveal.style.clipPath = origin;
      reveal.style.backgroundColor = buttonColor;
      if (!await animate([{clipPath: origin, backgroundColor: buttonColor}, {clipPath: fullClip, backgroundColor: workColor}], 560, token)) return;
      activate(route, options);
      if (!await animate([{opacity: "1"}, {opacity: "0"}], 180, token)) return;
    } else {
      reveal.style.clipPath = fullClip;
      reveal.style.backgroundColor = workColor;
      if (!await animate([{opacity: "0"}, {opacity: "1"}], 120, token)) return;
      activate(route, options);
      const origin = buttonClip();
      if (!await animate([{clipPath: fullClip, backgroundColor: workColor}, {clipPath: origin, backgroundColor: buttonColor}], 560, token)) return;
    }
    if (token === generation) {
      reveal.hidden = true;
      root.classList.remove("is-navigating");
    }
  }

  function render(hash, options = {}) {
    scrollPositions.set(activeHash, (activeView === "work" ? work : home).scrollTop);
    currentHash = hash;
    void transition(destination(hash), options);
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const link = event.target.closest("a[href^='#']");
    if (!link || link.hasAttribute("download") || link.target) return;
    const hash = link.getAttribute("href");
    if (hash === "#" || !document.getElementById(hash.slice(1))) return;
    event.preventDefault();
    if (home.contains(link)) homeTrigger = link;
    if (location.hash !== hash) history.pushState(null, "", hash);
    render(hash);
  });

  const onHistoryChange = () => {
    if (location.hash === currentHash) return;
    render(location.hash, {restore: true});
    const token = generation;
    // Native fragment traversal can restore focus after popstate dispatch.
    requestAnimationFrame(() => {
      if (token !== generation || root.classList.contains("is-navigating") || document.querySelector("dialog[open]")) return;
      const route = destination(currentHash);
      (route.view === "work" ? route.target || document.getElementById("work") : homeTrigger).focus({preventScroll: true});
    });
  };
  addEventListener("popstate", onHistoryChange);
  addEventListener("hashchange", onHistoryChange);
  addEventListener("resize", () => {
    if (root.classList.contains("is-navigating")) render(location.hash, {instant: true, restore: true});
  }, {passive: true});
  motion.addEventListener("change", () => render(location.hash, {instant: true, restore: true}));

  // Without JavaScript, both sections remain in normal document flow.
  root.classList.add("panel-navigation");
  activate(destination(location.hash), {focus: false});
})();
