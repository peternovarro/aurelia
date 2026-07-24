import type { Metadata } from "next";
import { restaurantPage } from "@/content/pages";
import { HeadingLines, Reveal } from "@/components/ui/Reveal";
import { Section, MediaFrame } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "The Restaurant",
  description:
    "The philosophy, sourcing and dining room behind AURELIA — seasonal British ingredients, European technique, a room of thirty-four.",
};

export default function RestaurantPage() {
  return (
    <>
      <header className="px-6 pb-16 pt-40 sm:px-10 md:pb-24 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-6">{restaurantPage.intro.eyebrow}</p>
          <HeadingLines
            as="h1"
            lines={["A dining room shaped", "around the moment."]}
            className="display text-4xl text-ivory sm:text-6xl md:text-7xl"
          />
          <Reveal as="p" className="measure mt-8 text-base leading-relaxed text-stone sm:text-lg">
            {restaurantPage.intro.body}
          </Reveal>
        </div>
      </header>

      <div className="px-6 sm:px-10">
        <MediaFrame
          ratio="aspect-[21/9]"
          tint="brass"
          className="mx-auto max-w-6xl"
          caption="Placeholder — the room before first service. Replace with commissioned photography."
        />
      </div>

      <Section
        eyebrow="Philosophy"
        headingLines={["Restraint", "is the discipline."]}
        body={restaurantPage.philosophy.body}
      />

      <Section tone="charcoal" eyebrow="Sourcing" headingLines={["The larder", "comes first."]}>
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <Reveal as="p" className="measure text-base leading-relaxed text-stone sm:text-lg">
            {restaurantPage.sourcing.body}
          </Reveal>
          <ul className="space-y-0" data-reveal-group="">
            {restaurantPage.sourcing.suppliers.map((s) => (
              <Reveal as="li" key={s.name} className="border-b border-ivory/10 py-5">
                <h3 className="display text-lg text-ivory">{s.name}</h3>
                <p className="mt-1 text-sm text-stone">{s.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-xs text-stone/60">{restaurantPage.sourcing.note}</p>
      </Section>

      <Section eyebrow="The chef" headingLines={["Continental discipline,", "local instinct."]}>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <Reveal as="p" className="measure text-base leading-relaxed text-stone sm:text-lg">
              {restaurantPage.chef.body}
            </Reveal>
          </div>
          <MediaFrame
            tint="wine"
            className="order-1 md:order-2"
            caption="Placeholder — chef portrait, low light."
          />
        </div>
      </Section>

      <Section
        tone="charcoal"
        eyebrow="The room"
        headingLines={["Dark timber, ceramics,", "linen washed soft."]}
        body={restaurantPage.room.body}
      >
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <MediaFrame tint="stone" caption="Placeholder — table setting detail." />
          <MediaFrame tint="ivory" caption="Placeholder — candlelight on ceramic." />
        </div>
      </Section>

      <section className="border-t border-brass/20 px-6 py-24 text-center sm:px-10">
        <ButtonLink href="/reservations">Reserve a Table</ButtonLink>
      </section>
    </>
  );
}
