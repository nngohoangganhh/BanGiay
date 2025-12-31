# 🏪 SneakerHouse Management System - Hướng Dẫn Sử Dụng

## 📋 Tổng Quan Dự Án

**SneakerHouse** là hệ thống quản lý cửa hàng giày sneaker được xây dựng bằng Spring Boot với giao diện web hiện đại.

### 🛠️ Công Nghệ Sử Dụng
- **Backend:** Spring Boot 3.2.0, Java 21
- **Database:** MySQL 8.0
- **Frontend:** HTML5, CSS3, JavaScript, Bootstrap 5.3.0
- **Template Engine:** Thymeleaf
- **Authentication:** JWT
- **Payment:** MoMo Payment Gateway
- **Email:** Gmail SMTP

---

## 🚀 Cài Đặt và Chạy Dự Án

### 1. Yêu Cầu Hệ Thống
- **Java:** JDK 21 trở lên
- **MySQL:** 8.0 trở lên
- **Maven:** 3.6 trở lên (tùy chọn)
- **IDE:** IntelliJ IDEA, Eclipse, hoặc VS Code

### 2. Cấu Hình Database

#### Tạo Database:
```sql
CREATE DATABASE electronic_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### Cấu hình trong `application.properties`:
```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/electronic_store?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Ho_Chi_Minh
spring.datasource.username=root
spring.datasource.password=123456
```

### 3. Chạy Dự Án

#### Cách 1: Sử dụng IDE
1. Mở project trong IDE
2. Chạy class `ElectronicStoreApplication.java`
3. Ứng dụng sẽ khởi động trên port 8080

#### Cách 2: Sử dụng Maven
```bash
mvn clean compile
mvn spring-boot:run
```

#### Cách 3: Sử dụng JAR file
```bash
java -jar target/store-0.0.1-SNAPSHOT.jar
```

---

## 🌐 URL và Cổng Truy Cập

### **Cổng mặc định:** `8080`

### **Base URL:** `http://localhost:8080`

---

## 📱 Giao Diện Người Dùng

### 🏠 Trang Chủ
- **URL:** `http://localhost:8080/`
- **Mô tả:** Trang chủ với sản phẩm nổi bật, danh mục, banner

### 👤 Xác Thực
- **Đăng nhập:** `http://localhost:8080/login`
- **Đăng ký:** `http://localhost:8080/register`
- **Xác thực email:** `http://localhost:8080/check-email`
- **Xác thực thành công:** `http://localhost:8080/email-verification-success`

### 🛍️ Mua Sắm
- **Sản phẩm:** `http://localhost:8080/products`
- **Chi tiết sản phẩm:** `http://localhost:8080/products/{id}`
- **Giỏ hàng:** `http://localhost:8080/cart`
- **Thanh toán:** `http://localhost:8080/checkout`
- **Kết quả thanh toán:** `http://localhost:8080/payment/result`

### 👤 Quản Lý Tài Khoản
- **Thông tin cá nhân:** `http://localhost:8080/profile`
- **Đơn hàng:** `http://localhost:8080/orders`
- **Danh sách yêu thích:** `http://localhost:8080/wishlist`

### 📞 Hỗ Trợ
- **Liên hệ:** `http://localhost:8080/contact`
- **FAQ:** `http://localhost:8080/faq`

---

## ⚙️ Giao Diện Quản Trị

### 📊 Dashboard
- **URL:** `http://localhost:8080/admin/dashboard`
- **Mô tả:** Tổng quan thống kê, biểu đồ doanh thu

### 📦 Quản Lý Sản Phẩm
- **Danh sách sản phẩm:** `http://localhost:8080/admin/products`
- **Thêm sản phẩm:** `http://localhost:8080/admin/products/create`
- **Sửa sản phẩm:** `http://localhost:8080/admin/products/{id}/edit`

### 🏷️ Quản Lý Danh Mục
- **Danh sách danh mục:** `http://localhost:8080/admin/categories`
- **Thêm danh mục:** `http://localhost:8080/admin/categories/create`
- **Sửa danh mục:** `http://localhost:8080/admin/categories/{id}/edit`

### 🛒 Quản Lý Đơn Hàng
- **Danh sách đơn hàng:** `http://localhost:8080/admin/orders`
- **Chi tiết đơn hàng:** `http://localhost:8080/admin/orders/{id}`

### 👥 Quản Lý Người Dùng
- **Danh sách người dùng:** `http://localhost:8080/admin/users`
- **Chi tiết người dùng:** `http://localhost:8080/admin/users/{id}`

### 💯 Quản Lý Khuyến Mãi
- **Danh sách khuyến mãi:** `http://localhost:8080/admin/promotions`
- **Thêm khuyến mãi:** `http://localhost:8080/admin/promotions/create`

### ❓ Quản Lý FAQ
- **Danh sách FAQ:** `http://localhost:8080/admin/faq`

### ⚙️ Cài Đặt
- **URL:** `http://localhost:8080/admin/settings`

---

## 🔌 API Endpoints

### 🔐 Authentication API
```
POST /api/auth/login          - Đăng nhập
POST /api/auth/register       - Đăng ký
POST /api/auth/verify-email   - Xác thực email
POST /api/auth/resend-verification - Gửi lại email xác thực
```

### 🛍️ Product API
```
GET  /api/products                    - Lấy danh sách sản phẩm
GET  /api/products/{id}               - Lấy chi tiết sản phẩm
GET  /api/products/search             - Tìm kiếm sản phẩm
GET  /api/products/category/{id}      - Lấy sản phẩm theo danh mục
GET  /api/products/{id}/related       - Lấy sản phẩm liên quan
```

### 🛒 Order API
```
GET  /api/orders                      - Lấy danh sách đơn hàng
POST /api/orders                      - Tạo đơn hàng mới
GET  /api/orders/{id}                 - Lấy chi tiết đơn hàng
PUT  /api/orders/{id}/status          - Cập nhật trạng thái đơn hàng
```

### 💳 Payment API
```
POST /api/payment/momo/create         - Tạo thanh toán MoMo
GET  /api/payment/momo/return         - Callback từ MoMo
POST /api/payment/momo/notify         - Webhook từ MoMo
```

---

## 🗄️ Cấu Trúc Database

### Bảng Chính:
- **users** - Thông tin người dùng
- **products** - Sản phẩm
- **categories** - Danh mục sản phẩm
- **orders** - Đơn hàng
- **order_items** - Chi tiết đơn hàng
- **payments** - Thanh toán
- **cart_items** - Giỏ hàng
- **wishlist** - Danh sách yêu thích
- **promotions** - Khuyến mãi
- **faq** - Câu hỏi thường gặp
- **faq_categories** - Danh mục FAQ

---

## 📧 Cấu Hình Email

### Gmail SMTP:
```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=ngohoanga312@gmail.com
spring.mail.password=pnvxlfbtkeehcdan
```

### Lưu ý:
- Sử dụng App Password của Gmail
- Bật 2-Factor Authentication
- Cấu hình trong `application.properties`

---

## 💰 Cấu Hình Thanh Toán MoMo

### Test Environment:
```properties
momo.partner-code=MOMOBKUN20180529
momo.access-key=klm05TvNBzhg7h7j
momo.secret-key=at67qH6mk8w5Y1nAyMoYKMWACiEi2bsa
momo.endpoint=https://test-payment.momo.vn/v2/gateway/api/create
```

### Lưu ý:
- Đây là thông tin test, không sử dụng cho production
- Cần đăng ký tài khoản MoMo để lấy thông tin thực

---

## 📁 Cấu Trúc Thư Mục

```
src/
├── main/
│   ├── java/com/electronic/store/
│   │   ├── config/          # Cấu hình
│   │   ├── controller/      # Controller
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── entity/         # Entity JPA
│   │   ├── repository/     # Repository
│   │   ├── service/        # Service layer
│   │   ├── security/       # Security
│   │   └── utils/          # Utilities
│   └── resources/
│       ├── static/         # CSS, JS, Images
│       ├── templates/      # HTML Templates
│       └── application.properties
└── test/                   # Test files
```

---

## 🎨 Giao Diện và Theme

### Theme Màu Sắc:
- **Cam chính:** `#ff6b35`
- **Xanh đậm:** `#2c3e50`
- **Đen:** `#000000`
- **Trắng:** `#ffffff`

### Responsive Design:
- Bootstrap 5.3.0
- Mobile-first approach
- Glassmorphism effects
- Smooth animations

---

## 🔧 Troubleshooting

### Lỗi Thường Gặp:

1. **Database Connection Error:**
   - Kiểm tra MySQL đã chạy chưa
   - Kiểm tra username/password trong `application.properties`
   - Đảm bảo database `electronic_store` đã được tạo

2. **Port 8080 đã được sử dụng:**
   - Thay đổi port trong `application.properties`: `server.port=8081`
   - Hoặc kill process đang sử dụng port 8080

3. **Email không gửi được:**
   - Kiểm tra App Password của Gmail
   - Bật 2-Factor Authentication
   - Kiểm tra firewall/antivirus

4. **Upload file không được:**
   - Kiểm tra thư mục `uploads/products/` có tồn tại
   - Kiểm tra quyền ghi file

---

## 📞 Hỗ Trợ

### Thông Tin Liên Hệ:
- **Email:** info@sneakerhouse.com
- **Địa chỉ:** Trường Đại học Tài Nguyên và Môi trường Hà Nội
- **Hotline:** 0123 456 789

### Tài Liệu Tham Khảo:
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/)
- [Thymeleaf Documentation](https://www.thymeleaf.org/documentation.html)

---

## 📝 Changelog

### Version 1.0.0 (2025)
- ✅ Hoàn thiện hệ thống quản lý sản phẩm
- ✅ Tích hợp thanh toán MoMo
- ✅ Gửi email xác thực
- ✅ Giao diện responsive
- ✅ Quản lý đơn hàng
- ✅ Hệ thống khuyến mãi
- ✅ FAQ và liên hệ

---

**© 2025 SneakerHouse. All rights reserved.**




Dựa trên file cấu hình application.properties, đây là thông tin URL của dự án SneakerHouse:
🌐 URL của dự án:
URL chính:
Local: http://localhost:8080
Port: 8080
Context Path: / (root)
URLs quan trọng khác:
📧 Email Verification:
http://localhost:8080/api/auth/verify-email
💳 Thanh toán MoMo:
Redirect URL: http://localhost:8080/payment/momo/return
Notify URL: http://localhost:8080/payment/momo/notify
📁 Upload Files:
Upload URL: http://localhost:8080/uploads/products
🗄️ Database:
MySQL: localhost:3306
Database: electronic_store
Username: root
Password: 123456
📧 Email Service:
SMTP: Gmail (smtp.gmail.com:587)
From: SneakerHouse (ngohoanga312@gmail.com)
Để chạy dự án, bạn cần:
Khởi động MySQL server trên port 3306
Tạo database electronic_store
Chạy ứng dụng Spring Boot trên port 8080
Truy cập http://localhost:8080 để sử dụng ứng dụng