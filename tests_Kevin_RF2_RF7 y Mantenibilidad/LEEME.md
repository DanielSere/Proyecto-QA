# Pruebas de RF-2, RF-7 y Mantenibilidad (Kevin Espinoza)

Copie estas carpetas dentro de Proyecto-Fase-3 (sobre backend/ y frontend/).

## Dependencias de desarrollo
- backend:  npm i -D vitest @vitest/coverage-v8 supertest @types/supertest
- frontend: npm i -D vitest @vitest/coverage-v8 jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test
  (si npm marca conflictos de versiones, agregue --legacy-peer-deps; material-react-table necesita además @mui/x-date-pickers y dayjs)

## Ejecución
- Backend (unitarias e integración): `npm run test:coverage`. Las de RF-7 requieren MongoDB en mongodb://127.0.0.1:27017 (o MONGODB_TEST_URI).
- Frontend (componentes): `npm run test:coverage`.
- Sistema: levante MongoDB, el backend (`npm run dev`) y el frontend (`npm run dev`), y ejecute `npx playwright test`.
- Carga: cargue bank-additional-full.csv con POST /dashboard, tome el id y ejecute `k6 run -e DS=<id> backend/tests/performance/rf2-carga.js`.

Agregue a package.json los scripts "test": "vitest run" y "test:coverage": "vitest run --coverage".
Las pruebas que fallan hoy documentan defectos (ver DEF-K01 a DEF-K16): deben pasar cuando se corrijan.
