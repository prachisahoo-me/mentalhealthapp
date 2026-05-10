/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: ['randomuser.me', 'images.unsplash.com'],
  },
};

module.exports = nextConfig;
