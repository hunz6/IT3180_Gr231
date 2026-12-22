export enum Role {
  STUDENT = 'STUDENT',
  TUTOR = 'TUTOR',
  ADMIN = 'ADMIN',
}

export enum UserStatus {
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  ACTIVE = 'ACTIVE',
  LOCKED = 'LOCKED',
}

export enum OtpPurpose {
  REGISTER = 'REGISTER',
  RESET_PASSWORD = 'RESET_PASSWORD',
}

export enum TutorProfileStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum TeachingMode {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  BOTH = 'BOTH',
}

export enum AvailabilityRuleType {
  WEEKLY = 'WEEKLY',
  ONE_OFF = 'ONE_OFF',
}

export enum SlotStatus {
  AVAILABLE = 'AVAILABLE',
  HELD = 'HELD', // đang giữ chỗ, chờ thanh toán
  BOOKED = 'BOOKED',
  CANCELLED = 'CANCELLED',
}

export enum BookingStatus {
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  EXPIRED = 'EXPIRED',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  AWAITING_CONFIRMATION = 'AWAITING_CONFIRMATION',
  COMPLETED = 'COMPLETED',
  DISPUTED = 'DISPUTED',
  REFUNDED = 'REFUNDED',
}

export enum PaymentProvider {
  MOCK = 'MOCK',
  VNPAY = 'VNPAY',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  // bỏ dở: hết giờ giữ chỗ, bị hủy hoặc đã trả bằng lần khác
  EXPIRED = 'EXPIRED',
}

export enum EscrowStatus {
  NONE = 'NONE',
  HELD = 'HELD',
  RELEASED = 'RELEASED',
  REFUNDED = 'REFUNDED',
  FROZEN = 'FROZEN', // đang có khiếu nại
}

export enum WalletType {
  USER = 'USER',
  ESCROW = 'ESCROW',
  PLATFORM = 'PLATFORM',
}

export enum WalletTxType {
  PAYMENT_IN = 'PAYMENT_IN',
  ESCROW_OUT = 'ESCROW_OUT',
  RELEASE_TO_TUTOR = 'RELEASE_TO_TUTOR',
  COMMISSION = 'COMMISSION',
  REFUND = 'REFUND',
  WITHDRAWAL_HOLD = 'WITHDRAWAL_HOLD',
  WITHDRAWAL_REVERSAL = 'WITHDRAWAL_REVERSAL', // hoàn lại ví khi admin từ chối
}

export enum WithdrawalStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum DisputeCategory {
  TUTOR_NO_SHOW = 'TUTOR_NO_SHOW',
  QUALITY = 'QUALITY',
  INAPPROPRIATE = 'INAPPROPRIATE',
  OTHER = 'OTHER',
}

export enum DisputeStatus {
  OPEN = 'OPEN',
  RESOLVED_RELEASE = 'RESOLVED_RELEASE',
  RESOLVED_REFUND = 'RESOLVED_REFUND',
}

export enum DisputeDecision {
  RELEASE = 'RELEASE',
  REFUND = 'REFUND',
}

export enum NotificationType {
  ACCOUNT = 'ACCOUNT',
  TUTOR_PROFILE = 'TUTOR_PROFILE',
  BOOKING = 'BOOKING',
  PAYMENT = 'PAYMENT',
  WALLET = 'WALLET',
  REVIEW = 'REVIEW',
  MESSAGE = 'MESSAGE',
  DISPUTE = 'DISPUTE',
  SYSTEM = 'SYSTEM',
}
