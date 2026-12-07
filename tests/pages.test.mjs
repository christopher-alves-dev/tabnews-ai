import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("home retorna 200 e mostra 'Em Construção'", async () => {
  const response = await fetch(baseUrl);
  expect(response.status).toBe(200);
  expect(await response.text()).toContain("<h1>Em Construção</h1>");
});

test("endereço inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);
  expect(response.status).toBe(404);
});
