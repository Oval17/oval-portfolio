import Nav from "@/components/nav";
import StudioNav from "@/components/studio-nav";
import Footer from "@/components/footer";
import { VIOLET } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products — Oval Studio",
  description: "Apps, web apps, and personalised software built at Oval Studio.",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <StudioNav />
      <main className="relative flex-1 max-w-2xl w-full mx-auto px-6 pb-8">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--dot-color, rgba(0,0,0,0.12)) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="py-10">
          <h1
            className="text-lg font-bold font-mono mb-8"
            style={{ color: VIOLET }}
          >
            Products
          </h1>

          <div
            className="studio-card flex items-center justify-between gap-4 p-4 rounded-lg"
            style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
          >
            <p
              className="text-sm font-mono"
              style={{ color: "var(--text-1)" }}
            >
              <span className="font-bold" style={{ color: VIOLET }}>
                App 1
              </span>{" "}
              <span style={{ color: "var(--text-3)" }}>—</span>{" "}
              <span style={{ color: "var(--text-2)" }}>Work in progress</span>
            </p>
            <span
              className="inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded font-mono shrink-0"
              style={{
                background: "rgba(148,97,247,0.1)",
                color: VIOLET,
                border: "1px solid rgba(148,97,247,0.2)",
              }}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: VIOLET }}
              />
              WIP
            </span>
          </div>
        </div>
      </main>
      <div className="max-w-2xl mx-auto px-6 w-full">
        <Footer />
      </div>
    </div>
  );
}
