
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAuditLogsTable1797079400000
  implements MigrationInterface
{
  name = 'CreateAuditLogsTable1797079400000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "audit_logs" (
        "id" SERIAL NOT NULL,
        "user_id" INTEGER NOT NULL,
        "action" VARCHAR(30) NOT NULL,
        "entity" VARCHAR(40) NOT NULL,
        "entity_id" INTEGER NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "PK_audit_logs" PRIMARY KEY ("id"),
        CONSTRAINT "FK_audit_logs_user"
          FOREIGN KEY ("user_id")
          REFERENCES "users"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "audit_logs"`);
  }
}
