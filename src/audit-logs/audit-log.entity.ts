
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id', type: 'integer' })
  userId: number;

  @Column({
    type: 'varchar',
    length: 30,
  })
  action: string;

  @Column({
    type: 'varchar',
    length: 40,
  })
  entity: string;

  @Column({ name: 'entity_id', type: 'integer' })
  entityId: number;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;
}
