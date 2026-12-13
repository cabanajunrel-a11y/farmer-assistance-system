
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('distribution_items')
export class DistributionItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'distribution_id', type: 'integer' })
  distributionId: number;

  @Column({ name: 'supply_item_id', type: 'integer' })
  supplyItemId: number;

  @Column({ name: 'quantity_release', type: 'integer' })
  quantityRelease: number;
}
