import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import { ConfigService } from '@nestjs/config';

config();

const dbType = process.env.DB_TYPE;
if (!dbType) throw new Error('DB_TYPE is missing');

const dbHost = process.env.DB_HOST;
if (!dbHost) throw new Error('DB_HOST is missing');

const dbPort = process.env.DB_PORT;
if (!dbPort) throw new Error('DB_PORT is missing');

const dbUser = process.env.DB_USER;
if (!dbUser) throw new Error('DB_USER is missing');

const dbPassword = process.env.DB_PASSWORD;
if (!dbPassword) throw new Error('DB_PASSWORD is missing');

const dbName = process.env.DB_NAME;
if (!dbName) throw new Error('DB_NAME is missing');

const dbSchema = process.env.DB_SCHEMA;
if (!dbSchema) throw new Error('DB_SCHEMA is missing');

export const dataSourceOptions: DataSourceOptions = {
  // @ts-expect-error // TypeORM expects predefined strings for type
  type: dbType,
  host: dbHost,
  port: parseInt(dbPort, 10),
  username: dbUser,
  password: dbPassword,
  database: dbName,
  schema: dbSchema,
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/db/migrations/*.js'],
  migrationsTableName: 'migrations',
  migrationsRun: false,
  synchronize: false,
  migrationsTransactionMode: 'all',
  logging: process.env.ENV !== 'production',
  extra: {
    connectionLimit: 10, // Adjust based on your database connection pool requirements
  },
};

const dataSource = new DataSource(dataSourceOptions);

// You might want to do
// dataSource.initialize()
// but I found mine working regardless of it

export default dataSource;