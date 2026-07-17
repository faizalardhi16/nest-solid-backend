import { Injectable, ExecutionContext } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

/**
 * JwtAuthGuard — SINGLE RESPONSIBILITY: protect routes with JWT.
 * Only guards endpoints. No logic beyond Passport delegation.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {}
