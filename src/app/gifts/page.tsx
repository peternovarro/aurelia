import type { Metadata } from "next";
import { giftsPage } from "@/content/pages";
import { HeadingLines, Reveal } from "@/components/ui/Reveal";
import { GiftPurchase } from "@/components/forms/GiftPurchase";

export const metadata: Metadata = {
  title: "Gift Experiences",
  description:
    "Gift an evening at AURELIA — tasting-menu experiences for two and monetary gift cards, valid for twelve months.",
};

export default function GiftsPage() {
  return (
    <>
      <header className="px-6 pb-16 pt-40 sm:px-10 md:pb-20 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-6">{giftsPage.intro.eyebrow}</p>
          <HeadingLines
            as="h1"
            lines={["Give someone", "an evening."]}
            className="display text-4xl text-ivory sm:text-6xl md:text-7xl"
          />
          <Reveal as="p" className="measure mt-8 text-base leading-relaxed text-stone sm:text-lg">
            {giftsPage.intro.body}
          </Reveal>
        </div>
      </header>

      <section className="px-6 pb-28 sm:px-10" aria-label="Choose a gift">
        <div className="mx-auto max-w-6xl">
          <GiftPurchase />
        </div>
      </section>
    </>
  );
}
