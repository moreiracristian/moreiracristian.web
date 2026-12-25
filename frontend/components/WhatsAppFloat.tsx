"use client";

import { MessageCircle } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function WhatsAppFloat() {
  const { lang } = useLang();

  return (
    <a
      href="https://wa.me/543624024589"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === "es" ? "Hablar por WhatsApp" : "Chat on WhatsApp"}
      style={{
        position: "fixed",
        right: "1.1rem",
        bottom: "1.1rem",
        zIndex: 60,
        width: "3.4rem",
        height: "3.4rem",
        borderRadius: "9999px",
        background: "#25D366",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 20px rgba(37, 211, 102, 0.35)",
        textDecoration: "none",
      }}
    >
      <MessageCircle size={26} />
    </a>
  );
}
