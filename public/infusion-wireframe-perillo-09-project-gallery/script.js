function createPageCover(panel, next, id, centered = false, priority = centered ? 2 : 0) {
  if (!panel || !next) return null;
  return ScrollTrigger.create({
    id,
    trigger: panel,
    start: () => {
      const menuBottom = centered
        ? (document.querySelector("header nav")?.getBoundingClientRect().bottom || 98) + 16
        : 0;
      if (panel.offsetHeight > innerHeight - menuBottom) return "bottom bottom";
      const top = centered ? menuBottom + (innerHeight - menuBottom - panel.offsetHeight) / 2 : 0;
      return `top ${top}px`;
    },
    endTrigger: next,
    end: "top top",
    // Transform pin keeps the existing introduction and partners together without a layout jump.
    pin: panel,
    pinSpacing: false,
    pinType: centered ? "transform" : undefined,
    invalidateOnRefresh: true,
    refreshPriority: priority,
  });
}
function initCoverDemo() {
  const panel =
      document.querySelector(".home-introduction-cover") ||
      document.querySelector("#section-cases"),
    next = document.querySelector(".demo-outro");
  const mm = createDemoMedia();
  mm.add(
    "(min-width: 961px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
    () => {
      const pin = createPageCover(panel, next, "isolated-page-cover", true);
      return () => pin?.kill();
    },
  );
}

/* Component lifecycle: one Lenis, one GSAP ticker, local media observers. */
window.infusion = {};
window.infusionHeaderReady = Promise.resolve();
const cleanupTasks = [];
const observed = [];
class DemoResizeObserver extends ResizeObserver {
  constructor(callback) {
    super(callback);
    observed.push(this);
  }
}
window.demoPaused = false;
document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("[data-demo-pause]")?.addEventListener("click", (event) => {
    window.demoPaused = !window.demoPaused;
    event.currentTarget.setAttribute("aria-pressed", String(window.demoPaused));
    event.currentTarget.textContent = window.demoPaused ? "Resume animation" : "Pause animation";
    document.dispatchEvent(new Event("demo-pause"));
  });
});
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
window.infusionRefreshLayout = () => window.ScrollTrigger?.refresh();
function createDemoMedia() {
  const context = gsap.matchMedia();
  cleanupTasks.push(() => context.revert());
  return context;
}
function setupSmoothScroll() {
  if (!window.Lenis || !window.gsap || motionQuery.matches) return;
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  window.infusion.lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  const stop = () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    delete window.infusion.lenis;
  };
  cleanupTasks.push(stop);
  motionQuery.addEventListener(
    "change",
    () => {
      if (motionQuery.matches) stop();
    },
    { once: true },
  );
}
function setupReveals() {
  window.initGlobalReveals?.();
}
window.addEventListener("pagehide", (event) => {
  document.querySelectorAll("video").forEach((v) => v.pause());
  if (event.persisted) return;
  cleanupTasks.forEach((fn) => fn());
  observed.forEach((o) => o.disconnect());
  window.ScrollTrigger?.getAll().forEach((t) => t.kill());
  window.gsap?.globalTimeline.clear();
});
window.addEventListener("pageshow", () => window.ScrollTrigger?.refresh());

/* Shared media delivery: one proximity observer and one visibility observer.
 * Controllers keep ownership of step selection; loading never unloads a source.
 */
(() => {
  "use strict";
  if (window.infusionMedia) return;
  const near = new Map(),
    visible = new Map(),
    loops = new Map(),
    pending = new WeakSet();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const nearObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const callbacks = near.get(entry.target);
              near.delete(entry.target);
              nearObserver.unobserve(entry.target);
              callbacks?.forEach((callback) => callback());
            });
          },
          { rootMargin: "1000px 0px" },
        )
      : null;
  const visibilityObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) =>
              visible.get(entry.target)?.forEach((callback) => callback(entry.isIntersecting)),
            );
          },
          { threshold: 0 },
        )
      : null;

  function observeNear(target, callback) {
    if (!target || !nearObserver) {
      callback();
      return () => {};
    }
    if (!near.has(target)) {
      near.set(target, new Set());
      nearObserver.observe(target);
    }
    near.get(target).add(callback);
    return () => {
      const callbacks = near.get(target);
      callbacks?.delete(callback);
      if (!callbacks?.size) {
        near.delete(target);
        nearObserver.unobserve(target);
      }
    };
  }
  function observeVisible(target, callback) {
    if (!target || !visibilityObserver) {
      callback(true);
      return () => {};
    }
    if (!visible.has(target)) {
      visible.set(target, new Set());
      visibilityObserver.observe(target);
    }
    visible.get(target).add(callback);
    return () => {
      const callbacks = visible.get(target);
      callbacks?.delete(callback);
      if (!callbacks?.size) {
        visible.delete(target);
        visibilityObserver.unobserve(target);
      }
    };
  }
  function load(video) {
    if (!video || video.dataset.mediaLoaded) return;
    if (video.dataset.poster) {
      video.poster = video.dataset.poster;
      delete video.dataset.poster;
    }
    let changed = false;
    [video, ...video.querySelectorAll("source")].forEach((source) => {
      if (!source.dataset.src) return;
      source.src = source.dataset.src;
      delete source.dataset.src;
      changed = true;
    });
    if (changed) {
      video.dataset.mediaLoaded = "true";
      video.preload = "auto"; // Only after the section is near, never on first load.
      video.load();
    }
  }
  function syncLoop(video) {
    const shouldPlay = () => loops.get(video) && !document.hidden && !motion.matches;
    if (!shouldPlay()) {
      video.pause();
      return;
    }
    load(video);
    if (!video.paused || pending.has(video)) return;
    pending.add(video);
    video
      .play()
      ?.then(() => {
        if (!shouldPlay()) video.pause();
      })
      .catch(() => {})
      .finally(() => pending.delete(video));
  }
  function boot() {
    document.querySelectorAll("video[data-lazy-video]").forEach((video) => {
      const step = video.dataset.stickyVideo;
      const target = step
        ? document.querySelector(`[data-sticky-step="${step}"]`)
        : video.closest(".voltlites-scroll__hero") || video;
      observeNear(target, () => load(video));
      if (video.dataset.lazyVideo !== "loop") return;
      loops.set(video, false);
      // Native autoplay can fire when a nearby source is assigned. Visibility
      // and reduced motion retain ownership, including that first play event.
      if (video.hasAttribute("autoplay"))
        video.addEventListener("play", () => {
          if (!loops.get(video) || document.hidden || motion.matches) video.pause();
        });
      observeVisible(video, (inView) => {
        loops.set(video, inView);
        syncLoop(video);
      });
    });
  }
  const imageDimensions = {};
  const sizeImage = (image, src) => {
    const dimensions = imageDimensions[src];
    if (dimensions) {
      image.width = dimensions[0];
      image.height = dimensions[1];
    }
  };
  window.infusionMedia = { load, observeNear, observeVisible, sizeImage };
  document.addEventListener("visibilitychange", () => loops.forEach((_, video) => syncLoop(video)));
  motion.addEventListener("change", () => loops.forEach((_, video) => syncLoop(video)));
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();

// GLOBAL SCROLL REVEALS — blocos explícitos, uma vez por carregamento
// ========================================
(() => {
  const selector = "[data-reveal], [data-reveal-group]";
  // Esses sistemas já são donos de transform/opacity: nunca animar seus nodes.
  const excluded =
    ".home-introduction, .problem-story, .solutions-scroll, .solutions-sticky, .technology-stack, .technology-feature, .exp-gallery, .voltlites-scroll, .about-esg-feature, [data-about-story], .solution-details, .hero, .keyword-marquee, #section-parcerias > .grid-7";
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const records = new Map();
  const completedKeys = new Set(); // Um case já visto não reaparece ao trocar o filtro.
  let started = false,
    serial = 0;
  const visible = (node) =>
    node.isConnected && !node.closest("[hidden]") && node.getClientRects().length > 0;

  function finish(record, completed = true) {
    record.tween?.kill();
    record.trigger?.kill();
    record.context?.revert();
    record.node.dataset.revealState = "done";
    if (completed && record.node.dataset.revealKey)
      completedKeys.add(record.node.dataset.revealKey);
    records.delete(record.node);
  }
  function animate(record) {
    if (record.tween || record.node.dataset.revealState === "done") return;
    record.node.dataset.revealState = "playing";
    record.context.add(() => {
      record.tween = window.gsap.to(record.targets, {
        opacity: 1,
        [record.axis]: 0,
        duration: record.refined ? 1.1 : 0.7,
        stagger: record.group ? (record.refined ? 0.08 : 0.07) : 0,
        ease: record.refined ? "power3.out" : "power2.out",
        overwrite: "auto",
        onComplete: () => finish(record),
      });
    });
  }
  window.initGlobalReveals = (scope = document) => {
    if (!started) return;
    // Filtros de Cases substituem nodes; encerra somente recursos desses nodes antigos.
    for (const record of records.values()) if (!record.node.isConnected) finish(record, false);
    const nodes = [
      ...(scope.matches?.(selector) ? [scope] : []),
      ...scope.querySelectorAll(selector),
    ];
    for (const node of nodes) {
      // Exceção editorial explícita: somente filhos seguros, nunca vídeo/step ativo.
      const stickyEditorial = node.matches(
        ".solutions-sticky__intro, .solutions-sticky__step-body",
      );
      if (
        node.dataset.revealInitialized ||
        (node.closest(excluded) && !stickyEditorial) ||
        !visible(node)
      )
        continue;
      const group = node.hasAttribute("data-reveal-group");
      const candidates = node.dataset.revealTargets
        ? Array.from(node.querySelectorAll(node.dataset.revealTargets))
        : Array.from(node.children);
      const targets = group
        ? candidates.filter(
            (child) =>
              visible(child) && (child.textContent.trim() || child.querySelector("img,svg")),
          )
        : [node];
      if (!targets.length) continue;
      node.dataset.revealInitialized = "true";
      if (
        preference.matches ||
        !window.gsap ||
        !window.ScrollTrigger ||
        completedKeys.has(node.dataset.revealKey) ||
        node.getBoundingClientRect().bottom <= 0
      ) {
        node.dataset.revealState = "done";
        if (node.dataset.revealKey) completedKeys.add(node.dataset.revealKey);
        continue;
      }
      const refined = !!node.closest('[data-reveal-motion="intro"]');
      const record = { node, targets, group, refined, axis: refined ? "y" : "x" };
      const startRatio = refined ? 0.92 : 0.88;
      records.set(node, record);
      try {
        record.context = window.gsap.context(() =>
          window.gsap.set(targets, {
            opacity: 0,
            [record.axis]: refined ? (window.innerWidth <= 620 ? 22 : 32) : -18,
          }),
        );
        node.dataset.revealState = "pending";
        record.trigger = window.ScrollTrigger.create({
          id: `global-reveal-${++serial}`,
          trigger: node,
          start: `top ${startRatio * 100}%`,
          end: "bottom top",
          once: true,
          onEnter: () => animate(record),
          // Scroll rápido atravessando o bloco termina visível, inclusive no mesmo frame.
          onLeave: () => finish(record),
        });
        if (node.getBoundingClientRect().top <= window.innerHeight * startRatio) animate(record);
      } catch (_) {
        finish(record);
      }
    }
  };
  const boot = async () => {
    await Promise.allSettled([window.infusionComponentsReady, document.fonts?.ready]);
    started = true;
    window.initGlobalReveals();
  };
  preference.addEventListener("change", () => {
    if (preference.matches) for (const record of records.values()) finish(record);
    window.initGlobalReveals();
  });
  document.addEventListener("focusin", (event) => {
    for (const record of records.values()) if (record.node.contains(event.target)) finish(record);
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    for (const record of records.values())
      if (record.node.getBoundingClientRect().top < window.innerHeight * 0.88) finish(record);
  });
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();

function initExpandableGallery() {
  const gallery = document.querySelector("[data-exp-gallery]");
  const track = gallery?.querySelector(".exp-gallery__track");
  if (!track || gallery.dataset.galleryReady) return;
  // The track already reserves its height. Hydrate before it approaches the viewport.
  if (!gallery.dataset.galleryNear) {
    window.infusionMedia.observeNear(gallery, () => {
      gallery.dataset.galleryNear = "true";
      initExpandableGallery();
    });
    return;
  }

  // Os projetos vivem no HTML; JS mede e anima os mesmos nós, sem reconstruí-los.
  const expandableGalleryItems = [...track.querySelectorAll(".exp-gallery__card")].map((card) => ({
    title: card.querySelector("h3").textContent,
  }));
  const galleryConfig = {
    initialIndex: 2,
    duration: 0.55,
    ease: "power3.inOut",
    fadeOut: 0.14,
    fadeIn: 0.22,
    textOffset: 12,
    desktop: { visible: 5, activeRatio: 0.52 },
    tablet: { visible: 3, activeRatio: 0.68 },
    mobile: { visible: 3, activeRatio: 0.74 },
    queries: {
      desktop: "(min-width: 961px)",
      tablet: "(min-width: 621px) and (max-width: 960px)",
      mobile: "(max-width: 620px)",
      reducedMotion: "(prefers-reduced-motion: reduce)",
    },
  };

  const count = expandableGalleryItems.length;
  if (!count) {
    gallery.hidden = true;
    return;
  }
  const circular = (index) => ((index % count) + count) % count;
  const relativeOffset = (index, center) =>
    circular(index - center + Math.floor(count / 2)) - Math.floor(count / 2);
  let activeIndex = circular(galleryConfig.initialIndex);
  const status = gallery.querySelector("[data-gallery-status]");
  const gsap = window.gsap;

  const cards = [...track.querySelectorAll(".exp-gallery__card")].map((card, index) => ({
    card,
    index,
    content: card.querySelector(".exp-gallery__content"),
    number: card.querySelector(".exp-gallery__number"),
    button: card.querySelector(".exp-gallery__trigger"),
    link: card.querySelector(".exp-gallery__link"),
  }));
  gallery.dataset.galleryReady = "true";

  function set(element, properties) {
    if (gsap) {
      gsap.set(element, { autoRound: false, ...properties });
      return;
    }
    // Sem a CDN disponível, mantém click/tap e layout com troca imediata.
    if ("x" in properties) element.style.transform = `translateX(${properties.x}px)`;
    if ("y" in properties) element.style.transform = `translateY(${properties.y}px)`;
    if ("width" in properties) element.style.width = `${properties.width}px`;
    if ("opacity" in properties) element.style.opacity = properties.opacity;
    if ("autoAlpha" in properties) {
      element.style.opacity = properties.autoAlpha;
      element.style.visibility = properties.autoAlpha ? "visible" : "hidden";
    }
  }

  function setup(mode, reducedMotion) {
    const half = Math.min((mode.visible - 1) / 2, Math.floor((count - 1) / 2));
    let metrics;
    let timeline;
    let animating = false;
    let resizeFrame;

    function geometry(offset) {
      const { center, expanded, compressed, gap } = metrics;
      const x =
        offset <= 0
          ? center + offset * (compressed + gap)
          : center + expanded + gap + (offset - 1) * (compressed + gap);
      return { x, width: offset === 0 ? expanded : compressed };
    }

    function updateState() {
      gallery.dataset.activeIndex = activeIndex;
      gallery.dataset.galleryAnimating = String(animating);
      cards.forEach(({ card, content, button, link, index }) => {
        const offset = relativeOffset(index, activeIndex);
        const visible = Math.abs(offset) <= half;
        const active = index === activeIndex;
        card.dataset.galleryOffset = offset;
        card.classList.toggle("is-active", active);
        card.setAttribute("aria-hidden", String(!visible));
        card.inert = !visible;
        content.setAttribute("aria-hidden", String(!active));
        button.tabIndex = active ? 0 : -1;
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute("aria-disabled", String(animating));
        link.inert = !active || animating;
        link.tabIndex = active && !animating ? 0 : -1;
      });
    }

    function settle() {
      animating = false;
      timeline = null;
      cards.forEach(({ card, content, number, index }) => {
        const offset = relativeOffset(index, activeIndex);
        set(card, { ...geometry(offset), autoAlpha: Math.abs(offset) <= half ? 1 : 0 });
        set(content, {
          autoAlpha: index === activeIndex ? 1 : 0,
          y: index === activeIndex ? 0 : galleryConfig.textOffset,
        });
        set(number, { opacity: index === activeIndex ? 0 : 1 });
      });
      updateState();
      if (status)
        status.textContent = `${expandableGalleryItems[activeIndex].title}, ${activeIndex + 1} de ${count}`;
    }

    function measure() {
      const width = track.clientWidth;
      if (!width || metrics?.width === width) return;
      timeline?.kill();
      const gap = parseFloat(getComputedStyle(gallery).getPropertyValue("--exp-gallery-gap")) || 0;
      const expanded = half ? width * mode.activeRatio : width;
      metrics = {
        width,
        gap,
        expanded,
        compressed: half ? (width - expanded - 2 * half * gap) / (2 * half) : 0,
        center: (width - expanded) / 2,
      };
      gallery.style.setProperty("--exp-gallery-active-width", `${expanded}px`);
      settle();
    }

    function select(index, focus = false) {
      // Bloqueio curto (0.55s): uma única transição e um único índice ativo.
      if (animating || !metrics || index === activeIndex) return;
      const delta = relativeOffset(index, activeIndex);
      if (Math.abs(delta) > half) return;
      const previousIndex = activeIndex;
      activeIndex = circular(index);
      if (focus) cards[activeIndex].button.focus({ preventScroll: true });
      if (!gsap || reducedMotion) {
        settle();
        return;
      }

      animating = true;
      const participants = [];
      cards.forEach((entry) => {
        const from = relativeOffset(entry.index, previousIndex);
        const to = relativeOffset(entry.index, activeIndex);
        const wasVisible = Math.abs(from) <= half;
        const willBeVisible = Math.abs(to) <= half;
        if (!wasVisible && !willBeVisible) return;
        // Recicla somente fora do recorte. Os cards já visíveis nunca teleportam.
        if (!wasVisible) set(entry.card, { ...geometry(to + delta), autoAlpha: 1 });
        participants.push({ ...entry, destination: geometry(wasVisible ? from - delta : to) });
      });
      updateState();
      timeline = gsap.timeline({ onComplete: settle });
      timeline.to(
        participants.map((entry) => entry.card),
        {
          autoRound: false,
          x: (i) => participants[i].destination.x,
          width: (i) => participants[i].destination.width,
          duration: galleryConfig.duration,
          ease: galleryConfig.ease,
        },
        0,
      );
      timeline.to(
        cards.filter((entry) => entry.index !== activeIndex).map((entry) => entry.content),
        {
          autoAlpha: 0,
          y: galleryConfig.textOffset,
          duration: galleryConfig.fadeOut,
          ease: "power2.out",
        },
        0,
      );
      timeline.to(
        cards.map((entry) => entry.number),
        {
          opacity: (i) => (i === activeIndex ? 0 : 1),
          duration: galleryConfig.fadeOut,
        },
        0,
      );
      timeline.to(
        cards[activeIndex].content,
        {
          autoAlpha: 1,
          y: 0,
          duration: galleryConfig.fadeIn,
          ease: "power2.out",
        },
        galleryConfig.duration - galleryConfig.fadeIn,
      );
    }

    function onClick(event) {
      const button = event.target.closest(".exp-gallery__trigger");
      if (button && track.contains(button))
        select(Number(button.parentElement.dataset.galleryIndex));
    }

    function onKeydown(event) {
      if (
        !event.target.closest(".exp-gallery__trigger") ||
        !["ArrowLeft", "ArrowRight"].includes(event.key)
      )
        return;
      event.preventDefault();
      select(circular(activeIndex + (event.key === "ArrowRight" ? 1 : -1)), true);
    }

    measure();
    track.addEventListener("click", onClick);
    track.addEventListener("keydown", onKeydown);
    const observer = new DemoResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(measure);
    });
    observer.observe(track);

    return () => {
      timeline?.kill();
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      track.removeEventListener("click", onClick);
      track.removeEventListener("keydown", onKeydown);
    };
  }

  if (gsap) {
    const media = createDemoMedia();
    media.add(galleryConfig.queries, (context) => {
      const mode = context.conditions.mobile
        ? galleryConfig.mobile
        : context.conditions.tablet
          ? galleryConfig.tablet
          : galleryConfig.desktop;
      return setup(mode, context.conditions.reducedMotion);
    });
  } else {
    const queries = Object.fromEntries(
      Object.entries(galleryConfig.queries).map(([key, query]) => [key, window.matchMedia(query)]),
    );
    let cleanup;
    function refreshFallback() {
      cleanup?.();
      setupFallback();
    }
    function setupFallback() {
      cleanup = setup(
        queries.mobile.matches
          ? galleryConfig.mobile
          : queries.tablet.matches
            ? galleryConfig.tablet
            : galleryConfig.desktop,
        true,
      );
    }
    Object.values(queries).forEach((query) => query.addEventListener("change", refreshFallback));
    setupFallback();
  }
}

// Fontes e DOM prontos antes de medir geometria e criar pins.
document.addEventListener("DOMContentLoaded", async () => {
  await document.fonts.ready;
  setupSmoothScroll();
  await initExpandableGallery();

  initCoverDemo();
  setupReveals();
  ScrollTrigger.refresh();
});
