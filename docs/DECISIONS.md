# Các lựa chọn kỹ thuật

## Công nghệ

- **NestJS + TypeScript** cho backend: cùng ngôn ngữ với frontend, có sẵn cách chia module, controller, service.
- **TypeORM + MySQL 8**: có transaction và khóa dòng, cần cho phần đặt lịch và ví.
- **Socket.IO** cho chat: NestJS hỗ trợ sẵn và tự kết nối lại khi rớt mạng. Tin nhắn vẫn gửi qua REST, socket chỉ dùng để đẩy về.
- `DB_SYNC=true` để tự tạo bảng khi chạy đồ án. Nếu triển khai thật thì phải chuyển sang migration.

## Tiền và ví

- Tiền lưu bằng số nguyên (đồng), không dùng số thực để khỏi sai số.
- Tiền học viên trả nằm ở ví `ESCROW`, buổi học xong mới chuyển cho gia sư và ví `PLATFORM` (hoa hồng).
- Không sửa thẳng số dư. Mỗi lần thay đổi ghi một dòng vào `wallet_transactions`, nhờ vậy kiểm tra lại được số dư.
- Giao dịch nào cần khóa nhiều ví thì luôn khóa `ESCROW` trước để tránh deadlock.
- VNPay có thể gọi IPN nhiều lần, nên khi xử lý phải khóa dòng payment và chỉ nhận khi còn `PENDING`. Lần sau trả mã `02`.
- Tiền trả tới sau khi hết giờ giữ chỗ thì được hoàn ngay vào ví học viên.
- Rút tiền thì trừ ví ngay lúc gửi yêu cầu, admin từ chối thì cộng lại. Chuyển khoản và hoàn tiền về thẻ chỉ là mô phỏng.

## Đặt lịch

- Hai người bấm cùng một khung giờ: câu `UPDATE slots ... WHERE status='AVAILABLE'` chỉ cho một người thành công, thêm `UNIQUE(activeSlotKey)` trên bảng bookings để chắc chắn. `activeSlotKey` là `NULL` khi buổi đã hủy hoặc hết hạn.
- M3 gọi M4 để giải ngân và hoàn tiền. Chiều ngược lại M4 chỉ phát sự kiện `payment.succeeded` để hai module không import vòng nhau.
- Job chạy mỗi 30 giây để chuyển trạng thái buổi học. Đang khiếu nại thì không tự giải ngân.
- Học viên hủy sát giờ (dưới 24h) không được hoàn, gia sư hủy thì luôn hoàn 100%.
- Giờ lưu theo UTC, hiển thị theo giờ Việt Nam.

## Phục vụ demo

- Có cổng thanh toán giả lập (`PAYMENT_PROVIDER=mock`) để chạy được khi không có tài khoản VNPay. Kết quả đi vào cùng hàm xử lý với IPN.
- IPN cần URL công khai. Chạy local thì đặt `VNPAY_PROCESS_ON_RETURN=true` để xử lý ở Return URL, chạy thật phải đặt `false`.
- `ClockService` cho phép tua giờ để xem các bước tự động (15 phút giữ chỗ, 48 giờ giải ngân). JWT và OTP vẫn dùng giờ thật.
- Không có SMTP thì email được lưu vào `/dev/mailbox`.
