import type { Metadata } from "next";
import { site } from "@/content/site";
import { HeadingLines, Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description: `Find ${site.name}: address, opening hours, directions, parking and accessibility in ${site.address.city}.`,
};

export default function ContactPage() {
  return (
    <>
      <header className="px-6 pb-16 pt-40 sm:px-10 md:pb-20 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-6">Contact & visit</p>
          <HeadingLines
            as="h1"
            lines={["Finding", "Founders Row."]}
            className="display text-4xl text-ivory sm:text-6xl md:text-7xl"
          />
        </div>
      </header>

      <section className="px-6 pb-28 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          <div className="space-y-12">
            <Reveal>
              <h2 className="eyebrow">Address</h2>
              <address className="mt-4 text-lg not-italic leading-relaxed text-ivory">
                {site.address.line1}
                <br />
                {site.address.line2}, {site.address.city}
                <br />
                {site.address.postcode}
              </address>
            </Reveal>

            <Reveal>
              <h2 className="eyebrow">Contact</h2>
              <p className="mt-4 space-y-1 text-sm leading-relaxed text-stone">
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="block hover:text-brass">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="block hover:text-brass">
                  {site.email}
                </a>
              </p>
            </Reveal>

            <Reveal>
              <h2 className="eyebrow">Hours</h2>
              <dl className="mt-4 max-w-xs space-y-2 text-sm text-stone">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6">
                    <dt>{h.days}</dt>
                    <dd className="text-ivory/80">{h.close ? `${h.open} – ${h.close}` : h.open}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal>
              <h2 className="eyebrow">Getting here</h2>
              <ul className="mt-4 space-y-4">
                {site.transport.map((t) => (
                  <li key={t.mode} className="text-sm leading-relaxed text-stone">
                    <span className="text-ivory/90">{t.mode}.</span> {t.detail}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="eyebrow">Accessibility</h2>
              <p className="measure mt-4 text-sm leading-relaxed text-stone">{site.accessibility}</p>
            </Reveal>

            <Reveal>
              <ButtonLink href="/reservations">Reserve a Table</ButtonLink>
            </Reveal>
          </div>

          {/* Lightweight map fallback — swap for an embedded map provider
              once a real address is set. Kept as a styled figure so no
              third-party script loads by default. */}
          <Reveal>
            <figure className="lg:sticky lg:top-28">
              <div
                role="img"
                aria-label="Stylised map placeholder showing the restaurant's position near Farringdon"
                className="relative aspect-[4/5] overflow-hidden border border-ivory/10 bg-charcoal"
              >
                <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(165,158,144,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(165,158,144,0.12)_1px,transparent_1px)] [background-size:44px_44px]" />
                <div className="absolute left-[18%] top-0 h-full w-8 -skew-x-12 bg-stone/10" />
                <div className="absolute left-0 top-[62%] h-6 w-full skew-y-2 bg-stone/10" />
                <div className="absolute left-[55%] top-[38%] -translate-x-1/2 -translate-y-1/2">
                  <span className="block h-3 w-3 rounded-full bg-brass shadow-[0_0_0_8px_rgba(168,134,81,0.2)]" />
                </div>
                <p className="absolute left-[58%] top-[40%] text-xs tracking-[0.14em] uppercase text-ivory">
                  Aurelia
                </p>
                <p className="absolute bottom-4 left-4 text-[0.625rem] tracking-[0.14em] uppercase text-stone/60">
                  Illustrative — not to scale
                </p>
              </div>
              <figcaption className="mt-3 text-xs text-stone/70">
                <a
                  className="underline hover:text-brass"
                  href={`https://www.openstreetmap.org/?mlat=${site.geo.latitude}&mlon=${site.geo.longitude}#map=17/${site.geo.latitude}/${site.geo.longitude}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Open in OpenStreetMap
                </a>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}
