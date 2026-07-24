import type { Metadata } from "next";
import { site } from "@/content/site";
import { HeadingLines, Reveal } from "@/components/ui/Reveal";
import { ReservationForm } from "@/components/forms/ReservationForm";

export const metadata: Metadata = {
  title: "Reservations",
  description: `Reserve a table at ${site.name}. Dinner Tuesday to Saturday in ${site.address.city}.`,
};

export default function ReservationsPage() {
  return (
    <>
      <header className="px-6 pb-14 pt-40 sm:px-10 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-6">Reservations</p>
          <HeadingLines
            as="h1"
            lines={["Choose your", "evening."]}
            className="display text-4xl text-ivory sm:text-6xl md:text-7xl"
          />
          <Reveal as="p" className="measure mt-8 text-base leading-relaxed text-stone sm:text-lg">
            Tables are released eight weeks ahead. For parties larger than eight, or for
            the Vault, write to us directly — we hold the room differently for those.
          </Reveal>
        </div>
      </header>

      <section className="px-6 pb-28 sm:px-10" aria-label="Reservation request">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-2xl">
            <ReservationForm />
          </div>
          <aside className="space-y-10 lg:border-l lg:border-ivory/10 lg:pl-12">
            <div>
              <h2 className="eyebrow">Hours</h2>
              <dl className="mt-4 space-y-2 text-sm text-stone">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6">
                    <dt>{h.days}</dt>
                    <dd className="text-ivory/80">{h.close ? `${h.open} – ${h.close}` : h.open}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="eyebrow">By telephone</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                For same-day tables, call{" "}
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="text-ivory/90 hover:text-brass">
                  {site.phone}
                </a>
                . We answer between 10:00 and 18:00.
              </p>
            </div>
            <div>
              <h2 className="eyebrow">Cancellations</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">{site.cancellationPolicy}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
