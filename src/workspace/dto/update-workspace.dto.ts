import { IsInt, IsOptional, IsString, Min } from "class-validator";

export class UpdateWorkspaceDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsInt()
    @IsOptional()
    @Min(1)
    maxMembers?: number;
}