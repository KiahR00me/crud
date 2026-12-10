import type { FC } from "hono/jsx";

type CodeInputProps = {
    length?: number;
    autoSubmit?: boolean;
};

const box =
    "h-12 w-full rounded-lg border border-slate-200 text-center text-lg font-semibold focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none";

export const CodeInput: FC<CodeInputProps> = ({ length = 6, autoSubmit = false }) => (
    <div class="grid grid-cols-6 gap-2" data-code-input data-autosubmit={autoSubmit ? "true" : undefined}>
        {Array.from({ length }, (_, i) => (
            <input
                type="text"
                name="code"
                inputmode="numeric"
                autocomplete={i === 0 ? "one-time-code" : "off"}
                maxlength={i === 0 ? length : 1}
                required
                aria-label={`Digit ${i + 1}`}
                class={box}
            />
        ))}
    </div>
);