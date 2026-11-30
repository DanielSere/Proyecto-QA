# Pruebas unitarias – RF-1 y RF-6 (backend y frontend)

Este paquete reúne pruebas unitarias de backend y de frontend para RF-1 (Carga y validación de datos) y RF-6 (Gestión de usuarios).

Las pruebas de frontend renderizan componentes React y simulan sus dependencias (`useData`, `useAuth`, `useApi` y `useGlobalSession`). No levantan el servidor, no llaman a una API real y no requieren MongoDB.

## Estructura

```text
qa_unit_tests_bundle/
├── backend/
│   ├── tests/unit/
│   ├── vitest.config.ts
│   └── package.scripts.fragment.json
├── frontend/
│   ├── tests/unit/
│   ├── tests/setup.js
│   ├── vitest.config.js
│   └── package.scripts.fragment.json
└── README_PRUEBAS_UNITARIAS_RF1_RF6.md
```

## 1. Instalar y ejecutar pruebas del backend

Copiar `qa_unit_tests_bundle/backend/tests` y `qa_unit_tests_bundle/backend/vitest.config.ts` dentro de la carpeta `backend/` del proyecto.

Desde `Proyecto-Fase-3/backend/`, instalar las herramientas:

```bash
npm install --save-dev vitest@0.34.6 @vitest/coverage-v8@0.34.6
```

Agregar a `scripts` en `backend/package.json`:

```json
{
  "test": "vitest run",
  "test:coverage": "vitest run --coverage"
}
```

Ejecutar:

```bash
npm test
npm run test:coverage
```

El reporte HTML de cobertura se genera en `backend/coverage/`.

### Casos incluidos en backend

**RF-1 – `bankRow.test.ts`**

- Normalización de nombres de columnas y conversión de números.
- Conversión de `pdays=999` a `null`.
- Rechazo de un canal de contacto inválido.
- Rechazo de un campo obligatorio ausente.
- Límites y categorías del diccionario de datos del SRS.

Los casos RF1-UT-05 a RF1-UT-12 se diseñaron para evidenciar diferencias entre el diccionario del SRS y el esquema actual. Esos casos pueden fallar inicialmente porque el esquema actual no aplica todos los rangos y categorías documentados. No cambies el resultado esperado solo para hacer pasar la prueba: registra el comportamiento como defecto y contrástalo con el SRS.

**RF-6 – `userModel.test.ts`, `authService.test.ts`, `accessControlFacade.test.ts`**

- Validación del modelo y roles.
- Comprobación de permisos.
- Exclusión de la contraseña al listar usuarios.
- Eliminación y creación de usuarios.
- Restricciones para crear o actualizar usuarios según la sesión.

## 2. Instalar y ejecutar pruebas del frontend

Copiar `qa_unit_tests_bundle/frontend/tests` y `qa_unit_tests_bundle/frontend/vitest.config.js` dentro de la carpeta `frontend/` del proyecto.

Desde `Proyecto-Fase-3/frontend/`, instalar las herramientas:

```bash
npm install --save-dev vitest@0.34.6 @vitest/coverage-v8@0.34.6 @testing-library/react@14.3.1 @testing-library/jest-dom@6.6.4 jsdom@22.1.0
```

Agregar a `scripts` en `frontend/package.json`:

```json
{
  "test": "vitest run",
  "test:coverage": "vitest run --coverage"
}
```

Ejecutar:

```bash
npm test
npm run test:coverage
```

El reporte HTML se genera en `frontend/coverage/`.

### Casos incluidos en frontend

**RF-1 – `DatasetSelector.test.jsx`**

- RF1-FE-UT-01: abre el formulario y muestra el reporte al seleccionar un CSV válido.
- RF1-FE-UT-02: muestra un aviso si se selecciona un archivo que no es CSV.
- RF1-FE-UT-03: envía las filas procesadas al contexto cuando se confirma la carga. La función `createDataset` se simula; no se realiza una petición HTTP real.

**RF-6 – `UserManagement.test.jsx`**

- RF6-FE-UT-01: impide que un usuario con rol `ejecutivo` acceda a la pantalla de gestión.
- RF6-FE-UT-02: permite a una persona con rol `gerencia` enviar el formulario de creación de usuario.
- RF6-FE-UT-03: presenta en la tabla los usuarios recibidos del servicio API simulado.

## 3. Alcance y limitaciones

- Las pruebas de backend aíslan funciones, modelos y servicios con dobles de prueba.
- Las pruebas de frontend aíslan componentes React y simulan los hooks/contextos que consumen.
- No son pruebas de integración: no comprueban la comunicación real con MongoDB ni con Express.
- No son pruebas de sistema ni de extremo a extremo: no levantan la aplicación completa ni recorren el navegador real.
- La cobertura de frontend configurada se limita a `DatasetSelector.jsx` y `UserManagement.jsx`; no representa cobertura de toda la aplicación React.
- La suite de frontend verifica el comportamiento actual del componente de carga. La validación integral de estructura, tipos y rangos sigue correspondiendo principalmente al backend y al SRS.
- Los datos utilizados son sintéticos. No utilizar usuarios, contraseñas ni datos personales reales.
- El paquete no modifica archivos de producción del proyecto; solo añade configuración y pruebas.

## 4. Compatibilidad

Versiones sugeridas para este proyecto: Node.js 20 o superior y Vitest 0.34.6. Se usa Vitest 0.34.6 para mantener compatibilidad con la versión Vite 4 que ya utiliza el frontend.
