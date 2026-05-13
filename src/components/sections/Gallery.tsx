"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/data";
import { galleryPhotoUrl } from "@/lib/placeholders";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Gallery items stagger in
      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll(".gallery-item");
        gsap.fromTo(
          items,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getGridClasses = (index: number): string => {
    const patterns = [
      "col-span-2 row-span-2", // 0 - large
      "col-span-1 row-span-2", // 1 - tall
      "col-span-1 row-span-1", // 2 - small
      "col-span-1 row-span-1", // 3 - small
      "col-span-2 row-span-1", // 4 - wide
      "col-span-1 row-span-2", // 5 - tall
      "col-span-1 row-span-1", // 6 - small
      "col-span-1 row-span-1", // 7 - small
      "col-span-2 row-span-1", // 8 - wide
      "col-span-1 row-span-1", // 9 - small
    ];
    return patterns[index % patterns.length];
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="section-padding"
      style={{ background: "var(--bg)" }}
    >
      <div className="section-container">
        <div ref={headingRef} className="mb-12 md:mb-16">
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase block mb-3"
            style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}
          >
            Gallery
          </span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold"
            style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
          >
            In Frame
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-6 auto-rows-[140px] md:auto-rows-[180px]"
        >
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`gallery-item group ${getGridClasses(index)} relative overflow-hidden rounded-xl`}
              style={{ opacity: 0 }}
            >
              <div className="gallery-img relative w-full h-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-110 bg-[var(--bg-tertiary)]">
                <Image
                  src={galleryPhotoUrl(item.id)}
                  alt={item.caption}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>

              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <p
                  className="text-white text-sm md:text-base font-medium text-center px-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
