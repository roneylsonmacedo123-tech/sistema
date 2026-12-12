import Link from "next/link";

// Página de endereço inexistente, em português (a padrão do Next.js é em inglês).
export default function NaoEncontrada() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-5 text-center">
      <p className="text-5xl font-extrabold text-principal">404</p>
      <h1 className="text-xl font-bold text-principal-escuro">Página não encontrada</h1>
      <p className="text-texto-suave">Este endereço não existe no GestãoCred.</p>
      <Link
        href="/"
        className="mt-2 flex min-h-12 items-center justify-center rounded-full bg-principal px-6 font-semibold text-white"
      >
        Ir para o início
      </Link>
    </main>
  );
}
