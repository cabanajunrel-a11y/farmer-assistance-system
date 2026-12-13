
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAssistanceProgramsTable1797029871277
  implements MigrationInterface {
  name = 'CreateAssistanceProgramsTable1797029871277';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "assistance_programs" (
        "id" SERIAL PRIMARY KEY,
        "name" VARCHAR(100) NOT NULL,
        "description" TEXT,
        "start_date" DATE NOT NULL,
        "end_date" DATE NOT NULL,
        "status" VARCHAR(15) NOT NULL
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "assistance_programs"
    `);
  }
}
