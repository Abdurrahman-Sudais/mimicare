/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets a preview build live beside the dev server's .next folder.
  distDir: process.env.NEXT_DIST_DIR || '.next',
}

export default nextConfig
