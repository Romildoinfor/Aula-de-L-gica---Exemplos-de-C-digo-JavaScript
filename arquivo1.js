// arquivo1.js - Sistema de Notas da Sala de Aula
// Conceitos abordados: if, if else if

// Entrada de dados
const nota1 = parseFloat(prompt("Digite a primeira nota do aluno:"));
const nota2 = parseFloat(prompt("Digite a segunda nota do aluno:"));

// Processamento
const media = (nota1 + nota2) / 2;

// Saída de dados
console.log("Média do aluno: " + media);

// Estrutura de decisão
if (media >= 7) {
    console.log("Status: Aprovado! Parabéns.");
} else if (media >= 5) {
    console.log("Status: Em Recuperação. Estude um pouco mais!");
} else {
    console.log("Status: Reprovado. Tente novamente no próximo ano.");
}
