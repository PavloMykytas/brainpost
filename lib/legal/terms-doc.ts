import type { LegalDocContent } from "./types";

export const TERMS_DOC: LegalDocContent = {
  eyebrow: "Legal",
  title: "Terms of Use",
  updated: "May 2, 2026",
  intro:
    "These terms govern your use of Brainpost. They apply when you create an account, post a thought, or use any part of the service. If you don't agree to them, please don't use Brainpost.",
  synapseSeed: 11,
  contactEmail: "legal@brainpost.app",
  contactBlurb: "Questions? Email us — a real human responds.",
  sections: [
    {
      heading: "Your account",
      paragraphs: [
        "You need an account to use most of Brainpost. You're responsible for keeping your credentials safe and for everything that happens under your account.",
        "You must be at least 16 years old, or the minimum age for digital consent in your country.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: ["Use Brainpost in good faith. The following are not allowed:"],
      listItems: [
        "Using Brainpost to break the law or hurt other people",
        "Trying to access other users' data or our systems",
        "Reselling, scraping, or automating Brainpost without written permission",
        "Uploading malware or content that infringes someone else's rights",
      ],
    },
    {
      heading: "Your content",
      paragraphs: [
        "Anything you post into Brainpost — thoughts, tasks, attachments — stays yours. You give us a limited license to store and process it solely so we can run the service for you. We don't train models on your content. Ever.",
      ],
    },
    {
      heading: "Subscription and billing",
      paragraphs: [
        "Paid plans renew automatically until you cancel. You can cancel any time from Settings → Billing; your access continues until the end of the billing period.",
        "We may change pricing on future renewals; we'll give you at least 30 days' notice by email before any change applies to you.",
      ],
    },
    {
      heading: "Beta features",
      paragraphs: [
        "From time to time we ship features marked Beta. They may change, break, or go away without notice. Don't rely on a beta feature for anything critical.",
      ],
    },
    {
      heading: "Termination",
      paragraphs: [
        "You can delete your account any time from Settings. We may suspend or terminate accounts that violate these terms or expose us or other users to risk. We'll give you a chance to export your data before we delete anything we don't have to delete immediately.",
      ],
    },
    {
      heading: "No warranty, limitation of liability",
      paragraphs: [
        'Brainpost is provided "as is" without warranties of any kind. To the fullest extent allowed by law, our total liability for any claim related to the service is limited to what you paid us in the 12 months before the claim arose.',
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms occasionally. If a change is material we'll email you and post a notice in the app. Continued use after the effective date means you accept the update.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "These terms are governed by the laws of the State of Delaware, USA. For questions or notices, email legal@brainpost.app.",
      ],
    },
  ],
};
