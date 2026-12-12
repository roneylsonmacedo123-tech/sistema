import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { ehRotaPublica } from "@/lib/login";
import { configuracaoDoSupabase } from "@/lib/supabase/configuracao";

// O porteiro do site: roda ANTES de qualquer página abrir.
// 1) renova a sessão do Supabase (o "crachá" guardado no navegador);
// 2) sem login, manda para a tela de entrada — guardando a página pedida;
// 3) já logado, não deixa voltar para a tela de entrada à toa.
export async function proxy(request: NextRequest) {
  const { url, chave } = configuracaoDoSupabase();
  let resposta = NextResponse.next({ request });

  const supabase = createServerClient(url, chave, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesParaGravar, cabecalhos) {
        for (const { name, value } of cookiesParaGravar) request.cookies.set(name, value);
        resposta = NextResponse.next({ request });
        for (const { name, value, options } of cookiesParaGravar) {
          resposta.cookies.set(name, value, options);
        }
        // Resposta com crachá de sessão não pode ficar guardada em cache,
        // senão o crachá de uma pessoa poderia ser servido a outra.
        for (const [nome, valor] of Object.entries(cabecalhos ?? {})) {
          resposta.headers.set(nome, valor);
        }
      },
    },
  });

  // getClaims confere a assinatura do crachá; é o que diz se está logado.
  const { data } = await supabase.auth.getClaims();
  const logado = Boolean(data?.claims);
  const caminho = request.nextUrl.pathname;

  if (!logado && !ehRotaPublica(caminho)) {
    const destino = request.nextUrl.clone();
    destino.pathname = "/entrar";
    destino.search = "";
    if (caminho !== "/") destino.searchParams.set("voltar", caminho);
    return NextResponse.redirect(destino);
  }

  if (logado && caminho === "/entrar") {
    const inicio = request.nextUrl.clone();
    inicio.pathname = "/";
    inicio.search = "";
    return NextResponse.redirect(inicio);
  }

  return resposta;
}

export const config = {
  // Não passa pelo porteiro o que é arquivo do próprio site (código, ícones,
  // imagens) — senão a tela de entrada abriria sem o logotipo.
  matcher: ["/((?!_next/static|_next/image|icon.png|apple-icon.png|marca/).*)"],
};
