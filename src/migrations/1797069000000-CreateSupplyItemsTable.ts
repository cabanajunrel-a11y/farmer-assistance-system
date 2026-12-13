
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSupplyItemsTable1797069000000
  implements MigrationInterface
{
  name = 'CreateSupplyItemsTable1797069000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "supply_items" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(100) NOT NULL,
        "category" VARCHAR(20) NOT NULL,
        "unit" VARCHAR(30) NOT NULL,
        "quantity_on_hand" INTEGER NOT NULL DEFAULT 0,
        "reorder_level" INTEGER NOT NULL DEFAULT 0,
        "is_active" BOOLEAN NOT NULL DEFAULT TRUE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "supply_items"`);
  }
}
