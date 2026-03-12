import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { EventUser } from "src/entities/event-user.entity";
import { Repository } from "typeorm";
import { CreateEventDto } from "./dto/create-event.dto";
import { WorkspaceService } from "src/workspace/workspace.service";
import { Event } from "src/entities/event.entity";
import { EventFilterDto } from "./dto/event-filter.dto";
import { UpdateEventDto } from "./dto/update-event.dto";
import { RSVPEventDto } from "./dto/rsvp-event.dto";

@Injectable()
export class EventService {
    constructor(
        @InjectRepository(Event)
        private eventRepository: Repository<Event>,

        @InjectRepository(EventUser)
        private eventUserRepository: Repository<EventUser>,

        private workspaceService: WorkspaceService
    ) {}

    async create(
        userId: number, 
        createEventDto: CreateEventDto
    ) {
        const userRole = await this.workspaceService.getUserRole(
            userId, 
            createEventDto.workspaceId
        );

        if (!userRole) throw new ForbiddenException("This member doesnt exist in this workspace");

        const newEvent = this.eventRepository.create(createEventDto);
        return this.eventRepository.save(newEvent);
    }

    async findAll(
        filterDto: EventFilterDto
    ) {
        // Conspect query builder
        const eventQuery = this.eventRepository.createQueryBuilder("event");

        if (filterDto.workspaceId) {
            eventQuery.andWhere("event.workspaceId = :workspaceId", {
                workspaceId: filterDto.workspaceId
            });
        }

        if (filterDto.startedAt) {
            eventQuery.andWhere("event.startedAt >= :startedAt", {
                startedAt: filterDto.startedAt
            });
        }

        if (filterDto.endedAt) {
            eventQuery.andWhere("event.startedAt <= :endedAt", {
                endedAt: filterDto.endedAt
            });
        }

        return eventQuery.getMany()
    }

    async findOne(
        userId: number,
        eventId: number
    ) {
        const event = await this.eventRepository.findOneBy({ id: eventId });
        if (!event) throw new ForbiddenException("Event wasn`t found or created");

        const userRole = await this.workspaceService.getUserRole(userId, event.workspaceId);
        
        if (!userRole) throw new ForbiddenException("Current user is not in this workspace!");

        return event;
    }

    async update(
        userId: number,
        eventId: number,
        updateEventDto: UpdateEventDto
    ) {
        const event = await this.findOne(userId, eventId);

        const userRole = await this.workspaceService.getUserRole(userId, event.workspaceId);
        if (userRole !== 'owner') {
            throw new ForbiddenException('Only workspace owners can update events');
        }

        Object.assign(event, updateEventDto);

        return this.eventRepository.save(event);
    }

    async remove(
        userId: number,
        eventId: number
    ) {
        const event = await this.findOne(userId, eventId);

        const userRole = await this.workspaceService.getUserRole(userId, event.workspaceId);
        if (userRole !== 'owner') {
            throw new ForbiddenException('Only workspace owners can update events');
        }

        return this.eventRepository.remove(event);
    }

    async rsvp(
        userId: number,
        eventId: number,
        rsvpDto: RSVPEventDto
    ) {
        const event = await this.eventRepository.findOneBy({ id: eventId });
        if (!event) {
            throw new NotFoundException('Event not found');
        }

        const userRole = await this.workspaceService.getUserRole(userId, event.workspaceId);
        if (!userRole) {
            throw new ForbiddenException('You must be a workspace member to RSVP');
        }

        let rsvp = await this.eventUserRepository.findOne({
            where: { userId, eventId }
        });

        if (!rsvp) {
            rsvp = this.eventUserRepository.create({
                userId,
                eventId,
                status: rsvpDto.status,
                notificationTime: rsvpDto.notificationTime,
            });
        } else {
            Object.assign(rsvp, rsvpDto);
        }

        return this.eventUserRepository.save(rsvp);
    }

    async getRsvps(eventId: number) {
        return this.eventUserRepository.find({ 
            where: {
                eventId
            },
            relations: ["user"]
        })
    }

    async cancelRsvp(
        userId: number, 
        eventId: number
    ) {
        const rsvp = await this.eventUserRepository.findOne({
            where: { userId, eventId }
        });

        if (!rsvp) {
            throw new NotFoundException('RSVP not found');
        }

        await this.eventUserRepository.remove(rsvp);
    }

}