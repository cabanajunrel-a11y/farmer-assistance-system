
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('request_items')
export class RequestItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'request_id', type: 'integer' })
  requestId: number;

  @Column({ name: 'supply_item_id', type: 'integer' })
  supplyItemId: number;

  @Column({ name: 'quantity_requested', type: 'integer' })
  quantityRequested: number;

  @Column({
    name: 'quantity_approved',
    type: 'integer',
    default: 0,
  })
  quantityApproved: number;
}
