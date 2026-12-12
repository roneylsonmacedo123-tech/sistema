"use server";

import { redirect } from "next/navigation";
import { destinoSeguro, mensagemDeErroDoLogin } from "@/lib/login";
import { marcarUsoAgora } from "@/lib/supabase/cookie-de-uso";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";

export type EstadoDoFormulario = { erro: string | null; email: string };

// Confere e-mail e senha no Supabase. A senha só passa por aqui de passagem:
// o programa nunca a guarda nem a escreve em lugar nenhum.
export async function entrar(
  _estadoAnterior: EstadoDoFormulario,
  dados: FormData,
): Promise<EstadoDoFormulario> {
  const email = String(dados.get("email") ?? "").trim();
  const senha = String(dados.get("senha") ?? "");

  const supabase = await criarClienteDoServidor();
  const { error } = await supabase.auth.signInWithPassword({ email, password: senha });

  if (error) {
    // Devolve o e-mail para continuar preenchido (CA-3); a senha, não.
    return { erro: mensagemDeErroDoLogin(error), email };
  }

  await marcarUsoAgora();
  redirect(destinoSeguro(dados.get("voltar")));
}
