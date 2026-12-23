import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/studio/projects", destination: "/studio/extras", permanent: true },
      { source: "/studio/products", destination: "/studio", permanent: true },
      { source: "/flow-privacy", destination: "https://getflowdeck.app/privacy", permanent: true },
    ];
  },
};

export default nextConfig;
