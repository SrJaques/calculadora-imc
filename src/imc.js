const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/**
 * Objeto IMC: encapsula a lógica matemática do cálculo
 * Fórmula: peso (kg) / (altura (m) ^ 2)
 */
const IMC = {
    calcular: function(peso, altura) {
        return peso / (altura * altura);
    }
};

/**
 * Array de perguntas: define o fluxo e as conversões de entrada
 * Cada objeto tem:
 * - texto: a pergunta exibida ao usuário
 * - obterValor: função que converte a string digitada em número validado
 */
const perguntasIMC = [
    {
        texto: 'Qual é o seu peso em kg?',
        obterValor: function(resposta) {
            return parseFloat(resposta);
        }
    },
    {
        texto: 'Qual é a sua altura em metros?',
        obterValor: function(resposta) {
            // Detecta se o usuário digitou um separador decimal (vírgula ou ponto)
            const temSeparadorDecimal = resposta.includes(',') || resposta.includes('.');

            // Normaliza vírgula para ponto (padrão do JavaScript)
            const valorComPonto = resposta.replace(',', '.');
            let numero = parseFloat(valorComPonto);

            // Sem separador decimal, assume que é centímetro e converte pra metro
            // Exemplos: "177" -> 177/100 = 1.77m; "1,77" ou "1.77" -> 1.77m (sem divisão)
            if (!temSeparadorDecimal) {
                numero = numero / 100;
            }

            return numero;
        }
    }
];

const respostas = [];

/**
 * Função recursiva: avança pela array de perguntas
 * - Se chegou ao final (indice >= length), calcula e exibe o resultado
 * - Senão, faz a pergunta atual e chama a si mesma com indice+1 no callback
 *
 * A recursão é necessária porque readline.question() é assíncrono:
 * um for comum terminaria antes da primeira resposta chegar.
 */
function perguntar(indice) {
    if (indice >= perguntasIMC.length) {
        rl.close();
        calcularEExibirResultado();
        return;
    }

    rl.question(perguntasIMC[indice].texto + ' ', function(resposta) {
        const valor = perguntasIMC[indice].obterValor(resposta);

        // Validação dupla:
        // - isNaN: detecta entrada não-numérica (texto, campo vazio)
        // - valor <= 0: rejeita números fisicamente impossíveis (peso/altura não podem ser zero ou negativos)
        if (isNaN(valor) || valor <= 0) {
            console.log('Valor inválido. Digite um número maior que zero.');
            rl.close();
            return;
        }

        respostas.push(valor);
        perguntar(indice + 1);
    });
}

/**
 * Calcula o IMC e classifica em uma das 6 categorias clínicas.
 *
 * Estrutura de classificação sem buracos:
 * - Cada bloco else if testa só o limite superior
 * - O limite inferior fica implícito (herdado do else if anterior)
 * - Resultado: nenhum valor real de IMC fica sem categoria
 */
function calcularEExibirResultado() {
    const peso = respostas[0];
    const altura = respostas[1];

    const resultadoIMC = IMC.calcular(peso, altura);

    let classificacaoIMC = '';

    if (resultadoIMC <= 18.5) {
        classificacaoIMC = 'Abaixo do peso';
    } else if (resultadoIMC < 25) {
        classificacaoIMC = 'Peso normal';
    } else if (resultadoIMC < 30) {
        classificacaoIMC = 'Sobrepeso';
    } else if (resultadoIMC < 35) {
        classificacaoIMC = 'Obesidade grau 1';
    } else if (resultadoIMC < 40) {
        classificacaoIMC = 'Obesidade grau 2';
    } else {
        classificacaoIMC = 'Obesidade grau 3';
    }

    console.log('\nSeu IMC é: ' + resultadoIMC.toFixed(2));
    console.log('Classificação: ' + classificacaoIMC);
}

// Inicia o fluxo de perguntas a partir do índice 0 (peso)
perguntar(0);
