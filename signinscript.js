/* ATHENA sign in page (uses auth.js) */

// already signed in -> go straight to the main page
if (window.AthenaAuth && AthenaAuth.user()) {
    window.location.replace("index.html");
}

const signinForm = document.getElementById("signinForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const signinButton = document.getElementById("signinButton");
const signinMessage = document.getElementById("signinMessage");

const togglePassword = document.getElementById("togglePassword");
const remember = document.getElementById("remember");

const forgotPassword = document.getElementById("forgotPassword");
const signinCard = document.querySelector(".signin-card");

// reset password panel
const resetForm = document.getElementById("resetForm");
const resetNote = document.getElementById("resetNote");
const resetEmail = document.getElementById("resetEmail");
const resetEmailError = document.getElementById("resetEmailError");
const resetStep2 = document.getElementById("resetStep2");
const resetCode = document.getElementById("resetCode");
const resetCodeError = document.getElementById("resetCodeError");
const resetPassword = document.getElementById("resetPassword");
const resetPasswordError = document.getElementById("resetPasswordError");
const resetButton = document.getElementById("resetButton");
const resetButtonText = resetButton.querySelector(".button-text");
const resetMessage = document.getElementById("resetMessage");
const backToSignin = document.getElementById("backToSignin");
const signinOnlyParts = document.querySelectorAll("[data-signin-only]");

let resetStep = 1;

// page heading (swapped while the reset panel is open)
const headerTag = document.querySelector(".signin-header .section-tag");
const headerTitle = document.querySelector(".signin-header h1");
const headerText = document.querySelector(".signin-header p");
const original = {
    tag: headerTag.textContent,
    title: headerTitle.innerHTML,
    text: headerText.textContent.trim()
};


function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shake() {
    signinCard.classList.remove("shake");
    void signinCard.offsetWidth;
    signinCard.classList.add("shake");
}

function setMessage(element, text, type) {
    element.textContent = text;
    element.className = "signin-message" + (type ? " " + type : "");
}

function clearErrors() {
    emailError.textContent = "";
    passwordError.textContent = "";
    emailInput.classList.remove("input-invalid");
    passwordInput.classList.remove("input-invalid");
    setMessage(signinMessage, "", "");
}


/* ==================== SHOW / HIDE PASSWORD ==================== */

togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "HIDE";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "SHOW";
    }
});

emailInput.addEventListener("input", function () {
    if (emailInput.value.trim() !== "") emailError.textContent = "";
});

passwordInput.addEventListener("input", function () {
    if (passwordInput.value.trim() !== "") passwordError.textContent = "";
});


/* ==================== SIGN IN ==================== */

signinForm.addEventListener("submit", async function (event) {

    event.preventDefault();
    clearErrors();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let valid = true;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        valid = false;
    } else if (!validEmail(email)) {
        emailError.textContent = "Please enter a valid email.";
        valid = false;
    }

    if (password === "") {
        passwordError.textContent = "Please enter your password.";
        valid = false;
    } else if (password.length < 6) {
        passwordError.textContent = "Password must contain at least 6 characters.";
        valid = false;
    }

    if (!valid) {
        shake();
        return;
    }

    signinButton.classList.add("loading");
    signinButton.disabled = true;

    try {
        const user = await AthenaAuth.login({
            email: email,
            password: password,
            remember: remember.checked
        });

        if (remember.checked) {
            localStorage.setItem("athenaRememberedEmail", email);
        } else {
            localStorage.removeItem("athenaRememberedEmail");
        }

        setMessage(signinMessage, "Welcome back, " + user.name.split(" ")[0] + "!", "success");

        setTimeout(function () {
            window.location.href = "index.html?signedin=true";
        }, 700);

    } catch (error) {
        signinButton.classList.remove("loading");
        signinButton.disabled = false;
        setMessage(signinMessage, error.message, "error");
        shake();
    }
});


window.addEventListener("DOMContentLoaded", function () {
    let savedEmail = null;
    try {
        savedEmail = localStorage.getItem("athenaRememberedEmail");
    } catch (e) { /* storage blocked */ }

    if (savedEmail) {
        emailInput.value = savedEmail;
        remember.checked = true;
    }
});


/* ==================== FORGOT PASSWORD ==================== */

function showReset(show) {
    resetForm.hidden = !show;
    signinForm.hidden = show;
    signinOnlyParts.forEach(function (el) { el.hidden = show; });

    if (show) {
        headerTag.textContent = "ACCOUNT RECOVERY";
        headerTitle.innerHTML = "Reset <span>Password</span>";
        headerText.textContent = "Get back into your account.";
        resetStep = 1;
        resetStep2.hidden = true;
        resetEmail.readOnly = false;
        resetEmail.value = emailInput.value.trim();
        resetNote.textContent = "Enter your email and we'll send you a reset code.";
        resetButtonText.textContent = "SEND CODE";
        resetCode.value = "";
        resetPassword.value = "";
        resetEmailError.textContent = "";
        resetCodeError.textContent = "";
        resetPasswordError.textContent = "";
        setMessage(resetMessage, "", "");
        resetEmail.focus();
    } else {
        headerTag.textContent = original.tag;
        headerTitle.innerHTML = original.title;
        headerText.textContent = original.text;
        // the sign-in form is shown again: skip its slow entrance animation
        signinForm.classList.add("no-intro");
        signinOnlyParts.forEach(function (el) { el.classList.add("no-intro"); });
        passwordInput.value = "";
        emailInput.focus();
    }
}

forgotPassword.addEventListener("click", function (event) {
    event.preventDefault();
    showReset(true);
});

backToSignin.addEventListener("click", function (event) {
    event.preventDefault();
    showReset(false);
});

resetForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    resetEmailError.textContent = "";
    resetCodeError.textContent = "";
    resetPasswordError.textContent = "";
    setMessage(resetMessage, "", "");

    const email = resetEmail.value.trim();

    /* step 1: ask for a code */
    if (resetStep === 1) {

        if (!validEmail(email)) {
            resetEmailError.textContent = "Please enter a valid email.";
            shake();
            return;
        }

        resetButton.classList.add("loading");
        resetButton.disabled = true;

        try {
            const result = await AthenaAuth.forgot(email);

            resetStep = 2;
            resetEmail.readOnly = true;
            resetStep2.hidden = false;
            resetButtonText.textContent = "RESET PASSWORD";
            resetNote.textContent = result.demoCode
                ? "Your reset code is " + result.demoCode + " (demo: no email is sent). Enter it below with a new password."
                : (result.message || "If an account exists for that email, a reset code has been sent.") + " Enter it below with a new password.";
            resetCode.focus();

        } catch (error) {
            if (error.field === "email") {
                resetEmailError.textContent = error.message;
            } else {
                setMessage(resetMessage, error.message, "error");
            }
            shake();
        }

        resetButton.classList.remove("loading");
        resetButton.disabled = false;
        return;
    }

    /* step 2: set the new password */
    const code = resetCode.value.trim();
    const newPassword = resetPassword.value;
    let valid = true;

    if (!/^\d{6}$/.test(code)) {
        resetCodeError.textContent = "Enter the 6-digit code.";
        valid = false;
    }
    if (newPassword.length < 6) {
        resetPasswordError.textContent = "Password must contain at least 6 characters.";
        valid = false;
    }
    if (!valid) {
        shake();
        return;
    }

    resetButton.classList.add("loading");
    resetButton.disabled = true;

    try {
        await AthenaAuth.reset({ email: email, code: code, password: newPassword });

        showReset(false);
        emailInput.value = email;
        setMessage(signinMessage, "Password changed. You can sign in now.", "success");
        passwordInput.focus();

    } catch (error) {
        if (error.field === "code") {
            resetCodeError.textContent = error.message;
        } else if (error.field === "password") {
            resetPasswordError.textContent = error.message;
        } else {
            setMessage(resetMessage, error.message, "error");
        }
        shake();
    }

    resetButton.classList.remove("loading");
    resetButton.disabled = false;
});
