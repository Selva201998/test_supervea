import type { NextConfig } from "next";


const nextConfig: NextConfig = {
    /* config options here */
    // Move the dev-only Next.js indicator badge out of the bottom-left so it
    // doesn't overlap the workflow cards. (Dev only — never ships to prod.)
    devIndicators: {
        position: "bottom-right",
    },
    // remove console in production
    compiler: {
        removeConsole: process.env.NODE_ENV !== "development",
    },
    productionBrowserSourceMaps: false, // disable source maps in production
    images: {
        qualities: [50, 75, 100],
        remotePatterns: [
          {
				protocol: "https",
				hostname: "cdn.simpleicons.org",
			},
			{
				protocol: "https",
				hostname: "randomuser.me",
			},
			{
				protocol: "https",
				hostname: "ik.imagekit.io",
			},
			{
        protocol: "https",
				hostname: "html.tailus.io",
			},
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "dynamic.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "www.pngmart.com",
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
		],
        minimumCacheTTL: 86_400,
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
	reactStrictMode: true,
	typescript: {
        ignoreBuildErrors: process.env.NODE_ENV === 'production',
    },
	async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,DELETE,PATCH,POST,PUT",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
          },
        ],
      },
      {
        source: "/:all*(svg|jpg|png|webp)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
