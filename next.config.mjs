/** @type {import('next').NextConfig} */
const nextConfig = {
  // Não gerar o AGENTS.md (instruções para assistentes de IA) a cada "npm run dev".
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // Fotos convertidas para os formatos mais leves que o navegador aceitar.
    formats: ["image/avif", "image/webp"],
  },
};
export default nextConfig;
