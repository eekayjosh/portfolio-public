const isDevelopment = process.env.NODE_ENV === 'development';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep `next dev` output separate from production builds so the two
  // processes cannot overwrite each other's manifests or chunks.
  distDir: isDevelopment ? '.next-dev' : '.next',
};

export default nextConfig;
