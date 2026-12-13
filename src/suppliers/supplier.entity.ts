
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('suppliers')
export class Supplier {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({
    name: 'contact_person',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  contactPerson: string | null;

  @Column({
    name: 'contact_no',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  contactNo: string | null;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  address: string | null;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  email: string | null;

  @Column({
    name: 'is_active',
    type: 'boolean',
    default: true,
  })
  isActive: boolean;
}
