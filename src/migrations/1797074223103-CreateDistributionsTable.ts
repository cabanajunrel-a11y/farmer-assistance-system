import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateDistributionsTable1797074223103
  implements MigrationInterface
{
  name = 'CreateDistributionsTable1797074223103';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "distributions" (
        "id" SERIAL PRIMARY KEY,
        "release_id" INTEGER NOT NULL,
        "release_by" INTEGER NOT NULL,
        "permission_name" VARCHAR(100) NOT NULL,
        "distributed_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "remarks" VARCHAR(255),

        CONSTRAINT "FK_distributions_assistance_requests"
          FOREIGN KEY ("release_id")
          REFERENCES "assistance_requests"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE,

        CONSTRAINT "FK_distributions_users"
          FOREIGN KEY ("release_by")
          REFERENCES "users"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "distributions"`);
  }
}