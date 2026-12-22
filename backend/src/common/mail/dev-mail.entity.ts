import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Timestamped } from '../timestamped';

// Lưu email lại để xem OTP khi không cấu hình SMTP
@Entity('dev_mails')
export class DevMail extends Timestamped {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 191 })
  toEmail: string;

  @Column({ length: 255 })
  subject: string;

  @Column({ type: 'text' })
  body: string;

  // REGISTER, RESET_PASSWORD...
  @Column({ type: 'varchar', length: 30, nullable: true })
  purpose: string | null;
}
