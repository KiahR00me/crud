import type { FC } from 'hono/jsx';

type SignupProps = {
  error?: string;
};

const input =
  'px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

export const Signup: FC<SignupProps> = ({ error }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Sign up</title>
      <link rel="stylesheet" href="/public/css/output.css" />
    </head>
    <body class="flex min-h-screen items-center justify-center p-4">
      <main class="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 class="mb-1 text-2xl font-bold">Create an account</h1>
        <p class="mb-6 text-sm text-slate-500">Sign up to get started</p>

        <form
          action="/auth/signup"
          method="post"
          class="flex flex-col gap-4"
        >
          <div class="flex flex-col gap-1.5">
            <label for="name" class="text-sm font-medium">
              Full name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              required
              class={input}
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="email" class="text-sm font-medium">
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              required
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
              required
              class={input}
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label for="confirm_password" class="text-sm font-medium">
              Confirm password
            </label>
            <input
              type="password"
              id="confirm_password"
              name="confirm_password"
              placeholder="••••••••"
              required
              class={input}
            />
          </div>

          <button
            type="submit"
            class="w-full cursor-pointer rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Sign Up
          </button>

          {error && (
            <div class="error-message animate-fade-out overflow-hidden rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
              {error}
            </div>
          )}
        </form>

        <p class="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <a href="/login" class="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </main>
    </body>
  </html>
);
