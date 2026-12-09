import { Hono } from 'hono';
import { requireAuth } from '../middleware/auth';
import { Dashboard } from '../views/private/dashboard';
import type { AppEnv } from '../lib/auth';

const dashboard = new Hono<AppEnv>();

dashboard.use('*', requireAuth);

dashboard.get('/', (c) => {
  return c.html('<!DOCTYPE html>' + <Dashboard user={c.get('user')} />);
});

export default dashboard;