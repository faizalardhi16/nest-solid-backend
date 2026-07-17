import {
  Injectable,
  ConflictException,
  NotFoundException,
} from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { UsersRepository } from "./users.repository";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";

/**
 * UsersService — SINGLE RESPONSIBILITY: user business logic.
 * Only business rules (hashing, validation, orchestration).
 * Delegates persistence to UsersRepository.
 */
@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findAll() {
    return this.usersRepository.findAll();
  }

  async findById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async findByEmail(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  async create(dto: CreateUserDto) {
    const existing = await this.usersRepository.findByEmail(dto.email);
    if (existing) throw new ConflictException("Email already in use");

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    return this.usersRepository.create({
      ...dto,
      password: hashedPassword,
    });
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findById(id); // ensures exists

    if (dto.email) {
      const existing = await this.usersRepository.findByEmail(dto.email);
      if (existing && existing.id !== id) {
        throw new ConflictException("Email already in use");
      }
    }

    const updateData: Partial<UpdateUserDto & { password?: string }> = {
      ...dto,
    };
    if (dto.password) {
      updateData.password = await bcrypt.hash(dto.password, 10);
    }

    return this.usersRepository.update(id, updateData);
  }

  async delete(id: string) {
    await this.findById(id); // ensures exists
    await this.usersRepository.delete(id);
  }
}
