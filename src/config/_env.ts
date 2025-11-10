import { z } from "zod";

export const envSchema = z.object({
  CORS_ALLOWED_ORIGIN: z.string(),
  DATABASE_URL: z.string().url(),
  GIVERAP_DATABASE_URL: z.string().url().optional(),
  EVENTS_POLL_INTERVAL: z.coerce.number().default(2000),
  PORT: z.coerce.number().default(3333),
  LISTENER_LIMIT: z.coerce.number().default(50),
  SUI_RPC_URL: z.string().url(),
  SENTIO_API_BASE_URL: z.string().url(),
  SENTIO_API_KEY: z.string(),
  REDIS_URL: z.string().url(),
  SENTIO_CACHE_IN_SECONDS: z.coerce.number(),
  PROJECT_APPROVAL_JOB_INTERVAL: z.coerce.number().default(60000),
  PROJECT_PAYMENT_JOB_INTERVAL: z.coerce.number().default(60000),
});

const _envSchema = envSchema.safeParse(process.env);

if (_envSchema.success === false) {
  console.error("Invalid environment variables", _envSchema.error.format());
  throw new Error("Invalid environment variables");
}

export const _env = _envSchema.data;
