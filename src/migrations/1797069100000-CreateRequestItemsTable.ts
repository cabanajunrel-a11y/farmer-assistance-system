
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateRequestItemsTable1797069100000
  implements MigrationInterface
{
  name = 'CreateRequestItemsTable1797069100000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "request_items" (
        "id" SERIAL PRIMARY KEY,
        "request_id" INTEGER NOT NULL,
        "supply_item_id" INTEGER NOT NULL,
        "quantity_requested" INTEGER NOT NULL,
        "quantity_approved" INTEGER NOT NULL DEFAULT 0,

        CONSTRAINT "FK_request_items_request"
          FOREIGN KEY ("request_id")
          REFERENCES "assistance_requests"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE,

        CONSTRAINT "FK_request_items_supply_item"
          FOREIGN KEY ("supply_item_id")
          REFERENCES "supply_items"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "request_items"`);
  }
}
