"use client";
import { useState, useRef, useEffect } from "react";

const SUGERENCIAS = [
  "Tengo una fuga en la cocina",
  "Se tapó el drenaje del baño",
  "Necesito instalar un boiler",
];

export default function Home() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hola 👋 Soy el asistente de Plomería Express. ¿En qué te puedo ayudar hoy?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text?: string) => {
    const msg = text ?? input.trim();
    if (!msg || loading) return;
    setInput("");
    const userMsg = { role: "user" as const, content: msg };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Error de conexión. Intenta de nuevo." }]);
    }
    setLoading(false);
  };

  return (
    <main style={{ minHeight: "100vh", background: "#E5DDD5", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "-apple-system, sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 420, background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.15)" }}>
        <div style={{ background: "#075E54", padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#128C7E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔧</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Plomería Express CDMX</div>
            <div style={{ fontSize: 12, color: loading ? "#ffd" : "#9DE0D4" }}>{loading ? "escribiendo..." : "en línea"}</div>
          </div>
        </div>
        <div style={{ background: "#ECE5DD", padding: "16px 12px", minHeight: 380, maxHeight: 380, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{ background: m.role === "user" ? "#DCF8C6" : "#fff", borderRadius: m.role === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px", padding: "9px 13px", maxWidth: "82%", fontSize: 14, color: "#111", lineHeight: 1.55, whiteSpace: "pre-wrap", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div style={{ background: "#fff", borderRadius: "12px 12px 12px 2px", padding: "12px 16px", boxShadow: "0 1px 2px rgba(0,0,0,0.1)", display: "flex", gap: 5 }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "#bbb" }} />)}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div style={{ background: "#ECE5DD", padding: "8px 12px", display: "flex", gap: 6, flexWrap: "wrap", borderTop: "1px solid #d4c9bb" }}>
          {SUGERENCIAS.map(s => (
            <button key={s} onClick={() => send(s)} disabled={loading} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 999, border: "1px solid #b5b0aa", background: "#fff", color: "#555", cursor: "pointer", fontFamily: "inherit" }}>{s}</button>
          ))}
        </div>
        <div style={{ background: "#F0EBE3", padding: "10px 12px", display: "flex", gap: 8, borderTop: "1px solid #d4c9bb", alignItems: "center" }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Escribe tu mensaje..." disabled={loading}
            style={{ flex: 1, borderRadius: 999, border: "1px solid #ccc", padding: "9px 16px", fontSize: 14, fontFamily: "inherit", background: "#fff", outline: "none", color: "#111" }} />
          <button onClick={() => send()} disabled={loading || !input.trim()}
            style={{ width: 38, height: 38, borderRadius: "50%", background: loading || !input.trim() ? "#ccc" : "#075E54", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </main>
  );
}