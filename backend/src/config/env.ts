import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('4000').transform((val) => parseInt(val, 10)),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  FRONTEND_URL: z.string().default('http://localhost:5173'),
  
  SUPABASE_URL: z.string().url('SUPABASE_URL must be a valid URL').default('https://example.supabase.co'),
  SUPABASE_ANON_KEY: z.string().default('mock-anon-key-for-scaffolding'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().default('mock-service-role-key-for-scaffolding'),

  GEMINI_API_KEY: z.string().default('mock-gemini-key'),
  GEMINI_MODEL: z.string().default('gemini-1.5-flash'),

  ALLOWED_COLLEGE_DOMAINS: z
    .string()
    .default('edu.in,ac.in,bits-pilani.ac.in,iitd.ac.in,iitb.ac.in,du.ac.in')
    .transform((val) => val.split(',').map((d) => d.trim().toLowerCase()).filter(Boolean))
});

export const env = envSchema.parse(process.env);
export type Env = z.infer<typeof envSchema>;
