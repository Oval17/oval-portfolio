import Nav from "@/components/nav";
import Footer from "@/components/footer";
import StudioBody from "@/components/studio-body";
import { products } from "@/lib/data";
import { getFlowRevenueMetrics } from "@/lib/revenuecat";
import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Oval Studio — Anurag",
  description: "Welcome to Oval Studio — everything I'm building, writing, and reading.",
};

export default async function WorkPage() {
  const flowProduct = products[0];
  const liveFlowMetrics = await getFlowRevenueMetrics({
    revenue: flowProduct.revenue,
    revenueHistory: flowProduct.revenueHistory,
  });

  const liveProducts = products.map((product) =>
    product.logo === "flow"
      ? {
          ...product,
          revenue: liveFlowMetrics.revenue,
          revenueHistory: liveFlowMetrics.revenueHistory,
        }
      : product
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="relative flex-1 max-w-2xl w-full mx-auto px-6 pb-8">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: "radial-gradient(circle, var(--dot-color, rgba(0,0,0,0.12)) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <StudioBody products={liveProducts} />
      </main>
      <div className="max-w-2xl mx-auto px-6 w-full">
        <Footer />
      </div>
    </div>
  );
}
