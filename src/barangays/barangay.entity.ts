
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('barangays')
export class Barangay {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 80,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 80,
  })
  municipality: string;
}
