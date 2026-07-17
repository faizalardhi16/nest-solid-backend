import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Task } from "./tasks.entity";

/**
 * TasksRepository — SINGLE RESPONSIBILITY: database access for tasks.
 * Only TypeORM queries. No business rules, no HTTP.
 */
@Injectable()
export class TasksRepository {
  constructor(
    @InjectRepository(Task)
    private readonly repo: Repository<Task>,
  ) {}

  findAll(): Promise<Task[]> {
    return this.repo.find({ relations: { assignedTo: true } });
  }

  findById(id: string): Promise<Task | null> {
    return this.repo.findOne({
      where: { id },
      relations: { assignedTo: true },
    });
  }

  findByAssignedUser(userId: string): Promise<Task[]> {
    return this.repo.find({
      where: { assignedToId: userId },
      relations: { assignedTo: true },
    });
  }

  create(taskData: Partial<Task>): Promise<Task> {
    const task = this.repo.create(taskData);
    return this.repo.save(task);
  }

  async update(id: string, taskData: Partial<Task>): Promise<Task | null> {
    await this.repo.update(id, taskData);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
