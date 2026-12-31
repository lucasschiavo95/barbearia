/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Fotos convertidas para os formatos mais leves que o navegador aceitar.
    formats: ["image/avif", "image/webp"],
  },
};
export default nextConfig;
