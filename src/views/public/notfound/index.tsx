import type { FC } from 'hono/jsx';

export const NotFound: FC = () => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Page not found</title>
      <link rel="stylesheet" href="/public/css/output.css" />
    </head>
    <body class="flex min-h-screen items-center justify-center p-4">
      <main class="max-w-md text-center">
        <p class="mb-2 text-sm font-semibold text-blue-600">404</p>
        <h1 class="mb-3 text-3xl font-bold">Page not found</h1>
        <p class="mb-8 text-slate-500">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div class="flex justify-center gap-3">
          <a
            href="/"
            class="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Go home
          </a>
          <a
            href="/login"
            class="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-blue-50 hover:text-blue-600"
          >
            Log in
          </a>
        </div>
      </main>
    </body>
  </html>
);
