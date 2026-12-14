/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return [{ source: '/laravel-api/:path*', destination: (process.env.LARAVEL_API_URL || 'http://127.0.0.1:8000/api') + '/:path*' }];
  },
};

export default nextConfig;
