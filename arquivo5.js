// arquivo5.js - Torneio Esportivo da Escola
// Conceitos abordados: if, if else if, for

const nomeTime1 = prompt("Digite o nome do primeiro time:");
const nomeTime2 = prompt("Digite o nome do segundo time:");

let golsTime1 = 0;
let golsTime2 = 0;

console.log("--- Início do jogo: " + nomeTime1 + " x " + nomeTime2 + " ---");

// Estrutura de repetição for - percorre os 5 períodos do jogo
for (let periodo = 1; periodo <= 5; periodo++) {
    let marcou = prompt("Período " + periodo + ": Qual time marcou gol? (1 - " + nomeTime1 + " / 2 - " + nomeTime2 + " / 0 - Nenhum)");

    if (marcou === "1") {
        golsTime1++;
        console.log("Gol de " + nomeTime1 + "! Placar: " + golsTime1 + " x " + golsTime2);
    } else if (marcou === "2") {
        golsTime2++;
        console.log("Gol de " + nomeTime2 + "! Placar: " + golsTime1 + " x " + golsTime2);
    } else {
        console.log("Período " + periodo + " sem gols. Placar: " + golsTime1 + " x " + golsTime2);
    }
}

console.log("--- Resultado Final ---");
console.log(nomeTime1 + ": " + golsTime1 + " gols");
console.log(nomeTime2 + ": " + golsTime2 + " gols");

if (golsTime1 > golsTime2) {
    console.log("Vencedor: " + nomeTime1 + "! Parabéns!");
} else if (golsTime2 > golsTime1) {
    console.log("Vencedor: " + nomeTime2 + "! Parabéns!");
} else {
    console.log("O jogo terminou em empate!");
}
