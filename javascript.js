// Dados do usuário cadastrado previamente
const loginCorreto = "aluno";
const senhaCorreta = "1234";

// Configurações do sistema
const limiteTentativas = 3;

// Tempo de bloqueio em segundos
// Para a atividade, foi definido 30 segundos.
// Pode ser alterado para algumas horas se necessário.
const tempoBloqueio = 30;

// Contador de tentativas
let tentativas = 0;

// Variável que controla se o sistema está bloqueado
let bloqueado = false;

// Elementos da página
const formulario = document.getElementById("loginForm");
const campoLogin = document.getElementById("login");
const campoSenha = document.getElementById("senha");
const botaoEntrar = document.getElementById("btnEntrar");
const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");

// Evento executado quando o formulário é enviado
formulario.addEventListener("submit", function (evento) {

    // Impede o recarregamento da página
    evento.preventDefault();

    // Verifica se o sistema está bloqueado
    if (bloqueado) {
        return;
    }

    // Captura os valores digitados pelo usuário
    const loginDigitado = campoLogin.value;
    const senhaDigitada = campoSenha.value;

    // Verifica se login e senha estão corretos
    if (loginDigitado === loginCorreto && senhaDigitada === senhaCorreta) {

        mensagem.textContent = "Acesso permitido! Bem-vindo ao sistema.";
        mensagem.className = "mensagem sucesso";

        // Desabilita o botão após o acesso permitido
        botaoEntrar.disabled = true;

        contador.textContent = "";

    } else {

        // Aumenta o número de tentativas
        tentativas++;

        // Verifica se o limite foi atingido
        if (tentativas >= limiteTentativas) {

            bloquearSistema();

        } else {

            // Calcula quantas tentativas ainda restam
            const restantes = limiteTentativas - tentativas;

            mensagem.textContent =
                `Login ou senha incorretos! Você possui ${restantes} tentativa(s) restante(s).`;

            mensagem.className = "mensagem erro";

            // Limpa os campos
            campoSenha.value = "";
            campoLogin.focus();
        }
    }
});

// Função responsável por bloquear o sistema
function bloquearSistema() {

    bloqueado = true;

    // Desabilita o botão
    botaoEntrar.disabled = true;

    // Desabilita os campos
    campoLogin.disabled = true;
    campoSenha.disabled = true;

    mensagem.textContent =
        "Limite de tentativas excedido! O acesso está temporariamente bloqueado.";

    mensagem.className = "mensagem bloqueado";

    // Inicia a contagem regressiva
    iniciarContagemRegressiva();
}

// Função responsável pela contagem regressiva
function iniciarContagemRegressiva() {

    let tempoRestante = tempoBloqueio;

    contador.textContent =
        `Tente novamente em ${tempoRestante} segundos.`;

    const intervalo = setInterval(function () {

        tempoRestante--;

        contador.textContent =
            `Tente novamente em ${tempoRestante} segundos.`;

        // Quando o tempo terminar
        if (tempoRestante <= 0) {

            clearInterval(intervalo);

            desbloquearSistema();
        }

    }, 1000);
}

// Função responsável por desbloquear o sistema
function desbloquearSistema() {

    bloqueado = false;

    // Zera as tentativas
    tentativas = 0;

    // Habilita os campos
    campoLogin.disabled = false;
    campoSenha.disabled = false;

    // Habilita o botão
    botaoEntrar.disabled = false;

    // Limpa os campos
    campoLogin.value = "";
    campoSenha.value = "";

    mensagem.textContent =
        "O sistema foi desbloqueado. Você pode tentar novamente.";

    mensagem.className = "mensagem sucesso";

    contador.textContent = "";

    campoLogin.focus();
}
