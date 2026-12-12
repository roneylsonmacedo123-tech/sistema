// Regras do login que não dependem de tela nem de banco — ficam aqui para
// poderem ser conferidas por teste automático (login.test.ts).
// Fonte: especificacoes/specs/001-entrada-com-login.md

// Páginas que abrem SEM login (RN-1). Todo o resto exige estar logado.
const ROTAS_PUBLICAS = ["/entrar", "/esqueci-senha", "/nova-senha", "/auth"];

export function ehRotaPublica(caminho: string): boolean {
  return ROTAS_PUBLICAS.some(
    (rota) => caminho === rota || caminho.startsWith(`${rota}/`),
  );
}

// Para onde mandar depois de entrar. Só aceita caminho DENTRO do próprio site:
// sem isso, alguém poderia mandar um link "entrar?voltar=https://site-falso"
// e, depois do login, a pessoa cairia numa página de fora achando que é a nossa.
export function destinoSeguro(valor: unknown): string {
  if (typeof valor !== "string") return "/";
  if (!valor.startsWith("/") || valor.startsWith("//") || valor.startsWith("/\\")) return "/";
  if (ehRotaPublica(valor)) return "/";
  return valor;
}

// O que o Supabase devolve quando o login falha (só o que nos interessa).
export type FalhaDeLogin = { status?: number; code?: string; name?: string } | null;

// Traduz a falha para a frase que aparece na tela.
// RN-4: nunca dizer se o erro foi no e-mail ou na senha — isso ajudaria um
// estranho a descobrir qual e-mail tem conta.
export function mensagemDeErroDoLogin(falha: FalhaDeLogin): string {
  if (!falha) return "Não foi possível entrar. Tente de novo.";

  if (falha.status === 429 || falha.code?.includes("rate_limit")) {
    return "Muitas tentativas. Espere alguns minutos e tente de novo.";
  }

  // Sem internet ou Supabase fora do ar: a biblioteca marca como "retryable"
  // (dá para tentar de novo) ou devolve status 0 / 5xx.
  if (
    falha.name === "AuthRetryableFetchError" ||
    falha.status === 0 ||
    (falha.status !== undefined && falha.status >= 500)
  ) {
    return "Não foi possível conectar. Confira a internet e tente de novo.";
  }

  return "E-mail ou senha incorretos.";
}
