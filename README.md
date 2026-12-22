# TutorHub

Web kết nối học viên với gia sư. Học viên tìm gia sư, nhắn tin, đặt lịch và thanh toán trên web. Tiền được hệ thống giữ lại, học xong và học viên xác nhận thì mới chuyển cho gia sư (trừ hoa hồng). Nếu học viên không xác nhận và không khiếu nại thì sau 48 giờ tự chuyển.

Đồ án môn Nhập môn Công nghệ phần mềm (IT3180), Nhóm 25.

**Công nghệ:** NestJS, TypeORM, MySQL 8, Socket.IO, React, Vite, Tailwind CSS, shadcn/ui.

## Chạy bằng Docker

```bash
cp .env.example .env
docker compose up --build
```

Trước khi chạy phải đổi `MYSQL_ROOT_PASSWORD`, `DB_PASSWORD` và `JWT_SECRET` trong `.env`. `JWT_SECRET` dài ít nhất 32 ký tự, để nguyên giá trị mẫu thì backend không khởi động. Tạo nhanh bằng:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

- Web: http://localhost:5173
- Swagger: http://localhost:9090/api/docs
- Hộp thư demo (xem mã OTP): http://localhost:5173/dev/mailbox

Lần đầu chạy backend tự tạo bảng và nạp dữ liệu mẫu. MySQL trong Docker mở ở cổng 3307.

## Chạy không cần Docker

Cần Node.js 22 và MySQL 8.

1. Tạo database:

```sql
CREATE DATABASE tutorhub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE tutorhub_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'tutorhub'@'localhost' IDENTIFIED BY 'tutorhub';
GRANT ALL PRIVILEGES ON tutorhub.* TO 'tutorhub'@'localhost';
GRANT ALL PRIVILEGES ON tutorhub_test.* TO 'tutorhub'@'localhost';
```

2. Chạy backend (cổng 9090):

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

3. Chạy frontend (cổng 5173):

```bash
cd frontend
npm install
npm run dev
```

Muốn xóa hết và nạp lại dữ liệu mẫu: `npm run seed` trong thư mục `backend`.

## Tài khoản mẫu

Mật khẩu chung là `123456`.

| Email | Vai trò |
|---|---|
| `admin@tutorhub.vn` | Admin |
| `giasu@tutorhub.vn` | Gia sư |
| `hocvien@tutorhub.vn` | Học viên |

Ngoài ra có `giasu01` đến `giasu49@tutorhub.vn` và `hocvien01` đến `hocvien29@tutorhub.vn` (`hocvien28` đang bị khóa).

## Các bước demo

1. Đăng nhập học viên, tìm gia sư, mở hồ sơ và nhắn tin thử.
2. Chọn một khung giờ trống, bấm **Giữ chỗ và thanh toán**. Chỗ được giữ 15 phút.
3. Ở cổng giả lập bấm **Thanh toán thành công**.
4. Đăng nhập admin, vào *Công cụ demo* tua giờ qua giờ học.
5. Học viên bấm **Xác nhận hoàn tất** rồi viết đánh giá. Gia sư nhận 90%, hệ thống giữ 10%.
6. Gia sư vào **Ví** gửi yêu cầu rút tiền, admin duyệt ở *Rút tiền*.
7. Admin mở **Dòng tiền** xem sổ sách có khớp không.

Có thể thử thêm: hủy buổi, để hết giờ giữ chỗ, khiếu nại, hoặc tua thêm 48 giờ để tiền tự chuyển. Xong thì bấm **Về giờ thật**.

## Thanh toán VNPay

Mặc định dùng cổng giả lập. Muốn dùng VNPay sandbox thì đăng ký tại https://sandbox.vnpayment.vn/devreg/, chạy `ngrok http 9090` rồi sửa `.env`:

```
PAYMENT_PROVIDER=vnpay
VNPAY_TMN_CODE=...
VNPAY_HASH_SECRET=...
VNPAY_RETURN_URL=https://<ngrok>/api/payments/vnpay/return
VNPAY_PROCESS_ON_RETURN=false
```

Khai báo IPN URL bên VNPay là `https://<ngrok>/api/payments/vnpay/ipn`. Không có ngrok thì để `VNPAY_PROCESS_ON_RETURN=true`.

## Test

```bash
cd backend
npm test             # unit test
npm run test:e2e     # integration test, cần MySQL và database tutorhub_test

cd frontend
npm test             # Vitest
npm run e2e          # Playwright
```

Trước khi chạy Playwright cần bật backend với `DEMO_MODE=true`, `RATE_LIMIT_AUTH_PER_MINUTE=100`, và cài trình duyệt bằng `npx playwright install chromium`.

## Tài liệu

- [docs/SRS.md](docs/SRS.md): đặc tả yêu cầu
- [docs/SDD.md](docs/SDD.md): thiết kế, cơ sở dữ liệu, danh sách API
- [docs/MODULES.md](docs/MODULES.md): phân chia module
- [docs/DECISIONS.md](docs/DECISIONS.md): các lựa chọn kỹ thuật
- `docs/openapi.json`, `docs/postman/`: sinh từ Swagger bằng `python3 scripts/gen-postman.py`

## Thành viên

| Họ tên | MSSV | GitHub | Phụ trách |
|---|---|---|---|
| Lâm Tuấn Mạnh (nhóm trưởng) | 202416554 | [@Manhlam1](https://github.com/Manhlam1) | Kiến trúc chung, M4: thanh toán, escrow, ví |
| Trần Việt Hưng | 202416509 | [@hunz6](https://github.com/hunz6) | M1: tài khoản, phân quyền, cấu hình |
| Thái Doãn Minh | 202416564 | [@sylv1aq](https://github.com/sylv1aq), [@MinhTimmothy](https://github.com/MinhTimmothy) | M2: hồ sơ gia sư, tìm kiếm, đánh giá |
| Lưu Đức Thành | 202416614 | [@thathwluu22](https://github.com/thathwluu22) | M3: lịch trống, đặt lịch, job nền |
| Vũ Mạnh Tuyên | 202416644 | [@TuyenVMt](https://github.com/TuyenVMt) | M5: chat, thông báo, khiếu nại, trang admin |
