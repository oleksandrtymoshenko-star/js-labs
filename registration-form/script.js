let form = document.getElementById("form");
let nameInput = document.getElementById("name");
let email = document.getElementById("email");
let password = document.getElementById("password");
let password2 = document.getElementById("password2");
let agree = document.getElementById("agree");
let showPass = document.getElementById("showPass");
let clearBtn = document.getElementById("clearBtn");
let success = document.getElementById("success");

// показати помилку або успіх
function setError(input, errorId, text) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    document.getElementById(errorId).textContent = text;
}

function setOk(input, errorId) {
    input.classList.add("valid");
    input.classList.remove("invalid");
    document.getElementById(errorId).textContent = "";
}

// перевірки полів
function checkName() {
    if (nameInput.value.trim().length < 2) {
        setError(nameInput, "nameError", "Ім'я повинно містити мінімум 2 символи");
        return false;
    }
    setOk(nameInput, "nameError");
    return true;
}

function checkEmail() {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(email.value.trim())) {
        setError(email, "emailError", "Введіть коректний email");
        return false;
    }
    setOk(email, "emailError");
    return true;
}

function checkPassword() {
    if (password.value.length < 6) {
        setError(password, "passwordError", "Пароль повинен містити мінімум 6 символів");
        return false;
    }
    setOk(password, "passwordError");
    return true;
}

function checkPassword2() {
    if (password2.value == "" || password2.value != password.value) {
        setError(password2, "password2Error", "Паролі не збігаються");
        return false;
    }
    setOk(password2, "password2Error");
    return true;
}

function checkAgree() {
    if (!agree.checked) {
        document.getElementById("agreeError").textContent = "Потрібно погодитись з умовами";
        return false;
    }
    document.getElementById("agreeError").textContent = "";
    return true;
}

// подія input - перевірка під час введення
nameInput.addEventListener("input", checkName);
email.addEventListener("input", checkEmail);
password.addEventListener("input", function() {
    checkPassword();
    if (password2.value != "") {
        checkPassword2();
    }
});
password2.addEventListener("input", checkPassword2);
agree.addEventListener("change", checkAgree);

// подія blur - перевірка після втрати фокуса
nameInput.addEventListener("blur", checkName);
email.addEventListener("blur", checkEmail);
password.addEventListener("blur", checkPassword);
password2.addEventListener("blur", checkPassword2);

// подія click - показати пароль
showPass.addEventListener("click", function() {
    if (password.type == "password") {
        password.type = "text";
        showPass.textContent = "Сховати пароль";
    } else {
        password.type = "password";
        showPass.textContent = "Показати пароль";
    }
});

// подія click - очистити форму
clearBtn.addEventListener("click", function() {
    form.reset();
    let inputs = document.querySelectorAll("input");
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove("valid");
        inputs[i].classList.remove("invalid");
    }
    let errors = document.querySelectorAll(".error");
    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }
    success.textContent = "";
    password.type = "password";
    showPass.textContent = "Показати пароль";
});

// подія submit - перевірка всіх полів
form.addEventListener("submit", function(event) {
    let ok1 = checkName();
    let ok2 = checkEmail();
    let ok3 = checkPassword();
    let ok4 = checkPassword2();
    let ok5 = checkAgree();

    event.preventDefault();

    if (ok1 && ok2 && ok3 && ok4 && ok5) {
        success.textContent = "Форму успішно заповнено!";
    } else {
        success.textContent = "";
    }
});