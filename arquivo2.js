// arquivo2.js - Organização da Fila da Merenda Escolar
// Conceitos abordados: switch case

// Entrada de dados
const diaDaSemana = parseInt(prompt("Digite o dia da semana (1-Seg, 2-Ter, 3-Qua, 4-Qui, 5-Sex):"));

// Saída inicial
console.log("Cardápio do dia na fila da merenda:");

// Estrutura de escolha
switch (diaDaSemana) {
    case 1:
        console.log("Segunda-feira: Arroz, feijão e carne de panela.");
        break;
    case 2:
        console.log("Terça-feira: Macarronada com salsicha.");
        break;
    case 3:
        console.log("Quarta-feira: Feijoada escolar e farofa.");
        break;
    case 4:
        console.log("Quinta-feira: Estrogonofe de frango e batata palha.");
        break;
    case 5:
        console.log("Sexta-feira: Cachorro-quente e suco de uva.");
        break;
    default:
        console.log("Fim de semana ou dia inválido. Não haverá merenda hoje.");
}
