import type { FC } from "hono/jsx";

const card = "bg-white border border-slate-200 rounded-xl p-6";

export const Home: FC = () => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Overview</title>
      <link rel="stylesheet" href="/public/css/output.css" />
    </head>
    <body class="min-h-screen flex flex-col">
      <header class="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
        <a href="/" class="text-lg font-bold flex items-center gap-2.5">
          <span class="w-3 h-3 rounded-full bg-blue-600"></span>
          <span>Overview</span>
        </a>
        <nav class="flex items-center gap-3 text-sm font-medium">
          <a
            href="/login"
            class="px-3 py-2 rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-600"
          >
            Log in
          </a>
          <a
            href="/signup"
            class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Sign up
          </a>
        </nav>
      </header>

      <main class="flex-1">
        <section class="max-w-3xl mx-auto px-6 py-20 text-center">
          <h1 class="text-4xl font-bold mb-4">Your business, at a glance</h1>
          <p class="text-lg text-slate-500 mb-8">
            Track revenue, users and orders from one simple dashboard.
          </p>
          <div class="flex justify-center gap-3">
            <a
              href="/signup"
              class="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
            >
              Get started
            </a>
            <a
              href="/login"
              class="px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold hover:bg-blue-50 hover:text-blue-600"
            >
              I have an account
            </a>
          </div>
        </section>

        <section class="max-w-5xl mx-auto px-6 pb-20 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          <div class={card}>
            <h2 class="font-semibold mb-2">Key numbers</h2>
            <p class="text-sm text-slate-500">
              See revenue, active users and conversion rate the moment you log
              in.
            </p>
          </div>
          <div class={card}>
            <h2 class="font-semibold mb-2">Recent activity</h2>
            <p class="text-sm text-slate-500">
              Follow every order and its status in one table.
            </p>
          </div>
          <div class={card}>
            <h2 class="font-semibold mb-2">Private by default</h2>
            <p class="text-sm text-slate-500">
              Your dashboard is only visible after you sign in.
            </p>
          </div>
        </section>
      </main>

      <footer class="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        © 2026 Overview
      </footer>
    </body>
  </html>
);
