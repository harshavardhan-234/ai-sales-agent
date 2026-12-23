/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    cpus: 1,
    serverComponentsExternalPackages: ["pino", "pino-pretty", "mongoose"],
  },
};

export default nextConfig;
