const perguntas = [
  {
    pergunta: "Qual é o maior planeta do Sistema Solar?",
    respostas: ["Terra", "Marte", "Júpiter", "Vênus"],
    correta: 2
  },
  {
    pergunta: "Qual é a capital do Brasil?",
    respostas: ["São Paulo", "Brasília", "Rio de Janeiro", "Salvador"],
    correta: 1
  },
  {
    pergunta: "Quantos lados tem um triângulo?",
    respostas: ["2", "3", "4", "5"],
    correta: 1
  },
  {
    pergunta: "Qual animal é conhecido como rei da selva?",
    respostas: ["Tigre", "Elefante", "Leão", "Lobo"],
    correta: 2
  },
  {
    pergunta: "Qual planeta é conhecido como planeta vermelho?",
    respostas: ["Marte", "Saturno", "Mercúrio", "Netuno"],
    correta: 0
  }
];

let jogador = "Josué";
let perguntaAtual = 0;
let premio = 0;
let ajuda50 = true;
let ajudaPular = true;
let ajudaDica = true;
let ajudaPlateia = true;

const premios = [
  100,
  500,
  1000,
  5000,
  10000
];

function falar(texto) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();

    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "pt-BR";
    voz.rate = 0.95;
    voz.pitch = 1;

    window.speechSynthesis.speak(voz);
  }
}

function selecionarJogador(nome, elemento) {
  jogador = nome;

  document.querySelectorAll(".player").forEach(function(player) {
    player.classList.remove("selected");
  });

  elemento.classList.add("selected");

  const mensagem = document.getElementById("message");

  if (mensagem) {
    mensagem.textContent = "Jogador selecionado: " + nome;
  }

  falar("Jogador selecionado: " + nome);
}

function começarJogo() {
  perguntaAtual = 0;
  premio = 0;

  falar(
    "Prepare-se, " +
    jogador +
    ". O Desafio Milionário vai começar!"
  );

  setTimeout(() => {
    mostrarPergunta();
  }, 1200);
}

function mostrarPergunta() {
  const atual = perguntas[perguntaAtual];

  const html = `
    <div class="game-screen">

      <div class="game-header">
        <div>
          <strong>Jogador</strong>
          <span>${jogador}</span>
        </div>

        <div>
          <strong>Prêmio</strong>
          <span>R$ ${premios[perguntaAtual].toLocaleString("pt-BR")}</span>
        </div>
      </div>

      <div class="question-box">
        <div class="question-number">
          PERGUNTA ${perguntaAtual + 1}
        </div>

        <h2>${atual.pergunta}</h2>
      </div>

      <div class="answers">
        ${atual.respostas.map((resposta, index) => `
          <button
            class="answer"
            onclick="responder(${index})"
            id="resposta-${index}">
            ${String.fromCharCode(65 + index)}) ${resposta}
          </button>
        `).join("")}
      </div>

      <div class="helps">

        <button
          onclick="usar50()"
          id="ajuda50"
          ${!ajuda50 ? "disabled" : ""}>
          🎯 50/50
        </button>

        <button
          onclick="pularPergunta()"
          id="ajudaPular"
          ${!ajudaPular ? "disabled" : ""}>
          ⏭️ Pular
        </button>

        <button
          onclick="usarDica()"
          id="ajudaDica"
          ${!ajudaDica ? "disabled" : ""}>
          💡 Dica
        </button>

        <button
          onclick="usarPlateia()"
          id="ajudaPlateia"
          ${!ajudaPlateia ? "disabled" : ""}>
          👥 Plateia
        </button>

      </div>

      <div id="game-message"></div>

    </div>
  `;

  document.body.innerHTML = html;

  adicionarEstiloJogo();

  falar(atual.pergunta);
}

function responder(indice) {
  const atual = perguntas[perguntaAtual];

  const botoes = document.querySelectorAll(".answer");

  botoes.forEach(botao => {
    botao.disabled = true;
  });

  if (indice === atual.correta) {

    botoes[indice].classList.add("correct");

    premio = premios[perguntaAtual];

    falar(
      "Resposta correta! Você ganhou " +
      premio +
      " reais."
    );

    setTimeout(() => {

      if (perguntaAtual < perguntas.length - 1) {
        perguntaAtual++;
        mostrarPergunta();
      } else {
        finalizarJogo(true);
      }

    }, 1800);

  } else {

    botoes[indice].classList.add("wrong");
    botoes[atual.correta].classList.add("correct");

    falar(
      "Resposta incorreta. A resposta correta era " +
      atual.respostas[atual.correta]
    );

    setTimeout(() => {
      finalizarJogo(false);
    }, 2200);
  }
}

function usar50() {

  if (!ajuda50) return;

  ajuda50 = false;

  const atual = perguntas[perguntaAtual];

  const erradas = [];

  for (let i = 0; i < atual.respostas.length; i++) {
    if (i !== atual.correta) {
      erradas.push(i);
    }
  }

  erradas.sort(() => Math.random() - 0.5);

  document.getElementById(
    "resposta-" + erradas[0]
  ).style.visibility = "hidden";

  document.getElementById(
    "resposta-" + erradas[1]
  ).style.visibility = "hidden";

  document.getElementById("ajuda50").disabled = true;

  falar("Duas alternativas foram eliminadas.");
}

function pularPergunta() {

  if (!ajudaPular) return;

  ajudaPular = false;

  falar("Pergunta pulada.");

  setTimeout(() => {
    perguntaAtual++;

    if (perguntaAtual >= perguntas.length) {
      finalizarJogo(true);
    } else {
      mostrarPergunta();
    }
  }, 800);
}

function usarDica() {

  if (!ajudaDica) return;

  ajudaDica = false;

  const atual = perguntas[perguntaAtual];

  const mensagens = [
    "Pense com calma. A resposta está entre as alternativas.",
    "Essa pergunta pode ser mais fácil do que parece.",
    "Elimine primeiro as alternativas que você sabe que estão erradas."
  ];

  const dica =
    mensagens[Math.floor(Math.random() * mensagens.length)];

  document.getElementById("game-message").textContent =
    "💡 " + dica;

  falar(dica);

  document.getElementById("ajudaDica").disabled = true;
}

function usarPlateia() {

  if (!ajudaPlateia) return;

  ajudaPlateia = false;

  const atual = perguntas[perguntaAtual];

  let porcentagens = [15, 15, 15, 15];

  porcentagens[atual.correta] = 55;

  let restante = 45;

  for (let i = 0; i < 4; i++) {
    if (i !== atual.correta) {
      const valor = Math.floor(Math.random() * restante);
      porcentagens[i] = valor;
      restante -= valor;
    }
  }

  porcentagens[atual.correta] += restante;

  let texto = "A plateia votou: ";

  porcentagens.forEach((valor, index) => {
    texto +=
      String.fromCharCode(65 + index) +
      " " +
      valor +
      "%, ";
  });

  document.getElementById("game-message").textContent =
    "👥 " + texto;

  falar("A plateia já deu seu palpite.");

  document.getElementById("ajudaPlateia").disabled = true;
}

function finalizarJogo(vitoria) {

  const mensagem = vitoria
    ? "Parabéns! Você completou o desafio!"
    : "O desafio terminou.";

  document.body.innerHTML = `
    <div class="final-screen">

      <div class="final-icon">
        ${vitoria ? "🏆" : "😮"}
      </div>

      <h1>${vitoria ? "PARABÉNS!" : "FIM DE JOGO"}</h1>

      <h2>${jogador}</h2>

      <p>${mensagem}</p>

      <div class="final-prize">
        R$ ${premio.toLocaleString("pt-BR")}
      </div>

      <button onclick="location.reload()">
        🔄 JOGAR NOVAMENTE
      </button>

    </div>
  `;

  falar(
    mensagem +
    " Sua pontuação final foi de " +
    premio +
    " reais."
  );
}

function adicionarEstiloJogo() {

  const style = document.createElement("style");

  style.innerHTML = `

    body {
      min-height:100vh;
      margin:0;
      padding:20px;
      box-sizing:border-box;
      font-family:Arial,sans-serif;
      background:
      radial-gradient(circle at top,#273b80,#10162f 50%,#070a18);
      color:white;
    }

    .game-screen {
      max-width:600px;
      margin:auto;
      padding-top:20px;
    }

    .game-header {
      display:flex;
      justify-content:space-between;
      gap:10px;
      margin-bottom:20px;
    }

    .game-header div {
      flex:1;
      background:#171f46;
      padding:12px;
      border-radius:14px;
      text-align:center;
    }

    .game-header strong,
    .game-header span {
      display:block;
    }

    .game-header span {
      margin-top:5px;
      color:#ffd83d;
      font-weight:bold;
    }

    .question-box {
      background:#171f46;
      border:2px solid #ffd83d;
      border-radius:22px;
      padding:25px 18px;
      text-align:center;
      box-shadow:0 10px 30px rgba(0,0,0,.3);
    }

    .question-number {
      color:#ffd83d;
      font-size:13px;
      font-weight:bold;
      margin-bottom:12px;
    }

    .question-box h2 {
      font-size:22px;
      line-height:1.35;
    }

    .answers {
      display:grid;
      gap:12px;
      margin-top:20px;
    }

    .answer {
      border:none;
      border-radius:14px;
      padding:16px;
      background:#26346c;
      color:white;
      font-size:16px;
      text-align:left;
      cursor:pointer;
      transition:.2s;
    }

    .answer:hover {
      background:#34458b;
      transform:translateY(-2px);
    }

    .answer.correct {
      background:#18864b !important;
    }

    .answer.wrong {
      background:#a92d3d !important;
    }

    .helps {
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:10px;
      margin-top:18px;
    }

    .helps button {
      border:none;
      border-radius:12px;
      padding:13px 8px;
      background:#202a58;
      color:white;
      cursor:pointer;
    }

    .helps button:disabled {
      opacity:.35;
      cursor:not-allowed;
    }

    #game-message {
      min-height:50px;
      margin-top:15px;
      padding:10px;
      text-align:center;
      color:#ffd83d;
      font-size:14px;
    }

    .final-screen {
      max-width:500px;
      margin:70px auto;
      text-align:center;
      background:#171f46;
      border-radius:25px;
      padding:35px 20px;
      box-shadow:0 15px 45px rgba(0,0,0,.4);
    }

    .final-icon {
      font-size:70px;
    }

    .final-screen h1 {
      color:#ffd83d;
    }

    .final-prize {
      margin:20px 0;
      font-size:36px;
      font-weight:bold;
      color:#ffd83d;
    }

    .final-screen button {
      border:none;
      border-radius:14px;
      padding:15px 25px;
      background:#ffd83d;
      color:#111;
      font-weight:bold;
      font-size:16px;
      cursor:pointer;
    }

  `;

  document.head.appendChild(style);
}
