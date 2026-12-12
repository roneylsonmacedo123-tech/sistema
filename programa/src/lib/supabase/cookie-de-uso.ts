import { cookies } from "next/headers";
import { COOKIE_ULTIMO_USO, LIMITE_DESDE_A_ENTRADA } from "@/lib/relogio-da-sessao";

// Marca "usado agora" logo depois de entrar. Sem isso, o porteiro (proxy.ts)
// acharia que nunca houve uso e encerraria a sessão no primeiro clique.
export async function marcarUsoAgora() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_ULTIMO_USO, String(Date.now()), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: LIMITE_DESDE_A_ENTRADA / 1000,
  });
}

export async function apagarMarcaDeUso() {
  (await cookies()).delete(COOKIE_ULTIMO_USO);
}
