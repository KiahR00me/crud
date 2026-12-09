import type { FC } from "hono/jsx";

type LoginProps = {
  error?: string;
};

const input =
  "px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export const Login: FC<LoginProps> = ({ error }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Sign in</title>
      <link rel="stylesheet" href="/public/css/output.css" />
      <script src="/public/js/login.js" defer></script>
    </head>
    <body class="min-h-screen flex items-center justify-center p-4">
      <main class="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
        <h1 class="text-2xl font-bold mb-1">Welcome back</h1>
        <p class="text-sm text-slate-500 mb-6">Sign in to your account</p>

        <form id="login-form" action="/api/auth/login" method="post" class="flex flex-col gap-4">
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
            <a href="#" class="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            class="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer hover:bg-blue-700"
          >
            Login
          </button>

          {error && (
            <div class="error-message px-3.5 py-2.5 rounded-lg bg-red-50 text-red-600 text-sm overflow-hidden animate-fade-out">
              {error}
            </div>
          )}
        </form>

        <p class="mt-6 text-center text-sm text-slate-500">
          Don't have an account? Don't have an account?{" "}
          <a href="/signup" class="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>
      </main>
    </body>
  </html>
);
