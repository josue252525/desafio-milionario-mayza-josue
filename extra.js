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
