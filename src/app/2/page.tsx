"use client";

import "./theme2.css";
import { useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   EVENT DATA
   ───────────────────────────────────────────── */
const events = [
  {
    id: "crmd",
    tag: "> NATIONAL DEBATE",
    title: "CRMD",
    tagline: "Argue, Articulate, Ascend.",
    desc: "Join the premier parliamentary debate tournament where minds clash and eloquence reigns. Open to all colleges nationwide.",
    location: "Main Auditorium",
    color: "#8b5cf6",
    traceClass: "border-trace-violet",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTbvqieis0N-0_Gx53fUQgpOsL_ORHxXcVIsFtkTOKtM0xBYyUo2ByAxHirjI_ayzqYIRiY9Xfoi47lWwdRmWADkpzHGljVPiEQqI2zOsZlBYe5uvM4tcYto2msP8N_goSfWOmnyM61DQBmsaTWuKEHRVmjwvuJvwKhtNrW5M0_EIMmvpI-j_qdsOTvKnH-UGdhHmrOudnYEXjy5xZRGPdIWa7vz9BDNDFWKDKCCHp2ZWTyjU1pFR7CVBahFYjtoA9ImnpZ8LCUOr1",
    reverse: false,
  },
  {
    id: "crescendo",
    tag: "> TECH FEST",
    title: "CRESCENDO",
    tagline: "Code, Create, Conquer.",
    desc: "Experience the zenith of technological innovation. Hackathons, robotics, and coding challenges await the brave.",
    location: "Campus Wide",
    color: "#00f5ff",
    traceClass: "border-trace-cyan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUpbn7rfl3wxjTmThjIsCbkZBPfHEsWTCMYBue_rPljH7rEmpzASpvksVHk8nlM4jbWLCHIkl0_GkBJpSqjnvhOiLuV3kExUinzC6h3kSYMSuGjEkmRMuswrsKCuLkCP03xJivTO_8BaKcmFvWIUQ_fF4KV3dmG5Os_Ed7dOg-w4mCVjy-wsChAcV5VSz2o4juafXDSak8AC5r7Cq0dryaxyVAVmbOD1cw4AqXSNXfw3r71HBmBTcs7BQ5b-TY22DpnPb773zimOxy",
    reverse: true,
  },
  {
    id: "euphoria",
    tag: "> CULTURAL FEST",
    title: "EUPHORIA",
    tagline: "Dance, Drama, Delight.",
    desc: "The ultimate celebration of art and culture. Showcase your talents in music, dance, and theatrical performances.",
    location: "Open Air Theatre",
    color: "#ff2d9b",
    traceClass: "border-trace-pink",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ1QWoyfKEpNHMgHLCHJkd3WwjpJm92u-U9NpgwaCyE_DcMNcITlv0dMptmzwAX4o82pCN_CwL_nA18CHAAb-x9U8goaNiccGorj-HVpf40KvdeNfzpqLdb9hr8agpS8GiiHJJP4TiBN0B9-Uf-gP2_6W53sTvFrT1n1Md7sOkQSBvbLlHFTKZFKoTOjlJnNCevTougopc4caxWw35f8nNI-fvrjguq3Sf43KOsxnYXVsK9WTYmr9ymYTFDVQzbWQ9DuMf3f125GQM",
    reverse: false,
  },
  {
    id: "athlead",
    tag: "> INTRA-COLLEGE SPORTS",
    title: "ATHLEAD",
    tagline: "Sweat, Strive, Succeed.",
    desc: "Battle it out on the field for glory. Inter-departmental sports tournament featuring football, basketball, and more.",
    location: "College Grounds",
    color: "#00ff88",
    traceClass: "border-trace-green",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgJjbnKI3oUaPLO0WGGMddK2PKAoFZnq4LU740N_rb5rZRHO5RUtX9xMGJXECNJdyd214vWi1Hz66pc4EhEAjLhok0eYxyj3Q2-IfETCtjEgRLStOU8iKzfjb16hP-038hQZppko8sSnGLznKYqQntu83DNZybAqgf7Eup_rEUwk5-g6n7xTZxb8y2sfAOwiLSt05lE7q8wJP7xaKaKGG1rsX4HZG85lRQXW20zZY2OEE7ndoeopYQpth_45Je9f4if1Ta3mkU3TRK",
    reverse: true,
  },
];

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
   ───────────────────────────────────────────── */
export default function Theme4Page() {
  const eventsRef = useRef<HTMLDivElement>(null);

  /* IntersectionObserver for event card scroll-reveal */
  useEffect(() => {
    const cards = document.querySelectorAll(".event-card");
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px", threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  /* 3D tilt effect */
  useEffect(() => {
    const containers = document.querySelectorAll<HTMLElement>(".tilt-container");

    const handleMouseMove = (container: HTMLElement) => (e: MouseEvent) => {
      const tiltEl = container.querySelector<HTMLElement>(".tilt-element");
      if (!tiltEl) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
      tiltEl.style.transform = `translateZ(20px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = (container: HTMLElement) => () => {
      const tiltEl = container.querySelector<HTMLElement>(".tilt-element");
      if (!tiltEl) return;
      tiltEl.style.transition = "transform 0.5s ease-out";
      tiltEl.style.transform = "translateZ(20px) rotateX(0) rotateY(0)";
    };

    const handleMouseEnter = (container: HTMLElement) => () => {
      const tiltEl = container.querySelector<HTMLElement>(".tilt-element");
      if (!tiltEl) return;
      tiltEl.style.transition = "transform 0.1s ease-out";
    };

    const cleanupFns: (() => void)[] = [];

    containers.forEach((container) => {
      const moveFn = handleMouseMove(container);
      const leaveFn = handleMouseLeave(container);
      const enterFn = handleMouseEnter(container);
      container.addEventListener("mousemove", moveFn);
      container.addEventListener("mouseleave", leaveFn);
      container.addEventListener("mouseenter", enterFn);
      cleanupFns.push(() => {
        container.removeEventListener("mousemove", moveFn);
        container.removeEventListener("mouseleave", leaveFn);
        container.removeEventListener("mouseenter", enterFn);
      });
    });

    return () => cleanupFns.forEach((fn) => fn());
  }, []);

  return (
    <div className="theme-4-root crt-flicker" style={{ minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      <div className="scanlines" />

      {/* ────── DYNAMIC ISLAND NAVBAR ────── */}
      <nav className="dynamic-island" role="navigation" aria-label="Main navigation">
        <div className="island-logo-area">
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span className="island-logo-text">STUCO</span>
            <span className="island-logo-sub">FRCRCE</span>
          </div>
          <div className="island-hamburger" style={{ display: "flex", flexDirection: "column", gap: 4, width: 20 }}>
            <span style={{ display: "block", height: 2, width: "100%", background: "var(--t4-primary)", borderRadius: 1 }} />
            <span style={{ display: "block", height: 2, width: "100%", background: "var(--t4-primary)", borderRadius: 1 }} />
            <span style={{ display: "block", height: 2, width: "100%", background: "var(--t4-primary)", borderRadius: 1 }} />
          </div>
        </div>
        <div className="island-nav-area">
          <div style={{ display: "flex", gap: "24px" }}>
            <a href="#events" className="island-nav-link active">Missions</a>
            <a href="#council" className="island-nav-link">Squads</a>
            <a href="#gallery" className="island-nav-link">Loot</a>
            <a href="#contact" className="island-nav-link">Intel</a>
          </div>
          <button className="island-join-btn">JOIN US</button>
        </div>
      </nav>

      {/* ────── MAIN ────── */}
      <main style={{ paddingTop: 80, paddingBottom: 32 }}>

        {/* ────── HERO ────── */}
        <section
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 24px 120px",
            borderBottom: "4px solid var(--t4-primary-container)",
          }}
        >
          {/* Background */}
          {/* Background Video with Image Fallback */}
          <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            <video
              autoPlay
              loop
              muted
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }}
            >
              <source src="/hero-bg.mp4" type="video/mp4" />
              <img
                alt="Pixelated space arcade background fallback"
                className="pixelated"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoIRBHONJ7V5FevcJoosYGgBibu05Xc0_bQb8wy_aBx2ku5HlLvukNM1DlKQLUb7bsvvNZ9kxm7O6Rj8oZBByc7Bi-ej3tusNxQO3nAjyyYYpmVhsio5foif4PUB1oGaV5-a97isYM4RccpUwtCutzDai9hOgiqifpxfMB0u2-tN3Yz0X1qNtXEuTK5vFxbdVckep8qaKEc2X3wqpyJAKEChdT-cvHHsquY3uKTawgPndqKLOyoz9JHhCt4d7swLzZAG15XWEG_DtT"
              />
            </video>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, rgba(19,17,36,0.9), rgba(19,17,36,0.4) 50%, rgba(19,17,36,1))",
              }}
            />
          </div>

          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 32,
              maxWidth: 900,
              margin: "0 auto",
              width: "100%",
            }}
          >
            <h1 className="font-display-lg" style={{ textTransform: "uppercase", lineHeight: "1.0", fontWeight: 900 }}>
              <span style={{ display: "block", color: "#ffffff", textShadow: "0 0 10px rgba(255,255,255,0.7)", letterSpacing: "-0.05em", marginBottom: 16 }}>STUDENTS&apos;</span>
              <span style={{ display: "block", color: "#ffffff", textShadow: "0 0 10px rgba(255,255,255,0.7)", letterSpacing: "-0.05em", marginBottom: 32 }}>COUNCIL</span>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
                <span className="glow-text-secondary" style={{ color: "#00f5ff", textShadow: "0 0 15px rgba(0,245,255,0.8)", fontSize: "inherit", fontWeight: "inherit" }}>2026</span>
                <div style={{ height: 8, width: 32, backgroundColor: "#ff2d9b", boxShadow: "0 0 15px #ff2d9b" }} />
                <span className="glow-text-secondary" style={{ color: "#00f5ff", textShadow: "0 0 15px rgba(0,245,255,0.8)", fontSize: "inherit", fontWeight: "inherit" }}>27</span>
              </div>
            </h1>
            <p className="font-label-mono" style={{ color: "var(--t4-on-surface-variant)", maxWidth: 560, fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.15em", lineHeight: "1.6" }}>
              Together we innovate, inspire and make an impact.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, marginTop: 16 }}>
              <button
                className="font-label-mono explore-btn"
                style={{
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  fontSize: "12px",
                  fontWeight: 500,
                  border: "2px solid #8b5cf6",
                  background: "transparent",
                  padding: "8px 24px",
                  color: "#8b5cf6",
                  cursor: "pointer",
                  boxShadow: "0 0 10px rgba(139,92,246,0.5)",
                }}
              >
                EXPLORE EVENTS
              </button>
              <button
                className="font-label-mono meet-btn"
                style={{
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  fontSize: "12px",
                  fontWeight: 500,
                  border: "2px solid #00f5ff",
                  background: "transparent",
                  padding: "8px 24px",
                  color: "#00f5ff",
                  cursor: "pointer",
                  boxShadow: "0 0 10px rgba(0,245,255,0.5)",
                }}
              >
                MEET THE COUNCIL
              </button>
            </div>
          </div>
        </section>

        {/* ────── EVENTS ────── */}
        <section id="events" style={{ maxWidth: 1200, margin: "0 auto", padding: "96px 24px 0" }} ref={eventsRef}>
          {/* Section header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              borderBottom: "1px solid rgba(220, 253, 255, 0.3)",
              paddingBottom: 16,
              marginBottom: 48,
              boxShadow: "0 1px 10px rgba(0,255,255,0.1)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span
                className="material-symbols-outlined"
                style={{ color: "var(--t4-primary)", fontSize: 24, filter: "drop-shadow(0 0 5px var(--t4-primary))" }}
              >
                smart_toy
              </span>
              <h2
                className="font-headline-lg"
                style={{
                  color: "var(--t4-primary)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  filter: "drop-shadow(0 0 8px var(--t4-primary))",
                }}
              >
                Upcoming Events
              </h2>
            </div>
            <a
              href="#"
              className="font-label-mono"
              style={{
                color: "var(--t4-secondary)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 8,
                filter: "drop-shadow(0 0 5px var(--t4-secondary))",
                transition: "color 0.2s",
              }}
            >
              VIEW ALL{" "}
              <span className="material-symbols-outlined" style={{ fontSize: 14 }}>
                arrow_forward
              </span>
            </a>
          </div>

          {/* Event Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
            {events.map((evt) => (
              <div
                key={evt.id}
                className={`event-card ${evt.reverse ? "reverse" : ""}`}
                style={{
                  display: "flex",
                  flexDirection: evt.reverse ? "row-reverse" : "row",
                  gap: 32,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                {/* Wrapper with border trace */}
                <div
                  className={`border-trace ${evt.traceClass}`}
                  style={{
                    display: "flex",
                    flexDirection: evt.reverse ? "row-reverse" : "row",
                    gap: 32,
                    alignItems: "center",
                    padding: 40,
                    width: "100%",
                    flexWrap: "wrap",
                  }}
                >
                  {/* Image */}
                  <div
                    className="event-image-container tilt-container"
                    style={{
                      width: "100%",
                      maxWidth: "45%",
                      minWidth: 280,
                      height: 256,
                      overflow: "hidden",
                      position: "relative",
                      boxShadow: `0 0 20px ${evt.color}4D`,
                      flex: "1 1 280px",
                    }}
                  >
                    <img
                      alt={evt.title}
                      className="parallax-image tilt-element"
                      style={{
                        width: "100%",
                        height: "140%",
                        objectFit: "cover",
                        position: "absolute",
                        top: "-20%",
                      }}
                      src={evt.image}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: `${evt.color}33`,
                        mixBlendMode: "overlay",
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div
                    className="event-content"
                    style={{
                      flex: "1 1 300px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    <div
                      className="font-label-mono typewriter"
                      style={{
                        display: "inline-block",
                        padding: "4px 12px",
                        background: `${evt.color}33`,
                        color: evt.color,
                        fontSize: 14,
                        border: `1px solid ${evt.color}`,
                        width: "max-content",
                        maxWidth: "100%",
                      }}
                    >
                      {evt.tag}
                    </div>
                    <h3
                      className="font-headline-lg glitch-flicker"
                      style={{ color: "white" }}
                    >
                      {evt.title}
                    </h3>
                    <p className="font-body-lg stagger-1" style={{ color: evt.color, fontStyle: "italic" }}>
                      {evt.tagline}
                    </p>
                    <p className="font-body-md stagger-2" style={{ color: "var(--t4-on-surface-variant)" }}>
                      {evt.desc}
                    </p>
                    <div
                      className="stagger-3"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: 16,
                        flexWrap: "wrap",
                        gap: 12,
                      }}
                    >
                      <span className="font-label-mono" style={{ color: "var(--t4-on-surface)", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
                        <span className="material-symbols-outlined" style={{ color: evt.color }}>location_on</span>
                        {evt.location}
                      </span>
                      <button
                        className="font-label-mono"
                        style={{
                          fontSize: 12,
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          border: `1px solid ${evt.color}`,
                          background: "transparent",
                          padding: "8px 24px",
                          color: evt.color,
                          cursor: "pointer",
                          boxShadow: `0 0 10px ${evt.color}66`,
                          transition: "all 0.2s ease",
                        }}
                      >
                        REGISTER
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ────── STATS BAR ────── */}
        <section style={{ maxWidth: 1200, margin: "32px auto 0", padding: "0 24px" }}>
          <div
            className="pixel-border"
            style={{
              background: "var(--t4-surface-container-high)",
              padding: 24,
              position: "relative",
            }}
          >
            <div
              className="font-label-mono"
              style={{
                position: "absolute",
                top: -12,
                left: 16,
                background: "var(--t4-background)",
                padding: "0 8px",
                color: "var(--t4-primary-container)",
                textTransform: "uppercase",
                fontSize: 14,
              }}
            >
              System_Status
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                gap: 24,
                textAlign: "center",
              }}
            >
              {[
                { val: "50+", label: "Events Organized", color: "#facc15", shadow: "#facc15" },
                { val: "21+", label: "Team Members", color: "#4ade80", shadow: "#4ade80" },
                { val: "25+", label: "Clubs Associated", color: "var(--t4-secondary-container)", shadow: "" },
                { val: "13+", label: "Years of Legacy", color: "var(--t4-tertiary-container)", shadow: "" },
              ].map((stat) => (
                <div key={stat.label} className="font-label-mono">
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      color: stat.color,
                      filter: stat.shadow ? `drop-shadow(0 0 5px ${stat.shadow})` : undefined,
                    }}
                    className={!stat.shadow ? (stat.color.includes("secondary") ? "glow-text-secondary" : "glow-text-tertiary") : ""}
                  >
                    {stat.val}
                  </div>
                  <div style={{ color: "var(--t4-on-surface-variant)", fontSize: 12, marginTop: 4, textTransform: "uppercase" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ────── FOOTER ────── */}
      <footer
        style={{
          background: "var(--t4-surface-container-lowest)",
          width: "100%",
          marginTop: 32,
          borderTop: "8px solid var(--t4-surface-variant)",
          position: "relative",
        }}
      >
        {/* Gradient line */}
        <div
          style={{
            position: "absolute",
            top: -12,
            left: 0,
            width: "100%",
            height: 1,
            background: "linear-gradient(to right, transparent, var(--t4-primary), transparent)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            padding: "48px 24px",
          }}
        >
          <div className="font-headline-md" style={{ color: "var(--t4-tertiary)" }}>
            STUCO
          </div>
          <div className="font-label-mono" style={{ display: "flex", gap: 16, color: "var(--t4-outline-variant)" }}>
            {["Privacy", "Terms", "Support", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--t4-secondary)";
                  e.currentTarget.style.filter = "drop-shadow(0 0 5px #6ff6ff)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "inherit";
                  e.currentTarget.style.filter = "none";
                }}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="font-label-mono" style={{ color: "var(--t4-tertiary)", marginTop: 16, fontSize: 14 }}>
            © 198X FRCRCE STUCO // ALL RIGHTS RESERVED
          </div>
        </div>
      </footer>
    </div>
  );
}
