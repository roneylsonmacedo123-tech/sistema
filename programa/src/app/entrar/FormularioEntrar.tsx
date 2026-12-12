"use client";

import { useActionState } from "react";
import { entrar, type EstadoDoFormulario } from "./acoes";

const CAMPO =
  "min-h-12 w-full rounded-xl border border-borda bg-cartao px-3.5 outline-none focus:border-2 focus:border-principal";

// Formulário da tela de entrada (telas 1, 2 e 3 do rascunho aprovado).
export function FormularioEntrar({ voltar }: { voltar: string }) {
  const [estado, enviar, enviando] = useActionState<EstadoDoFormulario, FormData>(entrar, {
    erro: null,
    email: "",
  });

  return (
    <form action={enviar} className="flex flex-col gap-3.5">
      {estado.erro && (
        <p role="alert" className="rounded-xl border border-erro bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-erro">
          {estado.erro}
        </p>
      )}
      <input type="hidden" name="voltar" value={voltar} />
      <div>
        <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          required
          defaultValue={estado.email}
          className={CAMPO}
        />
      </div>
      <div>
        <label htmlFor="senha" className="mb-1.5 block text-[13px] font-semibold">
          Senha
        </label>
        <input
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          autoFocus={Boolean(estado.erro)}
          className={CAMPO}
        />
      </div>
      <button
        type="submit"
        disabled={enviando}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-principal text-base font-semibold text-white active:bg-principal-escuro disabled:opacity-60"
      >
        {enviando && (
          <span className="size-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />
        )}
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
