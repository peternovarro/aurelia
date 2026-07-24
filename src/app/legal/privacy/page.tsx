import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How AURELIA collects and uses personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      sections={[
        {
          heading: "What we collect",
          body: "When you request a reservation or send an enquiry we collect the details you give us: your name, contact details, party size, dietary requirements and any special requests. We collect nothing silently — this site sets no analytics or advertising cookies by default.",
        },
        {
          heading: "How we use it",
          body: "Your details are used only to manage your reservation or enquiry: to confirm your table, prepare the kitchen for dietary requirements and contact you if plans change. We do not sell or share personal information with third parties for marketing.",
        },
        {
          heading: "How long we keep it",
          body: "Reservation records are kept for as long as needed to run the restaurant and meet legal obligations, then deleted. Dietary information is held only against the booking it relates to.",
        },
        {
          heading: "Your rights",
          body: `You may ask what we hold about you, ask us to correct it, or ask us to delete it. Write to ${site.email} and we will respond within one month, as UK GDPR requires.`,
        },
        {
          heading: "Contact",
          body: `Questions about this notice can be sent to ${site.email} or posted to ${site.address.line1}, ${site.address.city} ${site.address.postcode}.`,
        },
      ]}
    />
  );
}
