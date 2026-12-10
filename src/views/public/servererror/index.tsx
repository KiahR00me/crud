import type { FC } from "hono/jsx";
import { Layout } from "../../layout";

type ServerErrorProps = {
    detail?: string;
};

export const ServerError: FC<ServerErrorProps> = ({ detail }) => (
    <Layout title="Something went wrong" bodyClass="min-h-screen flex items-center justify-center p-4">
        <main class="text-center max-w-md">
            <p class="text-sm font-semibold text-red-600 mb-2">500</p>
            <h1 class="text-3xl font-bold mb-3">Something went wrong</h1>
            <p class="text-slate-500 mb-8">
                An unexpected error happened on our side. Please try again in a moment.
            </p>

            {detail && (
                <pre class="mb-8 p-4 rounded-lg bg-slate-900 text-left text-xs text-red-300 whitespace-pre-wrap">
                    {detail}
                </pre>
            )}

            <div class="flex justify-center gap-3">
                <a href="/" class="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700">
                    Go home
                </a>
                <a href="javascript:history.back()" class="px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold hover:bg-blue-50 hover:text-blue-600">
                    Go back
                </a>
            </div>
        </main>
    </Layout>
);