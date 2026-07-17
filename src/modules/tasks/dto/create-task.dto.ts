import { IsString, IsOptional, MinLength, MaxLength, IsEnum } from "class-validator";
import { TaskStatus } from "../tasks.entity";

/**
 * CreateTaskDto — SINGLE RESPONSIBILITY: validate task creation input.
 */
export class CreateTaskDto {
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  assignedToId?: string;
}
