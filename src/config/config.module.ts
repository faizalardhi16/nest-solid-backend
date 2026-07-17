import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { databaseConfig } from "./database.config";
import { appConfig } from "./app.config";

/**
 * ConfigModule — SINGLE RESPONSIBILITY: load all config namespaces.
 * Only wires config. No other concern.
 */
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, appConfig],
      envFilePath: ".env",
    }),
  ],
})
export class AppConfigModule {}
