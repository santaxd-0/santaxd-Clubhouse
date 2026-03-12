import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Event } from "./event.entity";
import { User } from "./user.entity";
import { RSVPStatus } from "../enums/rsvp-status.enum";

@Entity("event_users")
export class EventUser {
    @PrimaryColumn()
    public eventId: number;

    @PrimaryColumn()
    public userId: number;

    @Column({
            type: "enum",
            enum: RSVPStatus,
            default: RSVPStatus.PENDING})
    public status: RSVPStatus;

    @Column({type: "timestamp", nullable: true})
    public notificationTime: Date;

    //Relations
    @ManyToOne(() => Event, event => event.rsvps)
    @JoinColumn({ name: 'eventId' })
    public event: Event;

    @ManyToOne(() => User, user => user.rsvps)
    @JoinColumn({ name: 'userId' })
    public user: User;
}