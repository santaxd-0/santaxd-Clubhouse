import { IsDateString, IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    surname: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;
    
    @IsDateString()
    dateOfBirth: Date;
}