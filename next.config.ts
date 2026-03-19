import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.fremi.no',
      },
    ],
  },
};

module.exports = nextConfig;

export default nextConfig;

