import { IsEnum, IsOptional, IsString, IsUrl } from 'class-validator';

export enum WebhookAuthType {
    HEADER = 'HEADER',
    BEARER = 'BEARER',
}

export class CreateWebhookDto {
    @IsUrl()
    url!: string;

    @IsString()
    authorization!: string;

    @IsEnum(WebhookAuthType)
    authType!: WebhookAuthType;

    @IsOptional()
    headers?: Record<string, string>;
}
