// arquivo7.js - Inscrição em Atividades Extracurriculares
// Conceitos abordados: do while, if, if else if, for

let totalInscritos = 0;
let opcao;

console.log("=== Sistema de Inscrição em Atividades Extracurriculares ===");

// Estrutura de repetição do while - menu principal
do {
    opcao = prompt("O que deseja fazer?\n1. Inscrever aluno\n2. Ver total de inscritos\n3. Sair");

    if (opcao === "1") {
        let nomeAluno = prompt("Digite o nome do aluno:");
        let atividade = parseInt(prompt("Escolha a atividade:\n1. Teatro\n2. Robótica\n3. Música\n4. Esporte"));

        // Verifica atividade com if else if
        if (atividade === 1) {
            console.log(nomeAluno + " inscrito(a) no Teatro!");
        } else if (atividade === 2) {
            console.log(nomeAluno + " inscrito(a) na Robótica!");
        } else if (atividade === 3) {
            console.log(nomeAluno + " inscrito(a) na Música!");
        } else if (atividade === 4) {
            console.log(nomeAluno + " inscrito(a) no Esporte!");
        } else {
            console.log("Atividade inválida. Inscrição não realizada.");
        }

        totalInscritos++;

        // Estrutura for - mostra os dias da semana disponíveis
        console.log("Dias disponíveis para a atividade escolhida:");
        let dias = ["Segunda", "Quarta", "Sexta"];
        for (let i = 0; i < dias.length; i++) {
            console.log("  - " + dias[i] + "-feira");
        }

    } else if (opcao === "2") {
        console.log("Total de alunos inscritos até agora: " + totalInscritos);
    } else if (opcao !== "3") {
        console.log("Opção inválida. Tente novamente.");
    }

} while (opcao !== "3"); // Continua até o usuário escolher sair

console.log("Sistema encerrado. Total final de inscritos: " + totalInscritos);
