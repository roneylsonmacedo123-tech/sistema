import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { destinoSeguro } from "@/lib/login";
import { FormularioEntrar } from "./FormularioEntrar";

export const metadata: Metadata = { title: "Entrar · GestãoCred" };

// Tela de entrada — desenho aprovado em mockups/login/01-telas-do-login.html
// (telas 1, 2, 3 e 10).
export default function Entrar(props: PageProps<"/entrar">) {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-8">
      <div className="flex w-full max-w-sm flex-col gap-3.5">
        <Image
          src="/marca/gestaocred-icone.png"
          alt=""
          width={72}
          height={72}
          priority
          className="mx-auto rounded-[18px]"
        />
        <h1 className="text-center text-2xl font-extrabold tracking-tight text-principal-escuro">
          Gestão<span className="text-principal">Cred</span>
        </h1>

        {/* O Next.js 16 exige que o trecho que lê o endereço da página (o
            "?saiu=1" e o "?voltar=...") fique separado: o resto da tela abre
            na hora, e este pedaço chega um instante depois. */}
        <Suspense fallback={<FraseDeBoasVindas />}>
          <MensagemEFormulario parametros={props.searchParams} />
        </Suspense>

        <Link href="/esqueci-senha" className="text-center font-semibold text-principal">
          Esqueci minha senha
        </Link>
      </div>
    </main>
  );
}

function FraseDeBoasVindas() {
  return (
    <p className="-mt-2 mb-1.5 text-center text-texto-suave">Entre para ver seus empréstimos.</p>
  );
}

async function MensagemEFormulario({
  parametros,
}: {
  parametros: PageProps<"/entrar">["searchParams"];
}) {
  const { saiu, expirou, voltar } = await parametros;

  return (
    <>
      {expirou === "1" ? (
        <p
          role="status"
          className="rounded-xl border border-[#D6C4F7] bg-principal-claro px-3.5 py-2.5 text-sm text-principal-escuro"
        >
          Sua sessão expirou. Entre de novo.
        </p>
      ) : saiu === "1" ? (
        <p role="status" className="rounded-xl border border-ok bg-[#ECFDF3] px-3.5 py-2.5 text-sm text-ok">
          Você saiu.
        </p>
      ) : (
        <FraseDeBoasVindas />
      )}
      <FormularioEntrar voltar={destinoSeguro(voltar)} />
    </>
  );
}
