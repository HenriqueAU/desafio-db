import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateRelationships1778100751971 implements MigrationInterface {
    name = 'CreateRelationships1778100751971'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "estudante" RENAME COLUMN "name" TO "nome"`);
        await queryRunner.query(`CREATE TABLE "professor" ("id" SERIAL NOT NULL, "nome" character varying NOT NULL, "cpf" character varying NOT NULL, CONSTRAINT "PK_39a6c8f16280dc3bc3ffdc41e02" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "curso" ("id" SERIAL NOT NULL, "nome_curso" character varying NOT NULL, "carga_horaria" integer NOT NULL, "preco" integer NOT NULL, "professorId" integer, CONSTRAINT "PK_76073a915621326fb85f28ecc5d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "matricula" ("id" SERIAL NOT NULL, "estudanteId" integer, "cursoId" integer, CONSTRAINT "PK_0068575ec520ea5f11d79d8629d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "curso" ADD CONSTRAINT "FK_11f7ab1d21a188c498df015649a" FOREIGN KEY ("professorId") REFERENCES "professor"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "matricula" ADD CONSTRAINT "FK_4534cd886a2054d80143aaea9e7" FOREIGN KEY ("estudanteId") REFERENCES "estudante"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "matricula" ADD CONSTRAINT "FK_ab4616cc3e4ee83e67fa8718b86" FOREIGN KEY ("cursoId") REFERENCES "curso"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "matricula" DROP CONSTRAINT "FK_ab4616cc3e4ee83e67fa8718b86"`);
        await queryRunner.query(`ALTER TABLE "matricula" DROP CONSTRAINT "FK_4534cd886a2054d80143aaea9e7"`);
        await queryRunner.query(`ALTER TABLE "curso" DROP CONSTRAINT "FK_11f7ab1d21a188c498df015649a"`);
        await queryRunner.query(`DROP TABLE "matricula"`);
        await queryRunner.query(`DROP TABLE "curso"`);
        await queryRunner.query(`DROP TABLE "professor"`);
        await queryRunner.query(`ALTER TABLE "estudante" RENAME COLUMN "nome" TO "name"`);
    }

}
