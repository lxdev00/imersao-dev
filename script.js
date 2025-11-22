const cardContainer = document.querySelector(".card-container");
const inputBusca = document.querySelector("#input-busca");
let dados = [];

// Função para carregar os dados do JSON e renderizar os cards iniciais
async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    // renderizarCards(dados); // Removemos a renderização inicial
}

// Função para renderizar os cards na tela
function renderizarCards(dados) {
    // Limpa o container antes de adicionar novos cards
    cardContainer.innerHTML = "";

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.ano}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Função de busca chamada pelo botão
function iniciarBusca() {
    const termoBusca = inputBusca.value.toLowerCase();

    // Se a busca for vazia, limpa a tela e não faz mais nada.
    if (termoBusca.trim() === "") {
        renderizarCards([]); // Passa um array vazio para limpar os cards
        return;
    }
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

// Chama a função para carregar os dados quando o script é executado
carregarDados();