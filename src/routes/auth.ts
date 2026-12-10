import { Hono } from 'hono';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { users, sessions } from '../db/schema';
import { startSession, endSession } from '../lib/session';
import { createCode, verifyCode } from '../lib/codes';
import { sendMail } from '../lib/mailer';

const auth = new Hono();

auth.post('/signup', async (c) => {
  const body = await c.req.parseBody();
  const name = String(body['name'] ?? '').trim();
  const email = String(body['email'] ?? '')
    .trim()
    .toLowerCase();
  const password = String(body['password'] ?? '');
  const confirmPassword = String(body['confirm_password'] ?? '');

  if (!name || !email || !password) {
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

  if (!user || !(await Bun.password.verify(password, user.passwordHash))) {
    return c.redirect('/login?error=invalid', 303);
  }

  await startSession(c, user.id);
  return c.redirect('/dashboard', 303);
});

auth.post('/forgot-password', async (c) => {
  const body = await c.req.parseBody();
  const email = String(body['email'] ?? '')
    .trim()
    .toLowerCase();
  const resend = body['resend'] === 'true';

  if (!email) {
    return c.redirect('/forgot-password?error=missing', 303);
  }

  const [user] = await db
    .select({ id: users.id, name: users.name })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (user) {
    const code = await createCode(user.id, 'password_reset');
    if (code) {
      await sendMail({
        to: email,
        subject: 'Password Reset Request',
        text: `Hello ${user.name},\n\nYou requested a password reset. Use the following code to reset your password:\n\n${code}\n\nIf you did not request this, please ignore this email.`,
      });
    }
  }

  return c.redirect(
    `/reset-password?email=${encodeURIComponent(email)}${resend ? '&resent=true' : ''}`,
    303,
  );
});

auth.post('/reset-password', async (c) => {
  const body = await c.req.parseBody();
  const email = String(body['email'] ?? '')
    .trim()
    .toLowerCase();
  const code = String(body['code'] ?? '').trim();
  const newPassword = String(body['new_password'] ?? '');
  const confirmNewPassword = String(body['confirm_new_password'] ?? '');

  const back = (error: string) =>
    c.redirect(
      `/reset-password?email=${encodeURIComponent(email)}&error=${error}`,
      303,
    );

  if (!email || !code || !newPassword) {
    return back('missing');
  }

  if (newPassword.length < 8) {
    return back('short');
  }

  if (newPassword !== confirmNewPassword) {
    return back('mismatch');
  }

  const [user] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (!user || !(await verifyCode(user.id, 'password_reset', code))) {
    return back('not_found');
  }

  await db
    .update(users)
    .set({
      passwordHash: await Bun.password.hash(newPassword),
    })
    .where(eq(users.id, user.id));

  await db.delete(sessions).where(eq(sessions.userId, user.id));

  return c.redirect('/login?success=password_reset', 303);
});

auth.post('/logout', async (c) => {
  await endSession(c);
  return c.redirect('/', 303);
});

export default auth;
