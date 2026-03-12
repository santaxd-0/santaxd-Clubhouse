import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { UserWorkspace } from "./user-workspace.entity";
import { EventUser } from "./event-user.entity";
import { Exclude } from "class-transformer";

// "email": "testuser1@example.com",
// "password": "12345aboba"

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column()
    public name: string;

    @Column()
    public surname: string;

    @Column({type: "date"})
    public dateOfBirth: Date;

    @Column({unique: true})
    public email: string;

    @Column()
    @Exclude()
    public password: string;
    
    @Column({type: "timestamp", default: () => "CURRENT_TIMESTAMP"})
    public joinedAt: Date;

    @Column({type: "timestamp", nullable: true, default: null})
    public deletedAt: Date | null;

    // Relations
    @OneToMany(() => UserWorkspace, userWorkspace => userWorkspace.user)
    public workspaceMemberships: UserWorkspace[];

    @OneToMany(() => EventUser, eventUser => eventUser.user)
    public rsvps: EventUser[];
}