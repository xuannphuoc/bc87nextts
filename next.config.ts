import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        port: "",
        pathname: "**",
      },
      {
        protocol: "http",
        hostname: "apistore.cybersoft.edu.vn",
        port: "",
        pathname: "**",
      },
    ],
  },
};

export default nextConfig;
