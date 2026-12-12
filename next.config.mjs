/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Add compression and optimization
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  // Inlined at build time, so the pre-rendered HTML and the browser bundle agree on it.
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
};

export default nextConfig;
