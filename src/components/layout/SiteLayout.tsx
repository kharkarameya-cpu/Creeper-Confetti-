"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Events from "@/components/sections/Events";
import Gallery from "@/components/sections/Gallery";
import Council from "@/components/sections/Council";
import Contact from "@/components/sections/Contact";
import gsap from "gsap";

interface SiteLayoutProps {
  theme: "1" | "2" | "3";
}

export default function SiteLayout({ theme }: SiteLayoutProps) {
  const transitionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (theme !== "3" || !transitionRef.current) return;

    gsap.to(transitionRef.current, {
      scaleY: 0,
      duration: 1.2,
      ease: "power4.inOut",
      transformOrigin: "top",
      onComplete: () => {
        gsap.set(transitionRef.current, { display: "none" });
      },
    });
  }, [theme]);

  // Handle fallback if still accessed by other themes
  if (theme !== "3") {
    return <>{/* Legacy fallback handled in specific route directories */}</>;
  }

  return (
    <div
      data-theme="3"
      className="min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent)] selection:text-[var(--bg)]"
    >
      {/* Page Transition Overlay */}
      <div
        ref={transitionRef}
        className="fixed inset-0 z-[9999] bg-[var(--accent)]"
        style={{ transformOrigin: "top" }}
      />

      <SmoothScrollProvider>
        <Navbar />
        <main>
          <Hero theme="3" />
          <About />
          <Events />
          <Gallery />
          <Council />
          <Contact />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
