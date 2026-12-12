# numeraDocsMax — controle de empréstimos

Site de uso pessoal para acompanhar empréstimos a clientes: quem deve quanto,
quanto já pagou, quanto os juros somaram e quem está atrasado. Só o dono entra,
com e-mail e senha.

> **Situação:** fundação pronta. Nenhuma funcionalidade construída ainda — veja
> `especificacoes/backlog.md` (ou o painel `especificacoes/backlog.html`).

## O que precisa ter na máquina
- **Node 26** (confira com `node -v`).
- **Git**.
- Contas gratuitas em **GitHub**, **Vercel** e **Supabase** (só para publicar e para o banco).

## Jeito mais fácil de abrir (ambiente de testes)
Dois cliques em `abrir\abrir-dev.bat`. Ele confere o que precisa, sobe o
programa e abre o navegador em http://localhost:3000. Para parar, feche a
janela preta.

## Como rodar à mão (ambiente de testes)
1. Entrar na pasta do site e instalar as dependências:
   ```
   cd programa
   npm install
   ```
2. Copiar `programa/.env.example` para `programa/.env.development.local` e
   preencher com os dados do projeto **de testes** do Supabase
   (`roneylsonmacedo123-tech's Project`). Nunca com os do projeto real.
3. Rodar:
   ```
   npm run dev
   ```
   e abrir http://localhost:3000. A faixa amarela "AMBIENTE DE TESTES" no topo
   confirma que você não está mexendo nos dados reais.

## Conferências automáticas
```
cd programa
npm test
```

## Publicar na Vercel (primeira vez)
1. Na Vercel, **Add New → Project** e importe o repositório do GitHub.
2. Em **Root Directory**, escolha `programa` — o site não está na raiz, e sem
   isso a publicação falha.
3. Em **Environment Variables**, preencha os três nomes de `programa/.env.example`
   com os dados do projeto **real** do Supabase (`numeradocsmax-prod`), marcados
   só para **Production**, e com `NEXT_PUBLIC_AMBIENTE=producao`.
4. Para **Preview** (versões de teste que a Vercel gera), use os dados do projeto
   **de testes** (`roneylsonmacedo123-tech's Project`) e `NEXT_PUBLIC_AMBIENTE=desenvolvimento`.

## Onde ficam os dados
- **Testes:** projeto `roneylsonmacedo123-tech's Project` no Supabase, só com dados inventados.
- **Real:** projeto `numeradocsmax-prod` no Supabase. As chaves dele ficam **só
  no painel da Vercel** (variáveis de ambiente de produção), nunca neste repositório.
- Nenhum dado de cliente fica gravado nesta pasta.

## Mais
- `CLAUDE.md` — o combinado e as regras do projeto (lido pelo agente em toda sessão).
- `mockups/00-indice.html` — a capa com todas as páginas do projeto.
