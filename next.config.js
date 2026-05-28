/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  /**
   * Allow Next.js / webpack to handle the CDN dynamic import
   * used inside components/ui/neon-flow.tsx.
   * The `/* webpackIgnore: true *\/` magic comment in the component
   * already tells webpack to leave that import alone at build time;
   * the setting below just keeps the rest of the build strict.
   */
  experimental: {
    // Required so the 'use client' component can live in /components
    // while the page is in the App Router /app directory.
    serverComponentsExternalPackages: [],
  },

  webpack(config) {
    // Silence the "Critical dependency: the request of a dependency is an
    // expression" warning that comes from dynamic CDN imports.
    config.module = config.module ?? {};
    config.module.exprContextCritical = false;
    return config;
  },
};

module.exports = nextConfig;
