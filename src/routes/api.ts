import { Hono } from 'hono';
import { requireAuth } from '../middleware/auth';
import type { AppEnv } from '../lib/auth';

const api = new Hono<AppEnv>();

api.use('*', requireAuth);

api.get('/user', (c) => {
  return c.json(c.get('user'));
});

export default api;
