"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Linkedin, MessageCircle } from "lucide-react";
import Github from "lucide-react/dist/esm/icons/github";
import { SENIOR_COUNCIL, JUNIOR_COUNCIL, CouncilMember } from "@/lib/data";
import { councilAvatarUrl } from "@/lib/placeholders";
import MagneticCard from "@/components/ui/MagneticCard";

gsap.registerPlugin(ScrollTrigger);

function MemberCard({ member, photoSeed }: { member: CouncilMember; photoSeed: string }) {
  return (
    <MagneticCard strength={0.1}>
        <div className="card flex flex-col items-center text-center group h-full p-8 md:p-10">
        <div className="avatar-glow relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-6 bg-[var(--bg-tertiary)]">
          <Image
            src={councilAvatarUrl(photoSeed)}
            alt={`${member.name} — ${member.role}`}
            fill
            loading="lazy"
            className="object-cover"
            sizes="128px"
          />
        </div>
        
        <h4 className="text-lg md:text-xl font-bold mb-1 group-hover:-translate-y-1 transition-transform duration-300" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
          {member.name}
        </h4>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
          {member.role}
        </p>

        <div className="flex items-center gap-6 mt-auto">
          {member.socials.instagram && (
            <a href={member.socials.instagram} className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-hover">
              <Instagram size={16} />
            </a>
          )}
          {member.socials.linkedin && (
            <a href={member.socials.linkedin} className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-hover">
              <Linkedin size={16} />
            </a>
          )}
          {member.socials.github && (
            <a href={member.socials.github} className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-hover">
              <Github size={16} />
            </a>
          )}
          {member.socials.whatsapp && (
            <a href={member.socials.whatsapp} className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-hover">
              <MessageCircle size={16} />
            </a>
          )}
        </div>
      </div>
    </MagneticCard>
  );
}

export default function Council() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = containerRef.current?.querySelectorAll(".council-group");
      
      sections?.forEach((section) => {
        const cards = section.querySelectorAll(".card");
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="council" className="section-padding" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-container" ref={containerRef}>
        <div className="mb-16 md:mb-24">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase block mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
            Leadership
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
            The Council
          </h2>
        </div>

        {/* Senior Council */}
        <div className="council-group mb-20 md:mb-32">
          <h3 className="text-xl md:text-2xl font-semibold mb-10 pb-4 border-b" style={{ color: "var(--text)", borderColor: "var(--border)", fontFamily: "var(--font-display)" }}>
            Senior Council
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {SENIOR_COUNCIL.map((member, i) => (
              <MemberCard key={`senior-${i}`} member={member} photoSeed={`senior-${i}-${member.role}`} />
            ))}
          </div>
        </div>

        {/* Junior Council */}
        <div className="council-group">
          <h3 className="text-xl md:text-2xl font-semibold mb-10 pb-4 border-b" style={{ color: "var(--text)", borderColor: "var(--border)", fontFamily: "var(--font-display)" }}>
            Junior Council
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {JUNIOR_COUNCIL.map((member, i) => (
              <MemberCard key={`junior-${i}`} member={member} photoSeed={`junior-${i}-${member.role}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
