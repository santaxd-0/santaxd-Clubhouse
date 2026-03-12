import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { EventService } from "./event.service";
import { CurrentUser } from "src/auth/decorators/current-user.decorator";
import { User } from "src/entities/user.entity";
import { CreateEventDto } from "./dto/create-event.dto";
import { EventFilterDto } from "./dto/event-filter.dto";
import { UpdateEventDto } from "./dto/update-event.dto";
import { RSVPEventDto } from "./dto/rsvp-event.dto";
import { JWTAuthGuard } from "src/auth/guards/jwt-auth.guard";

@Controller("events")
export class EventController {
    constructor(private eventService: EventService) {}

    @Get()
    @UseGuards(JWTAuthGuard)
    async findAll(
        @Query() filterOptions: EventFilterDto
    ) {
        return this.eventService.findAll(filterOptions);
    }

    @Get(":event_id")
    @UseGuards(JWTAuthGuard)
    async findOne(
        @CurrentUser() user: User,
        @Param("event_id") eventId: number
    ) {
        return this.eventService.findOne(user.id, eventId)
    }

    @Get(":event_id/rsvps")
    @UseGuards(JWTAuthGuard)
    async getRsvps (
        @Param("event_id") eventId: number
    ) {
        return this.eventService.getRsvps(+eventId);
    }

    @Post()
    @UseGuards(JWTAuthGuard)
    async create(
        @CurrentUser() user: User,
        @Body() createEventDto: CreateEventDto
    ) {
        return this.eventService.create(user.id, createEventDto);
    }

    @Post(":event_id/rsvps")
    @UseGuards(JWTAuthGuard)
    async rsvpManagment(
        @CurrentUser() user: User,
        @Param("event_id") eventId: number,
        @Body() rsvpDto: RSVPEventDto
    ) {
        return this.eventService.rsvp(user.id, eventId, rsvpDto);
    }

    @Patch(":event_id")
    @UseGuards(JWTAuthGuard)
    async update(
        @CurrentUser() user: User,
        @Param("event_id") eventId: number,
        @Body() updateEventDto: UpdateEventDto
    ) {
        return this.eventService.update(user.id, eventId, updateEventDto)
    }

    @Delete(":event_id")
    @UseGuards(JWTAuthGuard)
    async remove(
        @CurrentUser() user: User,
        @Param("event_id") eventId: number
    ) {
        return this.eventService.remove(user.id, eventId);
    }

    @Delete(":event_id/rsvps") 
    @UseGuards(JWTAuthGuard)
    async cancelRsvp(
        @CurrentUser() user: User,
        @Param("event_id") eventId: number
    ) {
        return this.eventService.cancelRsvp(user.id, eventId);
    }
}