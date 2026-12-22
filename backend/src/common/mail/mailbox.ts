import { JwtService } from '@nestjs/jwt';
import { cfg } from '../../config/configuration';

export function mailboxEnabled(): boolean {
  const c = cfg();
  return c.demoMode && c.mail.transport === 'console';
}

export const MAILBOX_TICKET_TTL_SECONDS = 30 * 60;

// khóa khác với token đăng nhập để hai loại không dùng lẫn được
const ticketSecret = () => `${cfg().jwt.secret}:mailbox-ticket`;

// Người vừa đăng ký chưa đăng nhập được nên cấp vé để xem mã OTP của email đó
export function issueMailboxTicket(jwt: JwtService, email: string): string {
  return jwt.sign({ purpose: 'mailbox', email }, { secret: ticketSecret(), expiresIn: MAILBOX_TICKET_TTL_SECONDS });
}

export async function readMailboxTicket(jwt: JwtService, ticket: string): Promise<string | null> {
  try {
    const p: any = await jwt.verifyAsync(ticket, { secret: ticketSecret() });
    return p?.purpose === 'mailbox' && typeof p.email === 'string' ? p.email : null;
  } catch {
    return null;
  }
}
