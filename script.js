const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const iconeMenu = botaoMenu?.querySelector("i");
const linksMenu = document.querySelectorAll(".menu a");

function abrirMenu() {
    menu.classList.add("ativo");

    iconeMenu.classList.remove("fa-bars");
    iconeMenu.classList.add("fa-xmark");

    botaoMenu.setAttribute("aria-expanded", "true");
    botaoMenu.setAttribute("aria-label", "Fechar menu");

    document.body.style.overflow = "hidden";
}

function fecharMenu() {
    menu.classList.remove("ativo");

    iconeMenu.classList.remove("fa-xmark");
    iconeMenu.classList.add("fa-bars");

    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");

    document.body.style.overflow = "";
}

function alternarMenu() {
    const menuEstaAberto = menu.classList.contains("ativo");

    if (menuEstaAberto) {
        fecharMenu();
    } else {
        abrirMenu();
    }
}

if (botaoMenu && menu && iconeMenu) {
    botaoMenu.setAttribute("aria-expanded", "false");

    botaoMenu.addEventListener("click", alternarMenu);

    linksMenu.forEach((link) => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", (evento) => {
        if (
            evento.key === "Escape" &&
            menu.classList.contains("ativo")
        ) {
            fecharMenu();
        }
    });

    document.addEventListener("click", (evento) => {
        const clicouNoMenu = menu.contains(evento.target);
        const clicouNoBotao = botaoMenu.contains(evento.target);

        if (
            menu.classList.contains("ativo") &&
            !clicouNoMenu &&
            !clicouNoBotao
        ) {
            fecharMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 800) {
            fecharMenu();
        }
    });
}


/* =========================
   EFEITO NO CABEÇALHO
========================= */

const cabecalho = document.querySelector(".cabecalho");

function atualizarCabecalho() {
    if (window.scrollY > 40) {
        cabecalho.classList.add("rolagem");
    } else {
        cabecalho.classList.remove("rolagem");
    }
}

if (cabecalho) {
    atualizarCabecalho();

    window.addEventListener("scroll", atualizarCabecalho);
}


/* =========================
   ANIMAÇÃO AO ROLAR A PÁGINA
========================= */

const elementosAnimados = document.querySelectorAll(
    ".sobre-conteudo, .sobre-imagem, .servico-card, .diferencial, .foto-placeholder, .contato-conteudo"
);

const observador = new IntersectionObserver(
    (entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("aparecer");
                observador.unobserve(entrada.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

elementosAnimados.forEach((elemento) => {
    elemento.classList.add("animar");
    observador.observe(elemento);
});