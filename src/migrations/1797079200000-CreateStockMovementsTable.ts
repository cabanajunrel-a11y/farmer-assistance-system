
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateStockMovementsTable1797079200000
  implements MigrationInterface
{
  name = 'CreateStockMovementsTable1797079200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "stock_movements" (
        "id" SERIAL NOT NULL,
        "supply_item_id" INTEGER NOT NULL,
        "distribution_id" INTEGER,
        "recorded_by" INTEGER NOT NULL,
        "movement_type" VARCHAR(20) NOT NULL,
        "quantity" INTEGER NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "remarks" VARCHAR(200),
        CONSTRAINT "PK_stock_movements"
          PRIMARY KEY ("id"),
        CONSTRAINT "FK_stock_movements_supply_item"
          FOREIGN KEY ("supply_item_id")
          REFERENCES "supply_items"("id")
          ON DELETE RESTRICT ON UPDATE CASCADE,
        CONSTRAINT "FK_stock_movements_distribution"
          FOREIGN KEY ("distribution_id")
          REFERENCES "distributions"("id")
          ON DELETE RESTRICT ON UPDATE CASCADE,
        CONSTRAINT "FK_stock_movements_user"
          FOREIGN KEY ("recorded_by")
          REFERENCES "users"("id")
          ON DELETE RESTRICT ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "stock_movements"
    `);
  }
}
