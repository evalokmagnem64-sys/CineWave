import type {NextConfig} from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {cpus: 2},
  images: {
    remotePatterns: [
      {protocol: "https", hostname: "image.tmdb.org"},
      {protocol: "https", hostname: "images.unsplash.com"},
      {protocol: "https", hostname: "storage.googleapis.com"},
      {protocol: "https", hostname: "commondatastorage.googleapis.com"},
      {protocol: "https", hostname: "i.ytimg.com"},
      {protocol: "https", hostname: "picsum.photos"}
    ],
    formats: ["image/avif", "image/webp"]
  },
  async headers() {
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.youtube.com https://s.ytimg.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://image.tmdb.org https://images.unsplash.com https://i.ytimg.com https://picsum.photos https://*.supabase.co",
      "media-src 'self' blob: https://commondatastorage.googleapis.com https://storage.googleapis.com https://*.akamaihd.net https://*.supabase.co",
      "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
      "connect-src 'self' https://api.themoviedb.org https://*.supabase.co https://*.akamaihd.net",
      "font-src 'self' data:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests"
    ].join("; ");

    return [{
      source: "/(.*)",
      headers: [
        {key: "Content-Security-Policy", value: csp},
        {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
        {key: "X-Content-Type-Options", value: "nosniff"},
        {key: "X-Frame-Options", value: "DENY"},
        {key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self), payment=(), usb=()"},
        {key: "Cross-Origin-Opener-Policy", value: "same-origin"}
      ]
    }];
  }
};

export default withNextIntl(nextConfig);
