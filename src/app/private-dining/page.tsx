import type { Metadata } from "next";
import { privateDiningPage } from "@/content/pages";
import { HeadingLines, Reveal } from "@/components/ui/Reveal";
import { Section, MediaFrame } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Private Dining",
  description:
    "The Vault at AURELIA — a private room for up to fourteen guests behind a wall of resting wine, with menus written for the occasion.",
};

export default function PrivateDiningPage() {
  return (
    <>
      <header className="px-6 pb-16 pt-40 sm:px-10 md:pb-24 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-6">{privateDiningPage.intro.eyebrow}</p>
          <HeadingLines
            as="h1"
            lines={["The Vault."]}
            className="display text-5xl text-ivory sm:text-7xl"
          />
          <Reveal as="p" className="measure mt-8 text-base leading-relaxed text-stone sm:text-lg">
            {privateDiningPage.intro.body}
          </Reveal>
        </div>
      </header>

      <div className="px-6 sm:px-10">
        <MediaFrame
          ratio="aspect-[21/9]"
          tint="wine"
          className="mx-auto max-w-6xl"
          caption="Placeholder — the Vault, one oak table for fourteen."
        />
      </div>

      <Section eyebrow="Capacity">
        <div className="grid gap-px bg-ivory/10 sm:grid-cols-3" data-reveal-group="">
          {privateDiningPage.capacity.map((c) => (
            <Reveal key={c.label} className="bg-obsidian p-8">
              <p className="eyebrow">{c.label}</p>
              <p className="display mt-3 text-2xl text-ivory">{c.value}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl text-ivory">Occasions the room was made for</h2>
            <ul className="mt-8 space-y-4" data-reveal-group="">
              {privateDiningPage.occasions.map((o) => (
                <Reveal as="li" key={o} className="flex items-baseline gap-4 text-stone">
                  <span className="h-1 w-1 shrink-0 translate-y-[-3px] rounded-full bg-brass" aria-hidden />
                  {o}
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl text-ivory">{privateDiningPage.bespoke.heading}</h2>
            <Reveal as="p" className="measure mt-6 text-sm leading-relaxed text-stone">
              {privateDiningPage.bespoke.body}
            </Reveal>
            <Reveal className="mt-8">
              <a
                href="/private-dining/brochure"
                className="inline-flex items-center gap-2 text-[0.8125rem] tracking-[0.14em] uppercase text-stone hover:text-brass"
              >
                Download the private dining notes <span aria-hidden>↓</span>
              </a>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="charcoal" eyebrow="Enquire" headingLines={["Begin with", "a conversation."]}>
        <div className="mt-12 max-w-2xl">
          <EnquiryForm />
        </div>
      </Section>
    </>
  );
}
