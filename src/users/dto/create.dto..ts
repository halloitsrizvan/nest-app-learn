import { IsEmail, IsEnum, IsNotEmpty ,IsString } from "class-validator";
export class CreateUserDto{
    @IsNotEmpty()
    @IsString()
    name:string;

    @IsEmail()
    email:string;

    @IsEnum(['admin','user'],{message:'Role must be either admin or user'})
    role:'admin'|'user'

}