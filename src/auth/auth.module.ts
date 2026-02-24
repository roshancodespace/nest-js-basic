import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';

@Module({
    imports: [
        UsersModule,
        JwtModule.register({
            secret: 'cant_tell_this_is_a_secret',
            signOptions: {
                expiresIn: "1h"
            }
        })
    ],
    providers: [AuthService],
    controllers: [AuthController],
    exports: [JwtModule]
})
export class AuthModule { }
