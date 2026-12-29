"use client";

import { useLang } from "@/contexts/LanguageContext";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { tr } = useLang();
  const h = tr.hero;

  return (
    <section
      id="inicio"
      className="geo-pattern"
      style={{
        width: "100%",
        padding: "7.5rem 0 4.5rem",
      }}
    >
      <div className="section-inner hero-layout">
        <div>
          <span
            style={{
              display: "inline-block",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--accent-orange)",
              marginBottom: "1.25rem",
            }}
          >
            {h.badge}
          </span>
          <h1
            style={{
              fontSize: "clamp(2.1rem, 5vw, 3.6rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              marginBottom: "1.25rem",
              color: "#111111",
            }}
          >
            {h.headline1}
            <br />
            <span style={{ color: "var(--accent-orange)" }}>{h.headline2}</span>
          </h1>
          <p
            style={{
              fontSize: "1.08rem",
              lineHeight: 1.75,
              color: "var(--text-muted)",
              maxWidth: "34rem",
              marginBottom: "2rem",
            }}
          >
            {h.sub}
          </p>
          <div className="hero-ctas">
            <a href="#contacto" className="btn-pill btn-pill-primary">
              {h.cta1}
              <ArrowRight size={18} />
            </a>
            <a href="#servicios" className="btn-pill btn-pill-secondary">
              {h.cta2}
            </a>
          </div>
        </div>

        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid var(--border)",
            borderRadius: "1.4rem",
            padding: "1.4rem",
            boxShadow: "0 18px 40px rgba(17,17,17,0.06)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent-orange)", margin: 0 }}>
                {h.preview.kicker}
              </p>
              <p style={{ fontSize: "1rem", fontWeight: 700, margin: "0.2rem 0 0" }}>{h.preview.title}</p>
            </div>
            <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", alignSelf: "start" }}>{h.preview.note}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1rem" }}>
            {h.preview.kpis.map((kpi) => (
              <div key={kpi.label} style={{ background: "var(--bg-surface)", borderRadius: "0.9rem", padding: "0.9rem" }}>
                <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", margin: 0 }}>{kpi.label}</p>
                <p style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0.15rem 0 0" }}>{kpi.value}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            {h.preview.bars.map((bar) => (
              <div key={bar.label}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "0.25rem" }}>
                  <span>{bar.label}</span>
                  <span style={{ color: "var(--text-muted)" }}>{bar.value}</span>
                </div>
                <div style={{ height: "0.45rem", background: "#EFEFEF", borderRadius: "9999px", overflow: "hidden" }}>
                  <div style={{ width: bar.width, height: "100%", background: "var(--accent-orange)", borderRadius: "9999px" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-inner" style={{ marginTop: "3rem" }}>
        <div className="grid-stats">
          {[h.stat1, h.stat2, h.stat3, h.stat4].map((s) => (
            <div
              key={s.label}
              className="stat-card"
              style={{
                background: "#FFFFFF",
                border: "1px solid var(--border)",
                borderRadius: "1rem",
                padding: "1.1rem 1rem",
                textAlign: "center",
              }}
            >
              <span className="stat-value" style={{ display: "block", fontSize: "1.7rem", fontWeight: 800, color: "var(--accent-orange)" }}>
                {s.value}
              </span>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.4 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
