"use client";
import ProductsList, { type ProductItem } from "@/components/products-list";
import { VIOLET } from "@/lib/constants";

export default function StudioHighlights({
  revealed,
  products,
}: {
  revealed: boolean;
  products?: readonly ProductItem[];
}) {
  return (
    <div
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? "translateY(0)" : "translateY(14px)",
        transition: "opacity 0.9s ease, transform 0.9s ease",
      }}
    >
      {/* Compact studio focus strip */}
      <div
        className="mb-8 rounded-md overflow-hidden"
        style={{
          fontFamily: "var(--font-geist-mono)",
          background: "var(--bg)",
          border: `1px solid ${VIOLET}30`,
          boxShadow: `0 0 24px ${VIOLET}14, inset 0 0 12px ${VIOLET}06`,
        }}
      >
        <div
          style={{
            background: `${VIOLET}12`,
            borderBottom: `1px solid ${VIOLET}20`,
            padding: "6px 14px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: `${VIOLET}40`, display: "inline-block" }} />
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: `${VIOLET}28`, display: "inline-block" }} />
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: `${VIOLET}18`, display: "inline-block" }} />
          <span
            style={{
              marginLeft: "auto",
              fontSize: "9px",
              letterSpacing: "0.12em",
              color: VIOLET,
              opacity: 0.45,
            }}
          >
            focus.md — zsh
          </span>
        </div>
        <div style={{ padding: "14px 18px", fontSize: "14px", lineHeight: "1.6", color: "var(--text-1)" }}>
          <span style={{ color: "var(--text-2)", marginRight: "8px" }}>$</span>
          Shipping{" "}
          <span style={{ color: VIOLET, fontWeight: 600 }}>
            apps, web apps &amp; personalised software
          </span>
          .
        </div>
      </div>

      {/* Products directly on /studio front page */}
      <ProductsList headingAs="h2" items={products} />
    </div>
  );
}
