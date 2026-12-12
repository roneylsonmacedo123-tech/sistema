"use server";

import { redirect } from "next/navigation";
import { apagarMarcaDeUso } from "@/lib/supabase/cookie-de-uso";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";

// Botão "Sair": encerra a sessão neste aparelho e volta à tela de entrada.
export async function sair() {
  const supabase = await criarClienteDoServidor();
  await supabase.auth.signOut({ scope: "local" });
  await apagarMarcaDeUso();
  redirect("/entrar?saiu=1");
}
