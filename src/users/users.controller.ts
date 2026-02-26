import { Body, Controller, Delete, Get, Param ,ParseIntPipe,Patch,Post, Query,ValidationPipe} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create.dto.';
import { UpdateUserDto } from './dto/update-user.dto';
@Controller('users')
export class UsersController {

    constructor(private usersService: UsersService){}

    @Get()
    findByRole(@Query('role') role? :'admin' | 'user'){
        return this.usersService.findByRole(role)
    }

    @Get('all-users')
    findAllUsers(){
        return this.usersService.findAllUsers()
    }

    @Post('signup') 
    create(@Body(ValidationPipe) createUserDto: CreateUserDto){
        return this.usersService.create(createUserDto)
    }

    @Get(':id')
    findOne(@Param('id',ParseIntPipe) id: number){
        return this.usersService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id',ParseIntPipe ) id: number, @Body(ValidationPipe) updateUserDto :UpdateUserDto){
        return this.usersService.update(id, updateUserDto)
    }

    @Delete(':id')
    remove(@Param('id',ParseIntPipe) id: number){
        return this.usersService.remove(id)
    }
}
