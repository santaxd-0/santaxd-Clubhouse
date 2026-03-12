import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateEventDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsDateString()
    startedAt: Date;

    @IsDateString()
    endedAt: Date;

    @IsString()
    @IsOptional()
    url?: string;

    @IsInt()
    workspaceId: number;
}