// Tính bằng số nguyên để hoa hồng + phần gia sư luôn bằng đúng học phí
export function splitCommission(amount: number, percent: number) {
  if (!Number.isSafeInteger(amount) || amount < 0) throw new Error(`Số tiền không hợp lệ: ${amount}`);
  const bps = Math.round(percent * 100);
  const commission = Math.round((amount * bps) / 10000);
  return { commission, tutorNet: amount - commission };
}
