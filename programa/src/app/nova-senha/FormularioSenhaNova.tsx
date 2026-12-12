"use client";

import { useActionState } from "react";
import { LinkInvalido } from "./LinkInvalido";
import { salvarSenhaNova, type EstadoDaSenhaNova } from "./acoes";

const CAMPO =
  "min-h-12 w-full rounded-xl border border-borda bg-cartao px-3.5 outline-none focus:border-2 focus:border-principal";

// Tela 7 do rascunho aprovado.
export function FormularioSenhaNova() {
  const [estado, enviar, enviando] = useActionState<EstadoDaSenhaNova, FormData>(salvarSenhaNova, {
    erro: null,
    linkInvalido: false,
  });

  if (estado.linkInvalido) return <LinkInvalido />;

  return (
    <>
      <h1 className="text-xl font-bold text-principal-escuro">Criar senha nova</h1>
      <form action={enviar} className="flex flex-col gap-3.5">
        {estado.erro && (
          <p role="alert" className="rounded-xl border border-erro bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-erro">
            {estado.erro}
          </p>
        )}
        <div>
          <label htmlFor="senha" className="mb-1.5 block text-[13px] font-semibold">
            Senha nova
          </label>
          <input id="senha" name="senha" type="password" autoComplete="new-password" required minLength={8} className={CAMPO} />
        </div>
        <div>
          <label htmlFor="repetida" className="mb-1.5 block text-[13px] font-semibold">
            Repita a senha nova
          </label>
          <input id="repetida" name="repetida" type="password" autoComplete="new-password" required className={CAMPO} />
        </div>
        <button
          type="submit"
          disabled={enviando}
          className="min-h-12 w-full rounded-full bg-principal text-base font-semibold text-white active:bg-principal-escuro disabled:opacity-60"
        >
          {enviando ? "Salvando…" : "Salvar senha"}
        </button>
      </form>
    </>
  );
}
