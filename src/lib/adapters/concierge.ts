import { knowledge, conciergeFallback } from "@/content/knowledge";

/**
 * Concierge provider boundary. The demo adapter answers deterministically
 * from the structured knowledge base. A live adapter (e.g. the Claude API
 * via a server route) would implement the same interface, receive
 * content/knowledge.ts as grounding, and must never expose keys client-side.
 */

export interface ConciergeProvider {
  readonly isDemo: boolean;
  ask(question: string): Promise<string>;
}

function scoreEntry(question: string, keywords: readonly string[]): number {
  const q = question.toLowerCase();
  return keywords.reduce((score, k) => (q.includes(k) ? score + 1 : score), 0);
}

export const demoConciergeAdapter: ConciergeProvider = {
  isDemo: true,
  async ask(question) {
    await new Promise((r) => setTimeout(r, 600));
    let best: { score: number; answer: string } = { score: 0, answer: conciergeFallback };
    for (const entry of knowledge) {
      const score = scoreEntry(question, entry.keywords);
      if (score > best.score) best = { score, answer: entry.answer };
    }
    return best.answer;
  },
};

export const conciergeProvider: ConciergeProvider = demoConciergeAdapter;
