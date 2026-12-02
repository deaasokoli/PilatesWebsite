function fshehPasswordin(fieldId, button) {
    const passwordInput = document.getElementById(fieldId);
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "Fsheh";
    } else {
        passwordInput.type = "password";
        button.textContent = "Shfaq";
    }
}
