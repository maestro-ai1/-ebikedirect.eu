import type {NextConfig} from 'next';
import {REMOVED_PRODUCTS} from './lib/removed-products';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    // The French and English pages live under their language prefix; Google logged requests for them without it (404 in Search Console: /marques and /brands 2026-11-20 to 28, /electric-bikes, /accessories, /accessoires 2026-11-28).
    const unprefixed = [
      // Dutch and Portuguese slugs Google found without the language prefix (404 2026-12-13 to 15). The Dutch rule must come before the French /accessoires rule.
      {source: '/accessoires/:slug(sloten|helmen|tassen-manden|dragers-kinderzitjes|spatborden-standaards|telefoonhouders|gereedschap-onderhoud|regen-kleding|verlichting|zadels-sturen|displays-elektronica|bidons-bidonhouders|pedalen|pompen)', destination: '/nl/accessoires/:slug', permanent: true},
      {source: '/bicicletas-eletricas/:slug*', destination: '/pt/bicicletas-eletricas/:slug*', permanent: true},
      {source: '/acessorios/:slug*', destination: '/pt/acessorios/:slug*', permanent: true},
      {source: '/marques/:slug*', destination: '/fr/marques/:slug*', permanent: true},
      {source: '/brands/:slug([^./]+)*', destination: '/en/brands/:slug*', permanent: true},
      {source: '/electric-bikes/:slug*', destination: '/en/electric-bikes/:slug*', permanent: true},
      {source: '/accessories/:slug*', destination: '/en/accessories/:slug*', permanent: true},
      {source: '/accessoires/:slug*', destination: '/fr/accessoires/:slug*', permanent: true},
      {source: '/velos-electriques/:slug*', destination: '/fr/velos-electriques/:slug*', permanent: true},
      {source: '/merken/:slug*', destination: '/nl/merken/:slug*', permanent: true},
      {source: '/elektrische-fietsen/:slug*', destination: '/nl/elektrische-fietsen/:slug*', permanent: true},
      {source: '/marcas/:slug*', destination: '/es/marcas/:slug*', permanent: true},
      {source: '/bicicletas-electricas/:slug*', destination: '/es/bicicletas-electricas/:slug*', permanent: true},
      {source: '/accesorios/:slug*', destination: '/es/accesorios/:slug*', permanent: true},
      {source: '/marchi/:slug*', destination: '/it/marchi/:slug*', permanent: true},
      {source: '/biciclette-elettriche/:slug*', destination: '/it/biciclette-elettriche/:slug*', permanent: true},
      {source: '/accessori/:slug*', destination: '/it/accessori/:slug*', permanent: true}
    ];
    // A bare index path (/brands) matched the ':slug*' rule with an empty slug and landed on '/en/brands/' (trailing slash), which cost a second hop. Exact rules go first so the index path redirects once, without the slash.
    const indexRules = unprefixed
      .filter((r) => r.destination.endsWith('/:slug*'))
      .map((r) => ({
        source: r.source.replace(/\/:slug.*$/, ''),
        destination: r.destination.replace(/\/:slug\*$/, ''),
        permanent: true
      }))
      .filter((r) => !r.source.includes(':') && !r.destination.includes(':'));
    return [...indexRules, ...unprefixed, ...Object.entries(REMOVED_PRODUCTS).flatMap(([from, to]) => [
      {source: `/shop/${from}`, destination: `/shop/${to}`, permanent: true},
      {source: `/:locale(fr|nl|it|es|pt)/shop/${from}`, destination: `/:locale/shop/${to}`, permanent: true}
    ])];
  },
  // Security headers for every page. The site loads nothing from third parties (fonts are self-hosted, images are local), so the policy stays on 'self'.
  // 'unsafe-inline' is needed for the inline bootstrap scripts and styles Next.js emits without a nonce.
  async headers() {
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      'upgrade-insecure-requests'
    ].join('; ');
    return [
      {
        source: '/:path*',
        headers: [
          {key: 'Content-Security-Policy', value: csp},
          {key: 'X-Content-Type-Options', value: 'nosniff'},
          {key: 'X-Frame-Options', value: 'SAMEORIGIN'},
          {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
          {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()'},
          {key: 'Strict-Transport-Security', value: 'max-age=63072000'}
        ]
      },
      {
        // API discovery for agents (RFC 9727 api-catalog and the OpenAPI description) on the home page of every language
        source: '/',
        headers: [{key: 'Link', value: '</.well-known/api-catalog>; rel="api-catalog", </.well-known/ard.json>; rel="ard", </openapi.json>; rel="service-desc"; type="application/json", </llms.txt>; rel="describedby"; type="text/plain"'}]
      }
    ];
  },
  async rewrites() {
    return [
      {source: '/openapi.json', destination: '/api/openapi.json'},
      {source: '/.well-known/openapi.json', destination: '/api/openapi.json'}
    ];
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
