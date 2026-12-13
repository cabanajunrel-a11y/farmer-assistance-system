
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCancellationPoliciesTable1797066376796
  implements MigrationInterface {
  name = 'CreateCancellationPoliciesTable1797066376796';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "cancellation_policies" (
        "id" SERIAL PRIMARY KEY,
        "program_id" INTEGER NOT NULL,
        "policy_text" TEXT NOT NULL,
        "effective_date" DATE NOT NULL,
        "is_active" BOOLEAN NOT NULL DEFAULT TRUE,

        CONSTRAINT "FK_cancellation_policies_program"
        FOREIGN KEY ("program_id")
        REFERENCES "assistance_programs"("id")
        ON DELETE RESTRICT
        ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "cancellation_policies"
    `);
  }
}
