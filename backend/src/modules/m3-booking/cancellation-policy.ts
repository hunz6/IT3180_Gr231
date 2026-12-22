// Gia sư hủy: hoàn 100%.
// Học viên hủy trước fullRefundHours giờ: hoàn 100%, muộn hơn thì không hoàn.
export type CancelActor = 'STUDENT' | 'TUTOR';

export interface CancelDecision {
  refundAmount: number;
  releaseToTutor: boolean; // chuyển tiền cho gia sư
  reopenSlot: boolean; // mở lại slot cho người khác
  refundPercent: number;
}

export function decideCancellation(params: { actor: CancelActor; price: number; startAt: Date; now: Date; fullRefundHours: number }): CancelDecision {
  const { actor, price, startAt, now, fullRefundHours } = params;
  if (actor === 'TUTOR') return { refundAmount: price, releaseToTutor: false, reopenSlot: false, refundPercent: 100 };
  const hoursBefore = (startAt.getTime() - now.getTime()) / 3_600_000;
  if (hoursBefore >= fullRefundHours) return { refundAmount: price, releaseToTutor: false, reopenSlot: true, refundPercent: 100 };
  return { refundAmount: 0, releaseToTutor: true, reopenSlot: false, refundPercent: 0 };
}
