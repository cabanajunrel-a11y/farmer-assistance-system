
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAuthorizationPoliciesTable1797079000000
  implements MigrationInterface
{
  name = 'CreateAuthorizationPoliciesTable1797079000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "authorization_policies" (
        "id" SERIAL NOT NULL,
        "role_id" INTEGER NOT NULL,
        "permission_name" VARCHAR(100) NOT NULL,
        "description" VARCHAR(150),
        "is_granted" BOOLEAN NOT NULL DEFAULT TRUE,
        CONSTRAINT "PK_authorization_policies"
          PRIMARY KEY ("id"),
        CONSTRAINT "FK_authorization_policies_role"
          FOREIGN KEY ("role_id")
          REFERENCES "roles"("id")
          ON DELETE RESTRICT
          ON UPDATE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "authorization_policies"
    `);
  }
}
