import type { FC } from "hono/jsx";

type SignupProps = {
  error?: string;
};

const input =
  "px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export const Signup: FC<SignupProps> = ({ error }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Sign up</title>
      <link rel="stylesheet" href="/public/css/output.css" />
      <script src="/public/js/signup.js" defer></script>
    </head>
    <body class="min-h-screen flex items-center justify-center p-4">
      <main class="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
        <h1 class="text-2xl font-bold mb-1">Create an account</h1>
        <p class="text-sm text-slate-500 mb-6">Sign up to get started</p>

        <form id="signup-form" action="/api/auth/signup" method="post" class="flex flex-col gap-4">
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
            class="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer hover:bg-blue-700"
          >
            Sign Up
          </button>

          {error && (
            <div class="error-message px-3.5 py-2.5 rounded-lg bg-red-50 text-red-600 text-sm overflow-hidden animate-fade-out">
              {error}
            </div>
          )}
        </form>

        <p class="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <a href="/login" class="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </main>
    </body>
  </html>
);
