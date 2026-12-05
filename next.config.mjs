/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first (smallest), WebP fallback
    formats: ['image/avif', 'image/webp'],
    // allowed quality values: 55 for small cards, 70 for large heroes
    qualities: [55, 70, 75],
  },
  experimental: {
    optimizeCss: true,
    cssChunking: 'loose',
    optimizePackageImports: ['next/font/google'],
  },
};

export default nextConfig;
