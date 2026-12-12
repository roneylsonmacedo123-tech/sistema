// Diz em qual ambiente o site está rodando, para a tela poder mostrar.
//
// Por que existe: o programa tem dois bancos — um de TESTES, com dados
// inventados, e um REAL, com os clientes de verdade. Quem não sabe em qual dos
// dois está acaba apagando de verdade o que achava que era teste. Por isso o
// ambiente aparece numa faixa no topo de toda tela.

export type Ambiente = "desenvolvimento" | "producao";

// Na dúvida, assume TESTES: é mais seguro avisar "teste" à toa do que deixar
// alguém achar que está no real quando não está (ou o contrário, sem aviso).
export function lerAmbiente(valor: string | undefined): Ambiente {
  return valor === "producao" ? "producao" : "desenvolvimento";
}

// Texto da faixa do topo. Em produção não há faixa: o uso real é o normal.
export function textoDaFaixa(ambiente: Ambiente): string | null {
  return ambiente === "desenvolvimento"
    ? "AMBIENTE DE TESTES — dados inventados, nada aqui é real"
    : null;
}
