import type { FC } from "hono/jsx";
import { Layout } from "../../layout";
import { Alert } from "../../components/alert";
import { CodeInput } from "../../components/code-input";

const input =
    "px-3.5 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

type ResetPasswordProps = {
    email: string;
    error?: string;
    notice?: string;
};

export const ResetPassword: FC<ResetPasswordProps> = ({ email, error, notice }) => (
    <Layout
        title="Reset password"
        bodyClass="min-h-screen flex items-center justify-center p-4"
        scripts={["/public/js/code-input.js"]}
    >
        <main class="w-full max-w-sm bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <div class="mb-6 text-center">
                <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-xl">
                    ✉️
                </div>
                <h1 class="text-2xl font-bold mb-1">Check your email</h1>
                <p class="text-sm text-slate-500">
                    If an account exists for <strong class="text-slate-800">{email}</strong>, we've sent a
                    6-digit code. It expires in 10 minutes.
                </p>
            </div>

            <div class="mb-4 flex flex-col gap-3">
                <Alert type="info" message={notice} />
            </div>

            <form action="/auth/reset-password" method="post" class="flex flex-col gap-4">
                <input type="hidden" name="email" value={email} />

                <div class="flex flex-col gap-1.5">
                    <span class="text-sm font-medium">Verification code</span>
                    <CodeInput />
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="password" class="text-sm font-medium">New password</label>
                    <input type="password" id="password" name="password" placeholder="At least 8 characters" required class={input} />
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="confirm_password" class="text-sm font-medium">Confirm new password</label>
                    <input type="password" id="confirm_password" name="confirm_password" placeholder="••••••••" required class={input} />
                </div>

                <button type="submit" class="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer hover:bg-blue-700">
                    Update password
                </button>

                <Alert message={error} />
            </form>

            <form action="/auth/forgot-password" method="post" class="mt-6 text-center text-sm text-slate-500">
                <input type="hidden" name="email" value={email} />
                <input type="hidden" name="resend" value="1" />
                Didn't get it?{" "}
                <button
                    type="submit"
                    data-countdown="60"
                    class="text-blue-600 hover:underline cursor-pointer disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
                >
                    Resend code
                </button>
            </form>
        </main>
    </Layout>
);