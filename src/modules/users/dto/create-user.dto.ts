import { IsEmail, IsString, MinLength, MaxLength } from "class-validator";

/**
 * CreateUserDto — SINGLE RESPONSIBILITY: validate user creation input.
 * Only validation decorators. No logic.
 */
export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  @MaxLength(100)
  password: string;

  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;
}
