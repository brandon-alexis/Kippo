import 'dotenv/config';
import * as z from 'zod';

const environments = ['production', 'development'];

const environmentSchema = z.object({
  NODE_ENV: z.enum(environments).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
});

export const env = environmentSchema.parse(process.env);
