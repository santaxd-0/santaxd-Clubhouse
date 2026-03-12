import { ConflictException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Workspace } from "src/entities/workspace.entity";
import { Repository } from "typeorm";
import { UpdateWorkspaceDto } from "./dto/update-workspace.dto";
import { CreateWorkspaceDto } from "./dto/create-workspace.dto";
import { UserWorkspace } from "src/entities/user-workspace.entity";
import { AddMemberDto } from "./dto/add-member.dto";
import { UpdateMemberDto } from "./dto/update-member.dto";

@Injectable()
export class WorkspaceService{
    constructor(
        @InjectRepository(Workspace) 
        private workspaceRepository: Repository<Workspace>,
        @InjectRepository(UserWorkspace)
        private userWorkspaceRepository: Repository<UserWorkspace>
    ) {}

    async findAll() {
        return await this.workspaceRepository.find();
    }

    async findOne(userId: number, id: number) {
        const workspace = await this.workspaceRepository.findOneBy({ id });
        if (!workspace) throw new NotFoundException(`Workspace with id ${id} not found`);

        const role = await this.getUserRole(userId, id);
        if (!role) throw new ForbiddenException("You are not a member of this workspace");

        return workspace;
    }

    async update(userId: number, id: number, updateWorkspaceDto: UpdateWorkspaceDto) {
        const workspace = await this.findOne(userId, id);

        if (!this.userIsOwner(userId, id)) throw new ForbiddenException("Only workspace owners can update the workspace");

        Object.assign(workspace, updateWorkspaceDto);
        return await this.workspaceRepository.save(workspace);
    }

    async remove(userId: number, id: number) {
        const workspace = await this.findOne(userId, id);
        if (!this.userIsOwner(userId, id)) throw new ForbiddenException("Only workspace owners can delete the workspace");
        return await this.workspaceRepository.remove(workspace);
    }

    async create(userId: number, createWorkspaceDto: CreateWorkspaceDto) {
        const workspace = this.workspaceRepository.create(createWorkspaceDto);
        await this.workspaceRepository.save(workspace);

        const userWorkspace = this.userWorkspaceRepository.create({
            userId,
            workspaceId: workspace.id,
            role: "owner"
        })
        await this.userWorkspaceRepository.save(userWorkspace);

        return workspace;
    }

    async getUserRole(userId: number, workspaceId: number) {
        const membership = await this.userWorkspaceRepository.findOneBy(
            { userId, workspaceId }
        );
        return membership ? membership.role : null;
    }

    async userIsOwner(userId: number, workspaceId: number) {
        const role = await this.getUserRole(userId, workspaceId);
        return role === "owner";
    }

    async getMembers(workspaceId: number) {
        return this.userWorkspaceRepository.find({
            where: { workspaceId },
            relations: ["user"]
        })
    }

    async addMember(
        currentUserId: number,
        workspaceId: number,
        addMemberDto: AddMemberDto
    ) {
        const currentUserRole = await this.getUserRole(currentUserId, workspaceId);
        if (currentUserRole !== 'owner') {
            throw new ForbiddenException("Only workspace owners can add new members");
        }

        const existingMembership = await this.userWorkspaceRepository.findOne({
            where: { userId: addMemberDto.userId, workspaceId }
        });

        if (existingMembership) {
            throw new ConflictException("User is already added to the workspace");
        }

        const member = this.userWorkspaceRepository.create({
            userId: addMemberDto.userId,
            workspaceId: workspaceId,
            role: addMemberDto.role,
        });
        return await this.userWorkspaceRepository.save(member);
    }

    async removeMember(
        currentUserId: number,
        workspaceId: number,
        memberUserId: number
    ) {
        const currentUserRole = await this.getUserRole(currentUserId, workspaceId);
        if (currentUserRole !== 'owner') {
            throw new ForbiddenException("Only workspace owners can add new members");
        }

        const member = await this.userWorkspaceRepository.findOne({
            where: {
                userId: memberUserId,
                workspaceId
            }
        });

        if (!member) {
            throw new NotFoundException("This member doesnt exist in this workspace");
        }
        if (member.role === "owner") {
            const ownerCount = await this.userWorkspaceRepository.countBy({
                role: "owner",
                workspaceId: workspaceId
            }); 
            if (ownerCount === 1) {
                throw new ForbiddenException("Cant remove last owner of the workspace");
            }
        }

        return await this.userWorkspaceRepository.remove(member);
    }

    async leaveWorkspace (
        workspaceId: number,
        userId: number
    ) {
        const member = await this.userWorkspaceRepository.findOne({
            where: {
                userId: userId,
                workspaceId
            }
        });

        if(!member) throw new NotFoundException("This member doesnt exist in this workspace");

        if (member.role === "owner") {
            const ownerExistingMembers = await this.userWorkspaceRepository.count({
                where: {
                    workspaceId,
                    role: "owner"
                }
            })

            if (ownerExistingMembers === 1) this.remove(userId, workspaceId);
        }

        return await this.userWorkspaceRepository.remove(member);
    } 
    

    async updateMemberRole (
        currentUserId: number,
        workspaceId: number,
        memberUserId: number,
        updateMemberDto: UpdateMemberDto
    ) {
        const currentUserRole = await this.getUserRole(currentUserId, workspaceId);
        if (currentUserRole !== 'owner') {
            throw new ForbiddenException("Only workspace owners can add new members");
        }

        const member = await this.userWorkspaceRepository.findOne({
            where: {
                userId: memberUserId,
                workspaceId
            }
        });

        if (!member) throw new ForbiddenException("This member doesnt exist in this workspace");

        Object.assign(member, updateMemberDto);

        return await this.userWorkspaceRepository.save(member);
    }

    async getUserIsWorkspaceMember(
        memberUserId: number,
        workspaceId: number
    ) {
        const member = await this.userWorkspaceRepository.findOne({
            where: {
                userId: memberUserId,
                workspaceId
            }
        });

        if (!member) throw new ForbiddenException("This member doesnt exist in this workspace");

        return member;
    }
}