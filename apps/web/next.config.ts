import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "bluetooth=(self), serial=(self), hid=(self), midi=(self)",
  },
];

const nextConfig: NextConfig = {
  transpilePackages: ["@opentune/device-db", "@opentune/protocol", "@opentune/transports"],
  eslint: { ignoreDuringBuilds: true },
};

if (isStaticExport) {
  // GitHub Pages project site: static export under /OpenTune/
  nextConfig.output = "export";
  nextConfig.basePath = "/OpenTune";
  nextConfig.trailingSlash = true;
} else {
  nextConfig.headers = async () => [
    { source: "/(.*)", headers: securityHeaders },
  ];
}

export default nextConfig;
