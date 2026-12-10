import type { FC } from 'hono/jsx';

type LoginProps = {
  error?: string;
  success?: string;
};

const input =
  'px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

export const Login: FC<LoginProps> = ({ error, success }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Sign in</title>
      <link rel="stylesheet" href="/public/css/output.css" />
    </head>
    <body class="flex min-h-screen items-center justify-center p-4">
      <main class="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 class="mb-1 text-2xl font-bold">Welcome back</h1>
        <p class="mb-6 text-sm text-slate-500">Sign in to your account</p>

        <form
          action="/auth/login"
          method="post"
          class="flex flex-col gap-4"
        >
          <div class="flex flex-col gap-1.5">
            <label for="email" class="text-sm font-medium">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              class={input}
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="password" class="text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              class={input}
            />
          </div>

          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 text-slate-500">
              <input type="checkbox" name="remember" />
              Remember me
            </label>
            <a href="/forgot-password" class="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            class="w-full cursor-pointer rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Login
          </button>
          {success && (
            <div class="success-message animate-fade-out overflow-hidden rounded-lg bg-green-50 px-3.5 py-2.5 text-sm text-green-600">
              {success}
            </div>
          )}
          {error && (
            <div class="error-message animate-fade-out overflow-hidden rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
              {error}
            </div>
          )}
        </form>

        <p class="mt-6 text-center text-sm text-slate-500">
          Don't have an account? Don't have an account?{' '}
          <a href="/signup" class="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>
      </main>
    </body>
  </html>
);
