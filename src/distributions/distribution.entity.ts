import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('distributions')
export class Distribution {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'release_id', type: 'integer' })
  releaseId: number;

  @Column({ name: 'release_by', type: 'integer' })
  releaseBy: number;

  @Column({ name: 'permission_name', type: 'varchar', length: 100 })
  permissionName: string;

  @Column({
    name: 'distributed_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  distributedAt: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
  remarks: string | null;
}