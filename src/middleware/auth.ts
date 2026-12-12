import { createMiddleware } from 'hono/factory';
import { getSessionUser } from '../lib/session';
import { HTTPException } from 'hono/http-exception';
import type { AppEnv, Role } from '../lib/auth';

export const requireAuth = createMiddleware<AppEnv>(async (c, next) => {
  const user = await getSessionUser(c);
  const err401 = new Response('Unauthorized', { status: 401 });
  if (!user) {
    if (c.req.path.startsWith('/api')) {
      throw new HTTPException(401, { res: err401 });
    }
    return c.redirect('/?error=unauthorized');
  }
  c.set('user', user);
  await next();
});

export const requireRole = (...roles: Role[]) =>
  createMiddleware<AppEnv>(async (c, next) => {
    const err403 = new Response('Forbidden', { status: 403 });
    if (!roles.includes(c.get('user').role)) {
      if (c.req.path.startsWith('/api')) {
        throw new HTTPException(403, { res: err403 });
      }
      return c.redirect('/?error=forbidden');
    }
    await next();
  });
