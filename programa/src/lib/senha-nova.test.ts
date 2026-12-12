import { describe, expect, it } from "vitest";
import {
  chegouPeloLinkDeRecuperacao,
  mensagemDeErroDaSenhaNova,
  problemaNaSenhaNova,
} from "./senha-nova";

describe("senha nova (RN-5)", () => {
  it("aceita 8 caracteres ou mais, repetidos iguais", () => {
    expect(problemaNaSenhaNova("abcd1234", "abcd1234")).toBeNull();
  });

  it("recusa menos de 8 caracteres", () => {
    expect(problemaNaSenhaNova("abc1234", "abc1234")).toBe("Use pelo menos 8 caracteres.");
  });

  it("recusa quando as duas não batem", () => {
    expect(problemaNaSenhaNova("abcd1234", "abcd12345")).toBe("As duas senhas não estão iguais.");
  });
});

describe("quem pode criar senha nova", () => {
  const AGORA = 1_765_540_800_000;
  const segundos = (ms: number) => Math.floor(ms / 1000);

  it("chegou pelo link do e-mail há 10 minutos: pode", () => {
    const claims = { amr: [{ method: "recovery", timestamp: segundos(AGORA - 10 * 60_000) }] };
    expect(chegouPeloLinkDeRecuperacao(claims, AGORA)).toBe(true);
  });

  it("só entrou com a senha (sessão normal): não pode", () => {
    const claims = { amr: [{ method: "password", timestamp: segundos(AGORA - 60_000) }] };
    expect(chegouPeloLinkDeRecuperacao(claims, AGORA)).toBe(false);
  });

  it("link usado há mais de 1 hora: não pode mais", () => {
    const claims = { amr: [{ method: "recovery", timestamp: segundos(AGORA - 2 * 60 * 60_000) }] };
    expect(chegouPeloLinkDeRecuperacao(claims, AGORA)).toBe(false);
  });

  it("sem crachá: não pode", () => {
    expect(chegouPeloLinkDeRecuperacao(null, AGORA)).toBe(false);
  });
});

describe("recusa do Supabase ao salvar a senha nova", () => {
  it("senha igual à atual", () => {
    expect(mensagemDeErroDaSenhaNova({ code: "same_password" })).toContain("diferente da atual");
  });

  it("link vencido ou sessão perdida", () => {
    expect(mensagemDeErroDaSenhaNova({ status: 401 })).toContain("não vale mais");
  });

  it("qualquer outro problema", () => {
    expect(mensagemDeErroDaSenhaNova(null)).toContain("Tente de novo");
  });
});
