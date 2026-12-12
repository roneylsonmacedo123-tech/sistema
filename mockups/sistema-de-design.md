# Sistema de design — GestãoCred

Decidido com o dono em 12/12/2026. Toda tela segue este documento; tela que
precise contrariá-lo pergunta antes (o sistema está errado, ou é exceção daquela tela).
Página que mostra tudo isto: `mockups/00-sistema-de-design.html`.

## Identidade
- **Nome:** GestãoCred.
- **Inspiração:** o *estilo* de apps de banco digitais (roxo, limpo, cantos
  arredondados, valores em destaque). Nunca logotipo, nome ou desenho de outra marca.
- **Logotipo:** `mockups/marca/gestaocred-logo.png` (horizontal, fornecido pelo dono).
- **Ícone:** `mockups/marca/gestaocred-icone.png` (512×512, recortado do logotipo) —
  aba do navegador e atalho na tela inicial do celular.

## Tom
Leve e moderno, de ferramenta pessoal. Frases curtas, em segunda pessoa
("Você entrou"), sem jargão.

## Tema
**Só claro.** Cores registradas por papel, para o escuro poder entrar depois sem
refazer telas.

## Paleta (valores exatos)
| Papel | Cor | Uso |
| --- | --- | --- |
| `principal` | `#6003D4` | botão principal, cabeçalho, links, destaque (o roxo do "Cred" do logotipo) |
| `principal-escuro` | `#2D046E` | títulos, valores grandes, botão pressionado (o roxo do "Gestão") |
| `principal-claro` | `#EFE7FC` | fundo de item selecionado, realce suave |
| `fundo` | `#F7F7FA` | fundo das páginas |
| `cartao` | `#FFFFFF` | cartões e campos |
| `texto` | `#1F1B2D` | texto comum |
| `texto-suave` | `#6B6680` | legendas, datas, informação secundária |
| `borda` | `#E6E4EE` | contorno de cartão e campo |
| `ok` | `#15803D` | pago, em dia |
| `alerta` | `#B45309` | vence hoje |
| `erro` | `#B91C1C` | atrasado, erro |
| `faixa-teste` | `#FDE047` com texto `#1F1B2D` | faixa "AMBIENTE DE TESTES" |

Contraste conferido (mínimo 4,5 para texto comum): branco sobre `principal` 8,5;
`texto` sobre `fundo` 15,6; `texto-suave` sobre `cartao` 5,3; branco sobre `ok` 5,0,
`alerta` 5,0 e `erro` 6,5.

## Tipografia
- **Fonte do próprio aparelho:** `system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
  Nada baixado da internet.
- **Números de dinheiro:** `font-variant-numeric: tabular-nums` (todos da mesma largura,
  alinhados na coluna).
- **Escala:** 13 (legenda) · 15 (texto) · 17 (destaque de cartão) · 20 (título de seção) ·
  24 (título de página) · 32 (valor principal do topo). Peso 400, 600 e 700.

## Densidade e forma
- **Confortável, em cartões.** Uns 5 ou 6 cartões por tela no celular.
- Espaçamento em múltiplos de 4: 4 · 8 · 12 · 16 · 24 · 32.
- Margem lateral da página: 16.
- Cantos: cartão 16 · campo 12 · botão totalmente arredondado (pílula) · etiqueta (chip) pílula.
- Área de toque mínima: 44 de altura.
- Sombra: só uma, leve, em cartão (`0 1px 2px rgba(31,27,45,.06)`).

## Componentes
- **Botão principal:** fundo `principal`, texto branco 600; pressionado `principal-escuro`;
  desligado com 50% de opacidade.
- **Botão secundário:** fundo branco, borda 2 e texto `principal`.
- **Campo:** fundo `cartao`, borda `borda`, rótulo acima em 13/600; em foco, borda
  `principal`; com erro, borda e mensagem em `erro` abaixo.
- **Etiqueta de situação:** pílula com fundo `ok` / `alerta` / `erro`, texto branco 700, 12.
- **Topo da página:** faixa `principal` com o valor principal em 32/700 branco.
- **Mensagem de erro de formulário:** caixa com fundo `#FEF2F2`, borda `erro`, texto `erro`.
