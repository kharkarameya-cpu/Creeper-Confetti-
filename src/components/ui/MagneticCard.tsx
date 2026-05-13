"use client";

import { useRef, ReactNode, useCallback, useEffect } from "react";
import gsap from "gsap";

interface MagneticCardProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Card wrapper with magnetic hover effect.
 * Uses GSAP quickTo for high-perf cursor-following instead of
 * creating a new tween on every mousemove event.
 */
export default function MagneticCard({ children, className = "", strength = 0.3 }: MagneticCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // quickTo creates a single reusable tween — orders of magnitude
    // cheaper than gsap.to() on every mousemove
    quickX.current = gsap.quickTo(card, "x", { duration: 0.4, ease: "power2.out" });
    quickY.current = gsap.quickTo(card, "y", { duration: 0.4, ease: "power2.out" });

    return () => {
      gsap.set(card, { x: 0, y: 0 });
    };
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card || !quickX.current || !quickY.current) return;

      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;

      quickX.current(x);
      quickY.current(y);
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    if (!quickX.current || !quickY.current) return;
    quickX.current(0);
    quickY.current(0);
  }, []);

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}
