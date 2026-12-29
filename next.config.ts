import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  // Một trang duy nhất: nhúng CSS vào HTML để hiện ngay, không chờ thêm một lượt tải
  experimental: { inlineCss: true },
  turbopack: { root: __dirname },
  async headers() {
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    // Thay ảnh thì đặt tên tệp mới, vì máy khách giữ ảnh cũ 30 ngày
    const photos = [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=31536000' }];
    return [{ source: '/fonts/:path*', headers: cache }, { source: '/img/:path*', headers: photos }, { source: '/cut/:path*', headers: photos }];
  },
};
export default config;
