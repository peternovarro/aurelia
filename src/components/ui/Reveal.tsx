import { createElement } from "react";

/** Block that fades and rises into view. Server-safe: emits data attributes only. */
export function Reveal({
  as = "div",
  className,
  children,
}: {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
}) {
  return createElement(as, { "data-reveal": "", className }, children);
}

/** Display heading revealed line by line through a mask. */
export function HeadingLines({
  as: Tag = "h2",
  lines,
  className,
  id,
}: {
  as?: "h1" | "h2" | "h3";
  lines: readonly string[];
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={className}>
      {lines.map((line) => (
        <span key={line} data-reveal-line="">
          <span className="line-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
