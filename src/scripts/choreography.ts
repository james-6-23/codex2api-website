/**
 * Codex2API Zero-Dependency Motion & Choreography Engine
 * - Viewport-hibernated motion lifecycle (`IntersectionObserver` + `visibilitychange` + WCAG pause + `prefers-reduced-motion`)
 * - Restrained compositor-only scroll reveals (`[data-reveal]`) & sweeps (`[data-sweep]`)
 * - Quintic numeric counters (`[data-count]`)
 * - Pointer-tracked specular spotlights (`.spot-card`) & subtle magnetic pull (`[data-magnetic]`)
 */

const MOTION_EVENT = "c2a:motion-change";

const reducedMotionQuery =
  typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

let globalMotionPaused = false;
let initialized = false;

export function isReducedMotion(): boolean {
  return Boolean(reducedMotionQuery?.matches);
}

export function isGlobalMotionPaused(): boolean {
  if (typeof document === "undefined") return globalMotionPaused;
  return globalMotionPaused || document.documentElement.dataset.motionPaused === "true";
}

function dispatchMotionChange(): void {
  if (typeof document === "undefined") return;
  document.dispatchEvent(
    new CustomEvent(MOTION_EVENT, {
      detail: {
        paused: isGlobalMotionPaused(),
        reduced: isReducedMotion(),
      },
    }),
  );
}

export function setGlobalMotionPaused(paused: boolean): void {
  const next = Boolean(paused);
  globalMotionPaused = next;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.motionPaused = next ? "true" : "false";
  }
  dispatchMotionChange();
}

if (reducedMotionQuery) {
  reducedMotionQuery.addEventListener("change", () => {
    if (isReducedMotion() && typeof document !== "undefined") {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.dataset.reveal = "visible";
      });
      document.querySelectorAll<HTMLElement>("[data-sweep]").forEach((el) => {
        el.dataset.sweep = "done";
      });
    }
    dispatchMotionChange();
  });
}

/**
 * Shared viewport hibernation controller for rAF loops, SVG animations, and live sandboxes.
 * Automatically pauses when offscreen (`IntersectionObserver`), tab hidden (`visibilitychange`),
 * reduced motion (`prefers-reduced-motion: reduce`), or user global pause (`[data-motion-toggle]`).
 */
export function observeViewportMotion(
  el: Element,
  onChange: (active: boolean) => void,
  threshold = 0.01,
): () => void {
  if (typeof window === "undefined") return () => {};

  const rect = el.getBoundingClientRect();
  let inView =
    rect.width > 0 &&
    rect.height > 0 &&
    rect.bottom > 0 &&
    rect.top < (window.innerHeight || document.documentElement.clientHeight);
  let lastActive: boolean | null = null;

  const evaluate = () => {
    const active = inView && !document.hidden && !isReducedMotion() && !isGlobalMotionPaused();
    el.setAttribute("data-motion-active", active ? "true" : "false");
    if (active !== lastActive) {
      lastActive = active;
      onChange(active);
    }
  };

  let io: IntersectionObserver | null = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === el) {
            inView = entry.isIntersecting;
            evaluate();
          }
        }
      },
      { threshold },
    );
    io.observe(el);
  } else {
    inView = true;
  }

  document.addEventListener("visibilitychange", evaluate);
  document.addEventListener(MOTION_EVENT, evaluate);

  evaluate();

  return () => {
    io?.disconnect();
    document.removeEventListener("visibilitychange", evaluate);
    document.removeEventListener(MOTION_EVENT, evaluate);
  };
}

function syncMotionToggleButtons(): void {
  const paused = isGlobalMotionPaused();
  document.querySelectorAll<HTMLButtonElement>("[data-motion-toggle]").forEach((btn) => {
    btn.dataset.motionState = paused ? "paused" : "playing";
    const playLabel = btn.dataset.labelPlay ?? "Play animations";
    const pauseLabel = btn.dataset.labelPause ?? "Pause animations";
    const activeLabel = paused ? playLabel : pauseLabel;
    btn.setAttribute("aria-label", activeLabel);
    btn.title = activeLabel;

    const textSlot = btn.querySelector<HTMLElement>("[data-motion-label]");
    if (textSlot) {
      const shortPlay = btn.dataset.shortPlay ?? playLabel;
      const shortPause = btn.dataset.shortPause ?? pauseLabel;
      textSlot.textContent = paused ? shortPlay : shortPause;
    }
  });
}

function initMotionToggleControls(): void {
  if (typeof document === "undefined") return;
  if (!document.documentElement.dataset.motionPaused) {
    document.documentElement.dataset.motionPaused = isGlobalMotionPaused() ? "true" : "false";
  }
  syncMotionToggleButtons();
  document.addEventListener(MOTION_EVENT, syncMotionToggleButtons);
  document.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>("[data-motion-toggle]");
    if (!btn) return;
    setGlobalMotionPaused(!isGlobalMotionPaused());
  });
}

/**
 * Quintic smooth numeric roll-up counters (`data-count="99.7"`, `data-suffix="%"`, `data-decimals="1"`)
 */
function initCounters(): void {
  const els = [...document.querySelectorAll<HTMLElement>("[data-count]")];
  if (!els.length || isReducedMotion()) return;

  const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

  const animateCount = (el: HTMLElement) => {
    if (isReducedMotion() || isGlobalMotionPaused()) return;
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const decimals = Number(el.dataset.decimals ?? 0);
    const prefix = el.dataset.prefix ?? "";
    const suffix = el.dataset.suffix ?? "";
    const duration = 760;
    const t0 = performance.now();

    const frame = (now: number) => {
      if (isReducedMotion() || isGlobalMotionPaused()) {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        return;
      }
      const p = Math.min(1, (now - t0) / duration);
      const value = target * easeOutQuint(p);
      el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  if (!("IntersectionObserver" in window)) return;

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
    { threshold: 0.2 },
  );

  els.forEach((el) => io.observe(el));
}

/**
 * Restrained compositor-only scroll reveals & sweeps
 */
function initRevealsAndSweeps(): void {
  const reveals = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
  const sweeps = [...document.querySelectorAll<HTMLElement>("[data-sweep]")];

  if (isReducedMotion() || !("IntersectionObserver" in window)) {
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
    { rootMargin: "0px 0px 48px 0px", threshold: 0 },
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
function initPointerEffects(): void {
  if (isReducedMotion() || window.matchMedia("(hover: none)").matches) return;

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse" || isReducedMotion() || isGlobalMotionPaused()) return;
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spot-card");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }

      const mag = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-magnetic]");
      if (mag) {
        const rect = mag.getBoundingClientRect();
        const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 3.5;
        const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 2.5;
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

export function bootChoreography(): void {
  if (initialized) {
    syncMotionToggleButtons();
    return;
  }
  initialized = true;
  initMotionToggleControls();
  initRevealsAndSweeps();
  initCounters();
  initPointerEffects();
}
