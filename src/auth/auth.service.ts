import {
    Injectable,
    NotFoundException,
    UnauthorizedException,
} from '@nestjs/common';
import { UserService } from './../user/user.service';
import { Prisma } from 'generated/prisma';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ) {}

    async signin(params: Prisma.UserCreateInput) {
        const user = await this.userService.user({ email: params.email });
        if (!user) throw new NotFoundException('user not found');
        const passwordMatch = await compare(params.password, user.password);
        if (!passwordMatch)
            throw new UnauthorizedException('Invalid credentials');

        const payload = { sub: user.id };

        return { access_token: await this.jwtService.signAsync(payload) };
    }
}
