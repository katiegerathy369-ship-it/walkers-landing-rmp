/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: Netlify serves plain HTML, so Netlify Forms keep working with no server runtime.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
