import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { AvailabilityRuleType } from '../../../common/enums';
import { Timestamped } from '../../../common/timestamped';

// WEEKLY dùng dayOfWeek (1 = Thứ Hai, 7 = Chủ Nhật), ONE_OFF dùng date. Giờ Việt Nam.
@Entity('availability_rules')
@Index(['tutorProfileId', 'active'])
export class AvailabilityRule extends Timestamped {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tutorProfileId: number;

  @Column({ type: 'varchar', length: 10 })
  type: AvailabilityRuleType;

  @Column({ type: 'tinyint', nullable: true })
  dayOfWeek: number | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  date: string | null;

  // HH:mm
  @Column({ length: 5 })
  startTime: string;

  @Column({ length: 5 })
  endTime: string;

  @Column({ default: true })
  active: boolean;
}
