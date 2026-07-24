import { site } from "./site";
import { allergenNotice } from "./menus";

/**
 * Structured knowledge base for the concierge. Each entry pairs match
 * keywords with a deterministic answer. A live AI provider would receive
 * this same file as grounding context — see lib/adapters/concierge.ts.
 */

export type KnowledgeEntry = {
  id: string;
  keywords: string[];
  answer: string;
};

export const knowledge: KnowledgeEntry[] = [
  {
    id: "menu",
    keywords: ["menu", "tasting", "course", "dish", "eat", "food", "vegetarian", "vegan", "a la carte", "à la carte"],
    answer:
      "We serve an eight-course tasting menu (£145), a Garden vegetarian tasting (£125) and a short à la carte. The menu changes with the season — you can read the current one on our Menu page. Vegan menus are prepared gladly with a day's notice.",
  },
  {
    id: "allergens",
    keywords: ["allerg", "gluten", "dairy", "nut", "shellfish", "intoleran", "coeliac", "celiac"],
    answer:
      `${allergenNotice} I can note requirements against a booking, but for anything serious please call us on ${site.phone} so the kitchen can speak with you directly — I'd never want you to rely on me for that.`,
  },
  {
    id: "hours",
    keywords: ["open", "hours", "time", "when", "close", "sunday", "monday", "lunch"],
    answer:
      "We serve dinner Tuesday to Thursday from 18:00 until 23:00, and Friday to Saturday from 17:30 until 23:30. We rest on Sunday and Monday. Last tables are seated two hours before close.",
  },
  {
    id: "dress",
    keywords: ["dress", "wear", "attire", "jacket", "formal", "casual"],
    answer: site.dressGuidance,
  },
  {
    id: "private",
    keywords: ["private", "vault", "event", "party", "group", "corporate", "wedding", "birthday"],
    answer:
      "The Vault, our private room, seats up to fourteen at a single oak table, and the whole restaurant can be taken for up to thirty-four guests. Menus are written for each occasion — the Private Dining page has details and an enquiry form, and our events team replies within one working day.",
  },
  {
    id: "gifts",
    keywords: ["gift", "voucher", "card", "present", "experience"],
    answer:
      "We offer gift experiences — the tasting menu for two from £290 — and monetary gift cards from £50. All are valid for twelve months and can be posted in a letterpressed wallet or emailed within the hour. You'll find them on the Gift Experiences page.",
  },
  {
    id: "reservations",
    keywords: ["book", "reserv", "table", "availab", "cancel", "tonight", "date"],
    answer:
      `You can request a table on our Reservations page — choose a date, time and party size and we'll confirm by email. ${site.cancellationPolicy} For same-day tables it's always worth calling ${site.phone}.`,
  },
  {
    id: "accessibility",
    keywords: ["access", "wheelchair", "step", "disab", "mobility"],
    answer: site.accessibility,
  },
  {
    id: "location",
    keywords: ["where", "location", "address", "find", "parking", "tube", "station", "transport", "directions"],
    answer:
      `You'll find us at ${site.address.line1}, ${site.address.city} ${site.address.postcode} — five minutes on foot from Farringdon station. There's limited street parking after 18:30, and the Smithfield Street car park is three minutes away. The Contact page has full directions.`,
  },
  {
    id: "children",
    keywords: ["child", "kids", "family", "age", "baby"],
    answer:
      "Children are welcome. We ask that younger guests take the tasting menu alongside the table or let the kitchen prepare something simpler — just mention ages when you book and we'll take care of the rest.",
  },
];

export const conciergeFallback =
  "I'm not certain about that one. The team can help directly — call " +
  site.phone +
  " or write to " +
  site.email +
  ", and they'll come back to you quickly.";

export const conciergeGreeting =
  "Good evening. I can help with the menu, reservations, private dining, gifts, or finding your way to us. What would you like to know?";

export const conciergeSuggestions = [
  "What's on the tasting menu?",
  "What are your opening hours?",
  "Is there a dress code?",
  "Tell me about private dining",
];
