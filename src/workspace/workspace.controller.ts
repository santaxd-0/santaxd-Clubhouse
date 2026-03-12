import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { WorkspaceService } from "./workspace.service";
import { JWTAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { UpdateWorkspaceDto } from "./dto/update-workspace.dto";
import { CreateWorkspaceDto } from "./dto/create-workspace.dto";
import { CurrentUser } from "src/auth/decorators/current-user.decorator";
import { User } from "src/entities/user.entity";
import { AddMemberDto } from "./dto/add-member.dto";
import { UpdateMemberDto } from "./dto/update-member.dto";

@Controller("workspaces")
export class WorkspaceController {
    constructor(
        private readonly workspaceService: WorkspaceService
    ) {}

    @Get()
    findAll() {
        return this.workspaceService.findAll();
    }

    @Get(":id")
    findOne(
        @CurrentUser() user: User,
        @Param("id") id: string
    ) {
        return this.workspaceService.findOne(user.id, +id);
    }

    @Get(":id/members")
    @UseGuards(JWTAuthGuard)
    getMembers(@Param("id") id: number) {
        return this.workspaceService.getMembers(+id);
    }

    @Post()
    @UseGuards(JWTAuthGuard)
    create(
        @CurrentUser() user: User,
        @Body() createWorkspaceDto: CreateWorkspaceDto
    ) {
        return this.workspaceService.create(user.id, createWorkspaceDto);
    }

    @Post(":id/members")
    @UseGuards(JWTAuthGuard)
    addMember(
        @CurrentUser() user: User,
        @Param("id") id: number,
        @Body() member: AddMemberDto
    ) {
        return this.workspaceService.addMember(user.id, +id, member);
    }

    @Post(":id/leave")
    @UseGuards(JWTAuthGuard)
    leaveWorkspace(
        @CurrentUser() user: User,
        @Param("id") id: number
    ) {
        return this.workspaceService.leaveWorkspace(+id, user.id);
    }
    
    @Patch(":id")
    @UseGuards(JWTAuthGuard)
    update(
        @CurrentUser() user: User,
        @Param("id") id: string,
        @Body() updateWorkspaceDto: UpdateWorkspaceDto) 
    {
        return this.workspaceService.update(user.id, +id, updateWorkspaceDto);
    }

    @Patch(":id/members/:userId/role")
    @UseGuards(JWTAuthGuard)
    updateMember(
        @CurrentUser() user: User,
        @Param("id") id: number,
        @Param("userId") userId: number,
        @Body() updateMemberDto: UpdateMemberDto
    ) {
        this.workspaceService.updateMemberRole(
            user.id,
            +id,
            +userId,
            updateMemberDto
        );
    } 

    @Delete(":id")
    @UseGuards(JWTAuthGuard)
    remove(
        @CurrentUser() user: User,
        @Param("id") id: string
    ) {
        return this.workspaceService.remove(user.id, +id);
    }

    @Delete(":id/members/:userId")
    @UseGuards(JWTAuthGuard)
    removeMember(
        @CurrentUser() user: User,
        @Param("id") id: number,
        @Param("userId") userId: number
    ) {
        return this.workspaceService.removeMember(
            user.id,
            +id,
            +userId
        )
    }
}