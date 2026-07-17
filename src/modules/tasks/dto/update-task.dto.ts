import { IsString, IsOptional, MinLength, MaxLength, IsEnum } from "class-validator";
import { TaskStatus } from "../tasks.entity";

/**
 * UpdateTaskDto — SINGLE RESPONSIBILITY: validate task update input.
 */
export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  assignedToId?: string;
}
