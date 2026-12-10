import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

async function waitForServer(url, child, timeoutMs = 30000) {
  const startTime = Date.now();
  let exited = false;
  let exitCode = null;
  let stderr = "";

  child.stderr?.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  child.once("exit", (code) => {
    exited = true;
    exitCode = code;
  });

  while (Date.now() - startTime < timeoutMs) {
    if (exited) {
      throw new Error(
        `O servidor Next.js encerrou inesperadamente (código ${exitCode}).\n${stderr}`,
      );
    }

    try {
      const response = await fetch(url);
      if (response.status > 0) {
        return;
      }
    } catch {
      // Servidor ainda iniciando
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(
    `Tempo limite excedido aguardando o servidor Next.js em ${url}.\n${stderr}`,
  );
}

function stopServer(child) {
  if (!child || child.exitCode !== null || child.killed) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      child.kill("SIGKILL");
    }, 5000);

    child.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });

    child.kill("SIGTERM");
  });
}

export async function setup({ provide }) {
  const envDevelopmentPath = path.join(process.cwd(), ".env.development");
  if (fs.existsSync(envDevelopmentPath)) {
    process.loadEnvFile(envDevelopmentPath);
  }

  const port = await getAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  const serverProcess = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      cwd: process.cwd(),
      env: { ...process.env, NODE_ENV: "production" },
      stdio: "pipe",
    },
  );

  try {
    await waitForServer(baseUrl, serverProcess);
  } catch (error) {
    await stopServer(serverProcess);
    throw error;
  }

  provide("baseUrl", baseUrl);

  return async () => {
    await stopServer(serverProcess);
  };
}
