import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: "/fastplay-plus",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
