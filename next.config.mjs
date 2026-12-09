/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
  // Old pages became sections of the home page.
  redirects() {
    return [
      { source: '/work', destination: '/#experience', permanent: true },
      { source: '/education', destination: '/#education', permanent: true },
    ];
  },
};

export default nextConfig;
