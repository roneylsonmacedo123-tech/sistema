// O relógio do login (spec 001, RN-3): a sessão acaba com 7 DIAS desde a
// entrada OU 24 HORAS sem uso — o que vier primeiro. Combinado com o dono:
// prático no celular do dia a dia, e se o aparelho for perdido, depois de um
// dia parado o site já pede a senha.
//
// O Supabase gratuito não faz isso sozinho, por isso a regra mora aqui.

const UMA_HORA = 60 * 60 * 1000;
export const LIMITE_DESDE_A_ENTRADA = 7 * 24 * UMA_HORA;
export const LIMITE_SEM_USO = 24 * UMA_HORA;

// Nome do cookie que guarda o horário do último uso, neste aparelho.
export const COOKIE_ULTIMO_USO = "gc_ultimo_uso";

export type Relogio = {
  entrouEm: number | null; // quando a senha foi digitada (milissegundos)
  ultimoUso: number | null; // último pedido feito ao site
  agora: number;
};

// Devolve o motivo do fim da sessão, ou null se ela ainda vale.
export function sessaoExpirou({ entrouEm, ultimoUso, agora }: Relogio):
  | "sete-dias"
  | "sem-uso"
  | null {
  // Sem saber quando entrou, ou sem registro de uso, não dá para garantir a
  // regra — na dúvida, pede a senha de novo (é o lado seguro).
  if (entrouEm === null || ultimoUso === null) return "sem-uso";

  // Horário "no futuro" só acontece se alguém mexeu no cookie: não vale.
  if (ultimoUso > agora + UMA_HORA) return "sem-uso";

  if (agora - entrouEm >= LIMITE_DESDE_A_ENTRADA) return "sete-dias";
  if (agora - ultimoUso >= LIMITE_SEM_USO) return "sem-uso";
  return null;
}

// O "crachá" do Supabase traz, assinado por ele, quando a senha foi digitada
// (campo "amr"). É a fonte confiável do "entrou em": ninguém consegue alterar.
export function momentoDaEntrada(claims: { amr?: unknown } | null | undefined): number | null {
  const metodos = Array.isArray(claims?.amr) ? claims.amr : [];
  const momentos = metodos
    .map((m) => (typeof m?.timestamp === "number" ? m.timestamp * 1000 : null))
    .filter((t): t is number => t !== null);
  return momentos.length ? Math.max(...momentos) : null;
}

export function lerUltimoUso(valor: string | undefined): number | null {
  const numero = Number(valor);
  return valor && Number.isFinite(numero) ? numero : null;
}
