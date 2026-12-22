import { products } from "@/lib/data";
import { VIOLET } from "@/lib/constants";

function FlowCrest() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Flow: Subscription Deck emblem"
      className="shrink-0 rounded-xl transition-transform duration-200 group-hover:scale-105"
      style={{
        boxShadow: `3px 3px 0 ${VIOLET}`,
        border: `1.5px solid ${VIOLET}40`,
      }}
    >
      <rect width="64" height="64" rx="14" fill="#131122" />
      <rect width="64" height="64" rx="14" fill={VIOLET} fillOpacity="0.14" />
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

function ExternalArrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={12}
      height={12}
      aria-hidden="true"
    >
      <path d="M5 11 11 5" />
      <path d="M6.25 5H11v4.75" />
    </svg>
  );
}

export default function ProductsList({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const Heading = headingAs;

  return (
    <div>
      <Heading
        className="text-lg font-bold font-mono mb-5"
        style={{ color: VIOLET }}
      >
        Products
      </Heading>

      <div className="space-y-4">
        {products.map((product) => (
          <article
            key={product.name}
            className="studio-card group rounded-lg p-5"
            style={{
              border: "1px solid var(--border)",
              background: "var(--bg)",
            }}
          >
            <div className="flex items-start gap-4">
              <a
                href={product.websiteHref}
                target="_blank"
                rel="noopener"
                aria-label={`Visit ${product.name}`}
                className="shrink-0 block"
              >
                <FlowCrest />
              </a>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <a
                    href={product.websiteHref}
                    target="_blank"
                    rel="noopener"
                    className="text-sm font-bold font-mono transition-opacity hover:opacity-75"
                    style={{ color: VIOLET }}
                  >
                    {product.name}
                  </a>
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded font-mono shrink-0"
                    style={{
                      background: "rgba(148,97,247,0.1)",
                      color: VIOLET,
                      border: "1px solid rgba(148,97,247,0.22)",
                    }}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: VIOLET }}
                    />
                    {product.status}
                  </span>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-2)" }}
                >
                  {product.tagline}
                </p>
              </div>
            </div>

            <div
              className="mt-4 pt-3.5 flex flex-wrap items-center justify-between gap-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <div
                className="inline-flex items-center justify-center gap-2 text-xs font-mono px-2.5 py-1.5 rounded-md"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <span style={{ color: "var(--text-2)" }}>Revenue</span>
                <span style={{ color: "var(--text-3)" }}>·</span>
                <span className="font-bold" style={{ color: "var(--text-1)" }}>
                  {product.revenue}
                </span>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <a
                  href={product.websiteHref}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1.5 rounded-md transition-opacity hover:opacity-75"
                  style={{
                    color: VIOLET,
                    background: "rgba(148,97,247,0.1)",
                    border: "1px solid rgba(148,97,247,0.24)",
                  }}
                >
                  <span>{product.websiteLabel}</span>
                  <ExternalArrow />
                </a>
                <a
                  href={product.appStoreHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1.5 rounded-md transition-opacity hover:opacity-75"
                  style={{
                    color: "var(--text-1)",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span>App Store</span>
                  <ExternalArrow />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
