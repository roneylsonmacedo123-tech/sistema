import { describe, expect, it } from "vitest";
import { destinoSeguro, ehRotaPublica, mensagemDeErroDoLogin } from "./login";

describe("quais páginas abrem sem login (RN-1)", () => {
  it("entrada, esqueci a senha e senha nova abrem sem login", () => {
    expect(ehRotaPublica("/entrar")).toBe(true);
    expect(ehRotaPublica("/esqueci-senha")).toBe(true);
    expect(ehRotaPublica("/nova-senha")).toBe(true);
    expect(ehRotaPublica("/auth/confirmar")).toBe(true);
  });

  it("todo o resto exige login — inclusive nomes parecidos", () => {
    expect(ehRotaPublica("/")).toBe(false);
    expect(ehRotaPublica("/clientes")).toBe(false);
    expect(ehRotaPublica("/entrarr")).toBe(false);
    expect(ehRotaPublica("/entrar-falso")).toBe(false);
  });
});

describe("para onde ir depois de entrar", () => {
  it("volta para a página que a pessoa tinha pedido", () => {
    expect(destinoSeguro("/clientes")).toBe("/clientes");
  });

  it("nunca manda para fora do site", () => {
    expect(destinoSeguro("https://site-falso.com")).toBe("/");
    expect(destinoSeguro("//site-falso.com")).toBe("/");
    expect(destinoSeguro("/\\site-falso.com")).toBe("/");
  });

  it("sem destino, ou destino estranho, vai para o início", () => {
    expect(destinoSeguro(undefined)).toBe("/");
    expect(destinoSeguro("")).toBe("/");
    expect(destinoSeguro("/entrar")).toBe("/");
  });
});

describe("mensagem de erro do login (RN-4)", () => {
  it("senha ou e-mail errado: a mesma frase, sem dizer qual", () => {
    expect(mensagemDeErroDoLogin({ status: 400, code: "invalid_credentials" })).toBe(
      "E-mail ou senha incorretos.",
    );
    expect(mensagemDeErroDoLogin({ status: 400, code: "user_not_found" })).toBe(
      "E-mail ou senha incorretos.",
    );
  });

  it("muitas tentativas seguidas", () => {
    expect(mensagemDeErroDoLogin({ status: 429, code: "over_request_rate_limit" })).toContain(
      "Muitas tentativas",
    );
  });

  it("sem internet ou serviço fora do ar", () => {
    expect(mensagemDeErroDoLogin({ name: "AuthRetryableFetchError", status: 0 })).toContain(
      "Não foi possível conectar",
    );
    expect(mensagemDeErroDoLogin({ status: 503 })).toContain("Não foi possível conectar");
  });
});
