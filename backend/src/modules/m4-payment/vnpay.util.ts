import { createHmac } from 'crypto';

// Ký theo tài liệu VNPay 2.1.0: sắp xếp tham số theo tên, khoảng trắng thành '+', HMAC-SHA512
export function vnpEncode(v: string): string {
  return encodeURIComponent(v).replace(/%20/g, '+');
}

export function buildSignData(params: Record<string, string>): string {
  return Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== null && params[k] !== '')
    .sort()
    .map((k) => `${k}=${vnpEncode(String(params[k]))}`)
    .join('&');
}

export function sign(params: Record<string, string>, secret: string): string {
  return createHmac('sha512', secret).update(Buffer.from(buildSignData(params), 'utf-8')).digest('hex');
}

export function buildPaymentUrl(payUrl: string, params: Record<string, string>, secret: string): string {
  const data = buildSignData(params);
  const hash = createHmac('sha512', secret).update(Buffer.from(data, 'utf-8')).digest('hex');
  return `${payUrl}?${data}&vnp_SecureHash=${hash}`;
}

export function verifyReturn(query: Record<string, any>, secret: string): boolean {
  const received = String(query.vnp_SecureHash || '');
  const params: Record<string, string> = {};
  Object.keys(query).forEach((k) => {
    if (k.startsWith('vnp_') && k !== 'vnp_SecureHash' && k !== 'vnp_SecureHashType') params[k] = String(query[k]);
  });
  const expected = sign(params, secret);
  return received.length > 0 && expected.toLowerCase() === received.toLowerCase();
}

// yyyyMMddHHmmss giờ Việt Nam
export function vnpDate(d: Date): string {
  const t = new Date(d.getTime() + 7 * 3600_000).toISOString();
  return t.slice(0, 19).replace(/[-T:]/g, '');
}
