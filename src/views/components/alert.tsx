import type { FC } from "hono/jsx";

type AlertProps = {
    type?: "error" | "success" | "info";
    message?: string;
};

const styles = {
    error: "bg-red-50 text-red-600 overflow-hidden animate-fade-out",
    success: "bg-green-50 text-green-700",
    info: "bg-blue-50 text-blue-700",
};

export const Alert: FC<AlertProps> = ({ type = "error", message }) => {
    if (!message) return null;

    return (
        <div role={type === "error" ? "alert" : "status"} class={`rounded-lg px-3.5 py-2.5 text-sm ${styles[type]}`}>
            {message}
        </div>
    );
};