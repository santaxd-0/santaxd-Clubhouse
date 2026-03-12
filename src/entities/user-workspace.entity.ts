import { Column, Entity, ManyToOne, PrimaryColumn, JoinColumn } from "typeorm";
import { User } from "./user.entity";
import { Workspace } from "./workspace.entity";

@Entity("user_workspaces")
export class UserWorkspace {
    @PrimaryColumn()
    public userId: number;

    @PrimaryColumn()
    public workspaceId: number;

    @Column()
    public role: string; // TODO: Define enum with roles

    //Relations
    @ManyToOne(() => User, user => user.workspaceMemberships)
    @JoinColumn({ name: 'userId' })
    public user: User;

    @ManyToOne(() => Workspace, workspace => workspace.members)
    @JoinColumn({ name: "workspaceId"})
    public workspace: Workspace;
}