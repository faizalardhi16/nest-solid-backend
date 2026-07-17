import { IsEmail, IsString, MinLength } from "class-validator";

/**
 * LoginDto — SINGLE RESPONSIBILITY: validate login input.
 */
export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
