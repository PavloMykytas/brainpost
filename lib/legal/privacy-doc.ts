import type { LegalDocContent } from "./types";

export const PRIVACY_DOC: LegalDocContent = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  updated: "May 2, 2026",
  intro:
    "We try to collect as little about you as possible while still running a useful product. This policy explains what we collect, why, and your rights over it.",
  synapseSeed: 13,
  contactEmail: "privacy@brainpost.app",
  contactBlurb: "Questions? Email us — a real human responds.",
  sections: [
    {
      heading: "What we collect",
      paragraphs: ["We collect the minimum needed to provide the service:"],
      listItems: [
        "Account data: name, email, password (hashed), profile photo",
        "Content: the thoughts you post and the tasks Brainpost generates from them",
        "Billing: handled by Stripe — we store the last 4 digits of your card and a token, never the full number",
        "Usage telemetry: page views, feature interactions, error reports — never the content of your posts",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: ["We use your data to:"],
      listItems: [
        "Run the service — sync tasks, send notifications you've asked for",
        "Improve the product — aggregated, anonymized usage only",
        "Respond when you contact support",
        "Comply with our legal obligations",
      ],
    },
    {
      heading: "What we don't do",
      paragraphs: [
        "We don't sell your data. We don't train AI models on your content. We don't share your posts or tasks with anyone outside the strictly necessary subprocessors below.",
      ],
    },
    {
      heading: "Subprocessors",
      paragraphs: ["A small set of vendors process data on our behalf, under contract:"],
      listItems: [
        "AWS (us-east-1) — hosting and storage",
        "Stripe — payments",
        "Postmark — transactional email",
        "OpenAI — structuring your posts into tasks (zero-retention API; content is not stored or used for training)",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: ["You can:"],
      listItems: [
        "Access and export everything we have on you",
        "Correct or delete your data at any time from Settings",
        "Object to processing or restrict it (contact us)",
        "Lodge a complaint with your local data protection authority",
      ],
    },
    {
      heading: "Retention",
      paragraphs: [
        "We keep your data while your account is active. When you delete your account, we delete your content within 30 days and our backups within 90 days. We may keep anonymized billing records for as long as tax law requires.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "We use a single first-party cookie to keep you signed in, and one analytics cookie if you opt in. No third-party advertising cookies. No cross-site trackers.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "Brainpost isn't designed for children under 16. We don't knowingly collect data from them. If you believe we have, email privacy@brainpost.app and we'll delete it.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "If we change this policy in any meaningful way, we'll email you 30 days before it takes effect.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Email privacy@brainpost.app or write to: Brainpost, Inc., 548 Market St #44321, San Francisco, CA 94104.",
      ],
    },
  ],
};
