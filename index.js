// ===== Estado do jogo =====
let numeroSecreto;
let tentativasMax = 10;
let tentativasRestantes;

// ===== Elementos =====
const input = document.getElementById("numero");
const formChute = document.getElementById("formChute");
const btnChutar = document.getElementById("btnChutar");
const btnStart = document.getElementById("btnStart");
const mensagemEl = document.getElementById("mensagem");
const tentativasEl = document.getElementById("tentativas");

// ===== Funções utilitárias =====
function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1; // 1..100
  tentativasRestantes = tentativasMax;
  mensagemEl.textContent = "Jogo iniciado! Faça seu primeiro chute.";
  atualizarTentativas();
  input.disabled = false;
  btnChutar.disabled = false;
  input.value = "";
  input.focus();
}

function atualizarTentativas() {
  tentativasEl.textContent = `Tentativas restantes: ${tentativasRestantes}`;
}

function encerrarJogo(mensagem) {
  mensagemEl.textContent = mensagem;
  input.disabled = true;
  btnChutar.disabled = true;
}

// ===== Eventos =====
formChute.addEventListener("submit", function (event) {
  event.preventDefault(); // trava reload do form

  const chute = parseInt(input.value, 10);

  // validação
  if (isNaN(chute) || chute < 1 || chute > 100) {
    mensagemEl.textContent = "Digite um número válido entre 1 e 100.";
    input.focus();
    return;
  }

  // consome tentativa
  tentativasRestantes--;
  atualizarTentativas();

  // compara
  if (chute === numeroSecreto) {
    encerrarJogo(`🎉 Você acertou! O número secreto era ${numeroSecreto}.`);
    return;
  }

  if (tentativasRestantes === 0) {
    encerrarJogo(`😢 Você perdeu! O número secreto era ${numeroSecreto}.`);
    return;
  }

  // dica
  if (chute < numeroSecreto) {
    mensagemEl.textContent = "🔺 O número secreto é MAIOR.";
  } else {
    mensagemEl.textContent = "🔻 O número secreto é MENOR.";
  }

  input.value = "";
  input.focus();
});

btnStart.addEventListener("click", iniciarJogo);

// Requisito pede iniciar ao carregar a página
document.addEventListener("DOMContentLoaded", iniciarJogo);

function setMensagem(texto, classe){  // classe: 'ok' | 'warn' | 'err' | ''
  mensagemEl.textContent = texto;
  mensagemEl.className = '';           // limpa
  if (classe) mensagemEl.classList.add(classe);
}


setMensagem("Jogo iniciado! Faça seu primeiro chute.", "");
setMensagem("Digite um número válido entre 1 e 100.", "err");
setMensagem("🎉 Você acertou! ...", "ok");
setMensagem("😢 Você perdeu! ...", "err");
setMensagem("🔺 O número secreto é MAIOR.", "warn");
setMensagem("🔻 O número secreto é MENOR.", "warn");
