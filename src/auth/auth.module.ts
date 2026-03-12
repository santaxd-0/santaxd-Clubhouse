import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from 'src/user/user.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JWTStrategy } from './strategies/jwt.strategy';

@Module({
    imports: [
        UserModule,
        PassportModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => (
                {
                    secret: configService.get<string>("JWT_SECRET_KEY"),
                    signOptions: { expiresIn: "24h" }
                }
            )
        })
    ],
    providers: [AuthService, JWTStrategy],
    controllers: [AuthController],
    exports: [AuthService, JWTStrategy]
})
export class AuthModule {}
