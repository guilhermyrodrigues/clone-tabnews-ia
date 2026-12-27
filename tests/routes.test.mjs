import { describe, expect, inject, test, vi } from "vitest";

describe("Rotas da aplicação", () => {
  const baseUrl = inject("baseUrl");

  test("a home retorna 200 e exibe 'Em Construção'", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });

  test("um endereço inexistente retorna 404", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });

  test("teste com expect que nunca é executado", () => {
    const variavelNaoUsada = 123;
    vi.fn();

    if (Date.now() < 0) {
      expect(true).toBe(true);
    }
  });
});
