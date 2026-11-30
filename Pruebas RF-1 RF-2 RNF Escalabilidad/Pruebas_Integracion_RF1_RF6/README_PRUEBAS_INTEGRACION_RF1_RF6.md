# Pruebas dinámicas de integración - RF-1 y RF-6

## Propósito y correspondencia con el PDF de QA

El PDF **Proyecto Integrado de Auditoría y Validación de Sistemas de Información**, páginas 4-5, define integración como la comprobación de la colaboración entre componentes (por ejemplo, servicio con base de datos) y exige verificar el **efecto de lado**, no solamente la respuesta recibida.

Esta suite sigue esa definición:

- **RF-1:** Express `DashboardController` + `DatasetRepository` + `StorageService` + validación de `BankRowSchema` + cálculo de agregaciones y KPIs. Se utiliza el sistema real de archivos en un directorio temporal.
- **RF-6:** Express `AuthController` + `AccessControlFacade` + `AuthService` + modelos Mongoose + MongoDB. Se crea una base exclusiva `qa_integration_test` para evitar tocar datos de desarrollo.

No son pruebas unitarias porque no se sustituyen los componentes principales por mocks. Tampoco son pruebas de sistema/E2E: no se levanta el frontend ni se recorre la aplicación desde un navegador.

## 1. Casos de integración incluidos

### RF-1 - Carga y validación de datos

**RF1-INT-01 - Persiste filas válidas, reporte de errores y agregaciones**

- **Prioridad:** Alta.
- **Resultado esperado:** HTTP 201; una fila válida guardada como JSON normalizado; una fila inválida excluida y registrada en el archivo de errores; agregaciones guardadas; consulta posterior de agregaciones y KPIs coherente con la fila persistida.
- **Característica ISO/IEC 25010:** Adecuación funcional.
- **Objetivo:** Comprobar la colaboración entre el endpoint de carga, el esquema de validación, el repositorio, el almacenamiento y los componentes de cálculo.
- **Precondiciones:** Backend con dependencias instaladas; directorio temporal de prueba disponible.
- **Datos:** Dos registros sintéticos: uno válido y otro con `contact='email'`; `pdays='999'` en el registro válido.
- **Efecto lateral que se comprueba:** creación de `<id>.json`, `<id>_errors.json` y `<id>_aggs.json`; persistencia de `pdays=null`; lectura de datos en solicitudes GET posteriores.
- **Estado inicial:** No ejecutado en este entorno.

**RF1-INT-03 - Rechaza por la API una edad fuera del rango del SRS**

- **Prioridad:** Alta.
- **Resultado esperado:** la fila con `age=16` se clasifica como inválida; `invalidRows=1`, `rowsCount=0`, archivo de datos vacío y error persistido.
- **Característica ISO/IEC 25010:** Adecuación funcional.
- **Objetivo:** comprobar que los límites del SRS se aplican al flujo integrado y que una fila fuera de rango no se persiste como válida.
- **Precondiciones:** servidor de prueba y almacenamiento temporal disponibles.
- **Datos:** registro sintético con edad 16; el SRS indica mínimo de 17 años.
- **Efecto lateral que se comprueba:** el registro no aparece en `<id>.json` y sí queda en `<id>_errors.json`.
- **Estado inicial:** No ejecutado. Se anticipa un posible fallo porque el esquema actual permite edades desde 0; debe confirmarse con la ejecución.

**RF1-INT-02 - Rechaza una solicitud incompleta sin generar recursos**

- **Prioridad:** Media.
- **Resultado esperado:** HTTP 400; repositorio vacío y directorio temporal sin archivos.
- **Característica ISO/IEC 25010:** Adecuación funcional.
- **Objetivo:** Verificar que el controlador valide la estructura mínima de la solicitud antes de crear un dataset.
- **Precondiciones:** Servidor de pruebas y almacenamiento temporal disponibles.
- **Datos:** Solicitud con `rows` pero sin `filename`.
- **Efecto lateral que se comprueba:** ausencia de metadatos y archivos nuevos tras el rechazo.
- **Estado inicial:** No ejecutado en este entorno.

### RF-6 - Gestión de usuarios y perfiles de acceso

**RF6-INT-01 - Persiste la sesión y la invalida al cerrar sesión**

- **Prioridad:** Alta.
- **Resultado esperado:** el login devuelve una sesión activa almacenada en MongoDB y actualiza `lastLogin`; el logout cambia `isActive` a `false`; una consulta posterior al perfil con esa sesión devuelve HTTP 401.
- **Característica ISO/IEC 25010:** Seguridad.
- **Objetivo:** Verificar la colaboración entre la API, la fachada de acceso, el servicio de autenticación, los modelos y MongoDB.
- **Precondiciones:** MongoDB de pruebas disponible; usuario Gerencia sintético insertado.
- **Datos:** `gerencia@qa.local` y contraseña sintética `Gerencia-QA-123!`.
- **Efecto lateral que se comprueba:** actualización de `lastLogin`, inserción de un documento `Session` y actualización persistente de `isActive`.
- **Estado inicial:** No ejecutado en este entorno.

**RF6-INT-02 - Gerencia crea un usuario y Ejecutivo no puede hacerlo**

- **Prioridad:** Alta.
- **Resultado esperado:** Gerencia recibe HTTP 201 y el usuario queda guardado con contraseña cifrada; Ejecutivo recibe HTTP 403 y el usuario no autorizado no aparece en MongoDB.
- **Característica ISO/IEC 25010:** Seguridad.
- **Objetivo:** Verificar el flujo completo de autorización RBAC desde el endpoint hasta la consulta de permisos y la persistencia de usuarios.
- **Precondiciones:** Base de pruebas con cuentas Gerencia/Ejecutivo y permisos RBAC precargados.
- **Datos:** Usuarios y contraseñas sintéticos; permiso `users/manage` para Gerencia y solamente `users/read` para Ejecutivo.
- **Efecto lateral que se comprueba:** inserción del usuario autorizado y ausencia de inserción para la operación denegada; contraseña guardada como hash.
- **Estado inicial:** No ejecutado en este entorno.

## 2. Archivos y ubicación

Copiar el contenido de `backend/` de este paquete dentro de `Proyecto-Fase-3/backend/`:

```text
backend/
├── vitest.integration.config.ts
└── tests/
    └── integration/
        ├── rf1.integration.test.ts
        └── rf6.integration.test.ts
```

Agregar el siguiente script al objeto `scripts` de `backend/package.json` (sin borrar los scripts existentes):

```json
"test:integration": "vitest run --config vitest.integration.config.ts"
```

Se reutiliza Vitest 0.34.6 instalado para las pruebas unitarias. Las demás dependencias (`express`, `mongoose`, `bcryptjs`) ya pertenecen al backend.

## 3. Ejecución RF-1

Desde `Proyecto-Fase-3/backend/`:

```bash
npm run test:integration
```

RF-1 utiliza directorios temporales y no requiere MongoDB. Las pruebas eliminan esos directorios al terminar.

## 4. Preparar y ejecutar RF-6

RF-6 requiere un servidor MongoDB local o de pruebas. **No uses la URI de desarrollo ni producción.** Crea una base vacía llamada exactamente `qa_integration_test` y define una variable de entorno:

```bash
export MONGODB_TEST_URI='mongodb://127.0.0.1:27017/qa_integration_test'
```

La suite comprueba el nombre de la base antes de conectarse y se niega a ejecutar si no es `qa_integration_test`. En esa base únicamente, elimina y crea colecciones/datos sintéticos para repetir los casos de forma aislada.

Ejecuta:

```bash
npm run test:integration
```

Si `MONGODB_TEST_URI` no está definida, Vitest marca RF-6 como omitida; no la presenta como aprobada.

### Importante: preparación de permisos

Los tests insertan expresamente en MongoDB los permisos de Gerencia y Ejecutivo para comprobar el flujo real de autorización. En el código revisado, `initializePermissions()` está implementada en `src/models/scripts/initializePermissions.ts`, pero no se encontró su invocación en `server.ts` ni en `AuthController`. En una instalación limpia, debe confirmarse cómo se carga esa colección; de lo contrario, `canManageUsers()` no encontrará permisos y las operaciones de Gerencia podrían responder 403. Este punto debe registrarse como hallazgo separado y verificarse en la configuración real de despliegue.

## 5. Criterios de entrada y salida

**Entrada:** pruebas unitarias anteriores documentadas; dependencias instaladas; código correspondiente a la misma versión del proyecto; directorio temporal disponible; y MongoDB de pruebas aislada para RF-6.

**Salida:** registrar cada caso como Aprobado, Fallido, Bloqueado o No ejecutado. Un caso solo se marca Aprobado cuando se confirma tanto el resultado esperado como su efecto lateral. Todo fallo debe convertirse en un defecto con pasos reproducibles, evidencia, severidad, prioridad y vínculo al ID del caso.

## 6. Límites del paquete

- No modifica el código de producción.
- No instala ni inicia MongoDB.
- No ejecuta pruebas contra datos reales.
- RF-6 necesita que el usuario configure `MONGODB_TEST_URI` antes de ejecutarse.
- No se afirma que las pruebas estén aprobadas: deben ejecutarse en el entorno local del proyecto y documentar los resultados reales. El comando único `npm run test:integration` ejecuta ambas suites con salida detallada; si `MONGODB_TEST_URI` no está definida, RF-6 queda omitida y no se considera aprobada.
