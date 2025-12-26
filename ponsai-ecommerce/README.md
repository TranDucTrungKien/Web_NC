# 🌳 Ponsai E-commerce

Dự án thương mại điện tử bán cây Bonsai và các sản phẩm liên quan.

## 📁 Cấu trúc dự án

```
ponsai-ecommerce/
├── Backend/           # Node.js + Express.js API
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Custom middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   └── server.js      # Entry point
│   └── package.json
│
└── Frontend/          # Angular 17 Application
    ├── src/
    │   ├── app/
    │   │   ├── core/      # Services, Guards, Models
    │   │   ├── pages/     # Page components
    │   │   └── shared/    # Shared components
    │   ├── assets/        # Static files
    │   └── environments/  # Environment configs
    └── package.json
```

## 🚀 Cài đặt

### Prerequisites

- Node.js v18+
- MongoDB (local hoặc MongoDB Atlas)
- Angular CLI v17+

### Backend Setup

1. Di chuyển đến thư mục Backend:
```bash
cd Backend
```

2. Cài đặt dependencies:
```bash
npm install
```

3. File `.env` đã có sẵn (tạo từ `.env.example` nếu cần)

4. Khởi động MongoDB (nếu dùng local):
```bash
mongod
```

5. Chạy server:
```bash
# Development với auto-reload
npm run dev

# Production
npm start
```

6. **Tạo dữ liệu mẫu (lần đầu tiên):**
```bash
npm run seed
# Hoặc
node seeder-fixed.js
```

Credentials sau khi seed:
- Admin: `admin@ponsai.com` / `Admin@123`
- User: `user@ponsai.com` / `User@123`

### Frontend Setup

1. Di chuyển đến thư mục Frontend:
```bash
cd Frontend
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy ứng dụng:
```bash
ng serve
# Hoặc
npm start
```

4. Mở trình duyệt tại `http://localhost:4200`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký tài khoản
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại
- `PUT /api/auth/updateprofile` - Cập nhật profile
- `PUT /api/auth/updatepassword` - Đổi mật khẩu

### Products
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/:id` - Lấy chi tiết sản phẩm
- `POST /api/products` - Tạo sản phẩm (Admin)
- `PUT /api/products/:id` - Cập nhật sản phẩm (Admin)
- `DELETE /api/products/:id` - Xóa sản phẩm (Admin)

### Categories
- `GET /api/categories` - Lấy danh sách danh mục
- `GET /api/categories/:id` - Lấy chi tiết danh mục
- `GET /api/categories/slug/:slug` - Lấy danh mục theo slug

### Cart
- `GET /api/cart` - Lấy giỏ hàng
- `POST /api/cart/add` - Thêm sản phẩm vào giỏ
- `PUT /api/cart/update/:productId` - Cập nhật số lượng
- `DELETE /api/cart/remove/:productId` - Xóa sản phẩm khỏi giỏ

### Orders
- `GET /api/orders` - Lấy danh sách đơn hàng của user
- `GET /api/orders/:id` - Lấy chi tiết đơn hàng
- `POST /api/orders` - Tạo đơn hàng mới
- `PUT /api/orders/:id/cancel` - Hủy đơn hàng

### Blogs
- `GET /api/blogs` - Lấy danh sách bài viết
- `GET /api/blogs/:id` - Lấy chi tiết bài viết

### Contact
- `POST /api/contact` - Gửi liên hệ

## 🎨 Tính năng

### Frontend
- ✅ Trang chủ với banner slider, sản phẩm nổi bật
- ✅ Trang cửa hàng với bộ lọc và sắp xếp
- ✅ Chi tiết sản phẩm với gallery ảnh
- ✅ Giỏ hàng và thanh toán
- ✅ Đăng nhập/Đăng ký
- ✅ Quản lý tài khoản (profile, đơn hàng, địa chỉ)
- ✅ Blog và chi tiết bài viết
- ✅ Trang liên hệ
- ✅ Tìm kiếm sản phẩm
- ✅ Responsive design

### Backend
- ✅ RESTful API
- ✅ JWT Authentication
- ✅ MongoDB với Mongoose
- ✅ Password hashing với bcrypt
- ✅ Role-based access control

## 🛠️ Công nghệ sử dụng

### Frontend
- Angular 17 (Standalone Components)
- TypeScript
- SCSS
- RxJS
- Font Awesome 6.5

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT
- bcryptjs

## 🎨 Design System

### Colors
- Primary: `#6B8E23` (Olive Green)
- Secondary: `#2C3E50` (Dark Blue)
- Accent: `#E74C3C` (Red - Sale)
- Background: `#F8F8F8`

### Fonts
- Headings: Cormorant Garamond
- Body: Poppins

## 📝 License

MIT License

## 👨‍💻 Author

Ponsai Team
