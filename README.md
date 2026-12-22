# TutorHub

Nền tảng trung gian kết nối học viên với gia sư. Học viên tìm gia sư theo môn, khu vực, mức giá; xem hồ sơ và đánh giá; nhắn tin; chọn khung giờ trống và thanh toán qua cổng của hệ thống. Tiền được hệ thống **giữ hộ (escrow)**, chỉ giải ngân vào ví gia sư (sau khi trừ hoa hồng) khi buổi học đã diễn ra và học viên xác nhận, hoặc tự động sau 48 giờ nếu không có khiếu nại.

Đồ án môn Công nghệ phần mềm (IT3180). Ba vai trò: **Học viên**, **Gia sư**, **Quản trị viên**.

| Thành phần | Công nghệ |
|---|---|
| Backend | NestJS 11 (TypeScript), TypeORM, MySQL 8, JWT, Socket.IO, Swagger |
| Frontend | React 19, Vite, Tailwind CSS v4, shadcn/ui (Radix UI), React Router, Axios |
| Thanh toán | Cổng giả lập (mặc định) hoặc VNPay sandbox |
| Test | Jest (unit) + Supertest (integration trên MySQL thật) |

Lý do chọn NestJS thay vì Spring Boot và các quyết định kỹ thuật khác: xem [docs/DECISIONS.md](docs/DECISIONS.md).

---

## 1. Chạy nhanh bằng Docker

Cần Docker Desktop (hoặc Docker Engine + Compose v2).

```bash
cp .env.example .env        # Windows: copy .env.example .env
# mở .env, đổi MYSQL_ROOT_PASSWORD, DB_PASSWORD, JWT_SECRET
docker compose up --build
```

> **Bắt buộc đổi `JWT_SECRET`.** Backend trong Docker chạy với `NODE_ENV=production` và sẽ **dừng ngay khi khởi động** nếu `JWT_SECRET` trống, ngắn hơn 32 ký tự hoặc vẫn là giá trị mẫu. Tạo khóa: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` rồi dán vào `.env`.

| Địa chỉ | Nội dung |
|---|---|
| http://localhost:5173 | Web |
| http://localhost:9090/api/docs | Swagger |
| http://localhost:5173/dev/mailbox | Hộp thư demo: người vừa đăng ký thấy mã OTP của mình, admin thấy mọi thư |

Lần chạy đầu backend tự tạo bảng và nạp dữ liệu mẫu (khoảng 20–40 giây). MySQL trong compose mở ra ngoài ở cổng **3307** để không đụng MySQL sẵn có trên máy.

## 2. Chạy thủ công (không cần Docker)

Cần **Node.js 22** và **MySQL 8**.

**Bước 1. Tạo database** (chạy trong MySQL Workbench hoặc `mysql -u root -p`):

```sql
CREATE DATABASE tutorhub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE tutorhub_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;  -- cho integration test
CREATE USER 'tutorhub'@'localhost' IDENTIFIED BY 'tutorhub';
GRANT ALL PRIVILEGES ON tutorhub.* TO 'tutorhub'@'localhost';
GRANT ALL PRIVILEGES ON tutorhub_test.* TO 'tutorhub'@'localhost';
FLUSH PRIVILEGES;
```

**Bước 2. Backend** (cổng 9090):

```bash
cd backend
cp .env.example .env        # sửa DB_USER/DB_PASSWORD nếu khác, đổi JWT_SECRET
npm install
npm run start:dev
```

Database trống thì backend tự nạp dữ liệu mẫu. Muốn xóa sạch và nạp lại từ đầu: `npm run seed`.

**Bước 3. Frontend** (cổng 5173, tự chuyển `/api` và `/socket.io` sang backend):

```bash
cd frontend
npm install
npm run dev
```

Mở http://localhost:5173.

## 3. Tài khoản mẫu

Mật khẩu của **mọi** tài khoản mẫu là `123456`. Trang đăng nhập có sẵn nút điền nhanh ba tài khoản đầu.

| Email | Vai trò | Ghi chú |
|---|---|---|
| `admin@tutorhub.vn` | Quản trị viên | |
| `giasu@tutorhub.vn` | Gia sư | Nguyễn Thu Trang, Toán + Vật lý, 250.000đ/giờ, đã có buổi học, đánh giá, số dư ví |
| `hocvien@tutorhub.vn` | Học viên | Phạm Minh Khôi, đã có lịch sử học, đang có buổi sắp tới và hội thoại |
| `giasu01` … `giasu49@tutorhub.vn` | Gia sư | 46 hồ sơ đã duyệt, 2 chờ duyệt, 1 bị từ chối, 1 bản nháp |
| `hocvien01` … `hocvien29@tutorhub.vn` | Học viên | `hocvien28` đang bị khóa |

Dữ liệu mẫu gồm 50 gia sư, 30 học viên, các buổi học trong 6 tháng gần nhất ở đủ trạng thái, đánh giá, giao dịch ví, yêu cầu rút tiền, hội thoại. Mọi khoản tiền mẫu đều đi qua `EscrowService` thật nên sổ cái luôn cân.

## 4. Tham số nghiệp vụ

Admin sửa được ở *Cấu hình hệ thống*, mỗi lần sửa được ghi nhật ký.

| Khóa | Mặc định | Ý nghĩa |
|---|---|---|
| `commission.percent` | 10 | Phần trăm hoa hồng nền tảng giữ lại |
| `booking.holdMinutes` | 15 | Thời gian giữ chỗ chờ thanh toán |
| `booking.maxPendingHolds` | 3 | Một học viên giữ tối đa bao nhiêu buổi chưa thanh toán cùng lúc |
| `escrow.autoReleaseHours` | 48 | Sau giờ học bao lâu thì tự giải ngân (cũng là hạn khiếu nại) |
| `cancel.fullRefundHours` | 24 | Hủy trước giờ học ít nhất bao lâu thì được hoàn 100% |
| `slots.generateWeeks` | 4 | Số tuần sinh sẵn khung giờ từ lịch lặp |

Tiền lưu bằng số nguyên đồng. Múi giờ hiển thị `Asia/Ho_Chi_Minh`, lưu trong DB theo UTC.

### Vòng đời buổi học

```
PENDING_PAYMENT ──trả tiền──▶ CONFIRMED ──hết giờ học──▶ AWAITING_CONFIRMATION ──xác nhận / 48h──▶ COMPLETED
      │                          │                               │
      ├─quá 15 phút─▶ EXPIRED    └─hủy─▶ CANCELLED               └─khiếu nại─▶ DISPUTED ──admin─▶ COMPLETED | REFUNDED
      └─hủy─▶ CANCELLED
```

Bảng chuyển trạng thái nằm ở `backend/src/modules/m3-booking/booking-state.ts`; mọi thay đổi trạng thái đều đi qua bảng này. Sơ đồ đầy đủ trong [docs/SDD.md](docs/SDD.md).

## 5. Tài liệu

| File | Nội dung |
|---|---|
| [docs/SRS.md](docs/SRS.md) | Đặc tả yêu cầu: tác nhân, use case, yêu cầu chức năng, quy tắc nghiệp vụ, phi chức năng |
| [docs/SDD.md](docs/SDD.md) | Thiết kế: kiến trúc, ERD, sơ đồ lớp, sơ đồ trạng thái, sơ đồ tuần tự, bảng API, mã lỗi |
| [docs/MODULES.md](docs/MODULES.md) | File nào thuộc module nào, ai phụ trách |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Các quyết định kỹ thuật và lý do |
| `docs/openapi.json` | Đặc tả OpenAPI xuất từ Swagger |

Sơ đồ viết bằng Mermaid, GitHub hiển thị trực tiếp.

## 6. Cấu trúc thư mục

```
tutorhub/
├── docker-compose.yml, .env.example
├── backend/
│   ├── src/
│   │   ├── main.ts, app.module.ts
│   │   ├── config/                  đọc biến môi trường
│   │   ├── common/                  ApiResponse, guard, filter, interceptor, enum, tiền, upload, mail
│   │   ├── database/                dữ liệu mẫu
│   │   └── modules/
│   │       ├── m1-account/          đăng ký, đăng nhập, người dùng, cấu hình, nhật ký, dashboard
│   │       ├── m2-tutor/            hồ sơ gia sư, tìm kiếm, đánh giá
│   │       ├── m3-booking/          lịch trống, slot, đặt lịch, trạng thái, job
│   │       ├── m4-payment/          thanh toán, escrow, ví, sổ cái, rút tiền
│   │       ├── m5-communication/    chat, thông báo, khiếu nại, Socket.IO
│   │       └── demo/                tua thời gian, hộp thư dev
│   └── test/                        integration test
├── frontend/src/
│   ├── api/                         gọi API theo module
│   ├── components/                  UI dùng chung, layout
│   │   ├── ui.jsx                   component TutorHub (Button, Modal, Tabs, Table…), dựng trên shadcn
│   │   └── ui/                      component gốc của shadcn/ui (button, dialog, tabs, table…)
│   ├── lib/utils.js                 hàm cn() gộp class Tailwind
│   ├── context/                     đăng nhập, realtime, toast
│   ├── pages/                       public, auth, app, tutor, admin, payment, dev
│   └── utils/                       định dạng tiền/giờ, nhãn tiếng Việt
├── docs/
└── scripts/
```

## 7. Phân quyền

| Chức năng | Khách | Học viên | Gia sư | Admin |
|---|:-:|:-:|:-:|:-:|
| Tìm kiếm, xem hồ sơ gia sư, đánh giá | ✓ | ✓ | ✓ | ✓ |
| Nhắn tin | | ✓ | ✓ (với học viên đã đặt/nhắn trước) | |
| Đặt lịch, thanh toán, xác nhận, khiếu nại, đánh giá | | ✓ | | |
| Sửa hồ sơ dạy, mở lịch trống, đánh dấu đã dạy, ví, rút tiền, phản hồi đánh giá/khiếu nại | | | ✓ | |
| Hủy buổi học | | ✓ | ✓ | |
| Duyệt gia sư, quản lý người dùng, cấu hình, dòng tiền, duyệt rút tiền, xử lý khiếu nại, nhật ký, tua thời gian | | | | ✓ |

## 8. Phân công (Nhóm 25 — IT3180)

| Thành viên | MSSV | GitHub | Phân hệ đảm nhiệm | Sản phẩm bàn giao chính |
|---|---|---|---|---|
| **Lâm Tuấn Mạnh** *(Nhóm trưởng)* | `202416554` | [@Manhlam1](https://github.com/Manhlam1) | Kiến trúc chung & **M4** (Thanh toán, Escrow) | Khung dự án, `EscrowService`, ví & sổ cái, VNPay/Mock Gateway, rút tiền, dữ liệu mẫu (`seed`), tài liệu thiết kế & Docker |
| **Trần Việt Hưng** | `202416509` | [@hunz6](https://github.com/hunz6) | **M1** (Tài khoản, Phân quyền & Cấu hình) | Đăng ký/đăng nhập JWT, OTP email, `SystemConfig`, `ClockService`, nhật ký `AuditLog`, kiểm tra form & bảo mật API/hộp thư demo |
| **Thái Doãn Minh** | `202416564` | [@sylv1aq](https://github.com/sylv1aq) | **M2** (Hồ sơ Gia sư, Tìm kiếm & Đánh giá) | Hồ sơ & chứng chỉ gia sư, quy trình duyệt hồ sơ, bộ lọc tìm kiếm, đánh giá sao, giao diện `shadcn/ui` & tối ưu ảnh (`sharp`) |
| **Lưu Đức Thành** | `202416614` | [@thathwluu22](https://github.com/thathwluu22) | **M3** (Lịch trống, Đặt lịch & Job nền) | Lịch lặp tuần, sinh `Slot` 4 tuần, giữ chỗ 15 phút chống đặt trùng, máy trạng thái, job tự động 30 giây & lịch `Calendar` |
| **Vũ Mạnh Tuyên** | `202416644` | [@TuyenVMt](https://github.com/TuyenVMt) | **M5** (Nhắn tin, Tranh chấp & Giao diện Admin) | Chat 1-1 `Socket.IO`, thông báo realtime & Web Push, khiếu nại đóng băng tiền, trang đối soát Admin, kiểm thử E2E & CI |

Danh sách file chi tiết của từng module: [docs/MODULES.md](docs/MODULES.md).
