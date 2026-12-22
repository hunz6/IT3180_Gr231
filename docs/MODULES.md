# Phân chia module

Đường dẫn backend tính từ `backend/src/modules/`, frontend tính từ `frontend/src/`.

| Module | Phụ trách | Backend | Frontend |
|---|---|---|---|
| M1. Tài khoản & Quản trị | Trần Việt Hưng | `m1-account/`, `demo/` | `pages/auth/`, `pages/dev/`, `pages/app/ProfilePage`, `DashboardPage`, `pages/admin/UsersPage`, `ConfigsPage`, `AuditLogsPage`, `DemoToolsPage` |
| M2. Hồ sơ gia sư, Tìm kiếm & Đánh giá | Thái Doãn Minh | `m2-tutor/` | `pages/public/`, `pages/tutor/TutorProfilePage`, `pages/admin/TutorApplicationsPage` |
| M3. Lịch trống & Đặt lịch | Lưu Đức Thành | `m3-booking/` | `pages/tutor/SchedulePage`, `pages/app/BookingsPage`, `BookingDetailPage`, `pages/admin/AdminBookingsPage` |
| M4. Thanh toán, Escrow & Ví | Lâm Tuấn Mạnh | `m4-payment/` | `pages/payment/`, `pages/app/WalletPage`, `PaymentsPage`, `pages/admin/FinancePage`, `WithdrawalsPage` |
| M5. Nhắn tin, Thông báo & Khiếu nại | Vũ Mạnh Tuyên | `m5-communication/` | `pages/app/MessagesPage`, `NotificationsPage`, `Dispute*Page`, `DisputesPage`, `pages/admin/AdminDisputesPage` |

## File chính của từng module

**M1**
- `auth/auth.service.ts`, `otp.service.ts`: đăng ký, OTP, đăng nhập, đổi mật khẩu
- `system-config/`: cấu hình hệ thống và đồng hồ nghiệp vụ (`clock.service.ts`)
- `audit/`, `dashboard/`: nhật ký thao tác admin, số liệu tổng quan

**M2**
- `tutors.service.ts`: hồ sơ, duyệt hồ sơ, tìm kiếm
- `reviews.service.ts`: đánh giá và điểm trung bình

**M3**
- `booking-state.ts`: các bước chuyển trạng thái
- `bookings.service.ts`: đặt, hủy, xác nhận
- `slot-generator.ts`, `availability.service.ts`: sinh khung giờ từ lịch lặp
- `booking-jobs.service.ts`: job 30 giây
- `cancellation-policy.ts`: chính sách hủy

**M4**
- `escrow.service.ts`: giữ, giải ngân, hoàn, đóng băng tiền
- `wallet.service.ts`: ghi sổ cái, kiểm tra sổ sách
- `payments.service.ts`, `vnpay.util.ts`: tạo thanh toán, xử lý kết quả, chữ ký VNPay
- `withdrawals.service.ts`: rút tiền

**M5**
- `chat.service.ts`, `realtime.gateway.ts`: chat và Socket.IO
- `notifications.service.ts`, `push/`: thông báo trong app, email, Web Push
- `disputes.service.ts`: khiếu nại

## Phần dùng chung

- `backend/src/common/`: format response, xử lý lỗi, guard, upload, gửi mail
- `backend/src/database/`: dữ liệu mẫu
- `frontend/src/components/ui.jsx`: component dùng chung, dựng trên shadcn/ui (`components/ui/`)
- `frontend/src/context/`: đăng nhập, realtime, toast, sáng/tối
- `frontend/src/lib/`, `i18n/`, `sw.js`: kiểm tra form, đa ngôn ngữ, PWA

## Test

- `backend/src/**/*.spec.ts`: unit test
- `backend/test/`: integration test với MySQL (`booking-escrow`, `booking-rules`, `security`, `mailbox`)
- `frontend/src/**/*.test.*`: Vitest
- `frontend/e2e/`: Playwright
