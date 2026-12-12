import { describe, expect, it } from "vitest";
import { lerAmbiente, textoDaFaixa } from "./ambiente";

describe("ambiente", () => {
  it("reconhece produção só quando está escrito exatamente 'producao'", () => {
    expect(lerAmbiente("producao")).toBe("producao");
  });

  // O erro mais perigoso é a configuração vir vazia ou digitada errado e o
  // programa se comportar como se fosse o real sem avisar ninguém.
  it("trata vazio ou valor desconhecido como TESTES", () => {
    expect(lerAmbiente(undefined)).toBe("desenvolvimento");
    expect(lerAmbiente("")).toBe("desenvolvimento");
    expect(lerAmbiente("produção")).toBe("desenvolvimento");
  });

  it("mostra a faixa em testes e esconde no real", () => {
    expect(textoDaFaixa("desenvolvimento")).toContain("AMBIENTE DE TESTES");
    expect(textoDaFaixa("producao")).toBeNull();
  });
});
