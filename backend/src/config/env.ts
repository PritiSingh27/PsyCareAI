import dotenv from "dotenv";
import { z } from "zod";

// Load environment variables from .env file
dotenv.config();

const envSchema = z.object({
  MONGO_URI: z.string().url("MONGO_URI must be a valid connection string"),
  REDIS_URL: z.string().url("REDIS_URL must be a valid connection string"),
  JWT_ACCESS_SECRET: z.string().min(1, "JWT_ACCESS_SECRET is required"),
  JWT_REFRESH_SECRET: z.string().min(1, "JWT_REFRESH_SECRET is required"),
  LLM_API_KEY: z.string().min(1, "LLM_API_KEY is required"),
  PAYMENT_PROVIDER_KEY: z.string().min(1, "PAYMENT_PROVIDER_KEY is required"),
  PORT: z.string().transform((val) => parseInt(val, 10)).default("5000"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  SEED_ADMIN_EMAIL: z.string().email().default("admin@psycare.ai"),
  SEED_ADMIN_PASSWORD: z.string().min(8).default("Admin@123456"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment configuration:");
  parsedEnv.error.issues.forEach((issue) => {
    console.error(`   - ${issue.path.join(".")}: ${issue.message}`);
  });
  process.exit(1);
}

export const env = parsedEnv.data;
