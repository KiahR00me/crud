import { Hono } from 'hono';
import { Home } from '../views/public/home';
import { Login } from '../views/public/login';
import { Signup } from '../views/public/signup';
import { About } from '../views/public/about';

const pages = new Hono();

pages.get('/', (c) => c.html("<!DOCTYPE html>" + <Home />));

pages.get('/login', (c) => {
  const code = c.req.query('error');
  const error =
    code === 'invalid'
      ? 'Invalid username or password'
      : code === 'unauthorized'
        ? 'You must be logged in to access this page'
        : undefined;
  return c.html("<!DOCTYPE html>" + <Login error={error} />);
});

pages.get('/signup', (c) => {
  const code = c.req.query('error');
  const error =
    code === 'missing'
      ? 'Please fill in all fields'
      : code === 'short'
        ? 'Password must be at least 8 characters long'
        : code === 'mismatch'
          ? 'Passwords do not match'
          : code === 'exists'
            ? 'An account with that email already exists'
            : undefined;
  return c.html("<!DOCTYPE html>" + <Signup error={error} />);
});

pages.get('/about', (c) => c.html("<!DOCTYPE html>" + <About />));

export default pages;