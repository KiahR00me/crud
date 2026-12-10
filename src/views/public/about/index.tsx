import type { FC } from "hono/jsx";
import { Layout } from "../../layout";

export const About: FC = () => (
    <Layout title="About" bodyClass="min-h-screen flex items-center justify-center p-4">
        <main class="max-w-xl bg-white border border-slate-200 rounded-xl p-8">
            <h1 class="text-2xl font-bold mb-3">About Overview</h1>
            <p class="text-slate-500 mb-4">
                Overview is an equipment rental system. Browse available items, book them for the dates
                you need, and track every booking from one dashboard.
            </p>
            <a href="/" class="text-sm text-blue-600 hover:underline">
                ← Back to home
            </a>
        </main>
    </Layout>
);