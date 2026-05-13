"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Root provider that integrates Lenis smooth scroll with GSAP ScrollTrigger.
 * Must wrap the entire app content.
 */
export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // ScrollTrigger performance config
    ScrollTrigger.config({
      limitCallbacks: true,
      syncInterval: 0,
      ignoreMobileResize: true,
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const lowCpu = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    const isDev = process.env.NODE_ENV === "development";

    if (prefersReducedMotion || connection?.saveData || lowCpu || isDev) {
      return;
    }

    // Initialize Lenis with optimised settings
    const lenis = new Lenis({
      duration: 0.8,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.0,
      wheelMultiplier: 0.8,
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll with GSAP ScrollTrigger
    const handleScroll = () => ScrollTrigger.update();
    lenis.on("scroll", handleScroll);

    // Use native RAF for Lenis instead of GSAP ticker to avoid timing desync
    let rafId = 0;
    let isActive = true;
    let lastTime = 0;
    const frameInterval = 1000 / 45;
    const raf = (time: number) => {
      if (!isActive) return;
      if (time - lastTime < frameInterval) {
        rafId = requestAnimationFrame(raf);
        return;
      }
      lastTime = time;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const startRaf = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(raf);
    };

    const stopRaf = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isActive = false;
        stopRaf();
      } else {
        isActive = true;
        startRaf();
      }
    };

    startRaf();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Disable GSAP lag smoothing for better Lenis integration
    gsap.ticker.lagSmoothing(0);

    return () => {
      isActive = false;
      stopRaf();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
