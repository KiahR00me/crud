import type { FC } from "hono/jsx";
import { Layout } from "../../layout";

const input =
    "px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

type ResetPasswordProps = { email: string; error?: string };

export const ResetPassword: FC<ResetPasswordProps> = ({ email, error }) => (
    <Layout title="Reset password" bodyClass="min-h-screen flex items-center justify-center p-4">
        <main class="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <h1 class="text-2xl font-bold mb-1">Reset password</h1>
            <p class="text-sm text-slate-500 mb-6">
                If an account exists for <strong>{email}</strong>, we've sent a 6-digit code to it.
            </p>

            <form action="/auth/reset-password" method="post" class="flex flex-col gap-4">
                <input type="hidden" name="email" value={email} />

                <div class="flex flex-col gap-1.5">
                    <label for="code" class="text-sm font-medium">Code</label>
                    <input
                        type="text"
                        id="code"
                        name="code"
                        inputmode="numeric"
                        autocomplete="one-time-code"
                        maxlength={6}
                        placeholder="123456"
                        required
                        class={`${input} tracking-[0.3em]`}
                    />
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="password" class="text-sm font-medium">New password</label>
                    <input type="password" id="password" name="password" placeholder="••••••••" required class={input} />
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="confirm_password" class="text-sm font-medium">Confirm new password</label>
                    <input type="password" id="confirm_password" name="confirm_password" placeholder="••••••••" required class={input} />
                </div>

                <button type="submit" class="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer hover:bg-blue-700">
                    Update password
                </button>

                {error && (
                    <div class="error-message px-3.5 py-2.5 rounded-lg bg-red-50 text-red-600 text-sm overflow-hidden animate-fade-out">
                        {error}
                    </div>
                )}
            </form>

            <p class="mt-6 text-center text-sm text-slate-500">
                Didn't get it? <a href="/forgot-password" class="text-blue-600 hover:underline">Send a new code</a>
            </p>
        </main>
    </Layout>
);