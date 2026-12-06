// Завдання 2
let title = document.getElementById("title");
let btn1 = document.getElementById("btn1");

btn1.addEventListener("click", function() {
    title.textContent = "Текст змінено!";
    title.style.color = "blue";
    title.style.fontSize = "30px";
});

// Завдання 3
let nameInput = document.getElementById("name");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let message = document.getElementById("message");

btn2.addEventListener("click", function() {
    let name = nameInput.value.trim();

    if (name == "") {
        message.textContent = "Помилка! Введіть ім'я";
        message.style.color = "red";
    } else {
        message.textContent = "Привіт, " + name + "!";
        message.style.color = "green";
    }
});

// кнопка очистити
btn3.addEventListener("click", function() {
    nameInput.value = "";
    message.textContent = "";
});