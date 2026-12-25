"use client";

import { useState, useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const { lang, setLang, tr } = useLang();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const p = isHome ? "" : "/";
  const links = [
    { label: tr.nav.services, href: `${p}#servicios` },
    { label: tr.nav.howIWork, href: `${p}#como-trabajo` },
    { label: tr.nav.projects, href: `${p}#proyectos` },
    { label: tr.nav.about, href: `${p}#sobre-mi` },
    { label: tr.nav.blog, href: "/blog" },
  ];

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (open || y < 60) {
        setHidden(false);
      } else if (y > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transform: hidden ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 0.4s ease",
        background: "rgba(255,255,255,0.94)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(17,17,17,0.06)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "4.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a href={isHome ? "#inicio" : "/"} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <Image src="/icon-orange.png" alt="Cristian Moreira" width={34} height={34} style={{ display: "block" }} priority />
          <span style={{ fontWeight: 800, fontSize: "0.95rem", color: "#111111" }}>Cristian Moreira</span>
        </a>

        <div className="hidden md:flex" style={{ alignItems: "center", gap: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                style={{ fontSize: "0.875rem", color: "var(--text-muted)", textDecoration: "none", fontWeight: 500 }}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                padding: "0.3rem 0.75rem",
                borderRadius: "9999px",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
                background: "#FFFFFF",
                cursor: "pointer",
              }}
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
            <a href={`${p}#contacto`} className="btn-pill btn-pill-primary" style={{ padding: "0.55rem 1.15rem", fontSize: "0.85rem" }}>
              {tr.nav.cta}
            </a>
          </div>
        </div>

        <button
          className="md:hidden"
          style={{ color: "#111111", background: "none", border: "none", cursor: "pointer", padding: "0.25rem" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden"
          style={{
            background: "#FFFFFF",
            borderTop: "1px solid var(--border)",
            padding: "1rem 1.5rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ fontSize: "0.95rem", padding: "0.7rem 0", color: "#111111", textDecoration: "none", borderBottom: "1px solid var(--border)", fontWeight: 600 }}
            >
              {l.label}
            </a>
          ))}
          <div style={{ display: "flex", gap: "0.75rem", paddingTop: "0.5rem" }}>
            <button
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                padding: "0.55rem 1rem",
                borderRadius: "9999px",
                border: "1px solid var(--border)",
                background: "#FFFFFF",
                cursor: "pointer",
              }}
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
            <a href={`${p}#contacto`} onClick={() => setOpen(false)} className="btn-pill btn-pill-primary" style={{ padding: "0.55rem 1.15rem", fontSize: "0.85rem" }}>
              {tr.nav.cta}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
