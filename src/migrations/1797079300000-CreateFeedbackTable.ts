
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateFeedbackTable1797079300000
  implements MigrationInterface
{
  name = 'CreateFeedbackTable1797079300000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "feedback" (
        "id" SERIAL NOT NULL,
        "request_id" INTEGER NOT NULL,
        "rating" INTEGER NOT NULL,
        "comments" TEXT,
        "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "PK_feedback" PRIMARY KEY ("id"),
        CONSTRAINT "FK_feedback_request"
          FOREIGN KEY ("request_id")
          REFERENCES "assistance_requests"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "feedback"`);
  }
}
