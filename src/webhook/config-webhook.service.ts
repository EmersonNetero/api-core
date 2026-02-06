import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWebhookDto } from './dtos/create-webhook.dto';
import { UpdateWebhookDto } from './dtos/update-webhook.dto';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class ConfigWebhookService {
    constructor(private readonly prisma: PrismaService) {}

    async create(userId: string, dto: CreateWebhookDto) {
        return this.prisma.webhookConfig.create({
            data: {
                ...dto,
                userId,
            },
        });
    }

    async findAllByUser(userId: string) {
        return this.prisma.webhookConfig.findMany({
            where: { userId },
        });
    }

    async findOne(id: string, userId: string) {
        const webhook = await this.prisma.webhookConfig.findFirst({
            where: { id, userId },
        });

        if (!webhook) {
            throw new NotFoundException('Webhook não encontrado');
        }

        return webhook;
    }

    async update(id: string, userId: string, dto: UpdateWebhookDto) {
        await this.findOne(id, userId);

        return this.prisma.webhookConfig.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: string, userId: string) {
        await this.findOne(id, userId);

        return this.prisma.webhookConfig.delete({
            where: { id },
        });
    }

    async toggle(id: string, userId: string) {
        const webhook = await this.findOne(id, userId);

        return this.prisma.webhookConfig.update({
            where: { id },
            data: { isActive: !webhook.isActive },
        });
    }
}
