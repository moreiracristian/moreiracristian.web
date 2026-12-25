"use client";

import { useLang } from "@/contexts/LanguageContext";

export default function Solutions() {
  const { tr } = useLang();
  const s = tr.solutions;

  return (
    <section id="soluciones" className="geo-pattern-orange" style={{ width: "100%", padding: "6rem 0", color: "#FFFFFF" }}>
      <div className="section-inner">
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <span style={{ display: "inline-block", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "1.25rem", color: "rgba(255,255,255,0.82)" }}>
            {s.tag}
          </span>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.6rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.15 }}>
            {s.title}
          </h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.88)", maxWidth: "640px", margin: "0 auto", lineHeight: 1.7 }}>
            {s.subtitle}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "1.25rem" }}>
          {s.items.map((item) => (
            <div
              key={item.title}
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: "1.25rem",
                padding: "1.6rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.75)" }}>
                {item.kicker}
              </span>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700, lineHeight: 1.3 }}>{item.title}</h3>
              <p style={{ fontSize: "0.9rem", lineHeight: 1.65, color: "rgba(255,255,255,0.88)" }}>{item.desc}</p>
              <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {item.points.map((point) => (
                  <li key={point} style={{ fontSize: "0.85rem", lineHeight: 1.55, color: "rgba(255,255,255,0.92)" }}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
