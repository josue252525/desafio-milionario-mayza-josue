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

const premios = [100, 500, 1000, 5000, 10000];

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

  document.querySelectorAll(".jogador").forEach(function(item) {
    item.classList.remove("selecionado");
  });

  elemento.classList.add("selecionado");

  falar("Jogador selecionado: " + nome);
}

function começarJogo() {
  perguntaAtual = 0;
  premio = 0;

  ajuda50 = true;
  ajudaPular = true;
  ajudaDica = true;
  ajudaPlateia = true;

  mostrarPergunta();
}

function mostrarPergunta() {
  const pergunta = perguntas[perguntaAtual];

  document.body.innerHTML = `
    <div class="jogo-container">

      <img
        class="imagem-jogo"
        src="https://github.com/user-attachments/assets/48109242-d01e-462c-bd2b-9b2596a87c47"
        alt="Tela do jogo Desafio Milionário"
      >

      <div class="jogo-conteudo">

        <div class="topo-jogo">
          <strong>Jogador: ${jogador}</strong>
          <strong>Prêmio: R$ ${premios[perguntaAtual].toLocaleString("pt-BR")}</strong>
        </div>

        <div class="pergunta">
          ${pergunta.pergunta}
        </div>

        <div class="respostas">

          ${pergunta.respostas.map(function(resposta, indice) {
            return `
              <button
                class="resposta"
                onclick="responder(${indice})"
              >
                ${String.fromCharCode(65 + indice)}) ${resposta}
              </button>
            `;
          }).join("")}

        </div>

        <div class="ajudas">

          <button
            onclick="usar50()"
            ${!ajuda50 ? "disabled" : ""}
          >
            50/50
          </button>

          <button
            onclick="pularPergunta()"
            ${!ajudaPular ? "disabled" : ""}
          >
            Pular
          </button>

          <button
            onclick="usarDica()"
            ${!ajudaDica ? "disabled" : ""}
          >
            Dica
          </button>

          <button
            onclick="usarPlateia()"
            ${!ajudaPlateia ? "disabled" : ""}
          >
            Plateia
          </button>

        </div>

      </div>

    </div>
  `;

  adicionarEstiloJogo();

  falar(pergunta.pergunta);
}

function responder(indice) {
  const pergunta = perguntas[perguntaAtual];

  if (indice === pergunta.correta) {
    premio = premios[perguntaAtual];

    falar("Resposta correta! Você ganhou " + premio + " reais.");

    setTimeout(function() {
      perguntaAtual++;

      if (perguntaAtual >= perguntas.length) {
        finalizarJogo(true);
      } else {
        mostrarPergunta();
      }
    }, 1200);

  } else {
    falar("Resposta incorreta.");

    setTimeout(function() {
      finalizarJogo(false);
    }, 1200);
  }
}

function usar50() {
  if (!ajuda50) return;

  ajuda50 = false;

  const pergunta = perguntas[perguntaAtual];

  const botoes = document.querySelectorAll(".resposta");

  let removidas = 0;

  for (let i = 0; i < botoes.length; i++) {
    if (i !== pergunta.correta && removidas < 2) {
      botoes[i].style.visibility = "hidden";
      removidas++;
    }
  }

  falar("Dica 50 por 50 utilizada.");
}

function pularPergunta() {
  if (!ajudaPular) return;

  ajudaPular = false;

  perguntaAtual++;

  if (perguntaAtual >= perguntas.length) {
    finalizarJogo(true);
  } else {
    mostrarPergunta();
  }
}

function usarDica() {
  if (!ajudaDica) return;

  ajudaDica = false;

  falar("Pense com calma. Você consegue responder essa pergunta.");

  alert("💡 DICA\n\nPense com calma antes de escolher.");
}

function usarPlateia() {
  if (!ajudaPlateia) return;

  ajudaPlateia = false;

  const pergunta = perguntas[perguntaAtual];

  let resposta = pergunta.correta;

  falar(
    "A plateia acredita que a resposta mais provável é " +
    String.fromCharCode(65 + resposta)
  );

  alert(
    "📊 A PLATEIA VOTOU!\n\n" +
    "Maioria da plateia: alternativa " +
    String.fromCharCode(65 + resposta)
  );
}

function finalizarJogo(vitoria) {
  if (vitoria) {
    document.body.innerHTML = `
      <div class="final-container">

        <h1>🏆 PARABÉNS!</h1>

        <h2>${jogador}</h2>

        <p>Você completou o Desafio Milionário!</p>

        <div class="premio-final">
          R$ ${premio.toLocaleString("pt-BR")}
        </div>

        <button onclick="location.reload()">
          🔄 JOGAR NOVAMENTE
        </button>

      </div>
    `;

    falar(
      "Parabéns " +
      jogador +
      "! Você completou o Desafio Milionário e ganhou " +
      premio +
      " reais."
    );

  } else {
    document.body.innerHTML = `
      <div class="final-container">

        <h1>😢 FIM DE JOGO</h1>

        <h2>${jogador}</h2>

        <p>Você chegou até a pergunta ${perguntaAtual + 1}.</p>

        <div class="premio-final">
          R$ ${premio.toLocaleString("pt-BR")}
        </div>

        <button onclick="location.reload()">
          🔄 TENTAR NOVAMENTE
        </button>

      </div>
    `;

    falar(
      "Fim de jogo. Você ganhou " +
      premio +
      " reais."
    );
  }
}

function adicionarEstiloJogo() {
  const estilo = document.createElement("style");

  estilo.textContent = `
    .jogo-container {
      width: 100%;
      max-width: 700px;
      margin: auto;
      text-align: center;
    }

    .imagem-jogo {
      width: 100%;
      max-width: 650px;
      border-radius: 22px;
      margin-bottom: 20px;
      box-shadow: 0 0 35px rgba(255, 215, 0, 0.25);
    }

    .jogo-conteudo {
      width: 100%;
    }

    .topo-jogo {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 20px;
      padding: 15px;
      border-radius: 15px;
      background: rgba(255,255,255,0.08);
    }

    .pergunta {
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 20px;
      padding: 20px;
      border-radius: 18px;
      background: rgba(255,255,255,0.08);
      border: 2px solid #444b75;
    }

    .respostas {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .resposta {
      padding: 16px;
      border-radius: 14px;
      border: 2px solid #454b73;
      background: rgba(255,255,255,0.08);
      color: white;
      font-size: 16px;
      cursor: pointer;
    }

    .resposta:hover {
      border-color: #ffd700;
      background: rgba(255,215,0,0.12);
    }

    .ajudas {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-top: 18px;
    }

    .ajudas button,
    .final-container button {
      padding: 12px;
      border: 1px solid #454b73;
      border-radius: 12px;
      background: rgba(255,255,255,0.08);
      color: white;
      cursor: pointer;
    }

    .ajudas button:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .final-container {
      width: 100%;
      max-width: 600px;
      margin: auto;
      text-align: center;
      padding: 30px;
    }

    .final-container h1 {
      font-size: 42px;
      color: #ffd700;
      margin-bottom: 15px;
    }

    .final-container h2 {
      font-size: 28px;
      margin-bottom: 15px;
    }

    .final-container p {
      color: #cfd5ff;
      margin-bottom: 20px;
    }

    .premio-final {
      font-size: 38px;
      font-weight: bold;
      color: #ffd700;
      margin: 25px 0;
    }

    .final-container button {
      width: 100%;
      background: linear-gradient(135deg, #ffd700, #ff9d00);
      color: #151515;
      font-size: 18px;
      font-weight: bold;
    }

    @media (max-width: 600px) {
      .respostas {
        grid-template-columns: 1fr;
      }

      .ajudas {
        grid-template-columns: 1fr 1fr;
      }

      .topo-jogo {
        flex-direction: column;
      }

      .pergunta {
        font-size: 20px;
      }
    }
  `;

  document.head.appendChild(estilo);
}
