import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { EVENTS } from "@/lib/data";

export default function Events() {
  return (
    <section id="events" className="section-padding" style={{ background: "#f0ede6" }}>
      <div className="section-container">
        <div className="mb-10 md:mb-14">
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase block mb-3"
            style={{ color: "var(--text-muted)", fontFamily: "var(--font-body)" }}
          >
            What We Do
          </span>
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold"
            style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
          >
            Events
          </h2>
        </div>

        <div className="events-banner-list">
          {EVENTS.map((event) => (
            <article key={event.id} className="event-row" style={{ backgroundColor: event.tone }}>
              <div className="event-row-shell">
                <div className="event-row-image">
                  <Image
                    src={event.image}
                    alt={`${event.name} — ${event.type}`}
                    fill
                    className="object-cover event-row-img"
                    sizes="(max-width: 640px) 42vw, 400px"
                  />
                </div>

                <div className="event-row-right">
                  <div className="event-row-preview">
                    <div className="event-row-titles">
                      <span className="event-row-category">{event.type}</span>
                      <h3 className="event-row-name">{event.name}</h3>
                    </div>
                    <span className="event-row-month">{event.dateLabel}</span>
                  </div>

                  <div className="event-row-expanded">
                    <div className="event-row-expanded-top event-row-fade">
                      <p className="event-row-tagline">&ldquo;{event.tagline}&rdquo;</p>
                      <p className="event-row-desc">{event.description}</p>
                    </div>
                    <div className="event-row-expanded-footer event-row-fade">
                      <span className="event-row-loc">
                        <MapPin size={12} aria-hidden />
                        {event.location}
                      </span>
                      <a href="#" className="event-row-link cursor-hover">
                        VIEW MORE
                        <ArrowRight size={12} aria-hidden className="shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
