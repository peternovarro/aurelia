import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for reservations, gift cards and use of this website.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      sections={[
        {
          heading: "Reservations",
          body: site.cancellationPolicy + " Requests made through this site are confirmed by email; a reservation exists once that confirmation is sent.",
        },
        {
          heading: "Gift cards and experiences",
          body: "Gift cards and experiences are valid for twelve months from purchase and may be extended once by arrangement. They are redeemable against food, wine and private dining, are not exchangeable for cash, and lost cards can be reissued against the original order reference.",
        },
        {
          heading: "Pricing",
          body: "Menu prices include VAT. A discretionary 12.5% service charge is added to dining bills and passed to the team in full.",
        },
        {
          heading: "Website",
          body: "Content on this site — text, imagery and design — belongs to the restaurant and may not be reused commercially without permission. The site is provided as-is; menus and hours may change without notice.",
        },
      ]}
    />
  );
}
