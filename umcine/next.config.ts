import type { NextConfig } from "next";

// 10주차: 배포 화면(https)에서 http 서버(EC2)를 바로 부르면 브라우저가 차단함 (혼합 콘텐츠)
// 그래서 브라우저는 같은 주소의 /umc-api로 요청하고, Next.js 서버가 EC2로 대신 전달함
const umcApiProxyTarget = process.env.UMC_API_PROXY_TARGET;

const nextConfig: NextConfig = {
  async rewrites() {
    if (!umcApiProxyTarget) return []; // 로컬에서는 localhost:8080에 바로 요청
    return [
      { source: "/umc-api/:path*", destination: `${umcApiProxyTarget}/:path*` },
    ];
  },
  // create-next-app 기본 설정 그대로 (워크북 2.4: 요청 뒤에 알 수 있는 값은 Suspense 안에서 읽기)
  cacheComponents: true,
  partialPrefetching: true,
  // Vite의 @tailwindcss/vite 플러그인 대신 Turbopack용 Tailwind 로더
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // next/image로 TMDB 포스터를 불러오려면 이미지 서버를 허용 목록에 넣어야 함 (워크북 5.1)
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "image.tmdb.org", pathname: "/t/p/**" },
    ],
  },
};

export default nextConfig;
