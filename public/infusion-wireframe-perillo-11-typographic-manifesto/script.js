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

async function initVoltlitesScrollAnimation() {
  const section = document.querySelector(".voltlites-scroll");
  const { gsap, ScrollTrigger, SplitText } = window;
  if (!section || section.dataset.voltlitesReady || !gsap || !ScrollTrigger || !SplitText) return;
  section.dataset.voltlitesReady = "true";
  // O header pode introduzir fontes; aguarde sua inserção antes de medi-las.
  await Promise.resolve(window.infusionHeaderReady);
  await document.fonts?.ready;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const hero = section.querySelector(".voltlites-scroll__hero");
  const studio = section.querySelector(".voltlites-scroll__studio");
  const gallery = section.querySelector(".voltlites-scroll__gallery");
  const mediaItems = section.querySelectorAll(".voltlites-scroll__media");
  const footer = section.querySelector(".voltlites-scroll__footer");
  const captions = [...footer.querySelectorAll(".voltlites-scroll__caption")];
  const header = section.querySelector(".voltlites-scroll__header");
  const inner = section.querySelector(".voltlites-scroll__inner");
  const overlay = section.querySelector(".voltlites-scroll__overlay");
  const headline = section.querySelector(".voltlites-scroll__headline");
  const button = section.querySelector(".voltlites-scroll__button");
  const label = section.querySelector(".voltlites-scroll__label");
  const subheadline = section.querySelector(".voltlites-scroll__subheadline");
  const lerp = (from, to, t) => from + (to - from) * t;
  const mapRange = (value, start, end) => gsap.utils.clamp(0, 1, (value - start) / (end - start));

  const media = createDemoMedia();
  media.add(
    {
      compact: "(max-width: 1000px)",
      desktop: "(min-width: 1001px)",
      reducedMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      if (context.conditions.reducedMotion) {
        gsap.set(gallery, { scale: 0.5 });
        gsap.set(mediaItems, { scale: 1 });
        return;
      }

      // Três telas para a abertura; as quatro telas originais seguem para o CTA.
      const introScreens = 3;
      const totalScreens = introScreens + 4;
      const introEnd = introScreens / totalScreens;
      section.style.setProperty("--voltlites-scroll-screens", totalScreens);
      section.classList.add("is-animated");
      const split = SplitText.create(headline, {
        type: "words",
        wordsClass: "voltlites-scroll__word",
      });
      const fadeTargets = [label, ...split.words, subheadline, button].filter(Boolean);
      gsap.set(fadeTargets, { opacity: 0 });
      const fadeStep = (0.6 - 0.1) / fadeTargets.length;
      const fadeDuration = fadeStep * 3;
      let active = true;

      function renderSpotlight(progress) {
        const introProgress = mapRange(progress, 0, introEnd);
        const mainProgress = mapRange(progress, introEnd, 1);
        const galleryProgress = mapRange(mainProgress, 0, 0.75);
        gsap.set(gallery, { scale: lerp(1, 0.5, galleryProgress) });
        gsap.set(mediaItems, { scale: lerp(1.25, 1, galleryProgress) });

        // Cada frase permanece enquanto a próxima entra; o grupo sai antes do CTA.
        const introExit = mapRange(introProgress, 0.78, 1);
        gsap.set(footer, {
          autoAlpha: 1 - introExit,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: -12 * introExit,
        });
        captions.forEach((caption, index) => {
          const reveal = mapRange(introProgress, index * 0.2, index * 0.2 + 0.14);
          gsap.set(caption, { opacity: reveal, y: 16 * (1 - reveal) });
        });
        gsap.set(header, { autoAlpha: mainProgress > 0 ? 1 : 0 });
        fadeTargets.forEach((target, index) => {
          const start = 0.1 + index * fadeStep;
          const opacity = mapRange(mainProgress, start, start + fadeDuration);
          gsap.set(target, { opacity });
          if (target === button) target.style.visibility = opacity > 0 ? "visible" : "hidden";
        });
      }

      function renderExit(progress) {
        gsap.set(inner, { y: `${-25 * progress}%` });
        gsap.set(overlay, { opacity: progress });
      }

      const spotlight = ScrollTrigger.create({
        id: "voltlites-spotlight",
        trigger: hero,
        start: "top top",
        end: () => `+=${window.innerHeight * totalScreens}px`,
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true,
        onRefresh: (self) => renderSpotlight(self.progress),
        onUpdate: (self) => renderSpotlight(self.progress),
      });
      const exit = ScrollTrigger.create({
        id: "voltlites-exit",
        trigger: studio,
        start: "top bottom",
        end: "top top",
        scrub: true,
        invalidateOnRefresh: true,
        onRefresh: (self) => renderExit(self.progress),
        onUpdate: (self) => renderExit(self.progress),
      });
      renderSpotlight(spotlight.progress);
      renderExit(exit.progress);

      // As transições de layout anteriores podem terminar depois do refresh de resize.
      // Mede fora do scroll e atualiza somente estes dois triggers se a posição mudou.
      let refreshFrame = 0;
      function refreshGeometry() {
        if (!active || !section.isConnected) return;
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          const sectionTop = section.getBoundingClientRect().top + window.scrollY;
          const studioTop = studio.getBoundingClientRect().top + window.scrollY;
          if (
            Math.abs(spotlight.start - sectionTop) > 1 ||
            Math.abs(spotlight.end - spotlight.start - window.innerHeight * totalScreens) > 1 ||
            Math.abs(exit.start - (studioTop - window.innerHeight)) > 1
          ) {
            spotlight.refresh();
            exit.refresh();
          }
        });
      }
      ScrollTrigger.addEventListener("refresh", refreshGeometry);
      const resizeObserver = new DemoResizeObserver(refreshGeometry);
      resizeObserver.observe(document.body);
      resizeObserver.observe(section);

      // Fontes podem mudar a composição editorial; a conferência continua local.
      document.fonts?.ready.then(refreshGeometry, () => {});

      return () => {
        active = false;
        cancelAnimationFrame(refreshFrame);
        resizeObserver.disconnect();
        ScrollTrigger.removeEventListener("refresh", refreshGeometry);
        spotlight.kill();
        exit.kill();
        split.revert();
        section.classList.remove("is-animated");
        section.style.removeProperty("--voltlites-scroll-screens");
        gsap.set(
          [gallery, ...mediaItems, footer, ...captions, header, inner, overlay, ...fadeTargets],
          { clearProps: "transform,opacity,filter,visibility" },
        );
      };
    },
  );
}

// Fontes e DOM prontos antes de medir geometria e criar pins.
document.addEventListener("DOMContentLoaded", async () => {
  await document.fonts.ready;
  setupSmoothScroll();
  await initVoltlitesScrollAnimation();

  setupReveals();
  ScrollTrigger.refresh();
});
