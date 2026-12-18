import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddEarnsUsdc1794593580000 implements MigrationInterface {
  name = 'AddEarnsUsdc1794593580000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "accounts_earns_balances"
        DROP CONSTRAINT "CHK_accounts_earns_balances_currency",
        ADD CONSTRAINT "CHK_accounts_earns_balances_currency"
          CHECK ("currency" IN ('USDT', 'USDC', 'GRAM', 'SOL', 'XAUT'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "accounts_earns_balances"
        DROP CONSTRAINT "CHK_accounts_earns_balances_currency",
        ADD CONSTRAINT "CHK_accounts_earns_balances_currency"
          CHECK ("currency" IN ('USDT', 'GRAM', 'SOL', 'XAUT'))
    `);
  }
}
