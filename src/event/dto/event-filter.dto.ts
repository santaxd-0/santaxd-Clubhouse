import { Type } from "class-transformer";
import { IsDateString, IsInt, IsOptional } from "class-validator";

export class EventFilterDto {
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    workspaceId?: number;

    @IsOptional()
    @IsDateString()
    startedAt?: Date;

    @IsOptional()
    @IsDateString()
    endedAt?: Date;
}