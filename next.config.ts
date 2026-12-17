import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [60, 75, 85],  // ← все значения которые используешь
    formats: ['image/webp'],
  },

  // Старые адреса сайта (до разделения на направления) — постоянный редирект,
  // чтобы ссылки из Google вели на новые страницы, а не на 404.
  async redirects() {
    return [
      { source: '/contact', destination: '/engineering/contact', permanent: true },
      { source: '/about', destination: '/engineering/about', permanent: true },
      { source: '/services', destination: '/engineering/services', permanent: true },
      { source: '/services/:slug', destination: '/engineering/services/:slug', permanent: true },
      { source: '/projects', destination: '/engineering/projects', permanent: true },
      { source: '/request', destination: '/engineering/contact', permanent: true },
      { source: '/blog', destination: '/engineering', permanent: true },
      { source: '/engineering/request', destination: '/engineering/contact', permanent: true },
      // DIGIS - дистрибьютор, у которого закупаем технику, а не бренд
      { source: '/technologies/brands/digis', destination: '/technologies/brands', permanent: true },
    ];
  },

  // Технический адрес *.vercel.app не должен попадать в поиск — только www.lukosgroup.kz
  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?<host>.*\\.vercel\\.app)' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
