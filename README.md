# Calculadora de IMC (Índice de Massa Corporal)

## Descrição

Aplicação Node.js em terminal que calcula o Índice de Massa Corporal (IMC) e classifica o resultado em categorias de saúde. O programa valida entradas, aceita múltiplos formatos de altura (centímetros ou metros com vírgula/ponto) e retorna feedback imediato sobre a classificação.

## Características

- **Cálculo de IMC** usando a fórmula peso ÷ (altura²)
- **Validação de entrada**: detecta texto, valores negativos e campos vazios
- **Conversão automática de unidades**: aceita altura em centímetros (`177`) ou metros (`1,77` / `1.77`)
- **Classificação em 6 categorias** clínicas (Abaixo do peso, Normal, Sobrepeso, Obesidade grau 1/2/3)
- **Lógica de faixas sem buracos**: cada valor de IMC cai em exatamente uma categoria
- **Interface interativa** via terminal, usando o módulo nativo `readline`

## Tecnologias

- Node.js (v22+)
- JavaScript (ES6)
- Módulo nativo `readline`

## Como rodar

Pré-requisito: Node.js instalado ([nodejs.org](https://nodejs.org/)).

```bash
node src/imc.js
```

O programa pergunta peso (kg) e altura, nessa ordem. Depois exibe o IMC calculado e a classificação.

### Exemplos de entrada aceitos

| Entrada | Interpretação |
|---|---|
| `70` (peso) | 70 kg |
| `1,77` (altura) | 1.77 m (formato PT-BR) |
| `1.77` (altura) | 1.77 m (formato internacional) |
| `177` (altura) | Convertido automaticamente para 1.77 m (assume centímetros) |

### Exemplos de entrada rejeitados

| Entrada | Motivo |
|---|---|
| `-70` | Peso negativo é fisicamente impossível |
| `0` | Peso/altura zero é fisicamente impossível |
| `abc` | Não é um número |
| (vazio) | Não é um número |

## Estrutura do código (`src/imc.js`)

- **`IMC`**: objeto com a função de cálculo matemático
- **`perguntasIMC`**: array com as duas perguntas (peso, altura) e suas regras de conversão
- **`perguntar(indice)`**: função recursiva que percorre as perguntas e valida cada resposta
- **`calcularEExibirResultado()`**: executa o cálculo final e a classificação

## Decisões de design

### Recursão em vez de loop
`readline.question()` é assíncrono — não bloqueia esperando a digitação. Um `for` comum terminaria todas as iterações antes de qualquer resposta chegar, fazendo as perguntas aparecerem todas de uma vez, fora de ordem. A recursão resolve isso: a próxima pergunta só é feita depois que a resposta atual chega, porque a chamada seguinte está dentro do próprio callback.

### Validação dupla (isNaN + valor <= 0)
`isNaN` cobre entradas não-numéricas (texto, campo vazio). Isoladamente, ele não cobre números negativos ou zero, que são numericamente válidos mas fisicamente impossíveis para peso ou altura — por isso as duas condições são combinadas com `||`.

### Detecção de unidade por separador decimal
A altura aceita três formatos de entrada. A regra: se a string não contém nem vírgula nem ponto, assume-se que é um valor em centímetros e divide-se por 100. Testar os dois separadores (`,` e `.`) evita o caso de um valor já em metros (formato internacional com ponto) ser interpretado erroneamente como centímetros.

### Classificação sem buracos
Ao invés de escrever cada faixa com limite inferior e superior explícitos (o que exige manter vários números sincronizados e é fácil de gerar lacunas), cada bloco `else if` testa apenas o limite superior. O limite inferior fica implícito: se o código chegou até aquele bloco, é porque todas as condições anteriores já falharam. Isso elimina estruturalmente a possibilidade de um valor de IMC ficar sem categoria.

## Testes

A bateria de testes está documentada em [`tests/casos-teste.md`](tests/casos-teste.md), cobrindo casos comuns, casos de borda (limites entre categorias) e entradas inválidas.

## Possíveis melhorias futuras

- Persistir histórico de cálculos em arquivo
- Testes automatizados (Jest/Mocha)
- Suporte a outras faixas de referência (ex: OMS por idade/sexo)
- Interface web (Express) como alternativa ao terminal

## Autor

Jaques — estudante de Segurança da Informação, em transição de carreira para SOC/GRC.
Projeto desenvolvido como exercício prático de lógica condicional, recursão e validação de entrada em JavaScript/Node.js.
