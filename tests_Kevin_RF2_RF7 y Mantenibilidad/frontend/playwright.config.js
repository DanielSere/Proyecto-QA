import { defineConfig } from "@playwright/test";

// La pila (MongoDB, backend en :3000 y frontend en :5173) debe estar levantada antes de ejecutar:
//   backend:  npm run dev        frontend:  npm run dev
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 25_000,
  workers: 1,
  reporter: [["list"], ["json", { outputFile: "tests/e2e/resultados.json" }]],
  use: { baseURL: "http://localhost:5173", screenshot: "only-on-failure", trace: "retain-on-failure" },
});
