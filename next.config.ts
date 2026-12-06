import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["circular-natal-horoscope-js"],
};

export default nextConfig;
