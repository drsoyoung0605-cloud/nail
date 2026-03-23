import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: {
    // 오른쪽 하단의 '정적/동적' 상태 마크를 숨깁니다.
    appIsrStatus: false,
  },
};

export default nextConfig;