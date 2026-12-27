import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: ["./tests/setup/server.mjs"],
    expect: {
      requireAssertions: true,
    },
  },
});
