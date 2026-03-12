import { IsInt, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateWorkspaceDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsInt()
    @Min(1)
    maxMembers: number;
}