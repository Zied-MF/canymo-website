/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first (smallest), WebP fallback
    formats: ['image/avif', 'image/webp'],
    // allowed quality values: 55 for small cards, 70 for large heroes
    qualities: [55, 70, 75],
  },
  async redirects() {
    return [
      // Canymo est gratuit : l'ancienne page Tarifs renvoie vers la présentation de l'app
      { source: '/tarifs', destination: '/comment-ca-marche', permanent: true },
      // Pas de page /comparateur pour l'instant : le seul comparateur est celui des croquettes
      { source: '/comparateur', destination: '/comparateur/croquettes-chien', permanent: false },
    ]
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['next/font/google'],
  },
};

export default nextConfig;
