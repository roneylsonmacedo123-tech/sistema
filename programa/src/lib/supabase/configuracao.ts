// Lê o endereço e a chave PÚBLICA do Supabase da configuração do ambiente
// (programa/.env.development.local nos testes; painel da Vercel no site real).
// Falha com mensagem em português se faltar, em vez de um erro obscuro depois.
export function configuracaoDoSupabase(): { url: string; chave: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !chave) {
    throw new Error(
      "Falta a configuração do Supabase: preencha NEXT_PUBLIC_SUPABASE_URL e " +
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (veja programa/.env.example).",
    );
  }
  return { url, chave };
}
