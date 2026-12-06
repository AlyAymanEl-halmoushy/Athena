/* ATHENA join (create account) page (uses auth.js) */

// already signed in -> go straight to the main page
if (window.AthenaAuth && AthenaAuth.user()) {
    window.location.replace("index.html");
}

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const joinForm = document.getElementById("joinForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const passwordToggle = document.getElementById("passwordToggle");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const terms = document.getElementById("terms");
const createButton = document.getElementById("createAccount");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const termsError = document.getElementById("termsError");


/* ==================== THEME ==================== */

let savedTheme = null;
try {
    savedTheme = localStorage.getItem("athenaTheme");
} catch (e) { /* storage blocked */ }

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeIcon.textContent = "☾";
} else {
    themeIcon.textContent = "☀";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeIcon.textContent = isLight ? "☾" : "☀";

    try {
        localStorage.setItem("athenaTheme", isLight ? "light" : "dark");
    } catch (e) { /* storage blocked */ }
});


/* ==================== PASSWORD SHOW / HIDE ==================== */

passwordToggle.addEventListener("click", () => {

    const isPassword = password.type === "password";

    password.type = isPassword ? "text" : "password";
    confirmPassword.type = isPassword ? "text" : "password";

    passwordToggle.textContent = isPassword ? "HIDE" : "SHOW";
});


/* ==================== PASSWORD STRENGTH ==================== */

password.addEventListener("input", () => {

    const value = password.value;

    let strength = 0;

    if (value.length >= 6) strength++;
    if (value.length >= 10) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    strengthBar.style.width = `${Math.min(strength * 20, 100)}%`;

    if (value.length === 0) {
        strengthText.textContent = "PASSWORD STRENGTH";
    } else if (strength <= 2) {
        strengthText.textContent = "WEAK";
    } else if (strength <= 4) {
        strengthText.textContent = "GOOD";
    } else {
        strengthText.textContent = "STRONG";
    }
});


/* ==================== VALIDATION HELPERS ==================== */

function setError(input, errorElement, message) {
    input.classList.add("invalid");
    errorElement.textContent = message;
}

function clearError(input, errorElement) {
    input.classList.remove("invalid");
    errorElement.textContent = "";
}

// clear a field's error as soon as the person edits it
[
    [fullName, nameError],
    [email, emailError],
    [password, passwordError],
    [confirmPassword, confirmError]
].forEach(([input, errorElement]) => {
    input.addEventListener("input", () => clearError(input, errorElement));
});

terms.addEventListener("change", () => {
    if (terms.checked) termsError.textContent = "";
});


/* ==================== FORM ==================== */

joinForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    let valid = true;

    /* NAME */

    if (fullName.value.trim().length < 2) {
        setError(fullName, nameError, "Please enter your full name.");
        valid = false;
    } else {
        clearError(fullName, nameError);
    }

    /* EMAIL */

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        setError(email, emailError, "Please enter a valid email address.");
        valid = false;
    } else {
        clearError(email, emailError);
    }

    /* PASSWORD */

    if (password.value.length < 6) {
        setError(password, passwordError, "Password must contain at least 6 characters.");
        valid = false;
    } else {
        clearError(password, passwordError);
    }

    /* CONFIRM PASSWORD */

    if (confirmPassword.value !== password.value) {
        setError(confirmPassword, confirmError, "Passwords do not match.");
        valid = false;
    } else {
        clearError(confirmPassword, confirmError);
    }

    /* TERMS */

    if (!terms.checked) {
        termsError.textContent = "You must accept the Terms & Conditions.";
        valid = false;
    } else {
        termsError.textContent = "";
    }

    if (!valid) {
        return;
    }

    /* ==================== CREATE THE ACCOUNT ==================== */

    createButton.disabled = true;
    createButton.textContent = "CREATING...";

    try {
        await AthenaAuth.register({
            name: fullName.value,
            email: email.value,
            password: password.value
        });

        createButton.textContent = "ACCOUNT CREATED ✓";

        setTimeout(() => {
            window.location.href = "index.html?joined=true";
        }, 800);

    } catch (error) {

        createButton.disabled = false;
        createButton.textContent = "CREATE ACCOUNT →";

        const fields = {
            name: [fullName, nameError],
            email: [email, emailError],
            password: [password, passwordError]
        };

        if (fields[error.field]) {
            setError(fields[error.field][0], fields[error.field][1], error.message);
        } else {
            termsError.textContent = error.message;
        }
    }
});
