import { IsDateString, IsEnum, IsOptional } from "class-validator";
import { RSVPStatus } from "src/enums/rsvp-status.enum";

export class RSVPEventDto {
    @IsEnum(RSVPStatus)
    status: RSVPStatus;

    @IsDateString()
    @IsOptional()
    notificationTime?: Date;
}