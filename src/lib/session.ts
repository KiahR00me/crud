import type { Context } from 'hono';
import { getCookie, setCookie, deleteCookie } from 'hono/cookie';
import { and, eq, gt } from 'drizzle-orm';
import { db } from '../db';
import { sessions, users } from '../db/schema';
import {
  SESSION_COOKIE_MAX_AGE,
  SESSION_COOKIE_NAME,
  type SessionUser,
} from './auth';

export async function startSession(c: Context, userId: number) {
  const sessionToken = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_COOKIE_MAX_AGE * 1000);

  await db.insert(sessions).values({
    token: sessionToken,
    userId: userId,
    expiresAt,
  });

  setCookie(c, SESSION_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    sameSite: 'Lax',
    maxAge: SESSION_COOKIE_MAX_AGE,
  });
}

export async function getSessionUser(c: Context): Promise<SessionUser | null> {
  const sessionToken = getCookie(c, SESSION_COOKIE_NAME);
  if (!sessionToken) return null;

  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    })
    .from(users)
    .innerJoin(sessions, eq(users.id, sessions.userId))
    .where(
      and(eq(sessions.token, sessionToken), gt(sessions.expiresAt, new Date())),
    )
    .limit(1);

  return user ?? null;
}

export async function endSession(c: Context) {
  const sessionToken = getCookie(c, SESSION_COOKIE_NAME);
  if (sessionToken) {
    await db.delete(sessions).where(eq(sessions.token, sessionToken));
  }
  deleteCookie(c, SESSION_COOKIE_NAME, { path: '/' });
}
