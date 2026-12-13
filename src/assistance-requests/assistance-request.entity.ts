
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('assistance_requests')
export class AssistanceRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'farmer_id', type: 'integer' })
  farmerId: number;

  @Column({ name: 'program_id', type: 'integer' })
  programId: number;

  @Column({ name: 'reviewed_by', type: 'integer', nullable: true })
  reviewedBy: number | null;

  @Column({ type: 'varchar', length: 15, default: 'Pending' })
  status: string;

  @Column({ type: 'varchar', length: 225, nullable: true })
  remarks: string | null;

  @Column({ name: 'reviewed_at', type: 'timestamp', nullable: true })
  reviewedAt: Date | null;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;
}
