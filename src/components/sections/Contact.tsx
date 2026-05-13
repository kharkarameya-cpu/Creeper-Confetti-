"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send, Instagram, Mail, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          {/* Left side */}
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase block mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
              Let&apos;s Talk.
            </h2>
            
            <div className="space-y-7 mt-12">
              <div className="flex items-start gap-4 md:gap-5">
                <div className="p-3 rounded-full bg-[var(--bg-secondary)] text-[var(--accent)]">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-mono uppercase tracking-widest text-[var(--text-muted)] mb-[6px]">Email</p>
                  <a href="mailto:stucofrcrce@gmail.com" className="text-lg md:text-xl font-medium hover:text-[var(--accent)] transition-colors leading-[1.6]">
                    stucofrcrce@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 md:gap-5">
                <div className="p-3 rounded-full bg-[var(--bg-secondary)] text-[var(--accent)]">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-sm font-mono uppercase tracking-widest text-[var(--text-muted)] mb-[6px]">Instagram</p>
                  <a href="https://instagram.com/frcrce_official" target="_blank" rel="noopener noreferrer" className="text-lg md:text-xl font-medium hover:text-[var(--accent)] transition-colors leading-[1.6]">
                    @frcrce_official
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 md:gap-5">
                <div className="p-3 rounded-full bg-[var(--bg-secondary)] text-[var(--accent)]">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-mono uppercase tracking-widest text-[var(--text-muted)] mb-[6px]">Location</p>
                  <p className="text-lg md:text-xl font-medium leading-[1.6]" style={{ color: "var(--text)" }}>
                    FRCRCE, Bandra, Mumbai
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="card h-fit p-8 md:p-10 lg:p-12">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent)] transition-colors text-[var(--text)]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent)] transition-colors text-[var(--text)]"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent)] transition-colors text-[var(--text)] resize-none"
                />
              </div>
              <button type="submit" className="btn-filled w-full justify-center group">
                Send Message
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
