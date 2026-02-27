import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create.dto.';
import { UpdateUserDto } from './dto/update-user.dto';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class UsersService {
    constructor(private readonly databaseService: DatabaseService) { }

    async findByRole(role?: 'admin' | 'user') {
        if (role) {
            return this.databaseService.user.findMany({
                where: { role }
            });
        }
        return this.databaseService.user.findMany();
    }

    async findAllUsers() {
        return this.databaseService.user.findMany();
    }

    async findOne(id: number) {
        const user = await this.databaseService.user.findUnique({
            where: { id }
        });
        if (!user) throw new NotFoundException('User not found');
        return user;
    }

    async create(createUserDto: CreateUserDto) {
        return this.databaseService.user.create({
            data: createUserDto
        });
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        return this.databaseService.user.update({
            where: { id },
            data: updateUserDto
        });
    }

    async remove(id: number) {
        return this.databaseService.user.delete({
            where: { id }
        });
    }
}
