# Backlog

O que está previsto para este projeto. Uma linha por funcionalidade, sem
detalhe — o detalhe de cada uma é a spec, escrita uma de cada vez em
`especificacoes/specs/`. Tirado do levantamento da fundação (2026-12-11).

Situação: **prevista → em spec → em construção → construída**. "Construída" só
depois que o dono viu funcionando na tela.

| # | Funcionalidade | O que ela entrega para quem usa | Situação |
| --- | --- | --- | --- |
| 1 | Entrada com login | Só o dono entra, com e-mail e senha; ninguém consegue criar conta pelo site | em construção — etapas 1 e 2 de 5 feitas (tela de entrada, entrar e sair); falta o relógio de 7 dias / 1 dia sem uso, "esqueci minha senha" e o acabamento no celular |
| 2 | Clientes | Cadastrar, editar e procurar clientes (nome, telefone, observação) | prevista |
| 3 | Empréstimos | Registrar empréstimo de pagamento único (juros mensais, renovável) ou parcelado (total fechado, dividido em parcelas), com a taxa escolhida naquele empréstimo | prevista |
| 4 | Pagamentos | Registrar o que entrou: quitação, só os juros (renova o mês) ou parcial, escolhendo na hora entre recalcular ou manter os juros | prevista |
| 5 | Ficha do cliente | Ver, por cliente, cada empréstimo: o que foi emprestado, o que já entrou, o que falta, os juros acumulados e o histórico de pagamentos | prevista |
| 6 | Painel geral | Ao abrir: quanto está emprestado, quanto falta receber, quanto está atrasado e quem está atrasado (há quantos dias) | prevista |
| 7 | Botão "Cobrar" | Abrir o WhatsApp com a mensagem de cobrança pronta (nome, valor, vencimento, atraso); quem envia é sempre o dono | prevista |
| 8 | A receber hoje | Uma aba com tudo o que vence no dia: nome do cliente, valor a receber, botão "Cobrar" e botão "Marcar como pago" | prevista |
| 9 | Extrato do cliente | Gerar o extrato de um cliente para imprimir ou salvar em PDF, para mostrar a ele quanto deve | prevista |

## Para uma versão seguinte (fora da primeira)

| # | Funcionalidade | Por que ficou para depois |
| --- | --- | --- |
| 10 | Envio automático de mensagens | Exige WhatsApp comercial pago e aprovação da Meta, e um erro na conta vira cobrança errada enviada sem o dono ver |
| 11 | Baixar cópia dos dados | O Supabase já guarda cópias automáticas; o botão é conforto, não urgência |

## O que esta lista não mostra

Ela é só a parte visível do trabalho. Em projeto real, algo em torno de um terço
do esforço vai em funcionalidade nova; o resto é correção, arrumação, proteção do
dado, publicação e registro do que mudou. Também fora da lista, mas necessários:
o **sistema de design** (antes da primeira tela), o **desenho do banco**
(antes da primeira funcionalidade que guarda dado) e a **primeira publicação** na
Vercel com o banco real.
