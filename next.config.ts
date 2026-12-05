import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/autopilot",
        destination: "/",
        permanent: true,
      },
      {
        source: "/autopilot/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "autopilot.psdigilabs.in",
          },
        ],
        destination: "https://www.psdigilabs.in/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
