import type { FC } from "hono/jsx";
import { Layout } from "../../layout";

const input =
    "px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export const ForgotPassword: FC<{ error?: string }> = ({ error }) => (
    <Layout title="Forgot password" bodyClass="min-h-screen flex items-center justify-center p-4">
        <main class="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <h1 class="text-2xl font-bold mb-1">Forgot password</h1>
            <p class="text-sm text-slate-500 mb-6">
                Enter your email and we'll send you a 6-digit code.
            </p>

            <form action="/auth/forgot-password" method="post" class="flex flex-col gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="email" class="text-sm font-medium">Email address</label>
                    <input type="email" id="email" name="email" placeholder="you@example.com" required class={input} />
                </div>

                <button type="submit" class="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer hover:bg-blue-700">
                    Send code
                </button>

                {error && (
                    <div class="error-message px-3.5 py-2.5 rounded-lg bg-red-50 text-red-600 text-sm overflow-hidden animate-fade-out">
                        {error}
                    </div>
                )}
            </form>

            <p class="mt-6 text-center text-sm text-slate-500">
                Remembered it? <a href="/login" class="text-blue-600 hover:underline">Back to login</a>
            </p>
        </main>
    </Layout>
);