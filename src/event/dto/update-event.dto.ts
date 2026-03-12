import { IsDateString, IsOptional, IsString, IsUrl } from "class-validator";


export class UpdateEventDto {
    @IsString()
    @IsOptional()
    name?: string;
    
    @IsDateString()
    @IsOptional()
    startedAt?: Date;
    
    @IsDateString()
    @IsOptional()
    endedAt?: Date;
    
    @IsUrl()
    @IsOptional()
    url?: URL;
}