import { products } from "@/lib/data";
import { VIOLET } from "@/lib/constants";

function FlowCrest() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0 rounded-lg transition-transform duration-200 group-hover:scale-105"
      style={{
        boxShadow: `2px 2px 0 ${VIOLET}`,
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
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={14}
      height={14}
      aria-hidden="true"
      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

      <div className="space-y-3">
        {products.map((product) => (
          <a
            key={product.name}
            href={product.href}
            target="_blank"
            rel="noopener"
            className="studio-card group block rounded-xl p-4 sm:p-5"
            style={{
              border: "1px solid var(--border)",
              background: "var(--bg)",
            }}
          >
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <FlowCrest />
                <span
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold font-mono truncate"
                  style={{ color: "var(--text-1)" }}
                >
                  <span
                    className="underline decoration-1 underline-offset-4 transition-colors group-hover:text-[#9461f7]"
                    style={{ textDecorationColor: "var(--border)" }}
                  >
                    {product.name}
                  </span>
                  <span style={{ color: VIOLET }}>
                    <ExternalArrow />
                  </span>
                </span>
              </div>

              <span
                className="shrink-0 inline-flex items-center justify-center text-xs font-mono font-semibold px-3 py-1 rounded-full whitespace-nowrap"
                style={{
                  background: "var(--surface)",
                  color: "var(--text-1)",
                  border: "1px solid var(--border)",
                }}
              >
                {product.revenue}
              </span>
            </div>

            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-2)" }}
            >
              {product.tagline}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
