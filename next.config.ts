import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Necessário para a imagem Docker (build standalone -> .next/standalone)
  output: "standalone",
  // Proxy da API fica em app/api-backend/[...path]/route.ts
};

export default nextConfig;
