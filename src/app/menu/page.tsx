import type { Metadata } from "next";
import {
  tastingMenu,
  vegetarianTasting,
  alaCarte,
  winePairing,
  allergenNotice,
} from "@/content/menus";
import { HeadingLines, Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The seasonal tasting menu, Garden vegetarian tasting, à la carte and wine pairings at AURELIA.",
};

function TastingColumn({
  menu,
}: {
  menu: typeof tastingMenu | typeof vegetarianTasting;
}) {
  return (
    <article className="border border-ivory/12 bg-charcoal/60 p-8 sm:p-12">
      <header className="border-b border-brass/25 pb-8 text-center">
        <h2 className="display text-3xl text-ivory">{menu.title}</h2>
        <p className="mt-3 text-sm text-stone">{menu.intro}</p>
        <p className="eyebrow mt-5">{menu.price}</p>
        <p className="mt-1 text-xs text-stone/70">{menu.pairing}</p>
      </header>
      <ol className="mt-8 space-y-7 text-center" data-reveal-group="">
        {menu.courses.map((course) => (
          <Reveal as="li" key={course.name}>
            <h3 className="display text-lg text-ivory">{course.name}</h3>
            <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-stone">
              {course.description}
            </p>
          </Reveal>
        ))}
      </ol>
    </article>
  );
}

export default function MenuPage() {
  return (
    <>
      <header className="px-6 pb-16 pt-40 sm:px-10 md:pb-24 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-6">The menus</p>
          <HeadingLines
            as="h1"
            lines={["Written each morning,", "from what the season sends."]}
            className="display text-4xl text-ivory sm:text-6xl"
          />
          <Reveal as="p" className="measure mt-8 text-base leading-relaxed text-stone sm:text-lg">
            Menus change often — sometimes between lunch and the evening. What follows is
            the current shape of things. A printed copy is yours to take home.
          </Reveal>
          <Reveal className="mt-8">
            <a
              href="/menu/download"
              className="inline-flex items-center gap-2 text-[0.8125rem] tracking-[0.14em] uppercase text-stone hover:text-brass"
            >
              Download the menus <span aria-hidden>↓</span>
            </a>
          </Reveal>
        </div>
      </header>

      <div className="px-6 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <TastingColumn menu={tastingMenu} />
          <TastingColumn menu={vegetarianTasting} />
        </div>
      </div>

      {/* À la carte */}
      <section className="bg-charcoal px-6 py-24 sm:px-10 md:py-32" aria-labelledby="alacarte">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow mb-5 text-center">À la carte</p>
          <HeadingLines
            as="h2"
            id="alacarte"
            lines={["A shorter conversation", "with the kitchen."]}
            className="display text-center text-3xl text-ivory sm:text-5xl"
          />
          {alaCarte.map((section) => (
            <div key={section.title} className="mt-16">
              <h3 className="eyebrow text-center">{section.title}</h3>
              <ul className="mt-8 space-y-7" data-reveal-group="">
                {section.courses.map((course) => (
                  <Reveal as="li" key={course.name}>
                    <div className="flex items-baseline gap-4">
                      <span className="display shrink-0 text-lg text-ivory">{course.name}</span>
                      <span
                        className="grow border-b border-dotted border-stone/30"
                        aria-hidden
                      />
                      <span className="shrink-0 text-sm text-brass">{course.price}</span>
                    </div>
                    <p className="mt-1 text-xs text-stone/80">{course.description}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Wine */}
      <section className="px-6 py-24 sm:px-10 md:py-32" aria-labelledby="wine">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5">{winePairing.title}</p>
          <HeadingLines
            as="h2"
            id="wine"
            lines={["Small growers,", "honest farming."]}
            className="display text-3xl text-ivory sm:text-5xl"
          />
          <Reveal as="p" className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-stone">
            {winePairing.intro}
          </Reveal>
          <div className="mt-12 grid gap-px bg-ivory/10 sm:grid-cols-3" data-reveal-group="">
            {winePairing.flights.map((flight) => (
              <Reveal key={flight.name} className="bg-obsidian p-8">
                <p className="display text-xl text-ivory">{flight.name}</p>
                <p className="mt-2 text-xs leading-relaxed text-stone">{flight.description}</p>
                <p className="eyebrow mt-4">{flight.price}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Allergen notice + CTA */}
      <section className="border-t border-brass/20 px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="measure mx-auto text-xs leading-relaxed text-stone/80">{allergenNotice}</p>
          <div className="mt-10">
            <ButtonLink href="/reservations">Reserve a Table</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
