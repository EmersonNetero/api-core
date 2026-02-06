import { defineConfig } from 'prisma/config';
import { ConfigService } from '@nestjs/config';

const config = new ConfigService();
export default defineConfig({
    schema: 'prisma/schema.prisma',

    datasource: {
        // url: config.get<string>('DATABASE_URL'),
        url: 'file:./forum.db',
    },
});
