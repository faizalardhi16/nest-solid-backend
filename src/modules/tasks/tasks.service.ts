import { Injectable, NotFoundException } from "@nestjs/common";
import { TasksRepository } from "./tasks.repository";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";

/**
 * TasksService — SINGLE RESPONSIBILITY: task business logic.
 * Only business rules and orchestration. Delegates persistence to TasksRepository.
 */
@Injectable()
export class TasksService {
  constructor(private readonly tasksRepository: TasksRepository) {}

  async findAll() {
    return this.tasksRepository.findAll();
  }

  async findById(id: string) {
    const task = await this.tasksRepository.findById(id);
    if (!task) throw new NotFoundException("Task not found");
    return task;
  }

  async findByUser(userId: string) {
    return this.tasksRepository.findByAssignedUser(userId);
  }

  async create(dto: CreateTaskDto) {
    return this.tasksRepository.create(dto);
  }

  async update(id: string, dto: UpdateTaskDto) {
    await this.findById(id); // ensures exists
    return this.tasksRepository.update(id, dto);
  }

  async delete(id: string) {
    await this.findById(id); // ensures exists
    await this.tasksRepository.delete(id);
  }
}
