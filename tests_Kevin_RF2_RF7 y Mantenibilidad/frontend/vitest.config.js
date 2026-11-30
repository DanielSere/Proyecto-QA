import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: false,
    css: false,
    setupFiles: ["./tests/setup.js"],
    include: ["tests/**/*.test.jsx"],
    coverage: {
      provider: "v8",
      reportOnFailure: true,
      reporter: ["text"],
      include: [
        "src/components/Sidebar.jsx",
        "src/components/MultiSelect.jsx",
        "src/components/RangeSlider.jsx",
        "src/components/SaveFilterModal.jsx",
      ],
    },
  },
});
