"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type Step = {
  /** The card's face. Colour with var(--step-bg), var(--step-ink), var(--step-mute), var(--step-accent) and var(--step-track). */
  content: ReactNode;
  /** What screen readers hear for this step. */
  label: string;
};

type Props = {
  steps: Step[];
  /** The giant line that slides behind the deck. */
  marquee?: string;
  /** Height of the section, in screens. More is slower. */
  length?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** The light: a card rises filled with it and it drains away as the card lands. */
  tint?: string;
  /** Text colour on a card while it's filled with the light. */
  tintInk?: string;
  /** How far a card is tilted back as it comes up, in degrees. */
  curl?: number;
  /** How lively the springs are: 0 settles without a wobble, 1 overshoots and sways. */
  bounce?: number;
  /** Layers inside the pinned screen, under the marquee and the cards. */
  children?: ReactNode;
  marqueeClassName?: string;
  className?: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Single-layer GPU-composited card face with pure-opacity tint, shade, and stack dim overlays. */
function CardFace({ step }: { step: Step }) {
  return (
    <>
      <div className="absolute inset-0">{step.content}</div>
      <div
        data-tint
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 0,
          ["--step-bg" as string]: "var(--tint)",
          ["--step-ink" as string]: "var(--tint-ink)",
          ["--step-mute" as string]: "color-mix(in srgb, var(--tint-ink) 72%, transparent)",
          ["--step-accent" as string]: "var(--tint-ink)",
          ["--step-track" as string]: "color-mix(in srgb, var(--tint-ink) 28%, transparent)",
        }}
      >
        {step.content}
      </div>
      <span
        data-sh
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(0deg, transparent 35%, #040a26)", opacity: 0 }}
      />
      <span
        data-dim
        className="pointer-events-none absolute inset-0 bg-[#040a26]"
        style={{ opacity: 0 }}
      />
    </>
  );
}

/**
 * Lightweight, GPU-composited StepStack:
 * - Zero clip-path / preserve-3d strip duplication (1 layer per card instead of 8x)
 * - Direct transform + opacity updates only when values change (zero per-frame maskImage / CSS-var repaints)
 * - Automatic idle pause when off-screen or reduced-motion is enabled
 */
export function StepStack({
  steps,
  marquee = "How It Works",
  length = 5,
  aspect = 1.12,
  radius = 24,
  tint = "#3b82f6",
  tintInk = "#ffffff",
  curl = 110,
  bounce = 0.5,
  children,
  marqueeClassName = "",
  className = "",
}: Props) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const settings = useRef({ aspect, curl, bounce });
  useEffect(() => {
    settings.current = { aspect, curl, bounce };
  });

  useEffect(() => {
    const sec = section.current!;
    const pane = panel.current!;
    const els = [...pane.querySelectorAll<HTMLDivElement>("[data-step]")];
    const band = pane.querySelector<HTMLDivElement>("[data-band]");
    const unit = pane.querySelector<HTMLSpanElement>("[data-unit]");
    const deck = pane.querySelector<HTMLDivElement>("[data-deck]");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = els.length;

    const cards = els.map((el) => ({
      el,
      tintEl: el.querySelector<HTMLElement>("[data-tint]"),
      shEl: el.querySelector<HTMLElement>("[data-sh]"),
      dimEl: el.querySelector<HTMLElement>("[data-dim]"),
      vis: false,
      tx: "",
      tintOp: -1,
      shOp: -1,
      dimOp: -1,
    }));

    const spring = els.map(() => ({ x: reduced ? 1 : 0, v: 0 }));
    const lean = { x: 0, v: 0 };
    let raf = 0;
    let then = performance.now();
    let clock = 0;
    let P = -1;
    let prevWrittenP = -1;
    let lastP = 0;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let unitW = 1;
    let lastBx = "";

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { aspect } = settings.current;
      const w = W < 640 ? Math.min(W * 0.88, 420) : Math.min(W * 0.44, 540, (H * 0.74) / aspect);
      size = { w, h: w * aspect };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      unitW = unit?.offsetWidth || 1;
      if (deck) deck.style.perspective = `${Math.max(850, W * 0.9)}px`;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      clock += dt;
      const { curl, bounce } = settings.current;

      // Read phase first
      const rect = sec.getBoundingClientRect();
      const target = reduced ? 0.86 : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 7));
      const speed = (P - lastP) / Math.max(dt, 1e-3);
      lastP = P;

      const FIRST = 0.07;
      const LAST = 0.9;
      const GAP = n > 1 ? (LAST - FIRST) / n : LAST - FIRST;
      const RISE = Math.min(0.1, GAP * 0.7);

      const k = 110;
      const c = 2 * Math.sqrt(k) * (1 - bounce * 0.55);
      const sub = Math.min(4, Math.max(1, Math.ceil(dt / 0.01)));
      const h = dt / sub;
      for (let i = 0; i < n; i++) {
        const goal = reduced ? 1 : clamp((P - FIRST - i * GAP) / RISE);
        const s = spring[i];
        for (let q = 0; q < sub; q++) {
          s.v += (k * (goal - s.x) - c * s.v) * h;
          s.x += s.v * h;
        }
      }

      const leanGoal = reduced ? 0 : clamp(speed * 26, -1, 1);
      for (let q = 0; q < sub; q++) {
        lean.v += (40 * (leanGoal - lean.x) - 2 * Math.sqrt(40) * 0.7 * lean.v) * h;
        lean.x += lean.v * h;
      }

      // Write phase
      if (Math.abs(P - prevWrittenP) > 0.0005) {
        prevWrittenP = P;
        pane.style.setProperty("--p", P.toFixed(4));
      }

      for (let i = 0; i < n; i++) {
        const card = cards[i];
        const x = clamp(spring[i].x, -0.1, 1.15);
        const up = clamp(x);
        if (x <= 0.001 && !reduced) {
          if (card.vis) {
            card.vis = false;
            card.el.style.visibility = "hidden";
          }
          continue;
        }
        if (!card.vis) {
          card.vis = true;
          card.el.style.visibility = "visible";
        }

        let over = 0;
        for (let j = i + 1; j < n; j++) over += clamp(spring[j].x);
        const rest = up * (1 - Math.min(1, over));

        const sway = rest > 0.01 ? Math.sin(clock * 0.8 + i * 1.7) * 2.5 * rest : 0;
        const y = (1 - x) * (H / 2 + size.h * 0.95) - over * size.h * 0.075 + sway;
        const z = Math.sin(Math.PI * up) * 52;
        const rx = (curl * 0.22) * (1 - up) ** 1.3 + lean.x * 7 * up;
        const rz = (i % 2 ? 1 : -1) * 6.5 * (1 - up) ** 1.5 + (rest > 0.01 ? Math.sin(clock * 0.6 + i * 1.3) * 0.7 * rest : 0);
        const scale = 1 - over * 0.05;
        const tx = `translate3d(0,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

        if (tx !== card.tx) {
          card.tx = tx;
          card.el.style.transform = tx;
        }

        const tintOp = reduced ? 0 : +(1 - smooth(clamp((x - 0.45) / 0.5))).toFixed(3);
        if (card.tintEl && Math.abs(tintOp - card.tintOp) > 0.004) {
          card.tintOp = tintOp;
          card.tintEl.style.opacity = String(tintOp);
        }

        const shOp = reduced ? 0 : +Math.min(0.45, (1 - up) * 0.45).toFixed(3);
        if (card.shEl && Math.abs(shOp - card.shOp) > 0.004) {
          card.shOp = shOp;
          card.shEl.style.opacity = String(shOp);
        }

        const dimOp = +Math.min(0.45, over * 0.12).toFixed(3);
        if (card.dimEl && Math.abs(dimOp - card.dimOp) > 0.004) {
          card.dimOp = dimOp;
          card.dimEl.style.opacity = String(dimOp);
        }
      }

      if (band) {
        const bx = (-(((P * W * 2.4 + clock * 24) % unitW) + unitW)).toFixed(1);
        if (bx !== lastBx) {
          lastBx = bx;
          band.style.transform = `translate3d(${bx}px,0,0)`;
        }
      }

      if (visible && !reduced) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(sec);

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    document.fonts.ready.then(() => {
      layout();
      wake();
    });
    wake();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [steps.length]);

  return (
    <section ref={section} className={`relative ${className}`} style={{ height: `calc(${length} * 100svh)` }}>
      <div
        ref={panel}
        className="sticky top-0 h-svh overflow-hidden"
        style={{ "--tint": tint, "--tint-ink": tintInk, "--radius": `${radius}px`, "--p": 0, contain: "layout style paint" } as CSSProperties}
      >
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
          <div data-band className={`flex w-max whitespace-nowrap will-change-transform ${marqueeClassName}`}>
            {[0, 1, 2, 3, 4].map((u) => (
              <span key={u} data-unit={u === 0 ? "" : undefined} className="flex items-center">
                {marquee}
                <span className="mx-[0.35em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-[var(--tint)]" />
              </span>
            ))}
          </div>
        </div>
        <div data-deck className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0" style={{ perspectiveOrigin: "0 0" }} aria-hidden="true">
          {steps.map((step, i) => (
            <div
              key={i}
              data-step
              className="absolute top-0 left-0 overflow-hidden shadow-[0_24px_48px_-24px_rgba(0,0,0,0.65)] will-change-transform"
              style={{
                visibility: "hidden",
                borderRadius: "var(--radius)",
                transformOrigin: "50% 0%",
                contain: "layout style paint",
              }}
            >
              <CardFace step={step} />
            </div>
          ))}
        </div>
        <ol className="sr-only">
          {steps.map((s, i) => (
            <li key={i}>{s.label}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default StepStack;
