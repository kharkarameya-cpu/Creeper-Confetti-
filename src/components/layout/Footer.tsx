"use client";

import { Instagram, Linkedin, Mail } from "lucide-react";
import Github from "lucide-react/dist/esm/icons/github";
import { NAV_LINKS } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Left: Logo + tagline */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col">
              <span
                className="text-2xl font-bold tracking-tight"
                style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
              >
                STUCO
              </span>
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
              >
                FRCRCE · Bandra
              </span>
            </div>
            <p
              className="text-sm mt-2 max-w-xs leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              Empowering Student Voice · Building Tomorrow&apos;s Leaders
            </p>
          </div>

          {/* Center: Nav links */}
          <div className="flex flex-col gap-6">
            <span
              className="text-xs font-semibold tracking-widest uppercase mb-2"
              style={{ color: "var(--text-muted)" }}
            >
              Navigate
            </span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm transition-colors duration-300"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "var(--text-secondary)";
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Socials */}
          <div className="flex flex-col gap-6">
            <span
              className="text-xs font-semibold tracking-widest uppercase mb-2"
              style={{ color: "var(--text-muted)" }}
            >
              Connect
            </span>
            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com/frcrce_official"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300 cursor-hover"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                }}
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300 cursor-hover"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                }}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300 cursor-hover"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                }}
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:stucofrcrce@gmail.com"
                className="transition-colors duration-300 cursor-hover"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                }}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
            <a
              href="mailto:stucofrcrce@gmail.com"
              className="text-sm mt-2 transition-colors duration-300"
              style={{ color: "var(--text-muted)" }}
            >
              stucofrcrce@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-6"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {currentYear} STUCO · All rights reserved
          </p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Fr. Conceicao Rodrigues College of Engineering, Bandra, Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
}
