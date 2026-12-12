import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { ehRotaPublica } from "@/lib/login";
import {
  COOKIE_ULTIMO_USO,
  LIMITE_DESDE_A_ENTRADA,
  lerUltimoUso,
  momentoDaEntrada,
  sessaoExpirou,
} from "@/lib/relogio-da-sessao";
import { configuracaoDoSupabase } from "@/lib/supabase/configuracao";

// O porteiro do site: roda ANTES de qualquer página abrir.
// 1) renova a sessão do Supabase (o "crachá" guardado no navegador);
// 2) confere o relógio: 7 dias desde a entrada ou 1 dia sem uso encerram a sessão;
// 3) sem login, manda para a tela de entrada — guardando a página pedida;
// 4) já logado, não deixa voltar para a tela de entrada à toa.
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
  const claims = data?.claims ?? null;
  const caminho = request.nextUrl.pathname;
  const agora = Date.now();

  // Redireciona levando junto os cookies que o Supabase acabou de mexer
  // (renovação ou encerramento da sessão) — sem isso eles se perderiam.
  const redirecionar = (destino: URL) => {
    const ida = NextResponse.redirect(destino);
    for (const cookie of resposta.cookies.getAll()) ida.cookies.set(cookie);
    resposta.headers.forEach((valor, nome) => {
      if (nome.toLowerCase() === "cache-control") ida.headers.set(nome, valor);
    });
    return ida;
  };

  const logado = Boolean(claims);

  if (logado) {
    const motivo = sessaoExpirou({
      entrouEm: momentoDaEntrada(claims),
      ultimoUso: lerUltimoUso(request.cookies.get(COOKIE_ULTIMO_USO)?.value),
      agora,
    });

    if (motivo) {
      // Encerra a sessão neste aparelho e avisa na tela de entrada.
      await supabase.auth.signOut({ scope: "local" });
      resposta.cookies.delete(COOKIE_ULTIMO_USO);
      const entrada = request.nextUrl.clone();
      entrada.pathname = "/entrar";
      entrada.search = "?expirou=1";
      if (caminho !== "/" && !ehRotaPublica(caminho)) entrada.searchParams.set("voltar", caminho);
      return redirecionar(entrada);
    }

    // Ainda dentro do prazo: este pedido conta como "uso".
    resposta.cookies.set(COOKIE_ULTIMO_USO, String(agora), {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
      maxAge: LIMITE_DESDE_A_ENTRADA / 1000,
    });
  }

  if (!logado && !ehRotaPublica(caminho)) {
    const destino = request.nextUrl.clone();
    destino.pathname = "/entrar";
    destino.search = "";
    if (caminho !== "/") destino.searchParams.set("voltar", caminho);
    return redirecionar(destino);
  }

  if (logado && caminho === "/entrar") {
    const inicio = request.nextUrl.clone();
    inicio.pathname = "/";
    inicio.search = "";
    return redirecionar(inicio);
  }

  // Página de quem está logado nunca fica guardada no navegador (CA-4): sem
  // isso, depois de "Sair", o botão "voltar" poderia reexibir a cópia guardada
  // da página — com os dados de clientes à vista para quem pegar o aparelho.
  if (logado && !ehRotaPublica(caminho)) {
    resposta.headers.set("Cache-Control", "private, no-store, max-age=0");
  }

  return resposta;
}

export const config = {
  // Não passa pelo porteiro o que é arquivo do próprio site (código, ícones,
  // imagens) — senão a tela de entrada abriria sem o logotipo.
  matcher: ["/((?!_next/static|_next/image|icon.png|apple-icon.png|marca/).*)"],
};
