import {showError} from "./showError";

type AuthResponse = {
    token?: string;
    error?: string;
};

const form = document.querySelector<HTMLFormElement>("#signup-form")!;

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const response = await fetch("/api/auth/signup", {
        method: "POST",
        body: new FormData(form),
    });
    const data: AuthResponse = await response.json();
    
    if (!response.ok || !data.token) {
        showError(form, data.error ?? "An unknown error occurred");
        return;
    }
    localStorage.setItem("token", data.token);
    window.location.href = "/dashboard";
});