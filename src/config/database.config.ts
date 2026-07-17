import { registerAs } from "@nestjs/config";

/**
 * DatabaseConfig — SINGLE RESPONSIBILITY: TypeORM connection parameters.
 * Only reads env vars and exports a config object. No logic.
 */
export const databaseConfig = registerAs("database", () => ({
  type: "mysql" as const,
  host: (process.env.DB_HOST ?? "localhost"),
  port: parseInt(process.env.DB_PORT ?? "3306", 10),
  username: process.env.DB_USERNAME ?? "root",
  password: process.env.DB_PASSWORD ?? "rootpassword",
  database: process.env.DB_DATABASE ?? "nest_solid",
  entities: [__dirname + "/../modules/**/*.entity{.ts,.js}"],
  synchronize: process.env.NODE_ENV !== "production",
  logging: process.env.NODE_ENV === "development",
}));
