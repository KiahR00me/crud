import { Hono } from 'hono';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { users } from '../db/schema';
import { startSession, endSession } from '../lib/session';

const auth = new Hono();

auth.post('/signup', async (c) => {
  const body = await c.req.parseBody();
  const name = String(body['name'] ?? '').trim();
  const email = String(body['email'] ?? '')
    .trim()
    .toLowerCase();
  const password = String(body['password'] ?? '');
  const confirmPassword = String(body['confirmPassword'] ?? '');

  if (!name || !email || !password || !confirmPassword) {
    return c.redirect('/signup?error=missing', 303);
  }

  if (password.length < 8) {
    return c.redirect('/signup?error=short', 303);
  }

  if (password !== confirmPassword) {
    return c.redirect('/signup?error=mismatch', 303);
  }

  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing) {
    return c.redirect('/signup?error=exists', 303);
  }

  const [user] = await db
    .insert(users)
    .values({
      name,
      email,
      passwordHash: await Bun.password.hash(password),
    })
    .returning({
      id: users.id,
    });

  await startSession(c, user!.id);
  return c.redirect('/dashboard', 303);
});

auth.post('/login', async (c) => {
  const body = await c.req.parseBody();
  const email = String(body['email'] ?? '')
    .trim()
    .toLowerCase();
  const password = String(body['password'] ?? '');

  const [user] = await db
    .select({
      id: users.id,
      passwordHash: users.passwordHash,
    })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (!user || !(await Bun.password.verify(user.passwordHash, password))) {
    return c.redirect('/login?error=invalid', 303);
  }

  await startSession(c, user.id);
  return c.redirect('/dashboard', 303);
});

auth.post('/logout', async (c) => {
  await endSession(c);
  return c.redirect('/', 303);
});

export default auth;
