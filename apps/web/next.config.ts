import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@opentune/device-db", "@opentune/protocol", "@opentune/transports"],
  eslint: { ignoreDuringBuilds: true },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "bluetooth=(self), serial=(self), hid=(self), midi=(self)" },
        ],
      },
    ];
  },
};

export default nextConfig;
