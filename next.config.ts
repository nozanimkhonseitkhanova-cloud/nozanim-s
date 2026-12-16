import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Lets other computers use the dev server: same Wi-Fi (this Mac's address) and the public Cloudflare link.
  allowedDevOrigins: ['192.168.8.250', '*.trycloudflare.com'],
  // The service worker must always be re-checked so app updates reach installed phones.
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
        ],
      },
    ];
  },
};

export default nextConfig;
