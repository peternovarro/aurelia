import Link from "next/link";
import { site } from "@/content/site";

const columns = [
  {
    title: "Visit",
    links: [
      { href: "/reservations", label: "Reservations" },
      { href: "/menu", label: "Menu" },
      { href: "/contact", label: "Contact & Directions" },
    ],
  },
  {
    title: "Occasions",
    links: [
      { href: "/private-dining", label: "Private Dining" },
      { href: "/gifts", label: "Gift Experiences" },
      { href: "/restaurant", label: "The Restaurant" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/privacy", label: "Privacy" },
      { href: "/legal/cookies", label: "Cookies" },
      { href: "/legal/terms", label: "Terms" },
      { href: "/legal/accessibility", label: "Accessibility" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-obsidian px-6 pb-28 pt-16 sm:px-10 lg:pb-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="display text-2xl tracking-[0.28em] text-ivory">AURELIA</p>
          <p className="measure mt-4 text-sm leading-relaxed text-stone">{site.tagline}</p>
          <address className="mt-6 text-sm not-italic leading-relaxed text-stone">
            {site.address.line1}, {site.address.city} {site.address.postcode}
            <br />
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hover:text-brass">
              {site.phone}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="hover:text-brass">
              {site.email}
            </a>
          </address>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="eyebrow">{col.title}</h2>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone transition-colors hover:text-brass"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-2 border-t border-ivory/10 pt-6 text-xs text-stone/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} AURELIA. A fictional restaurant, presented as a demonstration.</p>
        <p>Dinner Tue–Sat · {site.address.city}</p>
      </div>
    </footer>
  );
}
