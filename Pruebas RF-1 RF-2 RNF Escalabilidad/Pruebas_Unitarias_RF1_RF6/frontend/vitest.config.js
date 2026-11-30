import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    include: ['tests/unit/**/*.test.{js,jsx}'],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: [
        'src/components/DatasetSelector.jsx',
        'src/pages/UserManagement.jsx',
        'src/contexts/DataContext.jsx',
        'src/contexts/AuthContext.jsx'
      ],
      reporter: ['text', 'html']
    }
  }
})
