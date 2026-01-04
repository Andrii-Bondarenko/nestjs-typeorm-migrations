import { MigrationInterface, QueryRunner } from "typeorm";

export class Change11767522984024 implements MigrationInterface {
    name = 'Change11767522984024'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "activeData" TO "activeDataJSON"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "activeDataJSON" TO "activeData"`);
    }

}
