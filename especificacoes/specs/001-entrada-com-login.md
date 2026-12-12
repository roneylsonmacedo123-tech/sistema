# Spec 001 — Entrada com login

**Status:** implementada (12/12/2026)
**Data:** 2026-12-12
**Backlog:** item 1

## Objetivo
Garantir que só o dono consiga ver e mexer nos dados dos clientes, mesmo com o
site tendo link público.

## Escopo
- Tela de entrada em português: e-mail, senha, botão "Entrar" e link "Esqueci minha senha".
- Toda página do site exige login; quem não está logado é levado à tela de entrada.
- Sessão de até **7 dias** no mesmo aparelho, encerrada antes se ficar **1 dia sem uso**.
- "Esqueci minha senha": envia ao e-mail do dono um link para criar senha nova, e a
  tela para digitar a senha nova.
- Botão "Sair" visível em toda página logada.
- Página inicial logada provisória ("Você entrou"), até o painel geral (item 6) existir.
- Supabase de **testes** configurado: cadastro desligado, conta do dono criada pelo
  painel.
- **Mudança decidida pelo dono em 12/12/2026:** o Supabase passou a exigir serviço de
  e-mail próprio (SMTP) para editar o texto do e-mail. Até a publicação, o e-mail de
  recuperação é o **padrão do Supabase, em inglês**, e o link só funciona **no mesmo
  navegador** que pediu. **Pendência da publicação:** ligar SMTP próprio (ex.: Resend),
  com o e-mail em português e link que funciona em qualquer aparelho (o programa já
  aceita esse formato — `programa/src/app/auth/confirmar/route.ts`).

## Fora de escopo
- Cadastro de novas contas pelo site (nunca, por decisão do dono).
- Código no celular / verificação em duas etapas (descartado no levantamento; pode
  entrar depois sem refazer este item).
- Entrar com Google ou outra conta.
- Trocar e-mail ou senha estando logado (página de "minha conta") — se fizer falta,
  vira item novo do backlog.
- Publicação na Vercel e Supabase real (`numeradocsmax-prod`) — etapa de entrega à parte.
- Qualquer tabela de dados de clientes (vem nos itens 2 em diante).

## Premissas
- premissa: o Supabase já freia sozinho muitas tentativas seguidas de senha; não há bloqueio próprio.
- premissa: a regra de "1 dia sem uso" é feita pelo próprio site, porque o plano gratuito do Supabase não a oferece.
- premissa: a conta do dono é criada uma única vez, pelo painel do Supabase, com orientação do agente.
- premissa: o e-mail de recuperação sai pelo envio padrão do Supabase (limite baixo de e-mails por hora no plano gratuito, suficiente para uma pessoa).

## Fluxos

**F1 — Entrar**
1. O dono abre qualquer endereço do site.
2. Não está logado → vai para a tela de entrada.
3. Digita e-mail e senha e toca em "Entrar".
4. Certo → vai para a página que tinha pedido (ou para a inicial).
- *Torto:* e-mail ou senha errados → a mesma tela, com a mensagem "E-mail ou senha
  incorretos." e o e-mail ainda preenchido. Nunca diz qual dos dois errou.
- *Torto:* muitas tentativas seguidas → "Muitas tentativas. Espere alguns minutos e tente de novo."
- *Torto:* sem internet / Supabase fora → "Não foi possível conectar. Confira a internet e tente de novo."

**F2 — Continuar logado**
1. O dono volta ao site no mesmo aparelho.
2. Entrou há menos de 7 dias **e** usou há menos de 1 dia → entra direto.
- *Torto:* passou 1 dia sem uso ou 7 dias desde a entrada → tela de entrada, com o
  aviso "Sua sessão expirou. Entre de novo."

**F3 — Esqueci minha senha**
1. Na tela de entrada, toca em "Esqueci minha senha".
2. Digita o e-mail e toca em "Enviar link".
3. Vê sempre a mesma resposta: "Se este e-mail tiver conta, você vai receber um link em alguns minutos."
4. Abre o e-mail, toca no link → tela "Criar senha nova" (senha + repetir senha).
5. Salva → entra logado, com o aviso "Senha alterada."
- *Torto:* link vencido ou já usado → "Este link não vale mais. Peça um novo." com botão para voltar.
- *Torto:* as duas senhas não batem, ou senha curta → aviso na própria tela, nada é salvo.

**F4 — Sair**
1. O dono toca em "Sair" → a sessão acaba naquele aparelho → tela de entrada com "Você saiu."

## Dados
Nenhuma tabela nova do programa. Usa só o cadastro de contas do próprio Supabase
(e-mail e senha guardada de forma protegida — o programa nunca vê a senha).
O site guarda no aparelho só o "crachá" da sessão (cookie) e o horário do último uso.

## Estados da interface
- **Tela de entrada vazia:** campos em branco, botão "Entrar".
- **Carregando:** botão vira "Entrando…" e não aceita segundo toque.
- **Erro:** mensagem em vermelho acima do botão (textos nos fluxos), campos mantidos (menos a senha).
- **Sucesso:** vai para a página pedida.

## Regras de negócio
- RN-1: nenhuma página, exceto entrada, "esqueci minha senha" e "criar senha nova", abre sem login.
- RN-2: cadastro pelo site é impossível — desligado no Supabase, e não existe tela para isso.
- RN-3: sessão termina com **7 dias** desde a entrada OU **24 horas** sem uso, o que vier primeiro.
- RN-4: mensagem de erro de login nunca revela se o e-mail existe.
- RN-5: senha nova com no mínimo **8 caracteres**.
- RN-6: a faixa "AMBIENTE DE TESTES" continua aparecendo também na tela de entrada.

## Critérios de aceite
- CA-1: sem login, abrir `/` leva à tela de entrada.
- CA-2: e-mail e senha corretos → entra e vê "Você entrou" e o botão "Sair".
- CA-3: senha errada → "E-mail ou senha incorretos.", e o e-mail continua preenchido.
- CA-4: tocar em "Sair" → volta à entrada; voltar no navegador não mostra a página logada.
- CA-5: último uso há mais de 24 h → pede login de novo com "Sua sessão expirou." (conferido por teste automático da regra, sem esperar um dia).
- CA-6: entrada há mais de 7 dias, mesmo com uso diário → pede login de novo (idem).
- CA-7: "Esqueci minha senha" com o e-mail do dono → chega o e-mail (padrão do Supabase, em inglês, até a publicação); o link, aberto no mesmo navegador, leva a "Criar senha nova"; a senha nova funciona e a antiga não.
- CA-8: "Esqueci minha senha" com e-mail qualquer → mesma resposta do CA-7, e nenhum e-mail chega.
- CA-9: no painel do Supabase de testes, "Allow new users to sign up" está desligado.
- CA-10: tudo funciona no celular (tela de 360 px de largura sem rolar para o lado).

## Questões em aberto
(nenhuma)
