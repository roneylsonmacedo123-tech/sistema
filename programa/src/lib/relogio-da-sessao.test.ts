import { describe, expect, it } from "vitest";
import { lerUltimoUso, momentoDaEntrada, sessaoExpirou } from "./relogio-da-sessao";

const HORA = 60 * 60 * 1000;
const DIA = 24 * HORA;
const AGORA = Date.UTC(2026, 11, 12, 12, 0, 0); // 12/12/2026, meio-dia

describe("relógio do login — 7 dias OU 1 dia sem uso (RN-3)", () => {
  it("entrou há 2 horas e usou agora há pouco: continua dentro", () => {
    expect(sessaoExpirou({ entrouEm: AGORA - 2 * HORA, ultimoUso: AGORA - 5 * 60_000, agora: AGORA })).toBeNull();
  });

  it("CA-5: último uso há mais de 24 horas → pede a senha", () => {
    expect(sessaoExpirou({ entrouEm: AGORA - 2 * DIA, ultimoUso: AGORA - 25 * HORA, agora: AGORA })).toBe("sem-uso");
  });

  it("23 horas sem uso ainda vale (o limite é 24)", () => {
    expect(sessaoExpirou({ entrouEm: AGORA - 2 * DIA, ultimoUso: AGORA - 23 * HORA, agora: AGORA })).toBeNull();
  });

  it("CA-6: entrou há 7 dias, mesmo usando todo dia → pede a senha", () => {
    expect(sessaoExpirou({ entrouEm: AGORA - 7 * DIA, ultimoUso: AGORA - 10 * 60_000, agora: AGORA })).toBe("sete-dias");
  });

  it("6 dias e 23 horas, usando todo dia, ainda vale", () => {
    expect(sessaoExpirou({ entrouEm: AGORA - 7 * DIA + HORA, ultimoUso: AGORA - HORA, agora: AGORA })).toBeNull();
  });

  it("sem registro de uso ou de entrada: na dúvida, pede a senha", () => {
    expect(sessaoExpirou({ entrouEm: null, ultimoUso: AGORA, agora: AGORA })).toBe("sem-uso");
    expect(sessaoExpirou({ entrouEm: AGORA, ultimoUso: null, agora: AGORA })).toBe("sem-uso");
  });

  it("último uso 'no futuro' (cookie mexido à mão) não estica a sessão", () => {
    expect(sessaoExpirou({ entrouEm: AGORA - DIA, ultimoUso: AGORA + 30 * DIA, agora: AGORA })).toBe("sem-uso");
  });
});

describe("de onde vem o horário da entrada", () => {
  it("lê o momento da senha do crachá assinado do Supabase (segundos → milissegundos)", () => {
    expect(momentoDaEntrada({ amr: [{ method: "password", timestamp: 1765540800 }] })).toBe(1765540800000);
  });

  it("depois de trocar a senha, vale o momento mais recente", () => {
    expect(
      momentoDaEntrada({ amr: [{ method: "password", timestamp: 100 }, { method: "otp", timestamp: 200 }] }),
    ).toBe(200000);
  });

  it("crachá sem essa informação: desconhecido", () => {
    expect(momentoDaEntrada({})).toBeNull();
    expect(momentoDaEntrada(null)).toBeNull();
  });

  it("cookie de último uso estragado vira desconhecido", () => {
    expect(lerUltimoUso(undefined)).toBeNull();
    expect(lerUltimoUso("abc")).toBeNull();
    expect(lerUltimoUso("1765540800000")).toBe(1765540800000);
  });
});
