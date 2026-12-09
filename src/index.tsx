import { Hono } from 'hono';
import { serveStatic } from '@hono/bun';
import { inspectRoutes } from 'hono/dev';
import { NotFound } from './views/public/notfound';
import pages from './routes/pages';
import auth from './routes/auth';
import dashboard from './routes/dashboard';
import api from './routes/api';

const app = new Hono();

app.use('/public/*', serveStatic({ root: './' }));

app.route('/', pages);
app.route('/api/auth', auth);
app.route('/dashboard', dashboard);
app.route('/api', api);

app.get('/api/routes', (c) => {
  const routes = inspectRoutes(app)
    .filter((route) => !route.isMiddleware)
    .map((route) => ({
      method: route.method,
      path: route.path,
    }));
  return c.json({ routes });
});

app.notFound((c) => {
  if (c.req.path.startsWith('/api')) {
    return c.json({ error: 'API endpoint not found' }, 404);
  }
  return c.html('<!DOCTYPE html>' + <NotFound />, 404);
});

export default {
  port: 3000,
  fetch: app.fetch,
};
