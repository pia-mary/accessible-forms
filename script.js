const form = document.getElementById("contact-form");
const errorSummary = document.getElementById("error-summary");
const successMessage = document.getElementById("success-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let hasError = false;
  errorSummary.hidden = true;
  successMessage.hidden = true;

  const fields = ["name", "email", "message"];

  fields.forEach((field) => {
    const input = document.getElementById(field);
    const error = document.getElementById(`${field}-error`);

    input.setAttribute("aria-invalid", "false");
    error.textContent = "";

    if (!input.value.trim()) {
      input.setAttribute("aria-invalid", "true");
      error.textContent = "This field is required.";
      hasError = true;
    }
  });

  if (hasError) {
    errorSummary.hidden = false;
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  successMessage.hidden = false;
  form.reset();
});
