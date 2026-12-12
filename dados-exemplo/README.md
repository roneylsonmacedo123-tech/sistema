# Dados de exemplo

Esta pasta guarda **só massa de teste inventada**. Nenhum nome, telefone, CPF,
valor ou contrato de cliente de verdade entra aqui, nem "só para testar".

## Por que a regra é dura

O programa guarda dívidas de terceiros. Arquivo que entra no histórico (git) e
depois é apagado **continua no histórico** de toda cópia já feita. Um único
commit descuidado com dado real é vazamento permanente.

## Como a massa é feita

- Nomes **claramente inventados** (ex.: "Cliente Exemplo Silva", "Fulano de Teste").
- Telefones no formato `(00) 90000-0000`, que não existe.
- Valores redondos e fáceis de conferir de cabeça (R$ 1.000 a 20% = R$ 200).

## Conjuntos

| Arquivo | O que é | Como foi gerado | O que exercita |
| --- | --- | --- | --- |
| _(nenhum ainda)_ | | | |

Cada conjunto novo entra nesta tabela **no mesmo commit** em que o arquivo entra.
Massa sem procedência declarada aqui é tratada como suspeita.
