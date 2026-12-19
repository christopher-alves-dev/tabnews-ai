import { spawn } from "node:child_process";

const port = 3001;

export default async function setup({ provide }) {
  process.loadEnvFile(".env.development");

  const server = spawn("node_modules/.bin/next", ["start", "-p", port], {
    stdio: "inherit",
  });

  const baseUrl = `http://localhost:${port}`;
  await waitForServer(baseUrl);
  provide("baseUrl", baseUrl);

  return () => server.kill();
}

async function waitForServer(url) {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error(`Servidor não respondeu em ${url}`);
}
