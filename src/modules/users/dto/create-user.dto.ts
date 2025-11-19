import { Transform } from "class-transformer";
import { IsEmail, IsNotEmpty, IsString, MinLength, } from "class-validator";


export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    name: string;
    @IsNotEmpty()
    @IsEmail()
    @Transform(({ value}) => value.toLowerCase())
    email: string;
    @IsNotEmpty()
    @MinLength(6)
    password: string;
}