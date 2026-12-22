import { EntityManager } from 'typeorm';

// Dùng event để M4 không phải import ngược M3
export const EVENTS = {
  PAYMENT_SUCCEEDED: 'payment.succeeded',
  USER_DEACTIVATED: 'user.deactivated',
};

// listener chạy chung transaction với bên phát
export interface PaymentSucceededEvent {
  bookingId: number;
  paymentId: number;
  manager: EntityManager;
}

export interface PaymentSucceededResult {
  accepted: boolean;
  reason?: string;
}

export interface UserDeactivatedEvent {
  userId: number;
  reason: 'LOCKED' | 'DELETED';
}
