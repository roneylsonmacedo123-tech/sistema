import type { Metadata, Viewport } from "next";
import { lerAmbiente, textoDaFaixa } from "@/lib/ambiente";
import "./globals.css";

export const metadata: Metadata = {
  title: "GestãoCred",
  description: "Quem deve quanto, quanto já pagou e quem está atrasado.",
  // Site pessoal com dado de terceiros: não deve aparecer em buscador.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6003d4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const faixa = textoDaFaixa(lerAmbiente(process.env.NEXT_PUBLIC_AMBIENTE));

  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {faixa && (
          <div
            role="status"
            className="bg-faixa-teste px-4 py-1 text-center text-xs font-semibold text-texto"
          >
            {faixa}
          </div>
        )}
        {children}
      </body>
    </html>
  );
}
