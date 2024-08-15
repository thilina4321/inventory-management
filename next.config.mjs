// Note: To import 'next-pwa', ensure the package is installed with npm i next-pwa

import withPWA from "next-pwa";

/** @type {import('next').NextConfig} */
const pwaConfig = withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ["picsum.photos"],
  },
};

// Exporting the configuration
export default pwaConfig(nextConfig);
