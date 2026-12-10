import { Hono } from 'hono';
import { Home } from '../views/public/home';
import { Login } from '../views/public/login';
import { Signup } from '../views/public/signup';
import { ForgotPassword } from '../views/public/forgot-password';
import { ResetPassword } from '../views/public/reset-password';
import { About } from '../views/public/about';

const pages = new Hono();

pages.get('/', (c) => c.html("<!DOCTYPE html>" + <Home />));

pages.get('/login', (c) => {
  const code = c.req.query('error');
  const success = c.req.query('success') === 'password-reset' ? 'Your password has been reset successfully' : undefined;
  const error =
    code === 'invalid'
      ? 'Invalid username or password'
      : code === 'unauthorized'
        ? 'You must be logged in to access this page'
        : undefined;
  return c.html("<!DOCTYPE html>" + <Login error={error} success={success} />);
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

pages.get('/forgot-password', (c) => {
  const error = c.req.query('error') === 'missing' ? 'Please enter your email' : undefined;
  return c.html("<!DOCTYPE html>" + <ForgotPassword error={error} />);
});

pages.get('/reset-password', (c) => {
  const email = c.req.query('email') ?? '';
  const code = c.req.query('error');
  const error =
    code === 'missing'
      ? 'Please fill in all fields'
      : code === 'short'
        ? 'Password must be at least 8 characters long'
        : code === 'mismatch'
          ? 'Passwords do not match'
          : code === 'invalid'
            ? 'Invalid or expired reset link'
            : undefined;
  return c.html("<!DOCTYPE html>" + <ResetPassword email={email} error={error} />);
});

pages.get('/about', (c) => c.html("<!DOCTYPE html>" + <About />));

export default pages;