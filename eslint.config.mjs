import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const noMocksMessage =
  "Mocks não são permitidos nos testes. Use o servidor e o banco de dados reais.";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["**/*.{test,spec}.{js,mjs,cjs,ts,jsx,tsx}"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: noMocksMessage,
          doMock: noMocksMessage,
          mockObject: noMocksMessage,
          fn: noMocksMessage,
          spyOn: noMocksMessage,
          stubGlobal: noMocksMessage,
          stubEnv: noMocksMessage,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
