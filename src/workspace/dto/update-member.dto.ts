import { IsEnum } from "class-validator";

export class UpdateMemberDto {
    @IsEnum(["owner", "member", "guest"])
    role: "owner" | "member" | "guest";
}