"use client";

import Link from "next/link";
import { useActionState } from "react";
import { RESPOSTA_DO_PEDIDO_DE_LINK } from "@/lib/senha-nova";
import { pedirLink, type EstadoDoPedido } from "./acoes";

// Telas 5 e 6 do rascunho aprovado (mockups/login/01-telas-do-login.html).
export default function EsqueciSenha() {
  const [estado, enviar, enviando] = useActionState<EstadoDoPedido, FormData>(pedirLink, {
    enviado: false,
  });

  return (
    <main className="flex flex-1 items-center justify-center px-5 py-8">
      <div className="flex w-full max-w-sm flex-col gap-3.5">
        <Link href="/entrar" className="font-semibold text-principal">
          ← Voltar
        </Link>

        {estado.enviado ? (
          <>
            <h1 className="text-xl font-bold text-principal-escuro">Confira seu e-mail</h1>
            <p role="status" className="rounded-xl border border-[#D6C4F7] bg-principal-claro px-3.5 py-2.5 text-sm text-principal-escuro">
              {RESPOSTA_DO_PEDIDO_DE_LINK}
            </p>
            <Link
              href="/entrar"
              className="flex min-h-12 w-full items-center justify-center rounded-full border-2 border-principal bg-white font-semibold text-principal"
            >
              Voltar para a entrada
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-xl font-bold text-principal-escuro">Esqueci minha senha</h1>
            <p className="text-texto-suave">
              Digite seu e-mail. Vamos mandar um link para você criar uma senha nova.
            </p>
            <form action={enviar} className="flex flex-col gap-3.5">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="min-h-12 w-full rounded-xl border border-borda bg-cartao px-3.5 outline-none focus:border-2 focus:border-principal"
                />
              </div>
              <button
                type="submit"
                disabled={enviando}
                className="min-h-12 w-full rounded-full bg-principal text-base font-semibold text-white active:bg-principal-escuro disabled:opacity-60"
              >
                {enviando ? "Enviando…" : "Enviar link"}
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
