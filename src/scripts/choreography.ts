/**
 * Codex2API Zero-Dependency Motion & Choreography Engine
 * - CSS Custom Highlight API typewriter (zero DOM text splitting)
 * - Telemetry lock-on reticle frames
 * - Clip-path signal sweeps & quintic numeric counters
 * - Pointer-tracked specular spotlights & subtle magnetic buttons
 */

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function gaussianRandom(): number {
  return Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random());
}

/** Collect all non-empty text nodes under an element */
function collectTextNodes(root: Element): Text[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let n = walker.nextNode();
  while (n) {
    if (n.textContent && n.textContent.length > 0) {
      nodes.push(n as Text);
    }
    n = walker.nextNode();
  }
  return nodes;
}

/**
 * Typewriter reveal using the native CSS Custom Highlight API (`::highlight(c2a-untyped)`).
 * Leaves the DOM completely untouched for SEO, accessibility, and copy-paste.
 */
function initHighlightTypewriter() {
  const targets = [...document.querySelectorAll<HTMLElement>("[data-type]")];
  if (!targets.length || prefersReducedMotion()) return;
  const highlights = (CSS as unknown as { highlights?: Map<string, Highlight> }).highlights;
  if (!highlights || typeof Highlight === "undefined") return;

  const activeRanges = new Map<HTMLElement, Range[]>();

  const syncHighlight = () => {
    const all: Range[] = [];
    for (const list of activeRanges.values()) {
      for (const r of list) all.push(r);
    }
    if (all.length) {
      highlights.set("c2a-untyped", new Highlight(...all));
    } else {
      highlights.delete("c2a-untyped");
    }
  };

  // Pre-mask targets with full untyped ranges
  for (const el of targets) {
    const nodes = collectTextNodes(el);
    const ranges = nodes.map((node) => {
      const r = document.createRange();
      r.setStart(node, 0);
      r.setEnd(node, node.textContent?.length ?? 0);
      return r;
    });
    activeRanges.set(el, ranges);
  }
  syncHighlight();

  const playType = (el: HTMLElement) => {
    const nodes = collectTextNodes(el);
    const chars: Array<{ node: Text; offset: number; ch: string }> = [];
    for (const node of nodes) {
      const text = node.textContent ?? "";
      for (let i = 0; i < text.length; i++) {
        chars.push({ node, offset: i, ch: text[i] });
      }
    }
    if (!chars.length) {
      activeRanges.delete(el);
      syncHighlight();
      return;
    }

    const baseDelay = Number(el.dataset.typeSpeed ?? 22);
    let idx = 0;

    const step = () => {
      idx += 1;
      if (idx >= chars.length) {
        activeRanges.delete(el);
        syncHighlight();
        return;
      }

      // Build remaining untyped ranges from idx onward
      const cur = chars[idx];
      const nodeIdx = nodes.indexOf(cur.node);
      const remaining: Range[] = [];
      for (let ni = nodeIdx; ni < nodes.length; ni++) {
        const node = nodes[ni];
        const start = ni === nodeIdx ? cur.offset : 0;
        const end = node.textContent?.length ?? 0;
        if (start < end) {
          const r = document.createRange();
          r.setStart(node, start);
          r.setEnd(node, end);
          remaining.push(r);
        }
      }
      activeRanges.set(el, remaining);
      syncHighlight();

      // Natural human/telemetry cadence using log-normal jitter
      const jitter = Math.exp(Math.log(baseDelay) + 0.32 * gaussianRandom());
      const pause = /[,.;:!?，。、：]/.test(cur.ch) ? jitter * 2.2 : /\s/.test(cur.ch) ? jitter * 1.25 : jitter;
      window.setTimeout(step, Math.max(10, Math.min(pause, 95)));
    };

    window.setTimeout(step, 70);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          playType(el);
        }
      }
    },
    { threshold: 0.15 },
  );

  for (const el of targets) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      playType(el);
    } else {
      io.observe(el);
    }
  }
}

/**
 * Telemetry Lock-On Reticle: briefly snaps 4 corner brackets & a monospace status badge
 * onto featured panels when they enter the viewport.
 */
function initLockReticles() {
  const hosts = [...document.querySelectorAll<HTMLElement>("[data-lock]")];
  if (!hosts.length || prefersReducedMotion()) return;

  const triggerLock = (el: HTMLElement) => {
    el.classList.add("lock-host");
    const label = el.dataset.lock || "LOCKED";
    const reticle = document.createElement("div");
    reticle.className = "lock-reticle";
    reticle.setAttribute("aria-hidden", "true");
    reticle.innerHTML = `<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span class="lock-badge">${label}</span>`;
    el.appendChild(reticle);

    requestAnimationFrame(() => {
      reticle.classList.add("is-active");
    });

    window.setTimeout(() => {
      reticle.classList.remove("is-active");
      window.setTimeout(() => reticle.remove(), 480);
    }, 1150);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          triggerLock(el);
        }
      }
    },
    { threshold: 0.2 },
  );

  hosts.forEach((el) => io.observe(el));
}

/**
 * Quintic smooth numeric roll-up counters (`data-count="99.7"`, `data-suffix="%"`, `data-decimals="1"`)
 */
function initCounters() {
  const els = [...document.querySelectorAll<HTMLElement>("[data-count]")];
  if (!els.length || prefersReducedMotion()) return;

  const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

  const animateCount = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const decimals = Number(el.dataset.decimals ?? 0);
    const prefix = el.dataset.prefix ?? "";
    const suffix = el.dataset.suffix ?? "";
    const duration = 900;
    const t0 = performance.now();

    const frame = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const value = target * easeOutQuint(p);
      el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          animateCount(el);
        }
      }
    },
    { threshold: 0.25 },
  );

  els.forEach((el) => io.observe(el));
}

/**
 * Clip-path sweeps and standard scroll reveals
 */
function initRevealsAndSweeps() {
  const reveals = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
  const sweeps = [...document.querySelectorAll<HTMLElement>("[data-sweep]")];

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => (el.dataset.reveal = "visible"));
    sweeps.forEach((el) => (el.dataset.sweep = "done"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          const el = entry.target as HTMLElement;
          if ("reveal" in el.dataset) el.dataset.reveal = "visible";
          if ("sweep" in el.dataset) el.dataset.sweep = "done";
          io.unobserve(el);
        }
      }
    },
    { rootMargin: "0px 0px 60px 0px", threshold: 0 },
  );

  for (const el of [...reveals, ...sweeps]) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      if ("reveal" in el.dataset) el.dataset.reveal = "visible";
      if ("sweep" in el.dataset) el.dataset.sweep = "done";
    } else {
      io.observe(el);
    }
  }
}

/**
 * Pointer-tracked specular spotlight on `.spot-card` & subtle magnetic pull on `[data-magnetic]`
 */
function initPointerEffects() {
  if (prefersReducedMotion() || window.matchMedia("(hover: none)").matches) return;

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spot-card");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }

      const mag = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-magnetic]");
      if (mag) {
        const rect = mag.getBoundingClientRect();
        const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 4;
        const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 3;
        mag.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }
    },
    { passive: true },
  );

  document.addEventListener("pointerout", (e) => {
    const mag = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-magnetic]");
    if (mag && !mag.contains(e.relatedTarget as Node | null)) {
      mag.style.transform = "";
    }
  });
}

export function bootChoreography() {
  initRevealsAndSweeps();
  initHighlightTypewriter();
  initLockReticles();
  initCounters();
  initPointerEffects();
}
