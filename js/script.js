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

function bejEnroll(button) {
    if (button.textContent === "Enroll") {
        button.textContent = "Unenroll";
        button.classList.add("enrolled");
    } else {
        button.textContent = "Enroll";
        button.classList.remove("enrolled");
    }
}
