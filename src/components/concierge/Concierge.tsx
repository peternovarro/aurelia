"use client";

import { useEffect, useRef, useState } from "react";
import { conciergeProvider } from "@/lib/adapters/concierge";
import { conciergeGreeting, conciergeSuggestions } from "@/content/knowledge";
import { track } from "@/lib/adapters/analytics";

type Message = { role: "guest" | "concierge"; text: string };

export function Concierge() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "concierge", text: conciergeGreeting },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, thinking]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector("input")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || thinking) return;
    setMessages((m) => [...m, { role: "guest", text: q }]);
    setInput("");
    setThinking(true);
    const answer = await conciergeProvider.ask(q);
    setMessages((m) => [...m, { role: "concierge", text: answer }]);
    setThinking(false);
  }

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end sm:bottom-6 sm:right-6 lg:bottom-6">
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Concierge"
          className="mb-3 flex h-[28rem] w-[calc(100vw-2rem)] max-w-sm flex-col border border-brass/30 bg-charcoal shadow-2xl shadow-black/60"
        >
          <div className="flex items-center justify-between border-b border-ivory/10 px-5 py-4">
            <div>
              <p className="display text-lg text-ivory">Concierge</p>
              {conciergeProvider.isDemo && (
                <p className="text-[0.625rem] tracking-[0.14em] uppercase text-stone/70">
                  Demonstration · answers from our house guide
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 text-stone hover:text-ivory"
            >
              <span className="sr-only">Close concierge</span>
              <span aria-hidden>✕</span>
            </button>
          </div>

          <div ref={logRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <p
                key={i}
                className={
                  m.role === "guest"
                    ? "ml-8 border-r-2 border-brass/60 pr-3 text-right text-sm text-ivory"
                    : "mr-4 text-sm leading-relaxed text-stone"
                }
              >
                {m.text}
              </p>
            ))}
            {thinking && <p className="text-sm text-stone/60">…</p>}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {conciergeSuggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="border border-ivory/15 px-3 py-1.5 text-xs text-stone transition-colors hover:border-brass/50 hover:text-ivory"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="flex border-t border-ivory/10"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <label htmlFor="concierge-input" className="sr-only">
              Ask the concierge
            </label>
            <input
              id="concierge-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the menu, hours, dress…"
              className="flex-1 bg-transparent px-5 py-4 text-sm text-ivory placeholder:text-stone/50 focus:outline-none"
            />
            <button
              type="submit"
              disabled={thinking || !input.trim()}
              className="px-5 text-[0.75rem] tracking-[0.14em] uppercase text-brass disabled:opacity-40"
            >
              Ask
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          if (!open) track({ name: "concierge_opened" });
        }}
        aria-expanded={open}
        className="flex items-center gap-2.5 border border-brass/40 bg-obsidian/90 px-5 py-3 text-[0.75rem] tracking-[0.16em] uppercase text-ivory backdrop-blur-md transition-colors hover:border-brass"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden />
        Concierge
      </button>
    </div>
  );
}
