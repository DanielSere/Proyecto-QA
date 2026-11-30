import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    testTimeout: 60000,
    hookTimeout: 60000,
    fileParallelism: false,
    coverage: {
      provider: "v8",
      reportOnFailure: true,
      reporter: ["text", "json-summary"],
      include: [
        "src/models/filters.ts",
        "src/controllers/HistoryController.ts",
        "src/dao/FilterHistoryDAO.ts",
        "src/models/SavedFilter.ts",
        "src/models/QueryHistory.ts",
        "src/controllers/DashboardController.ts",
      ],
    },
  },
});
