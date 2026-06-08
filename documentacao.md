# 📚 Documentação dos Exercícios de JavaScript
## Aula de Lógica de Programação — Escola

> Esta documentação descreve a funcionalidade de cada arquivo JavaScript criado para alunos iniciantes em programação. Os exercícios simulam situações reais do cotidiano escolar e utilizam os principais comandos de entrada, saída e estruturas de controle do JavaScript.

---

## 🛠️ Comandos utilizados nos exercícios

| Comando | Descrição |
|---|---|
| `prompt()` | Solicita uma entrada de dado ao usuário |
| `console.log()` | Exibe uma mensagem de saída no console |
| `if` | Executa um bloco de código se a condição for verdadeira |
| `if / else if / else` | Testa múltiplas condições em sequência |
| `switch / case` | Seleciona um bloco de código com base no valor de uma variável |
| `while` | Repete um bloco enquanto a condição for verdadeira |
| `do while` | Executa o bloco ao menos uma vez e repete enquanto a condição for verdadeira |
| `for` | Repete um bloco um número determinado de vezes |

---

## 📄 arquivo1.js — Sistema de Notas da Sala de Aula

### 🎯 Objetivo
Calcular a média de um aluno a partir de duas notas digitadas e informar se ele foi **Aprovado**, está em **Recuperação** ou foi **Reprovado**.

### 📥 Entradas
- Primeira nota do aluno
- Segunda nota do aluno

### 📤 Saídas
- Média calculada
- Status do aluno (Aprovado, Recuperação ou Reprovado)

### ⚙️ Estruturas utilizadas
- `if` — verifica se a média é maior ou igual a 7 (aprovado)
- `if else if` — verifica se a média é maior ou igual a 5 (recuperação)
- `else` — caso contrário, o aluno está reprovado

### 📌 Regras de negócio
| Média | Situação |
|---|---|
| >= 7 | Aprovado |
| >= 5 e < 7 | Em Recuperação |
| < 5 | Reprovado |

---

## 📄 arquivo2.js — Cardápio da Fila da Merenda Escolar

### 🎯 Objetivo
Informar o cardápio do dia da merenda escolar com base no dia da semana digitado pelo usuário.

### 📥 Entradas
- Número do dia da semana (1 a 5)

### 📤 Saídas
- Nome do prato servido no dia correspondente

### ⚙️ Estruturas utilizadas
- `switch / case` — seleciona o cardápio conforme o número do dia digitado
- `default` — exibido quando o número não corresponde a nenhum dia válido

### 📌 Cardápio da semana
| Dia | Prato |
|---|---|
| 1 — Segunda | Arroz, feijão e carne de panela |
| 2 — Terça | Macarronada com salsicha |
| 3 — Quarta | Feijoada escolar e farofa |
| 4 — Quinta | Estrogonofe de frango e batata palha |
| 5 — Sexta | Cachorro-quente e suco de uva |

---

## 📄 arquivo3.js — Sistema de Locação de Livros da Biblioteca

### 🎯 Objetivo
Simular o processo de locação de livros de uma biblioteca escolar, controlando o limite máximo de empréstimos por aluno.

### 📥 Entradas
- Opção do menu (1 para alugar, 2 para sair)
- Nome do livro desejado
- Confirmação do aluguel (s/n)

### 📤 Saídas
- Confirmação do empréstimo
- Aviso quando o limite de livros for atingido
- Total de livros com o aluno ao encerrar

### ⚙️ Estruturas utilizadas
- `do while` — exibe o menu e repete o processo enquanto o usuário não escolher sair
- `while` — aguarda a confirmação do aluguel
- `if / else` — trata a resposta de confirmação (s ou n)

### 📌 Regras de negócio
- O aluno pode alugar no **máximo 3 livros** simultaneamente
- Se o limite for atingido, uma mensagem de aviso é exibida
- O sistema permanece aberto até o usuário digitar a opção **2 (Sair)**

---

## 📄 arquivo4.js — Sistema de Chamada da Sala de Aula

### 🎯 Objetivo
Realizar a chamada de todos os alunos de uma turma e exibir o total de presentes e ausentes ao final.

### 📥 Entradas
- Quantidade de alunos matriculados
- Resposta de presença para cada aluno (s/n)

### 📤 Saídas
- Status de cada aluno durante a chamada
- Resumo final com total de presentes e ausentes

### ⚙️ Estruturas utilizadas
- `for` — percorre todos os alunos da turma, do primeiro ao último
- `if / else` — classifica cada aluno como presente ou ausente

### 📌 Fluxo do programa
1. O professor informa o total de alunos
2. Para cada aluno, responde se está presente ou ausente
3. O sistema exibe o resumo completo ao final da chamada

---

## 📄 arquivo5.js — Torneio Esportivo da Escola

### 🎯 Objetivo
Simular uma partida esportiva entre dois times da escola, registrando gols período a período e anunciando o vencedor ao final.

### 📥 Entradas
- Nome dos dois times
- Time que marcou o gol em cada um dos 5 períodos (1, 2 ou 0 para nenhum)

### 📤 Saídas
- Placar atualizado após cada período
- Resultado final com o nome do vencedor ou empate

### ⚙️ Estruturas utilizadas
- `for` — controla os 5 períodos da partida
- `if` — verifica se o time 1 marcou gol
- `if else if` — verifica se o time 2 marcou gol ou se não houve gol
- `if / else` — determina o vencedor ao fim do jogo

### 📌 Regras de negócio
- O jogo tem exatamente **5 períodos**
- O time com mais gols ao final é declarado vencedor
- Em caso de igualdade, o resultado é empate

---

## 📄 arquivo6.js — Controle de Material Escolar

### 🎯 Objetivo
Cadastrar materiais escolares por categoria no estoque e verificar se a quantidade total é suficiente para o mês.

### 📥 Entradas
- Número da categoria do material (1 a 4)
- Quantidade de itens a cadastrar
- Resposta para continuar ou encerrar o cadastro (s/n)

### 📤 Saídas
- Confirmação de cada categoria adicionada ao estoque
- Total de itens cadastrados
- Alerta sobre a situação do estoque (suficiente ou baixo)

### ⚙️ Estruturas utilizadas
- `while` — mantém o sistema ativo enquanto o usuário desejar continuar
- `switch / case` — identifica e processa cada categoria de material
- `if / else` — avalia se o estoque final é suficiente

### 📌 Categorias disponíveis
| Código | Categoria | Exemplos |
|---|---|---|
| 1 | Escrita | Caneta, lápis, borracha |
| 2 | Desenho | Régua, compasso, esquadro |
| 3 | Informática | Pen drive, mouse, fone |
| 4 | Higiene | Sabonete, álcool gel, papel |

---

## 📄 arquivo7.js — Inscrição em Atividades Extracurriculares

### 🎯 Objetivo
Gerenciar as inscrições dos alunos em atividades extracurriculares da escola por meio de um menu interativo.

### 📥 Entradas
- Opção do menu (1 — inscrever, 2 — ver total, 3 — sair)
- Nome do aluno
- Número da atividade escolhida (1 a 4)

### 📤 Saídas
- Confirmação da inscrição na atividade
- Lista dos dias disponíveis para a atividade
- Total de inscritos ao solicitar ou ao encerrar o sistema

### ⚙️ Estruturas utilizadas
- `do while` — mantém o menu ativo até o usuário escolher sair
- `if else if` — identifica qual atividade foi escolhida pelo aluno
- `for` — exibe os dias disponíveis para a atividade selecionada

### 📌 Atividades disponíveis
| Código | Atividade |
|---|---|
| 1 | Teatro |
| 2 | Robótica |
| 3 | Música |
| 4 | Esporte |

> **Dias disponíveis para todas as atividades:** Segunda, Quarta e Sexta-feira

---

## 📄 arquivo8.js — Cálculo de Frequência do Aluno

### 🎯 Objetivo
Registrar a presença de um aluno dia a dia durante o mês, calcular seu percentual de frequência e orientar a coordenação pedagógica sobre as medidas necessárias.

### 📥 Entradas
- Nome do aluno
- Total de dias letivos do mês
- Presença ou ausência em cada dia letivo (s/n)
- Confirmação de emissão do boletim (s/n)

### 📤 Saídas
- Registro diário de presença ou falta
- Percentual de frequência calculado
- Classificação da situação do aluno
- Orientação da coordenação pedagógica
- Lista de faltas contabilizadas

### ⚙️ Estruturas utilizadas
- `while` — percorre cada dia letivo do mês para registrar presença
- `do while` — solicita confirmação de emissão do boletim até resposta válida
- `for` — lista cada falta registrada no mês
- `if / else if / else` — classifica o percentual de frequência
- `switch / case` — define a orientação da coordenação conforme a situação

### 📌 Classificação da frequência
| Frequência | Situação | Ação da Coordenação |
|---|---|---|
| >= 75% | Regular | Nenhuma ação necessária |
| >= 50% e < 75% | Baixa | Reunião com responsáveis |
| < 50% | Crítica | Encaminhar ao Conselho Tutelar |

> **Observação:** A Lei de Diretrizes e Bases (LDB) exige frequência mínima de **75%** para aprovação do aluno.

---

## 📋 Resumo Geral dos Arquivos

| Arquivo | Tema | Comandos principais |
|---|---|---|
| arquivo1.js | Notas da Sala de Aula | `if`, `if else if` |
| arquivo2.js | Cardápio da Merenda | `switch case` |
| arquivo3.js | Locação de Livros | `do while`, `while`, `if else` |
| arquivo4.js | Chamada da Turma | `for`, `if else` |
| arquivo5.js | Torneio Esportivo | `for`, `if`, `if else if` |
| arquivo6.js | Material Escolar | `while`, `switch case`, `if else` |
| arquivo7.js | Atividades Extracurriculares | `do while`, `if else if`, `for` |
| arquivo8.js | Frequência do Aluno | `while`, `do while`, `for`, `if else if`, `switch case` |

---

*Documentação criada para a disciplina de Lógica de Programação — Nível Iniciante.*
