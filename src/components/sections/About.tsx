"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Quote animation
      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: quoteRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Body text animation
      if (bodyRef.current) {
        const children = bodyRef.current.children;
        gsap.fromTo(
          children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bodyRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Stats — count up animation
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
              onEnter: () => {
                // Count up numbers
                numberRefs.current.forEach((el, index) => {
                  if (!el) return;
                  const target = STATS[index].value;
                  gsap.fromTo(
                    el,
                    { innerText: "0" },
                    {
                      innerText: target,
                      duration: 2,
                      ease: "power1.out",
                      snap: { innerText: 1 },
                      onUpdate: function () {
                        if (el) {
                          el.textContent = Math.round(
                            parseFloat(el.textContent || "0")
                          ).toString();
                        }
                      },
                    }
                  );
                });
              },
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding"
      style={{ background: "var(--bg)" }}
    >
      <div className="section-container">
        {/* Pull quote */}
        <blockquote
          ref={quoteRef}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug md:leading-tight max-w-4xl mx-auto text-center mb-12 md:mb-16"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            opacity: 0,
          }}
        >
          &ldquo;To serve and protect the honour and integrity of the council,
          always.&rdquo;
        </blockquote>

        {/* Body text */}
        <div
          ref={bodyRef}
          className="max-w-2xl mx-auto text-center space-y-4 mb-16 md:mb-20"
        >
          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            The Students&apos; Council of Fr. Conceicao Rodrigues College of
            Engineering stands as the bridge between the student body and the
            institution. We organize, represent, and advocate — ensuring every
            voice is heard and every talent finds its stage.
          </p>
          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            From national-level debates to cultural extravaganzas, from
            hackathons to sports championships — we are the force that keeps
            the campus alive, connected, and inspired.
          </p>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8"
        >
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center"
              style={{ opacity: 0 }}
            >
              <div className="stat-number mb-2">
                <span
                  ref={(el) => {
                    numberRefs.current[index] = el;
                  }}
                >
                  0
                </span>
                <span>{stat.suffix}</span>
              </div>
              <p
                className="text-sm md:text-base font-medium"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.05em",
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
