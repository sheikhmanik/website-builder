import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //output: "export",
  // images: {
  //   unoptimized: true,
  // },
  images: {
    remotePatterns: [new URL("https://d17ah0ewcdkzjx.cloudfront.net/**")],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
