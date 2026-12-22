const bool = (v: string | undefined, d: boolean) => (v === undefined || v === '' ? d : ['1', 'true', 'yes'].includes(v.toLowerCase()));
const num = (v: string | undefined, d: number) => (v === undefined || v === '' ? d : Number(v));

export const DEV_JWT_SECRET = 'dev-only-secret-change-me-please-0123456789';
// giá trị mẫu trong .env.example, không được dùng khi chạy thật
const PLACEHOLDER_SECRETS = [DEV_JWT_SECRET, 'change-me-to-a-long-random-string', 'change-me', 'secret'];

export function cfg() {
  const e = process.env;
  const backendUrl = e.BACKEND_PUBLIC_URL || `http://localhost:${num(e.PORT, 9090)}`;
  return {
    port: num(e.PORT, 9090),
    nodeEnv: e.NODE_ENV || 'development',
    backendUrl,
    frontendUrl: e.FRONTEND_URL || 'http://localhost:5173',
    db: {
      host: e.DB_HOST || 'localhost',
      port: num(e.DB_PORT, 3306),
      username: e.DB_USER || 'tutorhub',
      password: e.DB_PASSWORD || 'tutorhub',
      database: e.DB_NAME || 'tutorhub',
      synchronize: bool(e.DB_SYNC, true),
      logging: bool(e.DB_LOGGING, false),
    },
    jwt: {
      secret: e.JWT_SECRET || DEV_JWT_SECRET,
      expiresIn: e.JWT_EXPIRES_IN || '1d',
    },
    mail: {
      transport: (e.MAIL_TRANSPORT || 'console') as 'console' | 'smtp',
      host: e.SMTP_HOST || '',
      port: num(e.SMTP_PORT, 2525),
      user: e.SMTP_USER || '',
      pass: e.SMTP_PASS || '',
      from: e.MAIL_FROM || 'TutorHub <no-reply@tutorhub.local>',
    },
    payment: {
      provider: (e.PAYMENT_PROVIDER || 'mock').toLowerCase() as 'mock' | 'vnpay',
      vnpay: {
        tmnCode: e.VNPAY_TMN_CODE || '',
        hashSecret: e.VNPAY_HASH_SECRET || '',
        payUrl: e.VNPAY_PAY_URL || 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html',
        returnUrl: e.VNPAY_RETURN_URL || `${backendUrl}/api/payments/vnpay/return`,
        // chạy local không nhận được IPN nên xử lý ở Return URL
        processOnReturn: bool(e.VNPAY_PROCESS_ON_RETURN, true),
      },
    },
    push: {
      // để trống thì tự sinh và lưu vào DB
      publicKey: e.VAPID_PUBLIC_KEY || '',
      privateKey: e.VAPID_PRIVATE_KEY || '',
      subject: e.VAPID_SUBJECT || 'mailto:admin@tutorhub.local',
    },
    rateLimit: {
      enabled: bool(e.RATE_LIMIT_ENABLED, true),
      globalPerMinute: num(e.RATE_LIMIT_GLOBAL_PER_MINUTE, 300),
      // tính theo IP + email
      authPerMinute: num(e.RATE_LIMIT_AUTH_PER_MINUTE, 10),
    },
    // production mặc định tắt demo
    demoMode: bool(e.DEMO_MODE, (e.NODE_ENV || 'development') !== 'production'),
    seedOnStart: bool(e.SEED_ON_START, true),
    uploadDir: e.UPLOAD_DIR || 'uploads',
    jobsEnabled: bool(e.JOBS_ENABLED, true),
  };
}

export type AppConfig = ReturnType<typeof cfg>;

// Production mà JWT_SECRET còn để mặc định thì không cho chạy
export function assertProductionConfig(env: NodeJS.ProcessEnv = process.env) {
  if ((env.NODE_ENV || 'development') !== 'production') return;
  const secret = env.JWT_SECRET || '';
  const problems: string[] = [];
  if (!secret) problems.push('chưa đặt JWT_SECRET');
  else if (PLACEHOLDER_SECRETS.includes(secret)) problems.push('JWT_SECRET vẫn là giá trị mẫu trong .env.example');
  else if (secret.length < 32) problems.push('JWT_SECRET quá ngắn (cần ít nhất 32 ký tự)');
  if (problems.length) {
    throw new Error(
      `Cấu hình không an toàn cho môi trường production: ${problems.join(', ')}. ` +
        `Tạo khóa mới: node -e "console.log(require('crypto').randomBytes(48).toString('hex'))" rồi đặt vào JWT_SECRET trong .env`,
    );
  }
}

export function productionWarnings(env: NodeJS.ProcessEnv = process.env): string[] {
  if ((env.NODE_ENV || 'development') !== 'production') return [];
  const out: string[] = [];
  if (bool(env.DEMO_MODE, false)) {
    out.push('DEMO_MODE=true: bật công cụ demo (tua thời gian, hộp thư demo, cổng thanh toán giả lập). Chỉ dùng khi trình diễn, không dùng khi chạy thật.');
  }
  if ((env.MAIL_TRANSPORT || 'console') !== 'smtp' || !env.SMTP_HOST) {
    out.push('Chưa cấu hình SMTP (MAIL_TRANSPORT=smtp, SMTP_HOST): email OTP sẽ không tới người dùng.');
  }
  return out;
}
