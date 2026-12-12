# numeraDocsMax — controle de empréstimos a clientes

## O que é
Programa de uso pessoal do dono do projeto para registrar a quem ele empresta
dinheiro, quanto cada pessoa deve, quanto já pagou, quanto os juros somaram e
quem está atrasado. É um site com login (uma conta só, a do dono), aberto no
navegador do computador ou do celular. Quem mantém o projeto **não programa**:
toda decisão é apresentada em linguagem comum e aprovada por ele.

## Stack e por quê
| Peça | Escolha |
| --- | --- |
| Linguagem | TypeScript, Node 26 |
| Telas | Next.js (App Router) + Tailwind, em `programa/` |
| Dados e login | Supabase (Postgres + Auth), **dois projetos**: testes e real |
| Testes | Vitest, com os testes ao lado do código |
| Publicação | GitHub (repositório fechado) ligado à Vercel |

**Motivo:** o dono escolheu Vercel e Supabase; Next.js é o modelo nativo da
Vercel, e o login do Supabase com regra de acesso no banco protege o dado real
mesmo se uma tela tiver erro.
**Ficou de fora:** HTML puro (login e proteção feitos à mão), banco local em
Docker (pesado no Windows), Python/servidor próprio, planilha/AppSheet.

## Comandos
Todos rodam **dentro de `programa/`**.

| O quê | Comando |
| --- | --- |
| Instalar as dependências | `npm install` |
| Rodar o programa (ambiente de testes) | `npm run dev` → http://localhost:3000 |
| Rodar as conferências automáticas | `npm test` |
| Conferir o estilo do código | `npm run lint` |
| Montar a versão de publicação | `npm run build` |

## Onde ficam as coisas
- `programa/` — o código do site; testes ao lado do arquivo que cobrem (`*.test.ts`).
- `programa/src/lib/` — regras sem tela (contas de juros, ambiente).
- `programa/supabase/` — estrutura do banco (migrações), quando existir.
- `especificacoes/backlog.md` — a lista do que está previsto; `backlog.html` é o painel dela.
- `especificacoes/specs/` — uma spec por funcionalidade (`NNN-assunto.md`).
- `mockups/` — rascunhos de tela e páginas para quem não lê código; `00-indice.html` é a capa.
- `mockups/requisitos/01-mapa-do-entendimento.html` — o que ficou combinado na fundação.
- `dados-exemplo/` — só massa inventada, com procedência no README.
- `abrir/abrir-dev.bat` — dois cliques abrem o programa em modo de testes (porta 3000).
- `.claude/skills/` — o pacote de skills; `.claude/settings.json` — a cerca do agente.

## O combinado com quem usa
Levantamento da fundação (2026-12-11). Detalhe em `mockups/requisitos/01-mapa-do-entendimento.html`.

- **Taxa mensal escolhida em cada empréstimo** (10%, 20%, 30% ou outra). O cliente não tem taxa própria.
- **Empréstimo de pagamento único:** juros vencem **todo mês** sobre o valor emprestado
  (R$ 1.000 a 20% → R$ 200/mês). No vencimento o cliente quita tudo, ou paga só os
  juros e o empréstimo **renova por mais um mês**.
- **Empréstimo parcelado:** total **fechado no começo** (R$ 1.000 a 20% por 3 meses
  = R$ 1.600) e dividido em parcelas.
- **Pagamento parcial** (mais que os juros, menos que o total): o excedente abate a
  dívida, e **o dono escolhe na hora** entre *recalcular os juros* sobre o que sobrou
  ou *manter os juros* do valor original. A escolha fica guardada em cada pagamento.
- **Mês sem pagamento:** os juros ficam devidos e **se somam mês a mês, sem juros
  sobre juros** (R$ 1.000 + 200 + 200).
- **Sem multa.** Atraso só fica marcado, com os dias contados.
- **Cobrança:** botão "Cobrar" abre o WhatsApp com a mensagem pronta; **quem envia é
  sempre o dono**. O programa nunca manda mensagem sozinho.
- **Aba "A receber hoje"** (pedida na confirmação do backlog): tudo o que vence no
  dia, com nome, valor, botão "Cobrar" e botão "Marcar como pago".
- Premissas (inferidas, não derrubadas): telas boas no celular; cliente tem só nome,
  telefone e observação; vencimento do pagamento único no mesmo dia do mês do
  empréstimo; extrato em PDF gerado na hora, nunca guardado no projeto.

## Regras duras
- O agente trabalha **dentro desta pasta**. Sair dela é pedido do usuário, com
  caminho e tarefa nomeados, e vale só para aquela tarefa.
- **Segredo mora no arquivo de ambiente** (`programa/.env.development.local` para
  testes; os valores reais só no painel da Vercel), nunca no código, nunca no chat,
  nunca no histórico. O agente não lê nem escreve esses arquivos: variável nova entra
  só com o **nome** no `programa/.env.example`, e o dono preenche o valor.
  **Arquivo de ambiente novo entra no `.gitignore` E no `.claude/settings.json`
  (ler e escrever), no mesmo commit** — as duas listas precisam bater, senão o
  arquivo fica fora do GitHub mas o agente ainda consegue ler a chave.
- **Dado real de cliente não entra no repositório de jeito nenhum** — nem em teste,
  nem em mockup, nem em print. Massa de teste é inventada.
- **Desenvolvimento e produção não compartilham** banco, configuração nem chave.
  Dois projetos no Supabase: `roneylsonmacedo123-tech's Project` (testes, região West US — nome e região mantidos por escolha do dono) e `numeradocsmax-prod`
  (real). Nenhuma migração ou comando que apaga aponta para produção sem decisão
  dita na hora. O ambiente aparece na tela (faixa "AMBIENTE DE TESTES").
- **Dinheiro sempre em centavos inteiros**, e as contas de juros num lugar só
  (`programa/src/lib/`), coberto por teste com os exemplos do dono.
- **Toda tabela do banco nasce com regra de acesso (RLS)** permitindo só a conta do
  dono. Cadastro de novas contas fica **desligado** no Supabase.
- **Nenhum commit sem "sim" expresso**, um por etapa lógica, em branch (o commit
  fundador foi a única exceção). Nada de `--no-verify`.

## Modo de trabalho (pedido do dono em 12/12/2026)
O dono quer **objetividade e autonomia**: menos perguntas, o agente decide o que é
técnico ou de processo e **relata** depois. Vale para toda sessão.
- **O agente decide sozinho:** escolhas técnicas, divisão em etapas, qual revisão
  fazer e as correções que ela pedir, organização de arquivos, pequenos ajustes de
  texto em português.
- **Gravar e enviar continua com "sim" expresso, mas AGRUPADO:** um único pedido no
  fim de cada bloco de trabalho, listando os commits, a junção à `main` e o envio ao
  GitHub fechado — em vez de uma pergunta por commit.
- **O agente ainda pergunta (uma pergunta, lista numerada, opção 1 recomendada):**
  regra de dinheiro/juros/prazos; mudança relevante no que o dono vê ou faz; aprovação
  visual de tela nova; custo; publicar o site / mexer no banco real; qualquer coisa
  com senha, chave ou dado real de cliente.
- Conferir na tela continua sendo do dono, com roteiro curto (o essencial + um
  caminho torto).

## Convenções
- Idioma: código, nomes, comentários, mensagens de commit e telas em **português do Brasil**.
- Commit: prefixo convencional + descrição em português (`feat:`, `fix:`,
  `refactor:`, `chore:`, `docs:`, `style:`, `test:`), corpo explicando o porquê.
- Branch de trabalho: `funcionalidade/<nome-curto>`, `correcao/<nome-curto>`.
- Comentário no código: **em português, explicando o porquê, nunca o quê.**
  Comentário que repete o que a linha já diz é ruído, e no dia em que a linha muda
  e ele não, passa a mentir. Comenta-se a decisão que não está escrita em lugar
  nenhum: por que este número, por que este caso é tratado à parte, de onde veio
  esta regra. Linguagem do dia a dia — quem lê pode não programar.

## O que já nos mordeu
- Next.js 16 com `cacheComponents`: página que lê `searchParams`/`cookies()` fora de
  `<Suspense>` derruba o `npm run build` ("runtime data during prerendering"). Ler
  num componente filho dentro de `<Suspense>` (ver `programa/src/app/entrar/page.tsx`).
- No Next.js 16 o antigo `middleware.ts` se chama `proxy.ts` (`programa/src/proxy.ts`).
- O site mora em `programa/`, não na raiz: todo comando `npm` roda lá dentro, e na
  Vercel o **Root Directory** precisa ser `programa` (passo a passo no README).
- O `create-next-app` gera `.gitignore` e `README.md` próprios dentro de `programa/`;
  os da raiz mandam, e os de dentro foram removidos para não haver duas verdades
  (o de dentro ignorava `.env*`, o que escondia também o `.env.example`).
- `vitest` recusa instalar com `@types/node@20`: os tipos do Node precisam seguir a
  versão em uso (`@types/node@^26`).
- O Next.js 16 mantém `programa/AGENTS.md` (recriado pelo `next dev`): ele avisa
  que a API mudou e manda ler `programa/node_modules/next/dist/docs/` antes de
  escrever código. Vale seguir.
