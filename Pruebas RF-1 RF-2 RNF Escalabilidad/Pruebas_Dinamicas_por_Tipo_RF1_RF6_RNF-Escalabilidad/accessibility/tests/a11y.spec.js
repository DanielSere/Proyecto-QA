const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const MANAGER_EMAIL = process.env.QA_MANAGER_EMAIL;
const MANAGER_PASSWORD = process.env.QA_MANAGER_PASSWORD;

async function loginAsManager(page) {
  if (!MANAGER_EMAIL || !MANAGER_PASSWORD) {
    throw new Error('Configure QA_MANAGER_EMAIL y QA_MANAGER_PASSWORD con credenciales sintéticas.');
  }

  await page.goto('/login');
  await page.getByLabel('Correo electrónico').fill(MANAGER_EMAIL);
  await page.getByLabel('Contraseña').fill(MANAGER_PASSWORD);
  await page.getByRole('button', { name: 'Iniciar Sesión' }).click();
  await page.waitForURL('**/', { timeout: 15000 });
}

async function auditWcag22(page, screenName) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  await test.info().attach(`${screenName}-axe-results.json`, {
    body: Buffer.from(JSON.stringify(results, null, 2)),
    contentType: 'application/json',
  });

  expect(
    results.violations,
    `La pantalla ${screenName} presenta ${results.violations.length} violación(es) WCAG. Revisar el JSON adjunto.`
  ).toEqual([]);
}

test('A11Y-01 - pantalla de inicio de sesión cumple WCAG 2.2 AA', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('button', { name: 'Iniciar Sesión' })).toBeVisible();
  await auditWcag22(page, 'login');
});

test('A11Y-02 - pantalla inicial de datasets/dashboard cumple WCAG 2.2 AA', async ({ page }) => {
  await loginAsManager(page);
  await expect(page.getByRole('heading', { name: 'Gestión de Datasets' })).toBeVisible();
  await auditWcag22(page, 'dashboard-datasets');
});

test('A11Y-03 - gestión de usuarios cumple WCAG 2.2 AA', async ({ page }) => {
  await loginAsManager(page);
  await page.goto('/usuarios');
  await expect(page.getByRole('heading', { name: 'Gestión de Usuarios' })).toBeVisible();
  await auditWcag22(page, 'user-management');
});
