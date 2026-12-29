# Na Wedding, landing page

Next.js (App Router), GSAP ScrollTrigger, WebGL thuần cho nền lụa bạc. Một trang tĩnh, không cần biến môi trường.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Deploy Vercel

Import repo (hoặc chạy `npx vercel` tại thư mục này), giữ nguyên mọi thiết lập mặc định. `photos-data`, `favicon-na-wedding` và `public/heros` là tư liệu gốc, chỉ giữ trên máy, không có trong repo.

## Nén ảnh

Thêm bản WebP lớn nhất (`na-XX-1920.webp` hoặc `XX-full.webp`) rồi chạy `node scripts/nen-anh.mjs` để tạo các cỡ AVIF. Thay ảnh thì nên dùng số mới, vì máy khách giữ ảnh cũ 30 ngày.

## Sửa nội dung

- Giá, số điện thoại, địa chỉ, trang phục, album: `lib/data.ts`
- Thứ tự các phần và phần chữ: `app/page.tsx`
- Ảnh đã nén nằm ở `public/img`: AVIF bốn cỡ cho máy mới, WebP ba cỡ (480, 960, 1920) cho máy cũ; tỉ lệ ở `lib/ratios.json`
- Nhân vật tách nền nằm ở `public/cut` (AVIF cao 700, 1000, 1300 và cỡ gốc, kèm WebP), kích thước ở `lib/cut-sizes.json`

Hiệu ứng luôn chạy, kể cả khi máy bật "giảm chuyển động", theo yêu cầu dự án.
Form chưa nối máy chủ: khách điền xong sẽ có sẵn nội dung để chép và gửi qua Zalo hoặc Messenger.
