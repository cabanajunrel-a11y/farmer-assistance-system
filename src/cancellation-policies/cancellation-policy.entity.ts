
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('cancellation_policies')
export class CancellationPolicy {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'program_id', type: 'integer' })
  programId: number;

  @Column({ name: 'policy_text', type: 'text' })
  policyText: string;

  @Column({ name: 'effective_date', type: 'date' })
  effectiveDate: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;
}
