import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as nodemailer from 'nodemailer';
import { FindOptionsWhere, MoreThan, Repository } from 'typeorm';
import { cfg } from '../../config/configuration';
import { DevMail } from './dev-mail.entity';
import { mailboxEnabled } from './mailbox';

// MAIL_TRANSPORT=console: lưu mail vào DB, xem ở /dev/mailbox
// MAIL_TRANSPORT=smtp: gửi thật
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter | null = null;

  constructor(@InjectRepository(DevMail) private readonly devMails: Repository<DevMail>) {}

  async send(to: string, subject: string, body: string, opts: { purpose?: string } = {}): Promise<void> {
    const c = cfg().mail;
    try {
      if (c.transport === 'smtp' && c.host) {
        if (!this.transporter) {
          this.transporter = nodemailer.createTransport({
            host: c.host,
            port: c.port,
            auth: c.user ? { user: c.user, pass: c.pass } : undefined,
          });
        }
        await this.transporter.sendMail({ from: c.from, to, subject, text: body });
      } else if (mailboxEnabled()) {
        this.logger.log(`[EMAIL -> ${to}] ${subject}`);
        await this.devMails.save(this.devMails.create({ toEmail: to, subject, body, purpose: opts.purpose ?? null }));
      } else {
        // không log nội dung vì có mã OTP
        this.logger.warn(`Chưa cấu hình SMTP, email "${subject}" tới ${to} không được gửi`);
      }
    } catch (e: any) {
      // gửi mail lỗi thì bỏ qua, không làm hỏng nghiệp vụ
      this.logger.warn(`Gửi email tới ${to} thất bại: ${e?.message}`);
    }
  }

  latest(q: { limit?: number; toEmail?: string; purpose?: string; since?: Date } = {}) {
    const where: FindOptionsWhere<DevMail> = {};
    if (q.toEmail) where.toEmail = q.toEmail;
    if (q.purpose) where.purpose = q.purpose;
    if (q.since) where.createdAt = MoreThan(q.since);
    return this.devMails.find({ where, order: { id: 'DESC' }, take: q.limit ?? 30 });
  }
}
