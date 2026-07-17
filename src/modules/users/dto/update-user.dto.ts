import { IsEmail, IsString, MinLength, MaxLength, IsOptional } from "class-validator";

/**
 * UpdateUserDto — SINGLE RESPONSIBILITY: validate user update input.
 * Only validation decorators. No logic.
 */
export class UpdateUserDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsString()
  @MinLength(6)
  @MaxLength(100)
  password?: string;
}
