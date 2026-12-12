import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { configuracaoDoSupabase } from "./configuracao";

// Conexão com o Supabase para uso nas páginas e ações do servidor.
// Uma nova a cada pedido, nunca compartilhada: a sessão de uma pessoa não pode
// vazar para outra (regra da própria biblioteca).
export async function criarClienteDoServidor() {
  const { url, chave } = configuracaoDoSupabase();
  const cookieStore = await cookies();

  return createServerClient(url, chave, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesParaGravar) {
        try {
          for (const { name, value, options } of cookiesParaGravar) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Páginas (fora das ações) não podem gravar cookie. Não tem problema:
          // o proxy.ts renova a sessão a cada pedido antes de a página abrir.
        }
      },
    },
  });
}
