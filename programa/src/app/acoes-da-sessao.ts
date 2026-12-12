"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apagarMarcaDeUso } from "@/lib/supabase/cookie-de-uso";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";

// Botão "Sair": encerra a sessão neste aparelho e volta à tela de entrada.
export async function sair() {
  const supabase = await criarClienteDoServidor();
  await supabase.auth.signOut({ scope: "local" });
  await apagarMarcaDeUso();
  // Joga fora as páginas que o próprio site guardou na memória do navegador
  // enquanto a pessoa estava logada (mesmo motivo do CA-4).
  revalidatePath("/", "layout");
  redirect("/entrar?saiu=1");
}
