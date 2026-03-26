import { DataSource } from 'typeorm';
import { User } from './users/user.entity';
import { Report } from './reports/report.entity';

const env = process.env.NODE_ENV || 'development';
const isTypeormCli = process.env.TYPEORM_CLI === 'true';

let database: string;
let entities: any[];
let migrations: string[] = [];
let migrationsRun = false;
let type: 'sqlite' | 'postgres';
let url: string | undefined;
let ssl: { rejectUnauthorized: false } | undefined;

switch (env) {
  case 'development':
    type = 'sqlite';
    database = 'db.sqlite';
    entities = [User, Report];
    migrations = isTypeormCli ? ['migrations/*.ts'] : [];
    break;

  case 'test':
    type = 'sqlite';
    database = 'test.sqlite';
    entities = [User, Report];
    migrations = ['migrations/*.ts'];
    migrationsRun = true;
    break;

  case 'production':
    type = 'postgres';
    url = process.env.DATABASE_URL;
    entities = ['dist/**/*.entity.js'];
    migrations = ['dist/migrations/*.js'];
    migrationsRun = true;
    ssl = {
      rejectUnauthorized: false,
    };
    break;

  default:
    throw new Error(`Unknown environment: ${env}`);
}

export const AppDataSource = new DataSource({
  type,
  database,
  entities,
  migrations,
  migrationsRun,
  synchronize: false,
});
