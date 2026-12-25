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
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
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
