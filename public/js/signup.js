// src/client/showError.ts
function showError(form, message) {
  form.querySelector(".error-message")?.remove();
  const box = document.createElement("div");
  box.className = "error-message px-3.5 py-2.5 rounded-lg bg-red-50 text-red-600 text-sm overflow-hidden animate-fade-out";
  box.textContent = message;
  form.appendChild(box);
  setTimeout(() => {
    box.remove();
  }, 3000);
}

// src/client/signup.ts
var form = document.querySelector("#signup-form");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const response = await fetch("/api/auth/signup", {
    method: "POST",
    body: new FormData(form)
  });
  const data = await response.json();
  if (!response.ok || !data.token) {
    showError(form, data.error ?? "An unknown error occurred");
    return;
  }
  localStorage.setItem("token", data.token);
  window.location.href = "/dashboard";
});
