import { products as defaultProducts } from "@/lib/data";
import { VIOLET } from "@/lib/constants";

export interface ProductItem {
  name: string;
  logo: "flow";
  tagline: string;
  revenue: string;
  revenueHistory: readonly number[];
  href: string;
}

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

function RevenueSparkline({
  data,
  id,
}: {
  data: readonly number[];
  id: string;
}) {
  const width = 480;
  const height = 36;
  const padY = 6;
  const bottomY = height - 2;
  const points = data.length >= 2 ? data : [0, 0];
  const maxVal = Math.max(...points);

  const coords = points.map((val, i) => {
    const x = (i / (points.length - 1)) * width;
    const y =
      maxVal === 0
        ? height - 10
        : padY + (1 - val / maxVal) * (height - padY * 2 - 4);
    return { x, y };
  });

  const solidCoords = coords.slice(0, -1);
  const lastTwo = coords.slice(-2);

  const solidLine = solidCoords
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const dashedTail = `M ${lastTwo[0].x.toFixed(1)} ${lastTwo[0].y.toFixed(1)} L ${lastTwo[1].x.toFixed(1)} ${lastTwo[1].y.toFixed(1)}`;

  const areaPath =
    coords
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ") + ` L ${width} ${bottomY} L 0 ${bottomY} Z`;

  const gradId = `rev-grad-${id.replace(/[^a-z0-9]/gi, "").toLowerCase()}`;

  return (
    <div className="mt-3">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="w-full h-9 block overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={VIOLET} stopOpacity="0.16" />
            <stop offset="100%" stopColor={VIOLET} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Subtle shaded area beneath the line */}
        <path d={areaPath} fill={`url(#${gradId})`} />

        {/* Solid historical revenue curve */}
        <path
          d={solidLine}
          fill="none"
          stroke={VIOLET}
          strokeOpacity="0.7"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Dashed current-month trailing segment */}
        <path
          d={dashedTail}
          fill="none"
          stroke={VIOLET}
          strokeOpacity="0.45"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export default function ProductsList({
  headingAs = "h2",
  items = defaultProducts,
}: {
  headingAs?: "h1" | "h2";
  items?: readonly ProductItem[];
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
        {items.map((product) => (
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
            <div className="flex items-center justify-between gap-3 mb-2">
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

            <RevenueSparkline data={product.revenueHistory} id={product.name} />
          </a>
        ))}
      </div>
    </div>
  );
}
