import { Body, Injectable } from '@nestjs/common';
import type { User } from './user.interface';
import { randomUUID } from 'crypto';

@Injectable()
export class UsersService {
    private users: User[] = []

    create(email: string, password: string): User {
        const user: User = {
            id: randomUUID(),
            email,
            password,
        };

        this.users.push(user);
        return user;
    }

    findByEmail(email: string): User | undefined {
        return this.users.find((u) => u.email === email);
    }

    findById(id: string): User | undefined {
        return this.users.find((u) => u.id === id);
    }
}
