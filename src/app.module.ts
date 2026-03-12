import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { EventUser } from './entities/event-user.entity';
import { UserWorkspace } from './entities/user-workspace.entity';
import { User } from './entities/user.entity';
import { Workspace } from './entities/workspace.entity';
import { Event } from './entities/event.entity';
import { AuthModule } from './auth/auth.module';
import { WorkspaceModule } from './workspace/workspace.module';
import { EventModule } from './event/event.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || "5433"),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [
        User, 
        Workspace, 
        Event,      
        UserWorkspace, 
        EventUser
      ],
      synchronize: true,
      autoLoadEntities: true
    }),
    UserModule,
    AuthModule,
    WorkspaceModule,
    EventModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
