import { registerAs } from "@nestjs/config";

/**
 * AppConfig — SINGLE RESPONSIBILITY: application-level env vars.
 * Only reads env vars and exports a config object. No logic.
 */
export const appConfig = registerAs("app", () => ({
  port: parseInt(process.env.PORT ?? "3000", 10),
  nodeEnv: process.env.NODE_ENV ?? "development",
  jwt: {
    secret: process.env.JWT_SECRET ?? "default-secret",
    expiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  },
}));
