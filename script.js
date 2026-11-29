const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

/* ACESSIBILIDADE: FOCO DO TECLADO */

menuToggle.addEventListener("click", function() {

    menu.classList.toggle("active");

    const aberto = menu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", aberto);
    menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );

    menuToggle.textContent = aberto ? "✕" : "☰";

});

// Fecha o menu após clicar em um link

const links = menu.querySelectorAll("a");

links.forEach(function(link) {

    link.addEventListener("click", function() {
        menu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        menuToggle.textContent = "☰";
    });

});

document.getElementById("ano").textContent =
    new Date().getFullYear();