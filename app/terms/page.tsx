import type { Metadata } from "next";
import { LegalDocPage } from "@/components/legal/legal-doc-page";
import { TERMS_DOC } from "@/lib/legal/terms-doc";

export const metadata: Metadata = {
  title: "Terms of Use — Brainpost",
  description: "Terms governing your use of Brainpost.",
};

export default function TermsPage() {
  return (
    <LegalDocPage
      doc={TERMS_DOC}
      related={{ href: "/privacy", label: "How we handle personal data — Privacy Policy" }}
    />
  );
}
