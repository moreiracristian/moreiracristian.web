"use client";

import { useLang } from "@/contexts/LanguageContext";
import { BarChart3, Database, Brain, RefreshCw } from "lucide-react";

const iconMap = { BarChart3, Database, Brain, RefreshCw } as const;
type IconKey = keyof typeof iconMap;

export default function TechExpertise() {
  const { tr } = useLang();
  const s = tr.techExpertise;

  return (
    <section
      id="expertise"
      className="geo-pattern-orange"
      style={{
        width: "100%",
        padding: "6rem 0",
      }}
    >
      <div className="section-inner">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span
            style={{
              display: "inline-block",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              padding: "0.4rem 1rem",
              borderRadius: "9999px",
              marginBottom: "1.25rem",
              border: "1px solid rgba(255,255,255,0.28)",
              color: "#FFFFFF",
              background: "rgba(255,255,255,0.12)",
            }}
          >
            {s.tag}
          </span>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 800,
              marginBottom: "1rem",
              color: "#FFFFFF",
              lineHeight: 1.15,
            }}
          >
            {s.title}
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.9)",
              maxWidth: "680px",
              margin: "0 auto",
              lineHeight: 1.75,
            }}
          >
            {s.subtitle}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
            gap: "1rem",
            marginBottom: "2.5rem",
          }}
        >
          {s.circuit.map((step) => (
            <div
              key={step.num}
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: "1.15rem",
                padding: "1.35rem 1.4rem",
              }}
            >
              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.75)", marginBottom: "0.55rem" }}>
                {step.num}
              </p>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.45rem" }}>{step.title}</h3>
              <p style={{ fontSize: "0.88rem", lineHeight: 1.65, color: "rgba(255,255,255,0.9)", margin: 0 }}>{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="expertise-tracks">
          {s.tracks.map((track) => {
            const Icon = iconMap[track.icon as IconKey];
            return (
              <div
                key={track.num}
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
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.78)",
                    }}
                  >
                    {track.kicker}
                  </span>
                  <div
                    style={{
                      width: "2.4rem",
                      height: "2.4rem",
                      borderRadius: "0.7rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(255,255,255,0.14)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      flexShrink: 0,
                    }}
                  >
                    {Icon && <Icon size={17} style={{ color: "#FFFFFF" }} />}
                  </div>
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.3, margin: 0 }}>{track.title}</h3>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.65, color: "rgba(255,255,255,0.9)", margin: 0 }}>{track.desc}</p>
                <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {track.points.map((point) => (
                    <li key={point} style={{ fontSize: "0.85rem", lineHeight: 1.55, color: "rgba(255,255,255,0.94)" }}>
                      {point}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginTop: "auto" }}>
                  {track.modules.map((mod) => (
                    <span
                      key={mod}
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 500,
                        padding: "0.2rem 0.6rem",
                        borderRadius: "0.375rem",
                        background: "rgba(255,255,255,0.12)",
                        color: "#FFFFFF",
                        border: "1px solid rgba(255,255,255,0.18)",
                      }}
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p
          style={{
            margin: "2rem auto 0",
            maxWidth: "680px",
            textAlign: "center",
            fontSize: "0.92rem",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.88)",
          }}
        >
          {s.note}
        </p>

        <div style={{ textAlign: "center", marginTop: "2.25rem" }}>
          <a href="#contacto" className="btn-pill" style={{ background: "#FFFFFF", color: "#111111" }}>
            {s.cta} →
          </a>
        </div>
      </div>
    </section>
  );
}
