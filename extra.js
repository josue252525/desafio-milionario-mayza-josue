// Perguntas difíceis e ranking (carregar depois do script.js)
const novas = [
  ["Qual é o menor país do mundo?", ["Mônaco","Vaticano","Malta","San Marino"], 1, 100],
  ["Em que ano o homem pisou na Lua pela primeira vez?", ["1965","1972","1969","1961"], 2, 500],
  ["Qual é o osso mais longo do corpo humano?", ["Fêmur","Tíbia","Úmero","Fíbula"], 0, 1000],
  ["Qual elemento químico tem o símbolo Au?", ["Prata","Alumínio","Cobre","Ouro"], 3, 2000],
  ["Quem escreveu Dom Casmurro?", ["José de Alencar","Machado de Assis","Jorge Amado","Lima Barreto"], 1, 5000],
  ["Qual é a capital da Austrália?", ["Sydney","Melbourne","Camberra","Perth"], 2, 10000],
  ["Em que ano caiu o Muro de Berlim?", ["1989","1991","1985","1987"], 0, 20000],
  ["Qual é o menor número primo maior que 90?", ["91","93","95","97"], 3, 50000],
  ["Qual é o número atômico do carbono?", ["12","6","8","14"], 1, 100000],
  ["Em que ano foi assinado o Tratado de Tordesilhas?", ["1500","1492","1494","1530"], 2, 200000],
  ["Quem pintou o quadro Abaporu?", ["Tarsila do Amaral","Anita Malfatti","Di Cavalcanti","Portinari"], 0, 500000],
  ["Qual é a capital do Cazaquistão?", ["Almaty","Tashkent","Bishkek","Astana"], 3, 1000000]
];
perguntas.splice(0, perguntas.length, ...novas.map(n => ({ pergunta: n[0], respostas: n[1], correta: n[2] })));
premios.splice(0, premios.length, ...novas.map(n => n[3]));

function lerRanking() {
  try { return JSON.parse(localStorage.getItem("ranking")) || {}; }
  catch (e) { return {}; }
}

const finalOriginal = finalizarJogo;
finalizarJogo = function (vitoria) {
  const r = lerRanking();
  const j = r[jogador] || { total: 0, melhor: 0, partidas: 0 };
  j.total += premio;
  j.melhor = Math.max(j.melhor, premio);
  j.partidas++;
  r[jogador] = j;
  try { localStorage.setItem("ranking", JSON.stringify(r)); } catch (e) {}
  finalOriginal(vitoria);
};

mostrarRecorde = function () {
  const lista = Object.entries(lerRanking()).sort((a, b) => b[1].total - a[1].total);
  alert("🏆 RANKING\n\n" + (lista.length
    ? lista.map(([nome, j], i) =>
        `${i + 1}º ${nome}\nTotal: R$ ${j.total.toLocaleString("pt-BR")}\nMelhor: R$ ${j.melhor.toLocaleString("pt-BR")}\nPartidas: ${j.partidas}`
      ).join("\n\n")
    : "Ninguém jogou ainda."));
};

// Visual de programa de TV no lugar da imagem fixa
const visual = document.createElement("style");
visual.textContent = `
  .jogo-container .imagem-jogo { display: none; }
  .jogo-container .pergunta,
  .jogo-container .resposta {
    border: 0;
    border-top: 3px solid #ffc73a;
    border-bottom: 3px solid #ffc73a;
    border-radius: 0;
    background: linear-gradient(#142a7a, #050b35);
    clip-path: polygon(7% 0, 93% 0, 100% 50%, 93% 100%, 7% 100%, 0 50%);
    color: #fff;
  }
  .jogo-container .pergunta { padding: 34px 32px; }
  .jogo-container .resposta { padding: 17px 32px; text-align: left; font-weight: bold; font-size: 18px; }
  .jogo-container .resposta:active { background: #8a6200; }
  .jogo-container .topo-jogo { border: 2px solid #3f7bff; box-shadow: 0 0 18px #3f7bff80; }
  .jogo-container .ajudas button { border: 2px solid #3f7bff; border-radius: 30px; font-weight: bold; }
`;
document.head.appendChild(visual);

// Imagem de palco de TV no topo das perguntas
const pessoas = [30,95,160,225,290,355,420,485,550,610]
  .map((x, i) => `<circle cx="${x}" cy="${262 + (i % 2) * 8}" r="19"/><ellipse cx="${x}" cy="305" rx="34" ry="28"/>`).join("");
const palco = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300">
<rect width="640" height="300" fill="#070b33"/>
<g fill="#4d8dff" opacity=".28"><path d="M60 0h40l150 250H90z"/><path d="M230 0h35l40 250H190z"/><path d="M410 0h-35l-40 250h115z"/><path d="M580 0h-40L390 250h160z"/></g>
<path d="M0 90Q320 170 640 90" fill="none" stroke="#ffb02e" stroke-width="4"/>
<ellipse cx="320" cy="240" rx="270" ry="45" fill="#14308f" stroke="#7db4ff" stroke-width="5"/>
<ellipse cx="320" cy="240" rx="170" ry="26" fill="none" stroke="#ffd700" stroke-width="3"/>
<g fill="#ffd700"><circle cx="320" cy="85" r="52" fill="#0b144d" stroke="#ffd700" stroke-width="8"/>
<text x="320" y="110" font-size="70" font-weight="bold" font-family="Arial" text-anchor="middle">?</text></g>
<g fill="#01030f">${pessoas}</g></svg>`;
visual.textContent += `
  .jogo-container::before {
    content: "";
    display: block;
    aspect-ratio: 640 / 300;
    margin-bottom: 16px;
    border-radius: 18px;
    background: url("data:image/svg+xml,${encodeURIComponent(palco)}") center / cover;
  }
`;
