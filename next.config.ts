import { fileURLToPath } from 'node:url'

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    // A stray lockfile in a parent directory makes Next infer the wrong root.
    root: fileURLToPath(new URL('.', import.meta.url)),
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
  // The newsletter cron is a dynamic route that reads the MDX files at runtime;
  // without this Vercel would not ship them with that function.
  outputFileTracingIncludes: {
    '/api/cron/newsletter': ['./content/blog/**/*'],
  },
  experimental: {
    // The root layout is `[locale]`, so invalid locale paths can throw
    // `notFound()` before that segment's `not-found.tsx` is mounted.
    globalNotFound: true,
    serverActions: {
      // A text contact form never needs the 1 MB default.
      bodySizeLimit: '64kb',
    },
  },
}

export default nextConfig
