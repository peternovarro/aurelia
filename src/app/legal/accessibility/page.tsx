import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility statement for the AURELIA website and dining room.",
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility statement"
      sections={[
        {
          heading: "This website",
          body: "We aim to conform to WCAG 2.2 level AA. The site works with keyboard navigation and screen readers, maintains visible focus states, respects reduced-motion preferences, and keeps all content available without JavaScript or WebGL. The 3D scene on the homepage is decorative and hidden from assistive technology.",
        },
        {
          heading: "Known limitations",
          body: "Placeholder imagery is described generically until final photography with meaningful descriptions is in place. Downloadable menus are currently plain text; designed PDFs will include tagged structure.",
        },
        {
          heading: "The dining room",
          body: site.accessibility,
        },
        {
          heading: "Tell us",
          body: `If any part of this site is difficult to use, write to ${site.email}. We treat access issues as defects and fix them with the same priority.`,
        },
      ]}
    />
  );
}
