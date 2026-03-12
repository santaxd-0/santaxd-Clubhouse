import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Event } from "./event.entity";
import { UserWorkspace } from "./user-workspace.entity";

@Entity("workspaces")
export class Workspace {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column()
    public name: string;

    @Column({type: "timestamp", default: () => "CURRENT_TIMESTAMP"})
    public createdAt: Date;

    @Column()
    public maxMembers: number;

    //Relations
    @OneToMany(() => Event, event => event.workspace)
    public events: Event[];

    @OneToMany(() => UserWorkspace, userWorkspace => userWorkspace.workspace)
    public members: UserWorkspace[];
}