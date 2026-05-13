"use client";

import { useState, useCallback } from "react";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

export default function Navbar() {
  const [isHovered, setIsHovered] = useState(false);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsHovered(false);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <nav
        className="fixed z-[1000] flex items-center overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          top: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "#1a1a18",
          width: isHovered ? "clamp(500px, 60vw, 720px)" : "200px",
          borderRadius: isHovered ? "20px" : "9999px",
          padding: isHovered ? "20px 32px" : "10px 20px",
          transition: "width 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.5s cubic-bezier(0.16, 1, 0.3, 1), padding 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div className="flex items-center justify-between w-full relative">
          {/* Logo Group */}
          <div className="flex flex-col shrink-0">
            <span
              style={{
                color: "white",
                fontFamily: "var(--font-display)",
                fontSize: "15px",
                fontWeight: 600,
                lineHeight: 1.1,
              }}
            >
              STUCO
            </span>
            <span
              style={{
                color: "white",
                fontFamily: "var(--font-display)",
                fontSize: "8px",
                letterSpacing: "0.25em",
                opacity: 0.5,
                marginTop: "2px",
                lineHeight: 1,
              }}
            >
              FRCRCE
            </span>
          </div>

          {/* Links (Expanded state) — absolute so they don't reflow on width change */}
          <div
            className="flex items-center absolute left-1/2 -translate-x-1/2"
            style={{
              gap: "2rem",
              opacity: isHovered ? 1 : 0,
              pointerEvents: isHovered ? "auto" : "none",
              transition: isHovered
                ? "opacity 0.3s ease 0.15s"
                : "opacity 0.2s ease 0s",
              whiteSpace: "nowrap"
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative group py-1"
                style={{
                  color: "white",
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  fontFamily: "var(--font-body)",
                }}
              >
                {link.label}
                <span
                  className="absolute left-0 bottom-[-4px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  style={{ height: "1px", background: "rgba(255,255,255,0.4)" }}
                />
              </a>
            ))}
          </div>

          {/* Hamburger (Collapsed state) */}
          <div
            className="shrink-0 flex items-center justify-center"
            style={{
              opacity: isHovered ? 0 : 1,
              pointerEvents: isHovered ? "none" : "auto",
              transition: "opacity 0.2s ease",
            }}
          >
            <Menu size={18} color="white" />
          </div>

        </div>
      </nav>
    </>
  );
}
