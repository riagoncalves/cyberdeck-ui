import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // Component source files are read from ./registry at build time.
  outputFileTracingIncludes: { '/**': ['./registry/**/*'] },
};

export default nextConfig;
