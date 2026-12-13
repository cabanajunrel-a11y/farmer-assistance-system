
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSuppliersTable1797079100000
  implements MigrationInterface
{
  name = 'CreateSuppliersTable1797079100000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "suppliers" (
        "id" SERIAL NOT NULL,
        "name" VARCHAR(100) NOT NULL,
        "contact_person" VARCHAR(100),
        "contact_no" VARCHAR(20),
        "address" VARCHAR(150),
        "email" VARCHAR(100),
        "is_active" BOOLEAN NOT NULL DEFAULT TRUE,
        CONSTRAINT "PK_suppliers" PRIMARY KEY ("id")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "suppliers"
    `);
  }
}
