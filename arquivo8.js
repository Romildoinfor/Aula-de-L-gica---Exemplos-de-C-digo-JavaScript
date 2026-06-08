// arquivo8.js - Cálculo de Frequência do Aluno no Mês
// Conceitos abordados: for, while, do while, if, if else if, switch case

const nomeAluno = prompt("Digite o nome do aluno:");
const totalDiasLetivos = parseInt(prompt("Quantos dias letivos houve no mês?"));

let diasPresente = 0;
let diaAtual = 1;

console.log("=== Registrando frequência de " + nomeAluno + " ===");

// Estrutura while - percorre cada dia letivo
while (diaAtual <= totalDiasLetivos) {
    let presenca = prompt("Dia " + diaAtual + " - O aluno veio à escola? (s/n)");

    if (presenca.toLowerCase() === "s") {
        diasPresente++;
        console.log("Dia " + diaAtual + ": Presença registrada.");
    } else {
        console.log("Dia " + diaAtual + ": Falta registrada.");
    }

    diaAtual++;
}

// Cálculo da frequência
let frequencia = (diasPresente / totalDiasLetivos) * 100;
frequencia = parseFloat(frequencia.toFixed(1)); // arredonda para 1 casa decimal

console.log("--- Relatório de Frequência ---");
console.log("Aluno: " + nomeAluno);
console.log("Dias presentes: " + diasPresente + " de " + totalDiasLetivos);
console.log("Frequência: " + frequencia + "%");

// Classificação da frequência com if else if
if (frequencia >= 75) {
    console.log("Situação: Frequência REGULAR. Aluno aprovado por frequência.");
} else if (frequencia >= 50) {
    console.log("Situação: Frequência BAIXA. Aluno em risco de reprovação por falta.");
} else {
    console.log("Situação: Frequência CRÍTICA. Aluno REPROVADO por excesso de faltas.");
}

// Sugestão de ação com switch case
let situacaoNum;
if (frequencia >= 75) {
    situacaoNum = 1;
} else if (frequencia >= 50) {
    situacaoNum = 2;
} else {
    situacaoNum = 3;
}

console.log("--- Orientação da Coordenação ---");
switch (situacaoNum) {
    case 1:
        console.log("Nenhuma ação necessária. Continue assim!");
        break;
    case 2:
        console.log("Agendar reunião com os pais ou responsáveis.");
        break;
    case 3:
        console.log("Encaminhar para o Conselho Tutelar imediatamente.");
        break;
}

// Estrutura do while - confirmar emissão do boletim
let emitir;
do {
    emitir = prompt("Deseja emitir o boletim de frequência? (s/n)");
} while (emitir.toLowerCase() !== "s" && emitir.toLowerCase() !== "n");

if (emitir.toLowerCase() === "s") {
    console.log("Boletim emitido com sucesso para o aluno " + nomeAluno + "!");
} else {
    console.log("Emissão do boletim cancelada.");
}

// Exibe tabela de faltas com for
let faltas = totalDiasLetivos - diasPresente;
console.log("--- Faltas Registradas no Mês ---");
for (let f = 1; f <= faltas; f++) {
    console.log("  Falta " + f + " contabilizada.");
}
console.log("Total de faltas no mês: " + faltas);
