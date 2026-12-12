import Image from "next/image";
import { sair } from "./acoes-da-sessao";

// Página inicial provisória (tela 9 do rascunho do login), até o painel geral
// (item 6 do backlog) existir. Só chega aqui quem está logado: o proxy.ts
// manda todo o resto para a tela de entrada.
export default function Inicio() {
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
        <p className="text-[22px] font-bold text-principal-escuro">Você entrou.</p>
        <p className="text-texto-suave">
          As telas de clientes e empréstimos chegam nas próximas etapas.
        </p>
      </main>
    </div>
  );
}
