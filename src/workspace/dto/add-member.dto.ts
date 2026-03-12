import { IsEnum, IsInt } from "class-validator";

export class AddMemberDto {
    @IsInt()
    userId: number;

    @IsEnum(["owner", "member", "guest"])
    role: "owner" | "member" | "guest";
}