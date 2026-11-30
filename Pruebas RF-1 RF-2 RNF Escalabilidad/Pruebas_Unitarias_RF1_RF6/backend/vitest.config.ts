import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: [
        'src/models/bankRow.ts',
        'src/models/User.ts',
        'src/services/AuthService.ts',
        'src/services/AccessControlFacade.ts'
      ],
      reporter: ['text', 'html']
    }
  }
});
