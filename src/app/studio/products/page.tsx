import Nav from "@/components/nav";
import StudioNav from "@/components/studio-nav";
import Footer from "@/components/footer";
import ProductsList from "@/components/products-list";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products — Oval Studio",
  description:
    "Apps, web apps, and personalised software built at Oval Studio — including Flow: Subscription Deck.",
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
          <ProductsList headingAs="h1" />
        </div>
      </main>
      <div className="max-w-2xl mx-auto px-6 w-full">
        <Footer />
      </div>
    </div>
  );
}
