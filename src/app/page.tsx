import type { Metadata } from "next";
import { home } from "@/content/pages";
import { tastingMenu } from "@/content/menus";
import { site } from "@/content/site";
import { HeroVisual } from "@/components/three/HeroVisual";
import { ButtonLink } from "@/components/ui/Button";
import { HeadingLines, Reveal } from "@/components/ui/Reveal";
import { Section, MediaFrame } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      {/* Signature hero — a pinned opening sequence. The wrapper is taller
          than the viewport; the content stays sticky while the still life
          separates and the light falls. */}
      <section id="hero" className="relative h-[180vh]" aria-label="Welcome">
        <div className="sticky top-0 flex h-screen flex-col justify-end overflow-hidden">
          <HeroVisual triggerSelector="#hero" />
          {/* Legibility scrim behind the hero typography */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-full bg-gradient-to-r from-obsidian/85 via-obsidian/35 to-transparent md:w-3/4"
            aria-hidden
          />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 sm:px-10 sm:pb-28">
            <p className="eyebrow mb-6">{home.hero.eyebrow}</p>
            <h1 className="display text-5xl text-ivory [text-shadow:0_2px_30px_rgba(10,10,9,0.55)] sm:text-7xl md:text-8xl">
              {home.hero.heading}
            </h1>
            <p className="measure mt-6 text-base text-stone sm:text-lg">
              {home.hero.supporting}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="/reservations">Reserve a Table</ButtonLink>
              <ButtonLink href="/menu" variant="ghost">
                Explore the Menu <span aria-hidden>→</span>
              </ButtonLink>
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 bg-gradient-to-t from-obsidian to-transparent"
            aria-hidden
          />
        </div>
      </section>

      {/* Positioning */}
      <Section
        eyebrow={home.positioning.eyebrow}
        headingLines={["Nothing on the table", "by accident."]}
        body={home.positioning.body}
      />

      {/* Tasting menu introduction */}
      <Section
        tone="charcoal"
        eyebrow={home.tasting.eyebrow}
        headingLines={["Eight courses,", "one sitting."]}
        body={home.tasting.body}
      >
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <ol className="space-y-0" data-reveal-group="">
            {tastingMenu.courses.slice(0, 5).map((course, i) => (
              <Reveal as="li" key={course.name} className="flex gap-6 border-b border-ivory/10 py-5">
                <span className="display w-8 shrink-0 pt-0.5 text-sm text-brass" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-xl text-ivory">{course.name}</h3>
                  <p className="mt-1 text-sm text-stone">{course.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div>
            <Reveal className="border border-brass/25 p-8">
              <p className="eyebrow">{tastingMenu.title}</p>
              <p className="display mt-4 text-4xl text-ivory">{tastingMenu.price}</p>
              <p className="mt-2 text-sm text-stone">{tastingMenu.pairing}</p>
              <ButtonLink href="/menu" variant="outline" className="mt-8 w-full">
                Explore the Menu
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Chef and philosophy */}
      <Section eyebrow={home.chef.eyebrow} headingLines={["Technique in service", "of the ingredient."]}>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:items-center">
          <MediaFrame
            tint="wine"
            caption="Placeholder — hands at the pass. Replace with commissioned photography."
          />
          <div>
            <Reveal as="p" className="measure text-base leading-relaxed text-stone sm:text-lg">
              {home.chef.body}
            </Reveal>
            <Reveal as="blockquote" className="mt-10 border-l-2 border-brass/60 pl-6">
              <p className="display text-2xl text-ivory">“{home.chef.quote}”</p>
            </Reveal>
            <Reveal className="mt-10">
              <ButtonLink href="/restaurant" variant="ghost">
                The Restaurant <span aria-hidden>→</span>
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Signature dishes */}
      <Section
        tone="charcoal"
        eyebrow={home.dishes.eyebrow}
        headingLines={["Dishes guests", "won't let leave."]}
      >
        <div className="mt-14 grid gap-px bg-ivory/10 md:grid-cols-3" data-reveal-group="">
          {home.dishes.items.map((dish) => (
            <Reveal key={dish.name} className="bg-charcoal">
              <MediaFrame
                ratio="aspect-[3/4]"
                tint={dish.tint as "ivory" | "brass" | "wine"}
              />
              <div className="p-6">
                <h3 className="display text-xl text-ivory">{dish.name}</h3>
                <p className="mt-1 text-sm text-stone">{dish.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Dining room atmosphere */}
      <Section
        eyebrow={home.room.eyebrow}
        headingLines={["Warm darkness,", "candlelight on ceramic."]}
        body={home.room.body}
      >
        <div className="mt-14 grid gap-6 md:grid-cols-[2fr_1fr]">
          <MediaFrame
            ratio="aspect-[16/9]"
            tint="brass"
            caption="Placeholder — the dining room at last light."
          />
          <MediaFrame
            ratio="aspect-square md:aspect-auto md:h-full"
            tint="stone"
            caption="Placeholder — linen and glass."
          />
        </div>
      </Section>

      {/* Private dining + gifts */}
      <section className="grid md:grid-cols-2">
        <div className="bg-wine/40 px-6 py-20 sm:px-10 md:py-28">
          <div className="mx-auto max-w-xl md:ml-auto md:mr-12">
            <Reveal as="p" className="eyebrow mb-5">
              {home.privateDining.eyebrow}
            </Reveal>
            <HeadingLines
              lines={["One table,", "behind the glass."]}
              className="display text-3xl text-ivory sm:text-4xl"
            />
            <Reveal as="p" className="measure mt-5 text-sm leading-relaxed text-stone">
              {home.privateDining.body}
            </Reveal>
            <Reveal className="mt-8">
              <ButtonLink href="/private-dining" variant="outline">
                Private Dining
              </ButtonLink>
            </Reveal>
          </div>
        </div>
        <div className="bg-charcoal px-6 py-20 sm:px-10 md:py-28">
          <div className="mx-auto max-w-xl md:ml-12">
            <Reveal as="p" className="eyebrow mb-5">
              {home.gift.eyebrow}
            </Reveal>
            <HeadingLines
              lines={["Give someone", "an evening."]}
              className="display text-3xl text-ivory sm:text-4xl"
            />
            <Reveal as="p" className="measure mt-5 text-sm leading-relaxed text-stone">
              {home.gift.body}
            </Reveal>
            <Reveal className="mt-8">
              <ButtonLink href="/gifts" variant="outline">
                Gift an Evening
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Location & hours */}
      <Section eyebrow="Find us" headingLines={["Founders Row, five minutes", "from Farringdon."]}>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group="">
          <Reveal>
            <h3 className="eyebrow">Address</h3>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              {site.address.line1}
              <br />
              {site.address.line2}, {site.address.city}
              <br />
              {site.address.postcode}
            </p>
          </Reveal>
          <Reveal>
            <h3 className="eyebrow">Hours</h3>
            <dl className="mt-4 space-y-2 text-sm text-stone">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6">
                  <dt>{h.days}</dt>
                  <dd className="text-ivory/80">
                    {h.close ? `${h.open} – ${h.close}` : h.open}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal>
            <h3 className="eyebrow">Contact</h3>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              {site.phone}
              <br />
              {site.email}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Final reservation section */}
      <section className="border-t border-brass/20 bg-obsidian px-6 py-28 text-center sm:px-10 md:py-40">
        <div className="mx-auto max-w-3xl">
          <HeadingLines
            as="h2"
            lines={["The table is set.", "The rest is yours."]}
            className="display text-4xl text-ivory sm:text-6xl"
          />
          <Reveal className="mt-12">
            <ButtonLink href="/reservations">Reserve a Table</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
