import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna o estado do banco de dados", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  expect(response.status).toBe(200);

  const body = await response.json();
  expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);
  expect(body.dependencies.database).toEqual({
    version: "19.0",
    max_connections: 100,
    opened_connections: 1,
  });
});

test("GET /api/v1/status responde", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
