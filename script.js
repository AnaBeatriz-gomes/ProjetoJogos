// Array para armazenar a lista de jogos
const bibliotecaDeJogos = [];

// Elementos do DOM
const inputNome = document.getElementById("nome");
const inputGenero = document.getElementById("genero");
const inputNota = document.getElementById("nota");
const btnCadastrar = document.getElementById("btn-cadastrar");
const btnRemover = document.getElementById("btn-remover");
const containerLista = document.getElementById("jogos-lista");

// Função para renderizar/atualizar a lista de jogos na tela
function renderizarJogos() {
    containerLista.innerHTML = "";

    // Condicional para verificar se o array está vazio
    if (bibliotecaDeJogos.length === 0) {
        containerLista.innerHTML = '<p class="mensagem-vazia">Nenhum jogo cadastrado no momento.</p>';
        return;
    }

    // Estrutura de repetição para percorrer todos os jogos
    for (let i = 0; i < bibliotecaDeJogos.length; i++) {
        const jogo = bibliotecaDeJogos[i];

        const card = document.createElement("div");
        card.className = "jogo-card";

        card.innerHTML = `
            <div class="jogo-info">
                <h3>🎮 ${jogo.nome}</h3>
                <p><strong>Gênero:</strong> ${jogo.genero}</p>
            </div>
            <div class="jogo-nota">
                Nota: ⭐ ${jogo.nota}
            </div>
        `;

        containerLista.appendChild(card);
    }
}

// Função para cadastrar um novo jogo
function cadastrarJogo() {
    const nome = inputNome.value.trim();
    const genero = inputGenero.value.trim();
    const nota = inputNota.value.trim();

    // Verificação se os campos foram preenchidos
    if (nome === "" || genero === "" || nota === "") {
        alert("Por favor, preencha todos os campos antes de cadastrar!");
        return;
    }

    // Criação do objeto do jogo
    const novoJogo = {
        nome: nome,
        genero: genero,
        nota: nota
    };

    // Método push() para adicionar ao array
    bibliotecaDeJogos.push(novoJogo);

    // Limpa os campos digitados
    inputNome.value = "";
    inputGenero.value = "";
    inputNota.value = "";

    // Atualiza a exibição na tela
    renderizarJogos();
}

// Função para apagar o último jogo adicionado
function removerUltimoJogo() {
    // Verificação para evitar erro caso a lista esteja vazia
    if (bibliotecaDeJogos.length === 0) {
        alert("A lista já está vazia! Não há jogos para remover.");
        return;
    }

    // Método pop() para remover o último jogo do array
    bibliotecaDeJogos.pop();

    // Atualiza a exibição na tela
    renderizarJogos();
}

// Atribuição dos eventos aos botões
btnCadastrar.addEventListener("click", cadastrarJogo);
btnRemover.addEventListener("click", removerUltimoJogo);

// Inicializa a tela com o aviso de lista vazia
renderizarJogos();