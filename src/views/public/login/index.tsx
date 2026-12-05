import type { FC } from "hono/jsx";

type LoginProps = {
  error?: string;
};

export const Login: FC<LoginProps> = ({ error }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Sign in</title>
      <link rel="stylesheet" href="/public/css/output.css" />
    </head>
    <body>
      <main class="login-card">
        <h1>Welcome back</h1>
        <p class="subtitle">Sign in to your account</p>

        <form action="/auth/login" method="post">
          <div class="form-group">
            <label for="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
            />
          </div>

          <div class="form-options">
            <label>
              <input type="checkbox" name="remember" />
              Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit" class="btn-submit">
            Sign In
          </button>

          {error && <div class="error-message">{error}</div>}
        </form>

        <p class="signup-link">
          Don't have an account? <a href="#">Sign up</a>
        </p>
      </main>
    </body>
  </html>
);
