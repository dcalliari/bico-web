import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Proxy para evitar CORS do backend.
    // Assim o browser chama o mesmo domínio (Next) e o Next repassa para o backend.
    return [
      {
        source: "/api-backend/:path*",
        destination: "http://10.188.188.21:18080/:path*",
      },
    ];
  },
};

export default nextConfig;
