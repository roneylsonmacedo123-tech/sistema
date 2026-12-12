// Regras da senha nova (spec 001, fluxo F3 e RN-5).

export const TAMANHO_MINIMO_DA_SENHA = 8;

// Confere antes de mandar ao Supabase — o aviso aparece na hora, na tela.
export function problemaNaSenhaNova(senha: string, repetida: string): string | null {
  if (senha.length < TAMANHO_MINIMO_DA_SENHA) {
    return `Use pelo menos ${TAMANHO_MINIMO_DA_SENHA} caracteres.`;
  }
  if (senha !== repetida) return "As duas senhas não estão iguais.";
  return null;
}

// Traduz a recusa do Supabase ao salvar a senha nova.
export function mensagemDeErroDaSenhaNova(falha: { code?: string; status?: number } | null): string {
  if (falha?.code === "same_password") return "A senha nova precisa ser diferente da atual.";
  if (falha?.code === "weak_password") return "Essa senha é fraca demais. Misture letras e números.";
  if (falha?.status === 401 || falha?.code === "session_not_found" || falha?.code === "session_expired") {
    return "Este link não vale mais. Peça um novo.";
  }
  return "Não foi possível salvar a senha. Tente de novo.";
}

// Só pode criar senha nova quem chegou pelo link do e-mail há pouco tempo.
// Sem esta trava, alguém com o celular desbloqueado e a sessão aberta poderia
// trocar a senha do dono sem passar pelo e-mail — e trocar senha estando logado
// ficou FORA do combinado (spec 001).
// O crachá do Supabase registra, assinado, cada forma de entrada ("amr");
// a entrada pelo link de recuperação aparece como um método diferente de "password".
const VALIDADE_DO_LINK = 60 * 60 * 1000; // 1 hora

export function chegouPeloLinkDeRecuperacao(
  claims: { amr?: unknown } | null | undefined,
  agora: number,
): boolean {
  const metodos = Array.isArray(claims?.amr) ? claims.amr : [];
  return metodos.some(
    (m) =>
      m?.method !== "password" &&
      typeof m?.timestamp === "number" &&
      agora - m.timestamp * 1000 < VALIDADE_DO_LINK,
  );
}

// O pedido do link responde SEMPRE a mesma coisa, exista ou não conta com
// aquele e-mail (CA-8) — senão a tela viraria um jeito de descobrir e-mails.
export const RESPOSTA_DO_PEDIDO_DE_LINK =
  "Se este e-mail tiver conta, você vai receber um link em alguns minutos. Olhe também a caixa de spam.";
