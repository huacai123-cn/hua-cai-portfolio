(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const q = (selector) => Array.from(document.querySelectorAll(selector));

  gsap.defaults({
    ease: "power3.out",
    duration: 0.8
  });

  function revealBatch(selector, options = {}) {
    const items = q(selector);
    if (!items.length) return;

    gsap.set(items, {
      autoAlpha: 0,
      y: options.y ?? 34,
      scale: options.scale ?? 0.985,
      clipPath: options.clipPath ?? "inset(8% 0% 0% 0%)"
    });

    ScrollTrigger.batch(items, {
      start: options.start ?? "top 86%",
      once: true,
      batchMax: options.batchMax ?? 6,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          stagger: {
            each: options.stagger ?? 0.08,
            from: "start"
          },
          overwrite: "auto"
        });
      }
    });
  }

  q("#jinji-cover, #story-cover").forEach((section) => {
    const visual = section.querySelector(".jinji-visual img, .story-cover-visual img");
    const info = section.querySelector(".jinji-info-inner, .story-info-inner");

    if (visual) {
      gsap.fromTo(
        visual,
        { scale: 1.06, yPercent: -2 },
        {
          scale: 1.12,
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        }
      );
    }

    if (info) {
      gsap.fromTo(
        info,
        { autoAlpha: 0, y: 42 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          scrollTrigger: {
            trigger: section,
            start: "top 62%",
            once: true
          }
        }
      );
    }
  });

  q(".story-character-panel").forEach((panel, index) => {
    gsap.fromTo(
      panel,
      {
        autoAlpha: 0,
        y: 72,
        rotation: index % 2 === 0 ? -1.2 : 1.2,
        scale: 0.97
      },
      {
        autoAlpha: 1,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.9,
        scrollTrigger: {
          trigger: panel,
          start: "top 82%",
          once: true
        }
      }
    );
  });

  revealBatch(".story-sheet-gallery figure, .story-sheet-pair figure", {
    y: 26,
    stagger: 0.06,
    batchMax: 4,
    clipPath: "inset(0% 100% 0% 0%)"
  });

  revealBatch(".poster-feature-card, .poster-wall figure, .story-product-grid figure", {
    y: 30,
    stagger: 0.055,
    batchMax: 8
  });

  revealBatch(".web-card", {
    y: 34,
    stagger: 0.08,
    batchMax: 4,
    clipPath: "inset(0% 0% 10% 0%)"
  });

  revealBatch(".motion-assignment-card", {
    y: 34,
    stagger: 0.08,
    batchMax: 3,
    clipPath: "inset(0% 0% 10% 0%)"
  });

  revealBatch(".illustration-feature-stack figure, .illustration-gallery figure", {
    y: 30,
    stagger: 0.06,
    batchMax: 6
  });

  revealBatch(".photo-album-grid figure", {
    y: 36,
    stagger: 0.04,
    batchMax: 8
  });

  q(".photo-album-grid figure").forEach((figure, index) => {
    const image = figure.querySelector("img");
    if (!image) return;

    gsap.fromTo(
      image,
      { yPercent: index % 2 === 0 ? -3 : 3, scale: 1.04 },
      {
        yPercent: index % 2 === 0 ? 3 : -3,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: figure,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1
        }
      }
    );
  });

  q(".web-card").forEach((card) => {
    const frame = card.querySelector("iframe");
    if (!frame) return;

    card.addEventListener("mouseenter", () => {
      gsap.to(frame, { scale: 1.015, duration: 0.45, overwrite: "auto" });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(frame, { scale: 1, duration: 0.45, overwrite: "auto" });
    });
  });

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });
})();
