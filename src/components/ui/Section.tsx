import { HeadingLines, Reveal } from "./Reveal";

/** Standard editorial section shell: eyebrow, display heading, body. */
export function Section({
  eyebrow,
  headingLines,
  headingId,
  body,
  children,
  className = "",
  tone = "obsidian",
}: {
  eyebrow?: string;
  headingLines?: readonly string[];
  headingId?: string;
  body?: string;
  children?: React.ReactNode;
  className?: string;
  tone?: "obsidian" | "charcoal" | "wine";
}) {
  const tones = {
    obsidian: "bg-obsidian",
    charcoal: "bg-charcoal",
    wine: "bg-wine/40",
  } as const;
  return (
    <section className={`${tones[tone]} px-6 py-24 sm:px-10 md:py-36 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {eyebrow && (
          <Reveal as="p" className="eyebrow mb-6">
            {eyebrow}
          </Reveal>
        )}
        {headingLines && (
          <HeadingLines
            as="h2"
            id={headingId}
            lines={headingLines}
            className="display max-w-3xl text-4xl text-ivory sm:text-5xl md:text-6xl"
          />
        )}
        {body && (
          <Reveal as="p" className="measure mt-8 text-base leading-relaxed text-stone sm:text-lg">
            {body}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/** Media placeholder frame. Swap the gradient for real photography by
 * dropping an <Image> in — the frame, ratio and caption stay. */
export function MediaFrame({
  ratio = "aspect-[4/5]",
  tint = "brass",
  caption,
  className = "",
}: {
  ratio?: string;
  tint?: "brass" | "wine" | "ivory" | "stone";
  caption?: string;
  className?: string;
}) {
  const tints = {
    brass: "from-brass/25 via-charcoal to-obsidian",
    wine: "from-wine/60 via-charcoal to-obsidian",
    ivory: "from-ivory/15 via-charcoal to-obsidian",
    stone: "from-stone/20 via-charcoal to-obsidian",
  } as const;
  return (
    <figure className={className}>
      <div
        role="img"
        aria-label={caption ?? "Placeholder for restaurant photography"}
        className={`${ratio} w-full bg-gradient-to-br ${tints[tint]} relative overflow-hidden`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(241,235,221,0.08),transparent_60%)]" />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-[0.08em] text-stone/70">{caption}</figcaption>
      )}
    </figure>
  );
}
