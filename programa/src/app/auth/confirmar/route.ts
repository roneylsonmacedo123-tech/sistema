import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { marcarUsoAgora } from "@/lib/supabase/cookie-de-uso";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";

// Destino do link que chega por e-mail ("esqueci minha senha"). Troca o código
// do link por uma sessão, e a pessoa segue para criar a senha nova.
//
// Dois formatos de link, porque o e-mail muda conforme o envio:
// - "code": o e-mail PADRÃO do Supabase (em inglês), usado enquanto não houver
//   serviço de e-mail próprio. Só funciona no MESMO navegador que pediu o link,
//   porque a troca usa um segredo guardado nele na hora do pedido.
// - "token_hash": o e-mail PRÓPRIO, em português, que entra na publicação
//   (spec 001, pendência). Funciona em qualquer aparelho.
export async function GET(request: NextRequest) {
  const parametros = request.nextUrl.searchParams;
  const codigo = parametros.get("code");
  const tokenHash = parametros.get("token_hash");
  const tipo = parametros.get("type") as EmailOtpType | null;

  const destino = request.nextUrl.clone();
  destino.search = "";
  destino.pathname = "/nova-senha";

  const supabase = await criarClienteDoServidor();
  let deuCerto = false;

  if (codigo) {
    const { error } = await supabase.auth.exchangeCodeForSession(codigo);
    deuCerto = !error;
  } else if (tokenHash && tipo === "recovery") {
    const { error } = await supabase.auth.verifyOtp({ type: "recovery", token_hash: tokenHash });
    deuCerto = !error;
  }

  if (deuCerto) {
    await marcarUsoAgora();
    return NextResponse.redirect(destino);
  }

  // Link vencido, já usado, mexido ou aberto em outro navegador:
  // a tela de senha nova mostra "Este link não vale mais".
  destino.searchParams.set("invalido", "1");
  return NextResponse.redirect(destino);
}
