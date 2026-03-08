# Step 4: Frontend (Next.js + React)

## Mục tiêu
- Xây dựng giao diện web với Next.js 14
- Form nhập thông tin hồ sơ vay
- Hiển thị kết quả credit score (score, biểu đồ, recommendation)
- Xem lịch sử applications
- Kết nối backend API (Render) và Supabase

## Cấu trúc files

```
Step04_Frontend/
├── package.json            # Dependencies
├── next.config.js          # Next.js config
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
├── .env.example            # Template biến môi trường
├── public/                 # Static assets
│   └── favicon.ico
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.js       # Root layout
│   │   ├── page.js         # Trang chủ
│   │   ├── globals.css     # Global CSS
│   │   ├── apply/
│   │   │   └── page.js     # Trang nộp đơn
│   │   └── history/
│   │       └── page.js     # Trang lịch sử
│   ├── components/
│   │   ├── Navbar.js       # Navigation bar
│   │   ├── ApplicationForm.js  # Form nộp đơn
│   │   ├── ScoreResult.js   # Hiển thị kết quả
│   │   └── HistoryTable.js  # Bảng lịch sử
│   └── lib/
│       ├── api.js          # Gọi backend API
│       └── supabase.js     # Supabase client
└── README.md               # File này
```

## Setup local

### 1. Install Node.js dependencies
```bash
cd Step04_Frontend
npm install
```

### 2. Tạo file `.env.local` từ template
```bash
cp .env.example .env.local
# Sửa file: thêm URL backend và Supabase keys
```

### 3. Chạy development server
```bash
npm run dev
```

### 4. Truy cập
- http://localhost:3000 → Trang chủ
- http://localhost:3000/apply → Form nộp đơn
- http://localhost:3000/history → Lịch sử

## Lưu ý
- Đảm bảo backend (Step02) đang chạy trước khi test frontend
- Theo mặc định sẽ gọi: http://localhost:8000 (backend local)
- Khi deploy Vercel, đổi thành URL Render

## Tiếp theo
→ [Step 5: Deployment](../Step05_Deployment/README.md)
