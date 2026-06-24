import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  reactStrictMode: true,
   allowedDevOrigins: ['192.168.0.6'],
};

export default nextConfig;
