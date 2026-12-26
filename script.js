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

const premios = [100, 500, 1000, 5000, 10000];

let jogador = "Josué";
let perguntaAtual = 0;
let premio = 0;

let ajuda50 = true;
let ajudaPular = true;
let ajudaDica = true;
let ajudaPlateia = true;

function falar(texto, aoTerminar) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();

    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "pt-BR";

    // Prefere vozes neurais (IA), quando o navegador tiver
    const vozes = window.speechSynthesis.getVoices()
      .filter(v => v.lang.replace("_", "-") === "pt-BR");
    const melhor =
      vozes.find(v => /natural|neural/i.test(v.name)) ||
      vozes.find(v => /google/i.test(v.name)) ||
      vozes[0];
    if (melhor) voz.voice = melhor;

    voz.rate = 0.95;
    voz.pitch = 1;

    if (aoTerminar) voz.onend = aoTerminar;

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

function comecarJogo() {
  perguntaAtual = 0;
  premio = 0;

  ajuda50 = true;
  ajudaPular = true;
  ajudaDica = true;
  ajudaPlateia = true;

  mostrarPergunta();
}

function mostrarRecorde() {
  alert(
    "🏆 RECORDE\n\n" +
    "O sistema de recordes será adicionado em uma próxima versão."
  );
}

function mostrarComoJogar() {
  alert(
    "❓ COMO JOGAR\n\n" +
    "Escolha um jogador e clique em COMEÇAR JOGO.\n\n" +
    "Responda corretamente para aumentar seu prêmio.\n\n" +
    "Ajudas disponíveis:\n" +
    "• 50/50\n" +
    "• Pular\n" +
    "• Dica\n" +
    "• Plateia"
  );
}

function mostrarPergunta() {
  const pergunta = perguntas[perguntaAtual];

  document.body.innerHTML = `
    <div class="jogo-container">

      <img
        class="imagem-jogo"
        src="desafio-milionario-tela-jogo-1 (1).png"
        alt="Tela do jogo Desafio Milionário"
      >

      <div class="jogo-conteudo">

        <div class="topo-jogo">
          <strong>Jogador: ${jogador}</strong>

          <strong>
            Prêmio: R$ ${premios[perguntaAtual].toLocaleString("pt-BR")}
          </strong>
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

  // Trava respostas e ajudas depois do clique
  document.querySelectorAll(".resposta, .ajudas button").forEach(function(botao) {
    botao.disabled = true;
  });

  if (indice === pergunta.correta) {

    premio = premios[perguntaAtual];

    const frase =
      "Resposta correta! Você ganhou " +
      premio.toLocaleString("pt-BR") +
      " reais.";

    // Mostra o valor na tela
    document.querySelector(".pergunta").textContent = "✅ " + frase;

    let avancou = false;

    function avancar() {
      if (avancou) return;
      avancou = true;
      perguntaAtual++;

      if (perguntaAtual >= perguntas.length) {
        finalizarJogo(true);
      } else {
        mostrarPergunta();
      }
    }

    // Avança quando a voz terminar (ou após 8s, se não houver som)
    falar(frase, function() {
      setTimeout(avancar, 500);
    });
    setTimeout(avancar, 8000);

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
  document.querySelector('[onclick="usar50()"]').disabled = true;

  const pergunta = perguntas[perguntaAtual];
  const botoes = document.querySelectorAll(".resposta");

  // Sorteia duas alternativas erradas para esconder
  [0, 1, 2, 3]
    .filter(i => i !== pergunta.correta)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2)
    .forEach(i => botoes[i].style.visibility = "hidden");

  falar("Dica cinquenta por cento utilizada.");
}

function pularPergunta() {
  if (!ajudaPular) return;

  ajudaPular = false;

  if (perguntaAtual < perguntas.length - 1) {
    perguntaAtual++;
    mostrarPergunta();
  } else {
    // Pular a última não dá o prêmio máximo
    finalizarJogo(true);
  }
}

function usarDica() {
  if (!ajudaDica) return;

  ajudaDica = false;
  document.querySelector('[onclick="usarDica()"]').disabled = true;

  falar("Pense com calma antes de escolher.");

  alert(
    "💡 DICA\n\n" +
    "Pense com calma antes de escolher."
  );
}

function usarPlateia() {
  if (!ajudaPlateia) return;

  ajudaPlateia = false;
  document.querySelector('[onclick="usarPlateia()"]').disabled = true;

  const pergunta = perguntas[perguntaAtual];

  const letra = String.fromCharCode(
    65 + pergunta.correta
  );

  falar(
    "A plateia acredita que a resposta mais provável é a alternativa " +
    letra
  );

  alert(
    "📊 A PLATEIA VOTOU!\n\n" +
    "Maioria da plateia: alternativa " +
    letra
  );
}

function finalizarJogo(vitoria) {

  if (vitoria) {

    document.body.innerHTML = `
      <div class="final-container">

        <h1>🏆 PARABÉNS!</h1>

        <h2>${jogador}</h2>

        <p>
          Você completou o Desafio Milionário!
        </p>

        <div class="premio-final">
          R$ ${premio.toLocaleString("pt-BR")}
        </div>

        <button onclick="location.reload()">
          🔄 JOGAR NOVAMENTE
        </button>

      </div>
    `;

    adicionarEstiloFinal();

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

        <p>
          Você chegou até a pergunta ${perguntaAtual + 1}.
        </p>

        <div class="premio-final">
          R$ ${premio.toLocaleString("pt-BR")}
        </div>

        <button onclick="location.reload()">
          🔄 TENTAR NOVAMENTE
        </button>

      </div>
    `;

    adicionarEstiloFinal();

    falar(
      "Fim de jogo. Você ganhou " +
      premio +
      " reais."
    );
  }
}

function adicionarEstiloJogo() {

  const estiloExistente = document.getElementById("estilo-jogo");

  if (estiloExistente) {
    estiloExistente.remove();
  }

  const estilo = document.createElement("style");

  estilo.id = "estilo-jogo";

  estilo.textContent = `
    body {
      background: radial-gradient(circle at top, #263b80, #090b18 65%);
      color: white;
      min-height: 100vh;
      padding: 20px;
      margin: 0;
      font-family: Arial, sans-serif;
    }

    .jogo-container {
      width: 100%;
      max-width: 700px;
      margin: auto;
      text-align: center;
    }

    .imagem-jogo {
      width: 100%;
      max-width: 650px;
      display: block;
      margin: 0 auto 20px;
      border-radius: 22px;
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

    .resposta:disabled {
      cursor: not-allowed;
      opacity: 0.65;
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

function adicionarEstiloFinal() {

  const estilo = document.createElement("style");

  estilo.textContent = `
    body {
      background: radial-gradient(circle at top, #263b80, #090b18 65%);
      color: white;
      min-height: 100vh;
      padding: 20px;
      margin: 0;
      font-family: Arial, sans-serif;
    }

    .final-container {
      width: 100%;
      max-width: 600px;
      margin: 80px auto;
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
      padding: 16px;
      border: none;
      border-radius: 15px;
      background: linear-gradient(135deg, #ffd700, #ff9d00);
      color: #151515;
      font-size: 18px;
      font-weight: bold;
      cursor: pointer;
    }
  `;

  document.head.appendChild(estilo);
}
