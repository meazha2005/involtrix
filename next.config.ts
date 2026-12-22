import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/api/admin/(.*)",
        headers: [
          ...securityHeaders,
          { key: "Cache-Control", value: "no-store, private, max-age=0" },
        ],
      },
      {
        source: "/api/auth/(.*)",
        headers: [
          ...securityHeaders,
          { key: "Cache-Control", value: "no-store, private, max-age=0" },
        ],
      },
    ];
  },
};

export default nextConfig;
