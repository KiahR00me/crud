import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const client = postgres(
  process.env.DATABASE_URL ||
    'postgresql://postgres:5432@localhost:5432/solution_apps',
  {
    ssl:
      process.env.NODE_ENV === 'production'
        ? { rejectUnauthorized: false }
        : false,
  },
);

export const db = drizzle(client, { schema });
