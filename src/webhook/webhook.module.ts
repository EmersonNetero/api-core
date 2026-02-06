import { Module } from '@nestjs/common';
import { ConfigWebhookService } from './config-webhook.service';

@Module({
    providers: [ConfigWebhookService],
})
export class WebhookModule {}
