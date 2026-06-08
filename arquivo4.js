// arquivo4.js - Sistema de Chamada da Sala de Aula
// Conceitos abordados: for, if else

// Entrada de dados
const quantidadeAlunos = parseInt(prompt("Quantos alunos estão matriculados nesta turma?"));
let presentes = 0;
let ausentes = 0;

console.log("--- Iniciando a chamada do dia ---");

// Estrutura de repetição for
for (let numeroChamada = 1; numeroChamada <= quantidadeAlunos; numeroChamada++) {
    let resposta = prompt("O aluno número " + numeroChamada + " está presente? (s/n)");
    
    if (resposta.toLowerCase() === "s") {
        console.log("Aluno " + numeroChamada + ": Presente");
        presentes++;
    } else {
        console.log("Aluno " + numeroChamada + ": Ausente");
        ausentes++;
    }
}

// Saída de dados final
console.log("--- Resumo da chamada ---");
console.log("Total de alunos presentes: " + presentes);
console.log("Total de alunos ausentes: " + ausentes);
