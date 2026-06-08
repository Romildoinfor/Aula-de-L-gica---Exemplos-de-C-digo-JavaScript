// arquivo6.js - Controle de Material Escolar
// Conceitos abordados: switch case, while, if else

let continuar = "s";
let totalItens = 0;

console.log("=== Controle de Material Escolar ===");

// Estrutura de repetição while
while (continuar.toLowerCase() === "s") {

    let categoria = parseInt(prompt("Escolha a categoria do material:\n1. Escrita\n2. Desenho\n3. Informática\n4. Higiene"));

    // Estrutura de escolha switch case
    switch (categoria) {
        case 1:
            let qtdEscrita = parseInt(prompt("Quantos itens de ESCRITA (caneta, lápis, borracha) serão cadastrados?"));
            totalItens += qtdEscrita;
            console.log(qtdEscrita + " item(ns) de Escrita adicionado(s) ao estoque.");
            break;
        case 2:
            let qtdDesenho = parseInt(prompt("Quantos itens de DESENHO (régua, compasso, esquadro) serão cadastrados?"));
            totalItens += qtdDesenho;
            console.log(qtdDesenho + " item(ns) de Desenho adicionado(s) ao estoque.");
            break;
        case 3:
            let qtdInfo = parseInt(prompt("Quantos itens de INFORMÁTICA (pen drive, mouse, fone) serão cadastrados?"));
            totalItens += qtdInfo;
            console.log(qtdInfo + " item(ns) de Informática adicionado(s) ao estoque.");
            break;
        case 4:
            let qtdHigiene = parseInt(prompt("Quantos itens de HIGIENE (sabonete, álcool gel, papel) serão cadastrados?"));
            totalItens += qtdHigiene;
            console.log(qtdHigiene + " item(ns) de Higiene adicionado(s) ao estoque.");
            break;
        default:
            console.log("Categoria inválida! Por favor, escolha de 1 a 4.");
    }

    continuar = prompt("Deseja cadastrar mais materiais? (s/n)");
}

console.log("=== Estoque finalizado ===");
console.log("Total de itens cadastrados: " + totalItens);

if (totalItens < 10) {
    console.log("Atenção: Estoque muito baixo! Solicite reposição urgente.");
} else {
    console.log("Estoque suficiente para as atividades do mês.");
}
