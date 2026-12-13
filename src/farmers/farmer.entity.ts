
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('farmers')
export class Farmer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'barangay_id',
    type: 'integer',
  })
  barangayId: number;

  @Column({
    name: 'registered_by',
    type: 'integer',
  })
  registeredBy: number;

  @Column({
    name: 'farmer_no',
    type: 'varchar',
    length: 30,
    unique: true,
  })
  farmerNo: string;

  @Column({
    name: 'first_name',
    type: 'varchar',
    length: 60,
  })
  firstName: string;

  @Column({
    name: 'last_name',
    type: 'varchar',
    length: 60,
  })
  lastName: string;

  @Column({
    name: 'contact_no',
    type: 'varchar',
    length: 20,
  })
  contactNo: string;

  @Column({
    name: 'farm_size_ha',
    type: 'decimal',
    precision: 6,
    scale: 2,
  })
  farmSizeHa: number;

  @Column({
    name: 'main_crop',
    type: 'varchar',
    length: 60,
  })
  mainCrop: string;

  @Column({
    name: 'is_active',
    type: 'boolean',
  })
  isActive: boolean;

  @Column({
    name: 'consent_given',
    type: 'boolean',
  })
  consentGiven: boolean;

  @Column({
    name: 'consent_at',
    type: 'timestamp',
    nullable: true,
  })
  consentAt: Date | null;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;
}
