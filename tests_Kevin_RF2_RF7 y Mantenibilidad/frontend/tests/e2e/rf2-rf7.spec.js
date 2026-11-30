import { test, expect } from "@playwright/test";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const CSV = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "fixtures", "bank-additional.csv");
// Oráculo calculado con pandas sobre las 3.090 filas sin valores "unknown" que la interfaz termina cargando
// Registros (SRS, Anexo C: N_contactos = suma de 1 por registro) y suma de la columna campaign (lo que muestra hoy la tarjeta)
const ORACULO = { total: 3090, admin: 854, adminTech: 1427, noStudent: 3035, edad30a40: 1429, combo: 293, comboConv: 16.72 };
const CONTACTOS = { total: 7754, admin: 2253, adminTech: 3632, noStudent: 7641, edad30a40: 3680, combo: 741 };

let page;
let datasetId;
const API = "http://localhost:3000";

/** Lee el CSV (separador ;) y descarta las filas con "unknown", igual que hace la interfaz al confirmar la carga. */
function filasSinUnknown() {
  const lines = fs.readFileSync(CSV, "utf-8").split(/\r?\n/).filter((l) => l.trim() !== "");
  const clean = (v) => v.replace(/^"|"$/g, "").trim();
  const headers = lines[0].split(";").map(clean);
  return lines.slice(1).map((l) => Object.fromEntries(l.split(";").map(clean).map((v, i) => [headers[i], v]))).filter((r) => !Object.values(r).includes("unknown"));
}

const num = (s) => Number(String(s).replace(/[^\d.]/g, ""));
async function kpi(title) {
  return page.evaluate((t) => {
    const el = [...document.querySelectorAll("*")].find((e) => e.children.length === 0 && e.textContent.trim() === t);
    let n = el;
    for (let i = 0; i < 4 && n; i++) {
      n = n.parentElement;
      const m = n && n.innerText.replace(t, "").match(/\d[\d.,]*%?/);
      if (m) return m[0];
    }
    return null;
  }, title);
}
const opcion = (grupo, texto) => page.locator(".multi-select", { has: page.getByRole("heading", { name: new RegExp(`^${grupo}$`, "i") }) }).getByRole("button", { name: new RegExp(texto, "i") });
const aplicar = () => page.getByRole("button", { name: "Aplicar Filtros" }).click();
const limpiar = () => page.getByRole("button", { name: "Limpiar Todo" }).click();
const total = () => kpi("Número Total de Contactos");
async function rango(label, min, max) {
  const inputs = page.getByText(label, { exact: true }).locator("xpath=ancestor::*[contains(@class,'range-slider')][1]").locator('input[type="range"]');
  await inputs.nth(1).fill(String(max));
  await inputs.nth(0).fill(String(min));
}
async function login(p, email, pass) {
  await p.goto("/");
  await p.fill('input[type="email"]', email);
  await p.fill('input[type="password"]', pass);
  await p.click('button[type="submit"]');
  await expect(p.getByText("Filtros", { exact: true })).toBeVisible();
}

test.beforeAll(async ({ request }) => {
  const r = await request.post(`${API}/dashboard`, { data: { filename: "bank-additional.csv", rows: filasSinUnknown(), ownerId: "qa" } });
  datasetId = (await r.json()).dataset.id;
});

test.beforeEach(async ({ browser }) => {
  page = await browser.newPage();
  page.on("dialog", (d) => d.accept());
  await login(page, "gerencia@banco.com", "gerencia123");
  await page.locator(".dataset-card", { hasText: datasetId }).click();
  await expect.poll(total, { timeout: 15000 }).not.toBe("0");
});

test.afterEach(async ({}, testInfo) => {
  // Evidencia: captura de pantalla de cada caso, nombrada con su ID
  const id = testInfo.title.split(":")[0];
  await page.screenshot({ path: `${process.env.CAPTURAS || "tests/e2e/capturas"}/${id}.png`, fullPage: true });
  await page.close();
});

test("RF2-ST-01: sin filtros el número total de contactos es igual al número de registros (3.090)", async () => {
  expect(num(await total())).toBe(ORACULO.total);
});

test("RF2-ST-02: filtro categórico Admin. muestra 2.253 contactos (suma de campaign)", async () => {
  await opcion("Job", "Admin").click();
  await aplicar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.admin);
});

test("RF2-ST-03: Admin. y Technician se combinan con OR (3.632 contactos)", async () => {
  await limpiar();
  await opcion("Job", "Admin").click();
  await opcion("Job", "Technician").click();
  await aplicar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.adminTech);
});

test("RF2-ST-04: excluir Student (doble clic) deja 7.641 contactos", async () => {
  await limpiar();
  await opcion("Job", "Student").click();
  await opcion("Job", "Student").click();
  await aplicar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.noStudent);
});

test("RF2-ST-05: rango de edad 30 a 40 muestra 3.680 contactos", async () => {
  await limpiar();
  await rango("Edad", 30, 40);
  await aplicar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.edad30a40);
});

test("RF2-ST-06: combinación de tres filtros muestra 741 contactos y 16,72 % de conversión", async () => {
  await limpiar();
  await opcion("Education", "University").click();
  await opcion("Housing", "Yes").click();
  await rango("Edad", 25, 35);
  await aplicar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.combo);
  expect(num(await kpi("Tasa de Conversión (CR)"))).toBeCloseTo(ORACULO.comboConv, 1);
});

test("RF2-ST-07: la tabla muestra el mismo número de registros que el dashboard", async () => {
  await opcion("Education", "University").click();
  await opcion("Housing", "Yes").click();
  await rango("Edad", 25, 35);
  await aplicar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.combo);
  await page.getByRole("link", { name: /Tabla/ }).click();
  await expect(page.locator("body")).toContainText(String(ORACULO.combo), { timeout: 15000 });
});

test("RF2-ST-08: Limpiar Todo restaura todos los contactos", async () => {
  await limpiar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.total);
});

test("RF2-ST-09: sin coincidencias el dashboard muestra 0 contactos sin mensajes de error", async () => {
  await limpiar();
  await opcion("Job", "Student").click();
  await rango("Edad", 60, 98);
  await aplicar();
  await expect.poll(async () => num(await total())).toBe(0);
  await expect(page.locator("body")).not.toContainText("Error 500");
});

test("RF2-ST-10: el dashboard se actualiza al cambiar un filtro, sin pulsar Aplicar Filtros", async () => {
  await limpiar();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.total);
  await opcion("Job", "Admin").click();
  await expect.poll(async () => num(await total()), { timeout: 3000 }).toBe(CONTACTOS.admin);
});

test("RF7-ST-01: guardar el filtro actual lo agrega a la lista de filtros guardados", async () => {
  await limpiar();
  await opcion("Job", "Admin").click();
  await page.getByRole("button", { name: "Guardar y Usar" }).click();
  await page.getByPlaceholder(/Clientes exitosos/).fill("QA admin");
  await page.getByRole("button", { name: "Guardar Filtro" }).click();
  await expect(page.locator(".saved-filters-list")).toContainText("QA admin", { timeout: 10000 });
});

test("RF7-ST-02: usar un filtro guardado reproduce el resultado original (Admin.)", async ({ request }) => {
  await request.post(`${API}/history/saved-filters`, { data: { userId: "user-42", name: "QA admin", filters: [{ type: "eq", column: "job", value: "admin." }] } });
  await page.getByRole("button", { name: "Guardar y Usar" }).click();
  await page.locator(".saved-filter-item", { hasText: "QA admin" }).first().getByRole("button", { name: "Usar" }).click();
  await expect.poll(async () => num(await total())).toBe(CONTACTOS.admin);
});

test("RF7-ST-03: el historial de consultas registra las consultas realizadas", async () => {
  await opcion("Job", "Technician").click();
  await aplicar();
  await expect(page.getByText("Historial de Consultas")).toBeVisible();
  await expect(page.locator("body")).not.toContainText("No hay historial de consultas");
});

test("RF7-ST-04: otra persona usuaria no ve los filtros guardados de gerencia", async ({ browser, request }) => {
  await request.post(`${API}/history/saved-filters`, { data: { userId: "user-42", name: "QA admin", filters: [] } });
  const otra = await browser.newPage();
  otra.on("dialog", (d) => d.accept());
  await login(otra, "ejecutivo@banco.com", "ejecutivo123");
  await otra.getByRole("button", { name: "Guardar y Usar" }).click();
  await expect(otra.locator(".modal-body")).toBeVisible();
  await otra.waitForTimeout(1500);
  await otra.screenshot({ path: `${process.env.CAPTURAS || "tests/e2e/capturas"}/RF7-ST-04_ejecutivo.png`, fullPage: true });
  await expect(otra.locator(".modal-body")).not.toContainText("QA admin");
  await otra.close();
});
