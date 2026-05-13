"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { splitTextIntoWords } from "@/lib/utils";

const HEADLINE_LINES = ["Students'", "Council", "2026 — 27"];
const SUBLINE = "Empowering Student Voice · Building Tomorrow's Leaders";

/**
 * Redraw noise every Nth animation frame.
 * Higher = less repaints = better perf. 3-4 still reads as film grain.
 */
const GRAIN_FRAME_INTERVAL = 4;

/**
 * Down-scale factor for the grain canvas.
 * Rendering at 1/4 resolution is visually identical for noise but ~16× cheaper.
 */
const GRAIN_SCALE = 0.25;

interface HeroProps {
  theme: "1" | "2" | "3";
}

function paintWarmGrain(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const imageData = ctx.createImageData(width, height);
  const { data } = imageData;
  for (let i = 0; i < data.length; i += 4) {
    const base = 180 + Math.floor(Math.random() * 76);
    const r = Math.min(255, Math.max(180, base + Math.floor(Math.random() * 6)));
    const g = Math.min(255, Math.max(180, base - 2 + Math.floor(Math.random() * 5)));
    const b = Math.min(255, Math.max(180, base - 4 + Math.floor(Math.random() * 5)));
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
}

export default function Hero({ theme }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = heroRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Disable image smoothing so the upscale stays sharp/grainy
    ctx.imageSmoothingEnabled = false;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const lowCpu = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    const isDev = process.env.NODE_ENV === "development";
    const shouldAnimate = !(prefersReducedMotion || connection?.saveData || lowCpu || isDev);

    let rafId = 0;
    let frameCounter = 0;
    let ro: ResizeObserver | null = null;
    let isVisible = true;
    let io: IntersectionObserver | null = null;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      // Render at a fraction of actual size — visually identical for noise
      const w = Math.max(1, Math.floor(rect.width * GRAIN_SCALE));
      const h = Math.max(1, Math.floor(rect.height * GRAIN_SCALE));
      canvas.width = w;
      canvas.height = h;
      // CSS stretches the tiny canvas to fill the section
      canvas.style.width = `${Math.floor(rect.width)}px`;
      canvas.style.height = `${Math.floor(rect.height)}px`;
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      frameCounter += 1;
      if (frameCounter % GRAIN_FRAME_INTERVAL !== 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      if (cw < 1 || ch < 1) return;
      paintWarmGrain(ctx, cw, ch);
    };

    const startRaf = () => {
      if (rafId || !shouldAnimate) return;
      rafId = requestAnimationFrame(tick);
    };

    const stopRaf = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const handleVisibilityChange = () => {
      if (!shouldAnimate) return;
      if (document.hidden) {
        stopRaf();
      } else if (isVisible) {
        startRaf();
      }
    };

    // Pause grain animation when the hero section is off-screen
    io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (!shouldAnimate) return;
        if (isVisible) {
          startRaf();
        } else {
          stopRaf();
        }
      },
      { threshold: 0 }
    );
    io.observe(section);

    resize();
    paintWarmGrain(ctx, canvas.width, canvas.height);
    ro = new ResizeObserver(() => {
      resize();
      if (!shouldAnimate) {
        paintWarmGrain(ctx, canvas.width, canvas.height);
      }
    });
    ro.observe(section);
    window.addEventListener("resize", resize);

    if (shouldAnimate) {
      startRaf();
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopRaf();
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.6 });

      // Animate each word of the headline
      const words = headlineRef.current?.querySelectorAll(".split-word-inner");
      if (words && words.length > 0) {
        tl.fromTo(
          words,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power2.out",
          }
        );
      }

      // Subline fades in after headline
      if (sublineRef.current) {
        tl.fromTo(
          sublineRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.2"
        );
      }

      // CTA buttons scale in
      if (buttonsRef.current) {
        const buttons = buttonsRef.current.children;
        tl.fromTo(
          buttons,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.4)",
          },
          "-=0.3"
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col">
      {/* Background Effect */}
      <div className="hero-bg-effect absolute inset-0 overflow-hidden pointer-events-none">
        {theme === "1" && (
          <>
            <div className="orb" />
            <div className="orb" />
            <div className="orb" />
          </>
        )}
        {theme === "3" && <div className="warm-blob" />}
      </div>

      {/* Hero gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--hero-gradient)" }}
      />

      {/* Paper texture for theme 3 */}
      {theme === "3" && (
        <div className="paper-texture absolute inset-0 pointer-events-none" />
      )}

      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full pointer-events-none z-0"
        style={{ opacity: 0.3, imageRendering: "pixelated" }}
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-[1] flex-1 flex flex-col justify-center items-center text-center px-6 pt-[100px] pb-[100px]">
        {/* Headline */}
        <div ref={headlineRef} className="mb-6 md:mb-8">
          {HEADLINE_LINES.map((line, lineIndex) => (
            <div key={lineIndex} className="overflow-hidden">
              <div className="flex flex-wrap justify-center gap-x-3 md:gap-x-5">
                {splitTextIntoWords(line).map((word, wordIndex) => (
                  <span key={wordIndex} className="split-word">
                    <span
                      className="split-word-inner text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[1.1]"
                      style={{
                        color: "var(--text)",
                        fontFamily: "var(--font-display)",
                        opacity: 0,
                      }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Subline */}
        <p
          ref={sublineRef}
          className="text-base md:text-lg lg:text-xl max-w-xl mx-auto mb-16 md:mb-24"
          style={{
            color: "var(--text-secondary)",
            fontFamily: "var(--font-body)",
            opacity: 0,
          }}
        >
          {SUBLINE}
        </p>

        {/* CTA Buttons */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center gap-6">
          <a href="#events" className="btn-filled">
            Explore Events
          </a>
          <a href="#council" className="btn-outline">
            Meet the Council
          </a>
        </div>
      </div>
    </section>
  );
}
