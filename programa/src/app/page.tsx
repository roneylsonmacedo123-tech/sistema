import { redirect } from "next/navigation";

// Provisório (etapa 1 do login): ainda não existe conferência de senha, então
// a página inicial só leva à tela de entrada. Na etapa 2 ela passa a mostrar
// "Você entrou" para quem estiver logado.
export default function Inicio() {
  redirect("/entrar");
}
