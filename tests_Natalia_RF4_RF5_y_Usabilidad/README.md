# Pruebas de Natalia Rodríguez: RF-4, RF-5 y Usabilidad

Pruebas automatizadas (Vitest + supertest) del explorador tabular (RF-4) y de la exportación y los reportes (RF-5).

## Contenido

| Archivo | Casos |
|---|---|
| `tests/unit/rf4-rows.test.ts` | RF4-UT-01 a RF4-UT-05 |
| `tests/unit/rf5-exporters.test.ts` | RF5-UT-01 a RF5-UT-09 |
| `tests/integration/rf4.integration.test.ts` | RF4-INT-01 a RF4-INT-06 |
| `tests/integration/rf5.integration.test.ts` | RF5-INT-01 a RF5-INT-06 |
| `tests/fixtures/` | Datos sintéticos (`rf4-rows.ts`, `rf5-kpis.ts`), sin datos personales |
| `vitest.config.ts` | Configuración: reporte JUnit y cobertura v8 |

Los casos que fallan lo hacen a propósito: evidencian defectos registrados en el informe (DEF-RF4-xxx y DEF-RF5-xxx).

## Cómo ejecutarlas

1. Copiar la carpeta `tests` y el archivo `vitest.config.ts` dentro de `Proyecto-Fase-3/backend/`.
2. En `Proyecto-Fase-3/backend`:

```
npm install
npm i --no-save vitest@2 @vitest/coverage-v8@2 supertest @types/supertest jszip
npx vitest run
npx vitest run --coverage
```

El reporte JUnit queda en `test-report/junit.xml` y la cobertura en `coverage/`.

## Pruebas manuales (documentadas en el informe)

- Pruebas de sistema RF-4 y RF-5 (manuales, Chrome).
- Revisión WCAG 2.2 AA: A11Y-04 (Login), A11Y-05 (Dashboard y exportación), A11Y-06 (Tabla).
- UX-USR-01: prueba de usabilidad con 3 personas (M5 y SUS).
- UAT-01 a UAT-03: escenarios de aceptación.
- Análisis estático: ESLint y SonarQube.
