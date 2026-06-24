# 🚀 Hướng Dẫn Deploy Lên Coolify Chỉ Với 1-Click

Dự án này đã được cấu hình tối ưu hóa 100% để triển khai lên hệ thống **Coolify** một cách an toàn, nhanh chóng và mượt mà nhất bằng công nghệ container Docker kết hợp Nginx.

---

## 🛠 Các File Cấu Hình Đã Được Thiết Lập:
1. **`Dockerfile` (Multi-stage build):** 
   - **Giai đoạn 1:** Sử dụng `node:20-alpine` để cài đặt thư viện và build mã nguồn thành tài sản tĩnh siêu nhẹ.
   - **Giai đoạn 2:** Sử dụng `nginx:stable-alpine` siêu nhỏ gọn để phân phát ứng dụng, loại bỏ hoàn toàn Node.js thừa thãi ở môi trường production để tăng hiệu suất tải trang và tiết kiệm tối đa RAM cho VPS của bạn.
2. **`nginx.conf` (SPA Router Fallback):**
   - Đảm bảo cơ chế Single Page Application (SPA) hoạt động hoàn hảo. Nếu người dùng tải lại trang (F5) khi đang ở các trang con như `/admin` hoặc `/repair`, Nginx sẽ tự động trỏ về `index.html` thay vì báo lỗi `404 Not Found`.
3. **`docker-compose.yml`:**
   - Định nghĩa dịch vụ chuẩn chỉnh cho phép Coolify nhận diện và kích hoạt ứng dụng nhanh chóng chỉ qua một cú click chuột.

---

## 🎯 Các Bước Triển Khai Lên Coolify (Trong 1 Phút):

### Bước 1: Kết nối kho lưu trữ Git
1. Đăng nhập vào bảng điều khiển **Coolify** của bạn.
2. Nhấn nút **Create New Project** hoặc chọn một project hiện tại.
3. Chọn nguồn tài nguyên là **Git Repository** (ví dụ từ GitHub, GitLab hoặc Gitea của bạn).
4. Điền link repository của bạn và chọn nhánh mong muốn (ví dụ: `main` hoặc `master`).

### Bước 2: Chọn Phương Thức Build (Build Pack)
*Coolify sẽ tự động quét thư mục gốc của bạn và tìm thấy cấu hình Docker.*
* **Nếu Coolify tự động chọn "Docker Compose":** Bạn chỉ cần giữ nguyên và nhấn nút **Deploy**.
* **Nếu Coolify tự động chọn "Dockerfile":** 
  - Đặt **Port** là `80` (Cấu hình Nginx bên trong đang lắng nghe cổng 80).
  - Nhấn nút **Deploy**.

### Bước 3: Cấu hình Tên Miền (Domain)
1. Tại phần **Domains** trong trang cấu hình ứng dụng trên Coolify, nhập tên miền mong muốn của bạn (ví dụ: `https://hoanghiep.store` hoặc `https://admin.yourdomain.com`).
2. Coolify sẽ tự động cấp chứng chỉ bảo mật SSL (Let's Encrypt) miễn phí cho tên miền này.

### Bước 4: Lưu & Triển Khai
* Nhấn nút **Deploy** ở góc trên cùng bên phải.
* Hệ thống sẽ tự động build image, cấu hình Nginx SPA, cài đặt chứng chỉ SSL và ứng dụng của bạn sẽ hoạt động trực tuyến ngay lập tức!

---

## 🔒 Tính Năng Bảo Mật Thêm Cho Trang Quản Trị:
* Ứng dụng hiện tại đã được loại bỏ hoàn toàn cơ chế đăng nhập bằng mật khẩu thủ công kém an toàn.
* Chỉ các tài khoản Gmail (Google Account SSO) nằm trong danh sách trắng **Admin** được định nghĩa sẵn trong hệ thống mới được phép vượt qua vòng kiểm soát để đăng nhập thành công.
* Khi thêm Admin mới, bạn có thể thực hiện trực tiếp tại tab **Phân quyền & Vai trò** ngay trong Trang Quản Trị của mình.

Chúc bạn triển khai dự án thành công mượt mà! 🚀
