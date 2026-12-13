import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateDistributionItemsTable1797075352648
  implements MigrationInterface
{
  name = 'CreateDistributionItemsTable1797075352648';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "distribution_items" (
        "id" SERIAL PRIMARY KEY,
        "distribution_id" INTEGER NOT NULL,
        "supply_item_id" INTEGER NOT NULL,
        "quantity_release" INTEGER NOT NULL,

        CONSTRAINT "FK_distribution_items_distributions"
          FOREIGN KEY ("distribution_id")
          REFERENCES "distributions"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE,

        CONSTRAINT "FK_distribution_items_supply_items"
          FOREIGN KEY ("supply_item_id")
          REFERENCES "supply_items"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "distribution_items"`);
  }
}