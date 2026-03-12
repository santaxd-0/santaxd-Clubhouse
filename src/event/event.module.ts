import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventUser } from 'src/entities/event-user.entity';
import { Event } from 'src/entities/event.entity';
import { WorkspaceModule } from 'src/workspace/workspace.module';
import { EventService } from './event.service';
import { EventController } from './event.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Event, EventUser]), WorkspaceModule],
    controllers: [EventController],
    providers: [EventService],
    exports: []
})
export class EventModule {}
