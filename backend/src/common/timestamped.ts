import { BeforeInsert, BeforeUpdate, Column } from 'typeorm';

// Tự gán giờ UTC, không dùng CURRENT_TIMESTAMP vì MySQL có thể khác múi giờ
export abstract class Timestamped {
  @Column({ type: 'datetime', precision: 3 })
  createdAt: Date;

  @Column({ type: 'datetime', precision: 3 })
  updatedAt: Date;

  @BeforeInsert()
  protected setCreatedAt() {
    const now = new Date();
    if (!this.createdAt) this.createdAt = now;
    this.updatedAt = now;
  }

  @BeforeUpdate()
  protected setUpdatedAt() {
    this.updatedAt = new Date();
  }
}
