
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('authorization_policies')
export class AuthorizationPolicy {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'role_id', type: 'integer' })
  roleId: number;

  @Column({
    name: 'permission_name',
    type: 'varchar',
    length: 100,
  })
  permissionName: string;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  description: string | null;

  @Column({
    name: 'is_granted',
    type: 'boolean',
    default: true,
  })
  isGranted: boolean;
}
