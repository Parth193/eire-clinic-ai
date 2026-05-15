/** @type {import('next').NextConfig} */
const nextConfig = {
  // This helps Next.js stay focused on the project folder
  experimental: {
    turbo: {
      root: '.',
    },
  },
};

export default nextConfig;