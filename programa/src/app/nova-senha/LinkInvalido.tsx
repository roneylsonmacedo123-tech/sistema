import Link from "next/link";

// Tela 8 do rascunho aprovado: link vencido, já usado ou aberto sem sessão.
export function LinkInvalido() {
  return (
    <>
      <h1 className="text-xl font-bold text-principal-escuro">Link expirado</h1>
      <p role="alert" className="rounded-xl border border-erro bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-erro">
        Este link não vale mais. Peça um novo.
      </p>
      <Link
        href="/esqueci-senha"
        className="flex min-h-12 w-full items-center justify-center rounded-full bg-principal font-semibold text-white"
      >
        Pedir outro link
      </Link>
      <Link href="/entrar" className="text-center font-semibold text-principal">
        Voltar para a entrada
      </Link>
    </>
  );
}
