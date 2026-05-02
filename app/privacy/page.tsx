import type { Metadata } from "next";
import { LegalDocPage } from "@/components/legal/legal-doc-page";
import { PRIVACY_DOC } from "@/lib/legal/privacy-doc";

export const metadata: Metadata = {
  title: "Privacy Policy — Brainpost",
  description: "What Brainpost collects, how we use it, and your rights.",
};

export default function PrivacyPage() {
  return (
    <LegalDocPage
      doc={PRIVACY_DOC}
      related={{ href: "/terms", label: "Terms of Use" }}
    />
  );
}
