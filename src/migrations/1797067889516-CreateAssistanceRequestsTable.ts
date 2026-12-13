
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAssistanceRequestsTable1797067889516
  implements MigrationInterface {
  name = 'CreateAssistanceRequestsTable1797067889516';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "assistance_requests" (
        "id" SERIAL PRIMARY KEY,
        "farmer_id" INTEGER NOT NULL,
        "program_id" INTEGER NOT NULL,
        "reviewed_by" INTEGER,
        "status" VARCHAR(15) NOT NULL DEFAULT 'Pending',
        "remarks" VARCHAR(225),
        "reviewed_at" TIMESTAMP,
        "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),

        CONSTRAINT "FK_assistance_requests_farmer"
        FOREIGN KEY ("farmer_id")
        REFERENCES "farmers"("id")
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

        CONSTRAINT "FK_assistance_requests_program"
        FOREIGN KEY ("program_id")
        REFERENCES "assistance_programs"("id")
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

        CONSTRAINT "FK_assistance_requests_reviewer"
        FOREIGN KEY ("reviewed_by")
        REFERENCES "users"("id")
        ON DELETE SET NULL
        ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "assistance_requests"
    `);
  }
}
