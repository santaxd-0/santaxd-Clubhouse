import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, JoinColumn } from "typeorm";
import { Workspace } from "./workspace.entity";
import { EventUser } from "./event-user.entity";

@Entity("events")
export class Event {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: "timestamp" })
    startedAt: Date;

    @Column({ type: "timestamp" })
    endedAt: Date;

    @Column()
    url: string;

    @Column()
    workspaceId: number;

    @ManyToOne(() => Workspace, workspace => workspace.events)
    @JoinColumn({ name: 'workspaceId' })
    workspace: Workspace;

    @OneToMany(() => EventUser, eventUser => eventUser.event)
    rsvps: EventUser[];
}