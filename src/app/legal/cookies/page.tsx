import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Cookies",
  description: "How this website uses cookies.",
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie policy"
      sections={[
        {
          heading: "The short version",
          body: "This website sets no analytics, advertising or tracking cookies. There is nothing to consent to, which is why you have not seen a banner.",
        },
        {
          heading: "Strictly necessary storage",
          body: "The site may use essential browser storage strictly required to deliver pages you request (for example, framework-level state). This category does not require consent under UK PECR.",
        },
        {
          heading: "If this changes",
          body: "If analytics or embedded services (such as an interactive map or payment provider) are enabled in future, a consent mechanism will be added before any non-essential cookie is set, and this page will list each cookie, its purpose and its lifetime.",
        },
      ]}
    />
  );
}
