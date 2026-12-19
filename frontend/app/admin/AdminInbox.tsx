"use client";

import { useRouter } from "next/navigation";
import type { ContactMessage, Subscriber } from "@/lib/db";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function AdminInbox({
  contacts,
  subscribers,
}: {
  contacts: ContactMessage[];
  subscribers: Subscriber[];
}) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-surface)", padding: "2rem 1.5rem 4rem" }}>
      <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)" }}>Mensajes del sitio</h1>
            <p style={{ color: "var(--text-muted)" }}>
              {contacts.length} consulta{contacts.length === 1 ? "" : "s"} · {subscribers.length} suscriptor{subscribers.length === 1 ? "" : "es"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: "0.7rem 1rem",
              borderRadius: "0.75rem",
              border: "1px solid var(--border)",
              background: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Salir
          </button>
        </div>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>Consultas</h2>
          {contacts.length === 0 ? (
            <p style={{ color: "var(--text-muted)" }}>Todavía no hay mensajes.</p>
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              {contacts.map((contact) => (
                <article
                  key={contact.id}
                  style={{
                    background: "white",
                    border: "1px solid var(--border)",
                    borderRadius: "1rem",
                    padding: "1.25rem",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                    <div>
                      <strong>{contact.name}</strong>
                      <div>
                        <a href={`mailto:${contact.email}`} style={{ color: "var(--accent-cyan)", fontSize: "0.875rem" }}>
                          {contact.email}
                        </a>
                      </div>
                    </div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{formatDate(contact.created_at)}</span>
                  </div>
                  <p style={{ whiteSpace: "pre-wrap", color: "var(--text-primary)", lineHeight: 1.6 }}>{contact.message}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>Newsletter</h2>
          {subscribers.length === 0 ? (
            <p style={{ color: "var(--text-muted)" }}>Todavía no hay suscriptores.</p>
          ) : (
            <div style={{ background: "white", border: "1px solid var(--border)", borderRadius: "1rem", overflow: "hidden" }}>
              {subscribers.map((subscriber) => (
                <div
                  key={subscriber.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "1rem",
                    padding: "0.9rem 1.1rem",
                    borderBottom: "1px solid var(--border)",
                    flexWrap: "wrap",
                  }}
                >
                  <a href={`mailto:${subscriber.email}`} style={{ color: "var(--accent-cyan)" }}>
                    {subscriber.email}
                  </a>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{formatDate(subscriber.created_at)}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
