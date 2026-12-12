"use server";

import { headers } from "next/headers";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";

export type EstadoDoPedido = { enviado: boolean };

// Pede ao Supabase o e-mail com o link de senha nova.
export async function pedirLink(_anterior: EstadoDoPedido, dados: FormData): Promise<EstadoDoPedido> {
  const email = String(dados.get("email") ?? "").trim();
  if (email) {
    const supabase = await criarClienteDoServidor();
    // O link do e-mail volta para o mesmo endereço em que o site está aberto
    // (localhost nos testes, o endereço da Vercel no site real). Esse endereço
    // precisa estar liberado em "Redirect URLs" no painel do Supabase.
    const origem = (await headers()).get("origin") ?? "";
    // O resultado é ignorado de propósito: a tela responde sempre igual,
    // tenha ou não conta com esse e-mail (CA-8).
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${origem}/auth/confirmar`,
    });
  }
  return { enviado: true };
}
