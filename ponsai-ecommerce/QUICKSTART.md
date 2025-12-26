# HƯỚNG DẪN CHẠY PONSAI E-COMMERCE

## ✅ Bước 1: Chuẩn bị

### Tải MongoDB Community
- Nếu chưa có: https://www.mongodb.com/try/download/community
- Cài đặt xong sẽ tự động chạy như Windows Service

### Kiểm tra Node.js & npm
```bash
node --version  # v18 trở lên
npm --version   # 8+ trở lên
```

---

## 🚀 Bước 2: Khởi động Backend

### Terminal 1 - Backend Server

```bash
cd D:\WebNC\ponsai-ecommerce\Backend
npm install          # Lần đầu tiên
npm run dev          # Chạy development server
```

**Output mong đợi:**
```
Server running on port 5000
MongoDB Connected: localhost
```

### Terminal 2 - Tạo dữ liệu mẫu

```bash
cd D:\WebNC\ponsai-ecommerce\Backend
node seeder-fixed.js
```

**Output mong đợi:**
```
🌱 Starting database seed...
✅ Users seeded
✅ Categories seeded
✅ Products seeded
✅ Blogs seeded
🎉 Database seeded successfully!

Login credentials:
   Admin: admin@ponsai.com / Admin@123
   User: user@ponsai.com / User@123
```

---

## 🎨 Bước 3: Khởi động Frontend

### Terminal 3 - Angular Development Server

```bash
cd D:\WebNC\ponsai-ecommerce\Frontend
npm install          # Lần đầu tiên (mất 5-10 phút)
ng serve --open      # Hoặc: npm start
```

**Mở tự động:** http://localhost:4200

---

## 🔑 Đăng Nhập Test

Sau khi chạy seeder, sử dụng các tài khoản sau:

| Role  | Email                 | Password  | Ghi chú       |
|-------|-----------------------|-----------|---------------|
| Admin | admin@ponsai.com     | Admin@123 | Tất cả quyền  |
| User  | user@ponsai.com      | User@123  | Khách hàng    |

---

## 📋 Kiểm tra Hệ thống

### Backend API
```bash
curl http://localhost:5000/api/categories
curl http://localhost:5000/api/products
```

### Frontend
Truy cập: http://localhost:4200

---

## ⚠️ Khắc Phục Sự Cố

### MongoDB không kết nối
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Giải pháp:** Khởi động MongoDB service
```bash
# Windows
net start MongoDB

# Hoặc tìm MongoDB Compass trong Start Menu → Start Server
```

### npm install lâu
Đợi hoàn thành (5-10 phút). Nếu lỗi, thử:
```bash
npm cache clean --force
npm install --legacy-peer-deps
```

### Cổng 5000 đã sử dụng
Thay đổi PORT trong file `.env`:
```env
PORT=5001
```

### Angular serve lỗi
```bash
# Xóa node_modules và cài lại
rm -r node_modules  # Windows: rmdir /s node_modules
npm install
```

---

## 📝 Các lệnh hữu ích

### Backend
```bash
npm run dev          # Development mode
npm start            # Production mode
npm run seed         # Chạy seeder
node seeder-fixed.js # Chạy seeder trực tiếp
```

### Frontend
```bash
ng serve             # Dev server
ng build             # Build production
ng test              # Chạy tests
ng lint              # Kiểm tra code
```

---

## 🌐 Các Endpoint Quan Trọng

```
Backend:  http://localhost:5000
Frontend: http://localhost:4200

API:      http://localhost:5000/api
Admin:    http://localhost:4200/auth/login
Shop:     http://localhost:4200/shop
Cart:     http://localhost:4200/cart
```

---

## 📂 Cấu trúc Thư Mục

```
ponsai-ecommerce/
├── Backend/
│   ├── src/
│   ├── .env
│   ├── seeder-fixed.js
│   └── package.json
└── Frontend/
    ├── src/
    ├── angular.json
    └── package.json
```

---

## ✨ Tính năng Chính

✅ Đăng nhập / Đăng ký
✅ Xem danh sách sản phẩm
✅ Tìm kiếm sản phẩm
✅ Giỏ hàng
✅ Thanh toán
✅ Quản lý đơn hàng
✅ Quản lý tài khoản
✅ Blog
✅ Liên hệ

---

**Cần giúp đỡ? Kiểm tra lại các bước hoặc tham khảo README.md chính**
