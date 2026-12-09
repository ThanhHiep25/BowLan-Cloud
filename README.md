# BowlanCloud (Demo)

Website demo giới thiệu dịch vụ Cloud Server, Máy chủ vật lý, Proxy và Anti-DDoS của **BowlanCloud**, xây dựng bằng **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4** và **Framer Motion**.

## Yêu cầu

- Node.js `18.17+`
- npm / pnpm / yarn

## Cài đặt & chạy

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem demo.

### Build production

```bash
npm run build
npm run start
```

## Biến môi trường (tùy chọn)

Tạo `.env.local` nếu muốn cấu hình domain dùng cho metadata & sitemap:

```env
NEXT_PUBLIC_SITE_URL=https://bowlan.vn
```

## Cấu trúc chính

```text
src/
├── app/
│   ├── (main)/pages/     # Các trang nội dung (products, blog, status, contact, ...)
│   ├── auth/             # Đăng nhập & đăng ký (demo)
│   ├── api/contact/      # API route demo cho form liên hệ
│   └── layout.tsx        # Root layout & metadata
├── components/           # Navbar, Footer, SearchModal, ServiceCard, ...
└── context/              # AuthContext (mock localStorage cho demo)
```

> **Lưu ý:** Đây là bản demo giao diện — dữ liệu sản phẩm, trạng thái hệ thống, form liên hệ và xác thực người dùng đang được giả lập ở phía client.
