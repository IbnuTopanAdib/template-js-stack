import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().default(6767),
    DATABASE_URL: z.url(),
    LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
    ACCESS_SECRET: z.string().min(1),
    REFRESH_SECRET: z.string().min(1),
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
    GOOGLE_REDIRECT_URI: z.url(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error('Invalid environment variables:');
    console.error(JSON.stringify(z.treeifyError(parsed.error), null, 2));
    process.exit(1);
}

export type Env = z.infer<typeof envSchema>;

const env: Env = parsed.data;

export default env;
