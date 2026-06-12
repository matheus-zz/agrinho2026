// ================================
// BOTÃO VOLTAR AO TOPO
// ================================

const botaoTopo = document.getElementById("topo");

window.addEventListener("scroll", () => {

if (window.scrollY > 300) {
    botaoTopo.style.display = "flex";
} else {
    botaoTopo.style.display = "none";
}

});

botaoTopo.addEventListener("click", () => {

window.scrollTo({
    top: 0,
    behavior: "smooth"
});

});

// ================================
// BALÕES INTERATIVOS
// ================================

const botoes = document.querySelectorAll(".toggle");

botoes.forEach(botao => {

botao.addEventListener("click", () => {

    const conteudoAtual = botao.nextElementSibling;

    document.querySelectorAll(".conteudo").forEach(conteudo => {

        if (conteudo !== conteudoAtual) {
            conteudo.style.display = "none";
        }

    });

    if (conteudoAtual.style.display === "block") {

        conteudoAtual.style.display = "none";

    } else {

        conteudoAtual.style.display = "block";

    }

});

});

// ================================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ================================

const secoes = document.querySelectorAll("section");

const aparecerNaTela = () => {

secoes.forEach(secao => {

    const topoSecao = secao.getBoundingClientRect().top;

    if (topoSecao < window.innerHeight - 100) {

        secao.style.opacity = "1";
        secao.style.transform = "translateY(0px)";

    }

});

};

secoes.forEach(secao => {

secao.style.opacity = "0";
secao.style.transform = "translateY(40px)";
secao.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", aparecerNaTela);

aparecerNaTela();

// ================================
// EFEITO NOS LINKS DO MENU
// ================================

const linksMenu = document.querySelectorAll("nav a");

linksMenu.forEach(link => {

link.addEventListener("click", () => {

    linksMenu.forEach(item => {
        item.classList.remove("ativo");
    });

    link.classList.add("ativo");

});

});