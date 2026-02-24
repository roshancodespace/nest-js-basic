import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class JwtAuthGaurd implements CanActivate {
    constructor(private readonly jwtService: JwtService) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest()
        const authHeader = request.headers.authorization

        if (!authHeader) {
            throw new UnauthorizedException('Missing token');
        }

        const [, token] = authHeader.split(' ');

        if (!token) {
            throw new UnauthorizedException('Invalid token format');
        }

        try {
            const payload = this.jwtService.verify(token, {
                secret: 'cant_tell_this_is_a_secret'
            })

            request.user = payload
            return true
        } catch {
            throw new UnauthorizedException('Invalid or expired token')
        }
    }
}