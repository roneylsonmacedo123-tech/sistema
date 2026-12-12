import Image from "next/image";
import { Suspense } from "react";
import { sair } from "./acoes-da-sessao";

// Página inicial provisória (tela 9 do rascunho do login), até o painel geral
// (item 6 do backlog) existir. Só chega aqui quem está logado: o proxy.ts
// manda todo o resto para a tela de entrada.
export default function Inicio(props: PageProps<"/">) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between bg-principal px-4 py-3 text-white">
        <span className="flex items-center gap-2 font-extrabold">
          <Image src="/marca/gestaocred-icone.png" alt="" width={28} height={28} className="rounded-lg" />
          GestãoCred
        </span>
        <form action={sair}>
          <button
            type="submit"
            className="min-h-9 rounded-full bg-white/15 px-3.5 text-sm font-semibold text-white"
          >
            Sair
          </button>
        </form>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
        <Suspense fallback={null}>
          <AvisoDeSenhaAlterada parametros={props.searchParams} />
        </Suspense>
        <p className="text-[22px] font-bold text-principal-escuro">Você entrou.</p>
        <p className="text-texto-suave">
          As telas de clientes e empréstimos chegam nas próximas etapas.
        </p>
      </main>
    </div>
  );
}

// Aparece só logo depois de criar a senha nova (fluxo "esqueci minha senha").
async function AvisoDeSenhaAlterada({ parametros }: { parametros: PageProps<"/">["searchParams"] }) {
  const { senha } = await parametros;
  if (senha !== "alterada") return null;
  return (
    <p role="status" className="mb-2 w-full max-w-sm rounded-xl border border-ok bg-[#ECFDF3] px-3.5 py-2.5 text-sm text-ok">
      Senha alterada.
    </p>
  );
}
