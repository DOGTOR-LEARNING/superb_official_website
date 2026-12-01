import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    globalNotFound: true,
  },
  // /platform 介紹頁的 PostHog 事件經由自家網域送出（/ingest 反向代理），
  // 避免被 LINE 等 in-app 瀏覽器與擋追蹤器攔掉。
  // /platform 專用的截圖、情境圖與影片封面也不讓搜尋引擎（含圖片搜尋）收錄。
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];
    return ["/platform-shots/:path*", "/platform-scenes/:path*", "/platform-badges/:path*", "/platform-favicon.svg", "/superb-education-platform.svg"]
      .map((source) => ({ source, headers: noindex }));
  },
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    // Turbopack 需以字串指定 plugin
    remarkPlugins: [["remark-gfm", {}]],
  },
});
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(withMDX(nextConfig));
