import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "Entrar · GestãoCred" };

// Tela de entrada — desenho aprovado em mockups/login/01-telas-do-login.html (tela 1).
// Etapa 1: só a aparência. O botão ainda não confere a senha (isso é a etapa 2).
export default function Entrar() {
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
        <p className="-mt-2 mb-1.5 text-center text-texto-suave">
          Entre para ver seus empréstimos.
        </p>

        <form className="flex flex-col gap-3.5">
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
              className="min-h-12 w-full rounded-xl border border-borda bg-cartao px-3.5 outline-none focus:border-2 focus:border-principal"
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
              className="min-h-12 w-full rounded-xl border border-borda bg-cartao px-3.5 outline-none focus:border-2 focus:border-principal"
            />
          </div>
          {/* type="button" de propósito nesta etapa: sem ação de login ainda,
              um "submit" mandaria a senha digitada para o endereço da página. */}
          <button
            type="button"
            className="min-h-12 w-full rounded-full bg-principal text-base font-semibold text-white active:bg-principal-escuro"
          >
            Entrar
          </button>
        </form>

        <p className="text-center font-semibold text-principal">Esqueci minha senha</p>
      </div>
    </main>
  );
}
