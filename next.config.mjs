/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next 16 runs Turbopack by default. The previous `webpack()` hook that registered
  // @svgr/webpack is expressed here instead; keeping a `webpack()` hook would fail the build.
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  images: {
    // On NAT64 networks (common on mobile hotspots) DNS returns 64:ff9b::/96 addresses for public
    // hosts, which Next rejects as private. Development only: this check is SSRF protection.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        hostname: "dev.to",
        protocol: "https",
      },
      {
        hostname: "media2.dev.to",
        protocol: "https",
      },
      {
        hostname: "cdn.sanity.io",
        protocol: "https",
      },
    ],
  },
};

export default nextConfig;
