import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const authorization = this.extractTokenFromHeader(request);
        if (!authorization)
            throw new UnauthorizedException('Token is required');

        try {
            const payload = this.jwtService.verify(authorization, {
                secret: this.configService.get<string>('SECRET_KEY'),
            });
            request.userId = payload;
        } catch (error) {
            throw new UnauthorizedException('Invalid Token');
        }
        return true;
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        console.log(request.headers);
        const [type, token] =
            request.headers['authorization']?.split(' ') || [];
        return type === 'Bearer' ? token : undefined;
    }
}
