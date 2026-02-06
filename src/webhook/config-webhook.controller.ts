import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';
import { ConfigWebhookService } from './config-webhook.service';
import { CreateWebhookDto } from './dtos/create-webhook.dto';
import { UpdateWebhookDto } from './dtos/update-webhook.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('webhooks')
export class WebhookController {
    constructor(private readonly ConfigWebhookService: ConfigWebhookService) {}

    @UseGuards(AuthGuard)
    @Post()
    create(@Req() req, @Body() dto: CreateWebhookDto) {
        return this.ConfigWebhookService.create(req.user.id, dto);
    }

    @UseGuards(AuthGuard)
    @Get()
    findAll(@Req() req) {
        return this.ConfigWebhookService.findAllByUser(req.user.id);
    }

    @UseGuards(AuthGuard)
    @Get(':id')
    findOne(@Req() req, @Param('id') id: string) {
        return this.ConfigWebhookService.findOne(id, req.user.id);
    }

    @UseGuards(AuthGuard)
    @Patch(':id')
    update(@Req() req, @Param('id') id: string, @Body() dto: UpdateWebhookDto) {
        return this.ConfigWebhookService.update(id, req.user.id, dto);
    }

    @Patch(':id/toggle')
    toggle(@Req() req, @Param('id') id: string) {
        return this.ConfigWebhookService.toggle(id, req.user.id);
    }

    // DELETE /webhooks/:id
    @Delete(':id')
    @UseGuards(AuthGuard)
    remove(@Req() req, @Param('id') id: string) {
        return this.ConfigWebhookService.remove(id, req.user.id);
    }
}
