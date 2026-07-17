import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";
import { AppConfigModule } from "@config/config.module";
import { UsersModule } from "@modules/users/users.module";
import { TasksModule } from "@modules/tasks/tasks.module";
import { AuthModule } from "@modules/auth/auth.module";

/**
 * AppModule — SINGLE RESPONSIBILITY: wire root modules.
 * Only top-level module imports. No logic.
 */
@Module({
  imports: [
    AppConfigModule,
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => config.get("database")!,
    }),
    UsersModule,
    TasksModule,
    AuthModule,
  ],
})
export class AppModule {}
