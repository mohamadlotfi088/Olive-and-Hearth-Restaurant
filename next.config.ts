import type { NextConfig } from "next";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:2222";

const nextConfig: NextConfig = {
  // اجازه‌ی باز کردن سایت در حالت توسعه با آدرس IP (نه فقط localhost). فقط در dev اثر دارد.
  allowedDevOrigins: ["172.19.0.1"],
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${API_URL}/:path*` },
      { source: "/uploads/:path*", destination: `${API_URL}/uploads/:path*` },
    ];
  },
};

export default nextConfig;
