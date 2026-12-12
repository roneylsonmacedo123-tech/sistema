"use server";

import { redirect } from "next/navigation";
import {
  chegouPeloLinkDeRecuperacao,
  mensagemDeErroDaSenhaNova,
  problemaNaSenhaNova,
} from "@/lib/senha-nova";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";

export type EstadoDaSenhaNova = { erro: string | null; linkInvalido: boolean };

export async function salvarSenhaNova(
  _anterior: EstadoDaSenhaNova,
  dados: FormData,
): Promise<EstadoDaSenhaNova> {
  const senha = String(dados.get("senha") ?? "");
  const repetida = String(dados.get("repetida") ?? "");

  const problema = problemaNaSenhaNova(senha, repetida);
  if (problema) return { erro: problema, linkInvalido: false };

  const supabase = await criarClienteDoServidor();
  // Confere de novo aqui: a tela pode ter ficado aberta além do prazo do link.
  const { data } = await supabase.auth.getClaims();
  if (!chegouPeloLinkDeRecuperacao(data?.claims, Date.now())) {
    return { erro: null, linkInvalido: true };
  }

  const { error } = await supabase.auth.updateUser({ password: senha });
  if (error) {
    const mensagem = mensagemDeErroDaSenhaNova(error);
    return { erro: mensagem, linkInvalido: mensagem.includes("não vale mais") };
  }

  // Já entra logado, com o aviso "Senha alterada." (tela 9).
  redirect("/?senha=alterada");
}
