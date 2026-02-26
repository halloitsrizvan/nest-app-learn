import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create.dto.';
import { UpdateUserDto } from './dto/update-user.dto';
@Injectable()
export class UsersService {
    private users=[
        {
            id:1,
            name:'John Doe',
            email:'john.doe@example.com',
            role:'admin'
        },
        {
            id:2,
            name:'Jane Smith',
            email:'jane.smith@example.com',
            role:'user'
        },
        {   id:3,
            name:'Alice Johnson',
            email:'alice.johnson@example.com',
            role:'user'
        },
        {   id:4,
            name:'Bob Brown',
            email:'bob.brown@example.com',
            role:'user'
        },
        {   id:5,
            name:'Charlie Davis',
            email:'charlie.davis@example.com',
            role:'user'
        }
    ]

    findByRole(role? :'admin'|'user'){ 
        if(role){
            const rolesArray = this.users.filter(users=>users.role===role)  
            if(rolesArray.length===0) throw new NotFoundException(`No users with role ${role} found`)
            return rolesArray
        }
        return this.users
    }

    findAllUsers(){
        return this.users
    }

    findOne(id:number){
        const user = this.users.find(user=>user.id==id)
        if(!user) throw new NotFoundException('User not found')
        return user
    }
    

    create(createUserDto: CreateUserDto) {
     const HighestId = [...this.users].sort((a,b)=>b.id-a.id)
     
     const newUser = {
        id:HighestId[0].id+1,
        ...createUserDto  
     }
     this.users.push(newUser)
     return newUser
    }

    update(id: number, updatedUserDto :UpdateUserDto){
        this.users = this.users.map((user=>{
            if(user.id==id){
                return {...user,...updatedUserDto}
            }
            return user
        }))
        return this.findOne(id)
    }

    remove(id: number){
        const removedUser = this.findOne(id)
        this.users = this.users.filter(user=>user.id!==id)
        return removedUser
    }


}
