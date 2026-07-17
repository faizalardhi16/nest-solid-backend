import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module";
import { AppValidationPipe } from "./common/pipes/validation.pipe";
import { TransformInterceptor } from "./common/interceptors/transform.interceptor";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";

/**
 * main.ts — SINGLE RESPONSIBILITY: bootstrap the application.
 * Only server startup and global middleware registration.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global prefix
  app.setGlobalPrefix("api");

  // CORS enabled for frontend (Vite dev server on :5173)
  app.enableCors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
  });

  // Global pipes, interceptors, filters
  app.useGlobalPipes(new AppValidationPipe());
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());

  const configService = app.get(ConfigService);
  const port = configService.get<number>("app.port", 3000);

  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📡 API at http://localhost:${port}/api`);
}

void bootstrap();
