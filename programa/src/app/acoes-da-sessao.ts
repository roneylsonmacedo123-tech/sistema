"use server";

import { redirect } from "next/navigation";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";

// Botão "Sair": encerra a sessão neste aparelho e volta à tela de entrada.
export async function sair() {
  const supabase = await criarClienteDoServidor();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/entrar?saiu=1");
}
