const form = document.querySelector("#registration");
const controls = document.querySelector("#controls");
const birthYear = document.querySelector("#birth-year");
const password = document.querySelector("#password1");
const confirmation = document.querySelector("#password2");

for (let year = new Date().getFullYear(); year >= 1900; year -= 1) {
  const label = String(year);
  birthYear.add(new Option(label, label));
}

function validatePasswords() {
  const mismatch = confirmation.value !== "" && password.value !== confirmation.value;
  confirmation.setCustomValidity(mismatch ? "The passwords must match." : "");
}

password.addEventListener("input", validatePasswords);
confirmation.addEventListener("input", validatePasswords);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  validatePasswords();

  if (form.reportValidity()) {
    form.reset();
    window.location.assign(form.action);
  }
});

controls.disabled = false;