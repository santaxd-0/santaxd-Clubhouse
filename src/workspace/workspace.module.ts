import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Workspace } from 'src/entities/workspace.entity';
import { WorkspaceService } from './workspace.service';
import { WorkspaceController } from './workspace.controller';
import { UserWorkspace } from 'src/entities/user-workspace.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Workspace, UserWorkspace])],
    providers: [WorkspaceService],
    controllers: [WorkspaceController],
    exports: [WorkspaceService]
})
export class WorkspaceModule {}
