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
export {
  showError
};
