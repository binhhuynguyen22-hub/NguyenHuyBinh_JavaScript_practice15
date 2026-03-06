const form = document.getElementById("form");

const handleRegister = (event) => {

    event.preventDefault();

    let emailInput = document.getElementById("email");
    let passwordInput = document.getElementById("password");
    let rePasswordInput = document.getElementById("rePassword");

    let user = {
        email: emailInput.value,
        password: passwordInput.value,
        rePassword: rePasswordInput.value
    };

    console.log(user);

    emailInput.value = "";
    passwordInput.value = "";
    rePasswordInput.value = "";

    emailInput.focus();

};

form.addEventListener("submit", handleRegister);