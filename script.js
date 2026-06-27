// ================= MENU MOBILE =================

const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", function () {
    menu.classList.toggle("ativo");
});


// ================= TEMA CLARO / ESCURO =================

const btnTema = document.getElementById("btnTema");

btnTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-claro");

    if (document.body.classList.contains("tema-claro")) {
        btnTema.textContent = "🌙";
    } else {
        btnTema.textContent = "☀️";
    }
});


// ================= BOTÃO VOLTAR AO TOPO =================

const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        btnTopo.style.display = "block";
    } else {
        btnTopo.style.display = "none";
    }
});

btnTopo.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ================= VALIDAÇÃO DO FORMULÁRIO =================

const formContato = document.getElementById("formContato");
const mensagemForm = document.getElementById("mensagemForm");

formContato.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        mensagemForm.style.color = "#ef4444";
        mensagemForm.textContent = "Preencha todos os campos antes de enviar.";
        return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {
        mensagemForm.style.color = "#ef4444";
        mensagemForm.textContent = "Digite um e-mail válido.";
        return;
    }

    mensagemForm.style.color = "#22c55e";
    mensagemForm.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato.";

    formContato.reset();
});


// ================= ANIMAÇÃO AO ROLAR A PÁGINA =================

const secoes = document.querySelectorAll(".secao");

const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
        }
    });
}, {
    threshold: 0.15
});

secoes.forEach(function (secao) {
    observador.observe(secao);
});