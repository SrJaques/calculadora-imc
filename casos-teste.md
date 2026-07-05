# Casos de Teste — Calculadora de IMC

Testes manuais realizados contra a lógica de `src/imc.js`, cobrindo casos comuns, casos de borda e entradas inválidas.

**Resultado**: 12/12 casos passando.

| # | Entrada (peso, altura) | Resultado Esperado | Resultado Real | O que este teste valida |
|---|---|---|---|---|
| 1 | `70`, `1,77` | IMC ≈ 22.34 — Peso normal | 22.34 — Peso normal ✅ | Caso comum, formato com vírgula |
| 2 | `60`, `1,60` | IMC ≈ 23.44 — Peso normal | 23.44 — Peso normal ✅ | Caso comum, outro par de valores |
| 3 | `18.5`, `100` (cm) | IMC = 18.5 no limite exato | 18.5 — Abaixo do peso ✅ | Borda: o próprio 18.5 pertence à categoria "abaixo do peso" |
| 4 | `18.51`, `100` | IMC = 18.51 | 18.51 — Peso normal ✅ | Confirma a transição correta logo após o limite |
| 5 | `29.95`, `100` | IMC = 29.95 — Sobrepeso | 29.95 — Sobrepeso ✅ | Bug corrigido: antes esse valor caía num buraco entre Sobrepeso e Obesidade grau 1 |
| 6 | `34.95`, `100` | IMC = 34.95 — Obesidade grau 1 | 34.95 — Obesidade grau 1 ✅ | Bug corrigido: antes caía num buraco entre grau 1 e grau 2 |
| 7 | `40`, `100` | IMC = 40 — Obesidade grau 3 | 40.00 — Obesidade grau 3 ✅ | Valor bem acima do limite superior, sem `if` explícito, cai corretamente no `else` |
| 8 | `70`, `1.77` (ponto, sem vírgula) | IMC ≈ 22.34 | 22.34 — Peso normal ✅ | Bug corrigido: antes era tratado como centímetro, gerando IMC de ~223000 |
| 9 | `-70`, `1,77` | Rejeitado como inválido | Rejeitado — "Valor inválido" ✅ | Peso negativo é fisicamente impossível |
| 10 | `setenta` (texto), `1,77` | Rejeitado como inválido | Rejeitado — "Valor inválido" ✅ | Texto no lugar de número (`isNaN`) |
| 11 | `70`, `abc` (texto) | Rejeitado como inválido | Rejeitado — "Valor inválido" ✅ | Mesmo teste do caso 10, na altura |
| 12 | `` (vazio), `1,77` | Rejeitado como inválido | Rejeitado — "Valor inválido" ✅ | Campo vazio também é barrado |

## Como esses bugs foram encontrados

Os casos 5, 6 e 8 não eram óbvios de imaginar antes de testar — foram descobertos rodando a lógica isoladamente contra vários valores e comparando o resultado esperado (calculado à mão) com o resultado real do código. Essa é a razão de existir uma bateria de testes: não validar só o caminho feliz, mas caçar ativamente onde a lógica pode falhar.
