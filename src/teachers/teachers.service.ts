import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class TeachersService {
  constructor(private readonly databaseService: DatabaseService) { }

  create(createTeacherDto: Prisma.TeacherCreateInput) {
    return this.databaseService.teacher.create({
      data: createTeacherDto
    });
  }

  findAll() {
    return this.databaseService.teacher.findMany();
  }

  findOne(id: number) {
    return this.databaseService.teacher.findUnique({
      where: { id }
    });
  }

  update(id: number, updateTeacherDto: Prisma.TeacherUpdateInput) {
    return this.databaseService.teacher.update({
      where: { id },
      data: updateTeacherDto
    });
  }

  remove(id: number) {
    return this.databaseService.teacher.delete({
      where: { id }
    });
  }
}
