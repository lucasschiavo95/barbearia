/** @type {import('next').NextConfig} */
// Cabeçalhos de segurança em todas as páginas (valem na Vercel e no "next start").
const cabecalhosDeSeguranca = [
  // Nenhum outro site pode exibir este dentro de um quadro (golpe de clique disfarçado).
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  // O navegador não "adivinha" o tipo de um arquivo.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Outros sites veem só o domínio de onde veio o visitante, não a página.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // O site não usa câmera, microfone nem localização.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Sempre HTTPS, por 2 anos.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig = {
  // Não anunciar a tecnologia do site no cabeçalho "X-Powered-By".
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:caminho*", headers: cabecalhosDeSeguranca }];
  },
  // Não gerar o AGENTS.md (instruções para assistentes de IA) a cada "npm run dev".
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // Fotos convertidas para os formatos mais leves que o navegador aceitar.
    formats: ["image/avif", "image/webp"],
  },
};
export default nextConfig;
