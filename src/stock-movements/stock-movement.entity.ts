
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('stock_movements')
export class StockMovement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'supply_item_id', type: 'integer' })
  supplyItemId: number;

  @Column({
    name: 'distribution_id',
    type: 'integer',
    nullable: true,
  })
  distributionId: number | null;

  @Column({ name: 'recorded_by', type: 'integer' })
  recordedBy: number;

  @Column({
    name: 'movement_type',
    type: 'varchar',
    length: 20,
  })
  movementType: string;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: true,
  })
  remarks: string | null;
}
