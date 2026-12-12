import type { Metadata } from "next";
import { Suspense } from "react";
import { chegouPeloLinkDeRecuperacao } from "@/lib/senha-nova";
import { criarClienteDoServidor } from "@/lib/supabase/servidor";
import { FormularioSenhaNova } from "./FormularioSenhaNova";
import { LinkInvalido } from "./LinkInvalido";

export const metadata: Metadata = { title: "Senha nova · GestãoCred" };

// Só quem chegou pelo link do e-mail (e por isso tem sessão) pode criar a
// senha nova. Sem sessão, ou com o link marcado como inválido, mostra a tela 8.
export default function NovaSenha(props: PageProps<"/nova-senha">) {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-8">
      <div className="flex w-full max-w-sm flex-col gap-3.5">
        <Suspense fallback={<p className="text-center text-texto-suave">Conferindo o link…</p>}>
          <Conteudo parametros={props.searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function Conteudo({ parametros }: { parametros: PageProps<"/nova-senha">["searchParams"] }) {
  const { invalido } = await parametros;
  if (invalido === "1") return <LinkInvalido />;

  if (!(await podeCriarSenhaNova())) return <LinkInvalido />;
  return <FormularioSenhaNova />;
}

// Fora do componente de propósito: ler o relógio (Date.now) durante o desenho
// da tela é proibido pelas regras do React.
async function podeCriarSenhaNova(): Promise<boolean> {
  const supabase = await criarClienteDoServidor();
  const { data } = await supabase.auth.getClaims();
  return chegouPeloLinkDeRecuperacao(data?.claims, Date.now());
}
