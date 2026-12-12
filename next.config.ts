import type { NextConfig } from 'next'

const isDev = process.env.NODE_ENV !== 'production'

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob: https://images.unsplash.com https://iiolrkvwvpekochuclwu.supabase.co",
      "media-src 'self' data: blob:",
      "connect-src 'self' https://iiolrkvwvpekochuclwu.supabase.co wss://iiolrkvwvpekochuclwu.supabase.co",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
]

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'iiolrkvwvpekochuclwu.supabase.co',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/services/software-engineering', destination: '/services/software-development', permanent: true },
      { source: '/services/cloud-devops', destination: '/services/cloud-cybersecurity', permanent: true },
      { source: '/services/cybersecurity', destination: '/services/cloud-cybersecurity', permanent: true },
      { source: '/services/managed-it', destination: '/services/call-center', permanent: true },
      { source: '/services/consulting-assurance', destination: '/services/technology-consulting', permanent: true },
      { source: '/services/data-bi', destination: '/services/data-analytics', permanent: true },
      { source: '/services/consulting', destination: '/services/technology-consulting', permanent: true },
      { source: '/case-studies', destination: '/projects', permanent: true },
      { source: '/case-studies/:slug', destination: '/projects', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/((?!_next|favicon.ico).*)',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
