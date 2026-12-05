import Nav from "@/components/nav";
import Footer from "@/components/footer";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Flow: Subscription Deck | Oval Studio",
  description:
    "Privacy Policy for Flow: Subscription Deck by Oval Studio. 100% offline-first on-device storage with zero accounts, zero bank logins, and zero tracking.",
  openGraph: {
    title: "Privacy Policy — Flow: Subscription Deck",
    description:
      "Flow: Subscription Deck stores your subscription data locally on your device. No accounts, no bank logins, no ads, no tracking.",
    url: "https://ovalele.in/flow-privacy",
    siteName: "Oval Studio",
    type: "website",
  },
};

const sections = [
  {
    title: "1. Data We Collect",
    body: "None. Flow: Subscription Deck has no user accounts, no sign-in, no bank connections, no third-party advertising SDKs, and no behavioral analytics or tracking.",
  },
  {
    title: "2. Data You Enter",
    body: "Everything you add inside the app — subscription names, plans, prices, billing cycles, renewal dates, categories, payment method labels, notes, and preferences (theme, currency, monthly cap) — is stored strictly on your device in private local app storage. Your subscription data never leaves your device unless you explicitly export a CSV file yourself.",
  },
  {
    title: "3. In-App Purchases (Flow+ Lifetime)",
    body: "Optional one-time Flow+ Lifetime upgrades are processed securely by Google Play or Apple App Store and validated using RevenueCat solely to verify purchase receipts and restore your lifetime access across devices signed into your store account. Oval Studio never receives or stores your credit card, UPI, or banking details.",
  },
  {
    title: "4. Renewal Reminders (Local Notifications)",
    body: "If you grant notification permission, Flow schedules local renewal reminders directly on your phone's operating system (by default 3 days before each renewal at 9:00 AM). No external push-notification server is used, and no subscription details are transmitted over the network.",
  },
  {
    title: "5. Device Permissions",
    body: "The only optional permission Flow may request is Notifications (to deliver renewal alerts). Flow does not request access to your location, camera, contacts, SMS inbox, photos, or microphone.",
  },
  {
    title: "6. Data Retention & Deletion",
    body: "You have complete ownership of your data at all times. You can export all your subscriptions to a standard CSV file via Settings → Data → Export as CSV, delete everything immediately via Settings → Data → Clear all subscriptions, or uninstall the app to permanently remove all local data from your device.",
  },
  {
    title: "7. Children's Privacy",
    body: "Flow: Subscription Deck does not knowingly collect personal information from anyone, including children under 13 years of age.",
  },
  {
    title: "8. Not Financial Advice",
    body: "Flow is a personal organization and tracking utility. Monthly and yearly totals are estimates calculated solely from the numbers you enter. Flow does not link to financial institutions or cancel subscriptions automatically.",
  },
  {
    title: "9. Changes to This Policy",
    body: "If this Privacy Policy is updated in the future, the revised version will be posted at this URL with an updated effective date.",
  },
];

export default function FlowPrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-10">
        <div className="mb-8">
          <Link
            href="/studio"
            className="inline-flex items-center gap-1.5 text-xs font-mono mb-6 transition-opacity hover:opacity-70"
            style={{ color: "var(--text-2)" }}
          >
            ← Oval Studio
          </Link>

          <div
            className="inline-block px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold mb-3"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              color: "var(--violet)",
            }}
          >
            PRIVACY POLICY
          </div>

          <h1
            className="text-3xl font-bold tracking-tight mb-2"
            style={{ color: "var(--text-1)" }}
          >
            Flow: Subscription Deck
          </h1>
          <p className="text-sm font-mono" style={{ color: "var(--text-3)" }}>
            Effective date: December 5, 2026 · Published by Oval Studio (Anurag
            Singh)
          </p>
        </div>

        <div
          className="rounded-xl p-5 mb-8"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <p
            className="text-sm leading-relaxed font-medium"
            style={{ color: "var(--text-1)" }}
          >
            Short version: Flow stores all of your subscription data{" "}
            <span style={{ color: "var(--violet)" }}>
              100% locally on your device
            </span>
            . We do not require an account, do not link to your bank, show zero
            ads, and never sell or track your personal financial data.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <section key={section.title}>
              <h2
                className="text-base font-semibold mb-1.5"
                style={{ color: "var(--text-1)" }}
              >
                {section.title}
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-2)" }}
              >
                {section.body}
              </p>
            </section>
          ))}

          <section
            className="rounded-xl p-5 mt-8"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            <h2
              className="text-base font-semibold mb-1.5"
              style={{ color: "var(--text-1)" }}
            >
              10. Contact
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-2)" }}
            >
              Questions, privacy requests, or support inquiries for Flow:
              Subscription Deck? Reach out directly at{" "}
              <a
                href="mailto:oval17.contact@gmail.com"
                className="underline font-medium"
                style={{ color: "var(--violet)" }}
              >
                oval17.contact@gmail.com
              </a>{" "}
              or visit{" "}
              <Link
                href="/"
                className="underline font-medium"
                style={{ color: "var(--violet)" }}
              >
                ovalele.in
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <div className="max-w-2xl mx-auto px-6 w-full">
        <Footer />
      </div>
    </div>
  );
}
