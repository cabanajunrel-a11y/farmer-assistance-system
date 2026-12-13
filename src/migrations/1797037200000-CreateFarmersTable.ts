
import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableUnique,
} from 'typeorm';

export class CreateFarmersTable1797037200000
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'farmers',
        columns: [
          {
            name: 'id',
            type: 'integer',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'barangay_id',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'registered_by',
            type: 'integer',
            isNullable: false,
          },
          {
            name: 'farmer_no',
            type: 'varchar',
            length: '30',
            isNullable: false,
          },
          {
            name: 'first_name',
            type: 'varchar',
            length: '60',
            isNullable: false,
          },
          {
            name: 'last_name',
            type: 'varchar',
            length: '60',
            isNullable: false,
          },
          {
            name: 'contact_no',
            type: 'varchar',
            length: '20',
            isNullable: false,
          },
          {
            name: 'farm_size_ha',
            type: 'decimal',
            precision: 6,
            scale: 2,
            isNullable: false,
          },
          {
            name: 'main_crop',
            type: 'varchar',
            length: '60',
            isNullable: false,
          },
          {
            name: 'is_active',
            type: 'boolean',
            isNullable: false,
          },
          {
            name: 'consent_given',
            type: 'boolean',
            isNullable: false,
          },
          {
            name: 'consent_at',
            type: 'timestamp',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            isNullable: false,
          },
        ],
      }),
      true,
    );

    await queryRunner.createUniqueConstraint(
      'farmers',
      new TableUnique({
        name: 'UQ_farmers_farmer_no',
        columnNames: ['farmer_no'],
      }),
    );

    await queryRunner.createForeignKey(
      'farmers',
      new TableForeignKey({
        name: 'FK_farmers_barangay',
        columnNames: ['barangay_id'],
        referencedTableName: 'barangays',
        referencedColumnNames: ['id'],
      }),
    );

    await queryRunner.createForeignKey(
      'farmers',
      new TableForeignKey({
        name: 'FK_farmers_registered_by',
        columnNames: ['registered_by'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('farmers');
  }
}
