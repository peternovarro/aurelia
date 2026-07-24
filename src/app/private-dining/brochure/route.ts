import { privateDiningPage } from "@/content/pages";
import { site } from "@/content/site";

/** Plain-text private dining notes — the placeholder for a designed
 * brochure PDF, generated from the same content source. */
export function GET() {
  const lines = [
    site.name,
    "Private Dining — The Vault",
    "—".repeat(42),
    "",
    privateDiningPage.intro.body,
    "",
    "CAPACITY",
    ...privateDiningPage.capacity.map((c) => `  ${c.label}: ${c.value}`),
    "",
    "OCCASIONS",
    ...privateDiningPage.occasions.map((o) => `  · ${o}`),
    "",
    privateDiningPage.bespoke.heading.toUpperCase(),
    privateDiningPage.bespoke.body,
    "",
    `Enquiries: ${site.email} · ${site.phone}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="aurelia-private-dining.txt"',
    },
  });
}
