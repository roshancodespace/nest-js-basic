import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcryptjs'

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) { }

    async signup(email: string, password: string) {
        const existing = this.usersService.findByEmail(email)
        if (existing) {
            throw new UnauthorizedException('User already exists')
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = this.usersService.create(email, hashedPassword)

        return this.generateToken(user.id, user.email)
    }

    async login(email: string, password: string) {
        const user = this.usersService.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return this.generateToken(user.id, user.email);
    }

    async generateToken(userId: string, email: string) {
        return {
            access_token: this.jwtService.sign({
                sub: userId,
                email
            })
        }
    }
}
