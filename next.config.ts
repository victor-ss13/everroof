import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // o build gera arquivos estáticos na pasta out/
  output: "export",
  // permite que outro aparelho da rede use o servidor de desenvolvimento (só o IP, sem http nem porta)
  allowedDevOrigins: ["192.168.1.78"],
  images: { unoptimized: true },
};

export default nextConfig;