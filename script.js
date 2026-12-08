
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const themeBtn = document.getElementById("themeBtn");

// Открытие и закрытие меню
burger.addEventListener("click", function() {
    burger.classList.toggle("active");
    nav.classList.toggle("show");
});

// Закрываем меню после нажатия на ссылку
const links = nav.querySelectorAll("a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("show");
        burger.classList.remove("active");
    });
});

// Переключение светлой и темной темы
themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "☀";
    } else {
        themeBtn.textContent = "☾";
    }
});
