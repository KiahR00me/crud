import { createMiddleware } from 'hono/factory';
import { getSessionUser } from '../lib/session';
import type { AppEnv, Role } from '../lib/auth';

export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const user = await getSessionUser(c);
  if (!user) {
    if (c.req.path.startsWith('/api')) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    return c.redirect('/?error=unauthorized');
  }
  c.set('user', user);
  await next();
});

export const requireRole = (...roles: Role[]) =>
  createMiddleware<AppEnv>(async (c, next) => {
    if (!roles.includes(c.get('user').role)) {
      if (c.req.path.startsWith('/api')) {
        return c.json({ error: 'Forbidden' }, 403);
      }
      return c.redirect('/?error=forbidden');
    }
    await next();
  });
