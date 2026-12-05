import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { VIOLET } from "@/lib/constants";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Flow: Subscription Deck | Oval Studio",
  description:
    "Privacy Policy for Flow: Subscription Deck (com.ovalstudio.flow) by Oval Studio. 100% offline-first on-device storage with zero accounts, zero bank logins, and zero tracking.",
  openGraph: {
    title: "Privacy Policy — Flow: Subscription Deck",
    description:
      "Flow: Subscription Deck stores your subscription data 100% locally on your device. No accounts, no bank logins, no ads, no tracking.",
    url: "https://ovalele.in/flow-privacy",
    siteName: "Oval Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Oval170",
    title: "Privacy Policy — Flow: Subscription Deck",
    description:
      "100% offline-first subscription tracker by Oval Studio. Your bills stay strictly on your device.",
  },
};

const PILLARS = [
  {
    code: "01",
    title: "On-Device Vault",
    body: "All subscriptions, prices, payment labels, and notes stay strictly in private local storage on your phone.",
  },
  {
    code: "02",
    title: "No Accounts or Banks",
    body: "Never asks for bank logins, card numbers, SMS permissions, or account sign-ups. Completely anonymous.",
  },
  {
    code: "03",
    title: "Store-Secured IAP",
    body: "Optional Flow+ Lifetime upgrades are handled exclusively by Google Play or Apple App Store via RevenueCat.",
  },
  {
    code: "04",
    title: "Full Data Ownership",
    body: "Export your entire deck as a standard CSV file anytime or permanently erase everything in one tap.",
  },
];

const PERMISSIONS = [
  {
    name: "Notifications",
    status: "Optional",
    purpose:
      "Schedules local renewal alerts directly on your device (default 3 days before billing at 9:00 AM).",
  },
  {
    name: "Internet & Store Billing",
    status: "IAP Only",
    purpose:
      "Used strictly by Google Play / Apple App Store and RevenueCat to process or restore Flow+ Lifetime purchases.",
  },
  {
    name: "Advertising ID (AD_ID)",
    status: "Not Used",
    purpose: "Flow contains zero ads, zero ad networks, and zero cross-app tracking.",
  },
  {
    name: "Location, SMS, Contacts, Camera",
    status: "Never Requested",
    purpose: "Flow never asks for or accesses sensitive device sensors or personal inbox data.",
  },
];

const SECTIONS = [
  {
    id: "no-collection",
    num: "01",
    title: "Data We Do Not Collect",
    paragraphs: [
      "Flow: Subscription Deck is engineered to be offline-first and privacy-preserving by default. We do not operate a backend server that stores your subscriptions, financial totals, or personal profile.",
      "Flow has no user accounts, no sign-in walls, no bank aggregation links, no third-party advertising SDKs, no Advertising ID collection, and no behavioral tracking or data brokers.",
    ],
  },
  {
    id: "local-data",
    num: "02",
    title: "Data Stored Locally on Your Device",
    paragraphs: [
      "Everything you enter inside Flow — subscription names, plans, amounts, billing cycles, renewal dates, categories, payment method labels (such as Credit Card, UPI, Apple Pay, or PayPal), notes, and preferences (theme, display currency, monthly cap) — is stored exclusively in your device's private local application storage.",
      "This information never leaves your device and is inaccessible to Oval Studio unless you manually choose to export and share a CSV file yourself. If you enable OS-level device backups (such as iCloud Backup or Google One Backup), those encrypted device backups are governed by Apple's or Google's privacy policies.",
    ],
  },
  {
    id: "purchases",
    num: "03",
    title: "In-App Purchases & RevenueCat (Flow+ Lifetime)",
    paragraphs: [
      "Flow offers an optional one-time, non-consumable Flow+ Lifetime upgrade to unlock unlimited subscriptions. All payments are processed directly by Google Play Billing (Android) or Apple StoreKit (iOS) — Oval Studio never sees, receives, or stores your payment card, UPI ID, or bank details.",
      "To validate purchase receipts reliably and support Restore Purchases across devices signed into the same store account, Flow uses RevenueCat. RevenueCat processes only minimal, encrypted-in-transit purchase history / anonymous store receipt metadata strictly for app functionality (unlocking and restoring Flow+). This data is never sold or shared for advertising.",
    ],
    links: [
      { label: "Google Privacy Policy", href: "https://policies.google.com/privacy" },
      { label: "Apple Privacy Policy", href: "https://www.apple.com/legal/privacy/" },
      { label: "RevenueCat Privacy Policy", href: "https://www.revenuecat.com/privacy" },
    ],
  },
  {
    id: "notifications",
    num: "04",
    title: "Renewal Reminders (Local Notifications)",
    paragraphs: [
      "If you enable renewal reminders, Flow schedules local notifications directly through your phone's operating system (by default 3 days before each renewal at 9:00 AM local time).",
      "No external push-notification server is used, and none of your subscription names, prices, or renewal dates are sent over the internet. You can pause or disable reminders anytime inside Flow Settings or your device's OS Settings.",
    ],
  },
  {
    id: "ownership",
    num: "05",
    title: "CSV Export, Retention & Data Deletion",
    paragraphs: [
      "You retain 100% control over your subscription records at all times:",
      "• Export anytime: Open Settings → Data → Export as CSV to generate a portable RFC-4180 CSV spreadsheet via your phone's native share sheet.",
      "• Instant deletion: Open Settings → Data → Clear all subscriptions to wipe every subscription and cancel all pending local reminders immediately, or uninstall Flow to permanently remove all on-device data.",
    ],
  },
  {
    id: "children",
    num: "06",
    title: "Children's Privacy",
    paragraphs: [
      "Flow: Subscription Deck is intended for general adult personal finance organization (18+) and does not knowingly collect personal information from children under 13 years of age.",
    ],
  },
  {
    id: "disclaimers",
    num: "07",
    title: "Not Financial Advice & Trademark Notice",
    paragraphs: [
      "Flow is a personal organization tool. Monthly, yearly, and multi-year totals and currency conversions are estimates based solely on the entries you provide. Flow does not connect to banks, execute payments, or automatically cancel external subscriptions.",
      "All third-party service names and brand icons shown inside Flow are used strictly to help users visually organize their personal recurring bills. Flow: Subscription Deck is an independent app by Oval Studio and is not affiliated with, endorsed by, or sponsored by any listed service.",
    ],
  },
  {
    id: "updates",
    num: "08",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "If Flow's privacy practices ever change (for example, if optional cloud sync is introduced in a future major release), this page will be updated ahead of time with a revised effective date before any change takes effect.",
    ],
  },
];

function FlowCrest() {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Flow: Subscription Deck emblem"
      className="shrink-0 rounded-xl"
      style={{
        boxShadow: `3px 3px 0 ${VIOLET}`,
        border: "1.5px solid var(--border)",
      }}
    >
      <rect width="64" height="64" rx="14" fill="#11111B" />
      <path
        d="M19 17.5C24 14 31 14 36.5 16.5C41 18.5 44.5 18 47.5 15.5V25C43.5 28.2 38.5 28.8 33.5 26.8C29 25 24 25.2 19 28V17.5Z"
        fill="#FF2A4B"
      />
      <rect x="19" y="30" width="9.5" height="20" rx="4.5" fill="#FAF8F4" />
      <rect x="19" y="31" width="23" height="8.5" rx="4.25" fill="#FAF8F4" />
      <circle cx="43.5" cy="45.5" r="4.5" fill="#FFEE1C" />
    </svg>
  );
}

export default function FlowPrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="relative flex-1 max-w-2xl w-full mx-auto px-6 pb-16">
        {/* Signature Oval Studio dot-grid canvas */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--dot-color, rgba(0,0,0,0.12)) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="pt-8 pb-6">
          {/* Top Breadcrumb + Verified Badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 text-xs font-mono transition-opacity hover:opacity-70"
              style={{ color: "var(--text-2)" }}
            >
              ← Oval Studio
            </Link>
            <span
              className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full font-mono"
              style={{
                background: "rgba(148,97,247,0.10)",
                color: VIOLET,
                border: "1px solid rgba(148,97,247,0.24)",
              }}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: VIOLET }}
              />
              OFFLINE-FIRST · ZERO TRACKING
            </span>
          </div>

          {/* App Crest + Title */}
          <div className="flex items-center gap-4 mb-4">
            <FlowCrest />
            <div>
              <p
                className="text-[11px] font-mono uppercase tracking-wider mb-0.5"
                style={{ color: VIOLET }}
              >
                Privacy Policy
              </p>
              <h1
                className="text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: "var(--text-1)" }}
              >
                Flow: Subscription Deck
              </h1>
            </div>
          </div>

          <p
            className="text-xs font-mono leading-relaxed"
            style={{ color: "var(--text-3)" }}
          >
            Package: <span style={{ color: "var(--text-2)" }}>com.ovalstudio.flow</span>
            {" · "}Effective:{" "}
            <span style={{ color: "var(--text-2)" }}>December 5, 2026</span>
            {" · "}Publisher:{" "}
            <span style={{ color: "var(--text-2)" }}>Oval Studio (Anurag Singh)</span>
          </p>
        </div>

        {/* Signature Oval Studio Terminal TL;DR Card */}
        <section className="mb-8" aria-label="Privacy summary">
          <div
            style={{
              fontFamily: "var(--font-geist-mono)",
              background: "var(--bg)",
              border: `1px solid ${VIOLET}35`,
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: `0 0 24px ${VIOLET}14, inset 0 0 12px ${VIOLET}06`,
            }}
          >
            <div
              style={{
                background: `${VIOLET}12`,
                borderBottom: `1px solid ${VIOLET}22`,
                padding: "7px 14px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: `${VIOLET}48`,
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: `${VIOLET}30`,
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: `${VIOLET}1C`,
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: "10px",
                  letterSpacing: "0.1em",
                  color: VIOLET,
                  opacity: 0.65,
                }}
              >
                flow-privacy — zsh — offline
              </span>
            </div>

            <div className="p-5 space-y-4 text-[13px] leading-relaxed">
              <div>
                <div style={{ color: "var(--text-3)" }}>$ cat tldr.md</div>
                <p className="mt-1" style={{ color: "var(--text-1)" }}>
                  Your subscriptions live{" "}
                  <span style={{ color: VIOLET, fontWeight: 600 }}>
                    100% locally on your device
                  </span>
                  . Zero accounts, zero bank logins, zero ads, and zero personal data sold.
                </p>
              </div>
              <div>
                <div style={{ color: "var(--text-3)" }}>$ cat store-billing.md</div>
                <p className="mt-1" style={{ color: "var(--text-2)" }}>
                  Optional <span style={{ color: "var(--text-1)" }}>Flow+ Lifetime</span>{" "}
                  purchases are verified via Google Play / Apple App Store + RevenueCat
                  (encrypted Purchase History only — never shared for ads).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Card Interactive Privacy Pillars Bento */}
        <section className="mb-10" aria-label="Core privacy guarantees">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PILLARS.map((item) => (
              <div
                key={item.code}
                className="studio-card rounded-lg p-4"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[11px] font-mono font-bold px-2 py-0.5 rounded"
                    style={{
                      background: "rgba(148,97,247,0.10)",
                      color: VIOLET,
                    }}
                  >
                    {item.code}
                  </span>
                </div>
                <h2
                  className="text-sm font-semibold mb-1"
                  style={{ color: "var(--text-1)" }}
                >
                  {item.title}
                </h2>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--text-2)" }}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Permission Transparency Matrix */}
        <section className="mb-10" aria-label="Permissions transparency">
          <h2
            className="text-xs font-mono font-bold uppercase tracking-wider mb-3"
            style={{ color: VIOLET }}
          >
            Permissions &amp; Device Access
          </h2>
          <div
            className="rounded-lg overflow-hidden"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
            }}
          >
            {PERMISSIONS.map((perm, idx) => (
              <div
                key={perm.name}
                className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                style={{
                  borderTop: idx === 0 ? "none" : "1px solid var(--border)",
                }}
              >
                <div className="sm:max-w-[75%]">
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--text-1)" }}
                  >
                    {perm.name}
                  </div>
                  <p
                    className="text-xs leading-relaxed mt-0.5"
                    style={{ color: "var(--text-2)" }}
                  >
                    {perm.purpose}
                  </p>
                </div>
                <span
                  className="self-start text-[11px] font-mono px-2 py-0.5 rounded shrink-0"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    color:
                      perm.status === "Optional" || perm.status === "IAP Only"
                        ? VIOLET
                        : "var(--text-2)",
                  }}
                >
                  {perm.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Legal Policy Sections */}
        <section className="space-y-4 mb-10" aria-label="Full privacy policy">
          <h2
            className="text-xs font-mono font-bold uppercase tracking-wider mb-3"
            style={{ color: VIOLET }}
          >
            Full Policy Details
          </h2>

          {SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="rounded-lg p-5"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-baseline gap-2.5 mb-2">
                <span
                  className="text-xs font-mono font-bold"
                  style={{ color: VIOLET }}
                >
                  {section.num}
                </span>
                <h3
                  className="text-base font-semibold"
                  style={{ color: "var(--text-1)" }}
                >
                  {section.title}
                </h3>
              </div>

              <div className="space-y-2.5">
                {section.paragraphs.map((text, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-2)" }}
                  >
                    {text}
                  </p>
                ))}
              </div>

              {section.links && (
                <div className="flex flex-wrap gap-2 mt-3.5 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
                  {section.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono px-2.5 py-1 rounded transition-opacity hover:opacity-75"
                      style={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        color: VIOLET,
                      }}
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </section>

        {/* Contact & Maker Sign-Off Card */}
        <section
          id="contact"
          className="studio-card rounded-lg p-5"
          style={{
            background: "var(--bg)",
            border: `1px solid ${VIOLET}35`,
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p
                className="text-[11px] font-mono uppercase tracking-wider mb-1"
                style={{ color: VIOLET }}
              >
                09 · Contact &amp; Support
              </p>
              <h2
                className="text-base font-semibold mb-1"
                style={{ color: "var(--text-1)" }}
              >
                Questions about Flow or your privacy?
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-2)" }}
              >
                Reach out directly to Anurag Singh (Oval Studio) — every message
                is read personally.
              </p>
            </div>
            <a
              href="mailto:oval17.contact@gmail.com?subject=Flow%20Privacy%20%26%20Support"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-mono font-semibold shrink-0 transition-opacity hover:opacity-85"
              style={{
                background: VIOLET,
                color: "#ffffff",
              }}
            >
              oval17.contact@gmail.com
            </a>
          </div>

          <div
            className="mt-4 pt-3.5 flex flex-wrap items-center justify-between gap-2"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <span
              className="text-xs font-mono"
              style={{ color: "var(--text-3)" }}
            >
              Oval Studio · India ·{" "}
              <Link
                href="/"
                className="underline transition-opacity hover:opacity-75"
                style={{ color: "var(--text-2)" }}
              >
                ovalele.in
              </Link>
            </span>
            <span
              style={{
                fontFamily: "var(--font-caveat), cursive",
                fontSize: "18px",
                color: VIOLET,
              }}
            >
              Built with care by Anurag
            </span>
          </div>
        </section>
      </main>
      <div className="max-w-2xl mx-auto px-6 w-full">
        <Footer />
      </div>
    </div>
  );
}
