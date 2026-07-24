import {
  tastingMenu,
  vegetarianTasting,
  alaCarte,
  winePairing,
  allergenNotice,
} from "@/content/menus";
import { site } from "@/content/site";

/** Plain-text menu download, generated from the same data as the page.
 * Swap for a designed PDF pipeline when final menus are set. */
export function GET() {
  const lines: string[] = [];
  const rule = "—".repeat(42);

  lines.push(site.name, site.tagline, rule, "");
  for (const menu of [tastingMenu, vegetarianTasting]) {
    lines.push(menu.title.toUpperCase(), menu.price, menu.pairing, "");
    for (const c of menu.courses) lines.push(`  ${c.name}`, `    ${c.description}`);
    lines.push("", rule, "");
  }
  lines.push("À LA CARTE", "");
  for (const section of alaCarte) {
    lines.push(section.title, "");
    for (const c of section.courses)
      lines.push(`  ${c.name}  ${c.price ?? ""}`, `    ${c.description}`);
    lines.push("");
  }
  lines.push(rule, "", winePairing.title.toUpperCase(), "");
  for (const f of winePairing.flights)
    lines.push(`  ${f.name}  ${f.price}`, `    ${f.description}`);
  lines.push("", rule, "", allergenNotice, "");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="aurelia-menus.txt"',
    },
  });
}
