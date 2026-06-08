// arquivo3.js - Sistema de Locação de Livros da Biblioteca
// Conceitos abordados: do while, while, if else

let opcao;
let livrosAlugados = 0;
const limiteLivros = 3;

// Estrutura de repetição do while para o menu
do {
    opcao = prompt("Biblioteca Escolar\n1. Alugar livro\n2. Sair\nEscolha uma opção:");
    
    if (opcao === "1") {
        let titulo = prompt("Digite o nome do livro que deseja alugar:");
        console.log("Você solicitou o livro: " + titulo);
        
        // Estrutura de repetição while
        while (livrosAlugados < limiteLivros) {
            let confirma = prompt("Confirmar locação do livro '" + titulo + "'? (s/n)");
            
            if (confirma.toLowerCase() === "s") {
                livrosAlugados++;
                console.log("Livro alugado com sucesso! Total de livros na sua conta: " + livrosAlugados);
                break; // Interrompe o while após confirmar
            } else {
                console.log("Locação cancelada pelo aluno.");
                break; // Interrompe o while se cancelar
            }
        }
        
        if (livrosAlugados >= limiteLivros) {
            console.log("Atenção: Você atingiu o limite máximo de " + limiteLivros + " livros alugados simultaneamente.");
        }
    }
} while (opcao !== "2"); // Continua até o usuário digitar 2

console.log("Obrigado por utilizar a Biblioteca Escolar. Total de livros com você: " + livrosAlugados);
