import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEstudante1778089510189 implements MigrationInterface {
    name = 'CreateEstudante1778089510189'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "estudante" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "cpf" character varying NOT NULL, CONSTRAINT "PK_84e2d091ae352032c15b5fbf938" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "estudante"`);
    }

}
