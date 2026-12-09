import type { FC } from "hono/jsx";

export const NotFound: FC = () => (
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Page not found</title>
            <link rel="stylesheet" href="/public/css/output.css" />
        </head>
        <body class="min-h-screen flex items-center justify-center p-4">
            <main class="text-center max-w-md">
                <p class="text-sm font-semibold text-blue-600 mb-2">404</p>
                <h1 class="text-3xl font-bold mb-3">Page not found</h1>
                <p class="text-slate-500 mb-8">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <div class="flex justify-center gap-3">
                    <a href="/" class="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700">
                        Go home
                    </a>
                    <a href="/login" class="px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold hover:bg-blue-50 hover:text-blue-600">
                        Log in
                    </a>
                </div>
            </main>
        </body>
    </html>
);