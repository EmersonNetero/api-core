import {
    BadRequestException,
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Inject,
    InternalServerErrorException,
    NotFoundException,
    Param,
    Patch,
    Post,
    Res,
    UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User as UserModel, Prisma } from '../../generated/prisma/client';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async signupUser(
        @Body() userData: Prisma.UserCreateInput,
    ): Promise<UserModel> {
        try {
            return this.userService.createUser(userData);
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    @UseGuards(AuthGuard)
    @Get(':id')
    async getUser(@Param('id') id: string): Promise<UserModel | null> {
        const user = await this.userService.user({ id: Number(id) });
        if (!user) {
            throw new NotFoundException('Usuário não encontrado');
        }

        return user;
    }

    @UseGuards(AuthGuard)
    @Patch(':id')
    async updateUser(
        @Param('id') id: string,
        @Body() userData: Prisma.UserUpdateInput,
    ): Promise<UserModel> {
        try {
            const user = await this.userService.updateUser({
                where: { id: Number(id) },
                data: userData,
            });
            if (!user) {
                throw new NotFoundException('Usuário não encontrado');
            }
            return user;
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('Usuário não encontrado');
            }

            throw new BadRequestException('Erro ao atualizar usuário');
        }
    }

    @UseGuards(AuthGuard)
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteUser(@Param('id') id: string) {
        try {
            await this.userService.deleteUser({ id: Number(id) });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('Usuário não encontrado');
            }

            throw new InternalServerErrorException('Erro ao remover usuário');
        }
    }

    @UseGuards(AuthGuard)
    @Get()
    async listUsers() {
        return this.userService.users({});
    }
}
