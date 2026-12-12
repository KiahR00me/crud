import { db } from '../../src/db';
import { users } from '../../src/db/schema';

async function seed() {
  await db.delete(users).execute();
}
await seed();

const url =
  process.env.DATABASE_URL ||
  'postgresql://postgres:5432@localhost:5432/solution_apps';

if (!url.includes('localhost') && !url.includes('127.0.0.1')) {
  throw new Error('DATABASE_URL must point to a local database');
}

const testUsers = [
  {
    name: 'John Doe',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
  },
  {
    name: 'Jane Smith',
    email: 'moderator@example.com',
    password: 'password123',
    role: 'moderator',
  },
  {
    name: 'Alice Johnson',
    email: 'user@example.com',
    password: 'password123',
    role: 'user',
  },
] as const;

for (const user of testUsers) {
  await db
    .insert(users)
    .values({
      name: user.name,
      email: user.email,
      passwordHash: await Bun.password.hash(user.password),
      role: user.role,
    })
    .onConflictDoNothing({ target: users.email });
}

await db.$client.end();
