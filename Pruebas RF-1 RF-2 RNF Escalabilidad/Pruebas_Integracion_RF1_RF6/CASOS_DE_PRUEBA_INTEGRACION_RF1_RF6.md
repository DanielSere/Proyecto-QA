# Matriz de casos de prueba de integración - RF-1 y RF-6

Los resultados obtenidos y estados se dejan como **No ejecutado** hasta recibir una ejecución real del equipo. La preparación del código de prueba no equivale a su aprobación.

## RF-1 - Carga y validación de datos

### RF1-INT-01

**ID:** RF1-INT-01  
**Prioridad:** Alta  
**Resultado esperado:** La solicitud `POST /dashboard` devuelve HTTP 201; se guardan las filas válidas en `<id>.json`, el registro inválido en `<id>_errors.json` y las agregaciones en `<id>_aggs.json`. El registro válido queda normalizado (`age` y `duration` numéricos, `pdays=999` convertido a `null`). Una consulta posterior a `/dashboard/:id/aggs` y `/dashboard/:id/kpis` devuelve resultados coherentes con los datos persistidos.  
**Nombre:** Persiste el dataset, el reporte de errores y las agregaciones después de la carga.  
**Característica 25010 que evidencia:** Adecuación funcional.  
**Resultado obtenido:** Pendiente de ejecución en el entorno del equipo. No se declara aprobado antes de verificar los archivos y la respuesta de las solicitudes posteriores.  
**Objetivo:** Comprobar la colaboración del endpoint de carga con la normalización y validación, el repositorio, el almacenamiento físico y los componentes de cálculo de KPI/agregaciones.  
**Precondiciones:** Backend con dependencias instaladas; servidor de prueba disponible; directorio temporal vacío; ruta `/dashboard` montada con los componentes reales.  
**Estado:** No ejecutado.  
**Requerimiento asociado:** RF-1: Carga y validación de datos.  
**Datos de prueba:** Archivo lógico `clientes.csv`; un registro válido sintético con `age='35'`, `duration='120'`, `contact='cellular'`, `pdays='999'`, `y='yes'` y columnas económicas con punto; un segundo registro igual salvo `contact='email'`, valor no permitido por el esquema.  
**Evidencia:** `backend/tests/integration/rf1.integration.test.ts`, prueba `RF1-INT-01`; al ejecutar, conservar salida de Vitest y verificar `<id>.json`, `<id>_errors.json` y `<id>_aggs.json` dentro del directorio temporal.  
**Tipo y nivel de prueba:** Dinámica, nivel de integración backend (Express API ↔ controlador ↔ esquema de dominio ↔ repositorio ↔ almacenamiento; agregaciones y KPIs).  
**Pasos o nombre de la prueba automatizada:** Ejecutar `npm run test:integration -- --reporter=verbose tests/integration/rf1.integration.test.ts` desde `backend/`; prueba automatizada `RF1-INT-01 persiste filas válidas, reporte de errores y agregaciones al crear un dataset`.  
**Responsable:** Daniel Sequeira Requenes.

### RF1-INT-03

**ID:** RF1-INT-03  
**Prioridad:** Alta  
**Resultado esperado:** La solicitud devuelve HTTP 201 porque el endpoint procesa filas válidas e inválidas de forma parcial, pero la fila con edad 16 se clasifica como inválida: `invalidRows=1`, `rowsCount=0`, archivo de datos vacío y error registrado en `<id>_errors.json`. El SRS define 17 años como edad mínima.  
**Nombre:** Rechaza desde la API una edad fuera del rango definido por el SRS.  
**Característica 25010 que evidencia:** Adecuación funcional.  
**Resultado obtenido:** Pendiente de ejecución. Por el código revisado, `BankRowSchema` actualmente permite edades desde 0; se anticipa que este caso revele un fallo, pero debe confirmarse ejecutándolo.  
**Objetivo:** Verificar que los límites del diccionario de datos se apliquen en el flujo completo de carga y que una fila fuera de rango no llegue al archivo persistido.  
**Precondiciones:** Backend de pruebas activo; directorio temporal vacío; ruta `/dashboard` montada con el controlador y esquema reales.  
**Estado:** No ejecutado; posible fallo conocido por la discrepancia entre el rango del SRS y la validación del esquema.  
**Requerimiento asociado:** RF-1: Carga y validación de datos; validación de tipos y consistencia de registros.  
**Datos de prueba:** Registro sintético válido en todos sus campos salvo `age='16'`; el SRS establece el mínimo en 17.  
**Evidencia:** `backend/tests/integration/rf1.integration.test.ts`, prueba `RF1-INT-03`; al ejecutar, conservar salida de Vitest y revisar `<id>.json` y `<id>_errors.json`.  
**Tipo y nivel de prueba:** Dinámica, nivel de integración backend (API ↔ controlador ↔ esquema de validación ↔ repositorio ↔ almacenamiento); camino negativo / frontera.  
**Pasos o nombre de la prueba automatizada:** Ejecutar `npm run test:integration`; prueba `RF1-INT-03 rechaza desde la API una edad fuera del rango definido por el SRS`.  
**Responsable:** Daniel Sequeira Requenes.

### RF1-INT-02

**ID:** RF1-INT-02  
**Prioridad:** Media  
**Resultado esperado:** La solicitud incompleta devuelve HTTP 400 con el mensaje de validación; el repositorio permanece vacío y no se crean archivos de datos, errores o agregaciones.  
**Nombre:** Rechaza una solicitud incompleta sin crear archivos ni metadatos.  
**Característica 25010 que evidencia:** Adecuación funcional.  
**Resultado obtenido:** Pendiente de ejecución en el entorno del equipo.  
**Objetivo:** Verificar que el controlador interrumpa el flujo antes de invocar al repositorio o al almacenamiento cuando faltan los datos mínimos de la solicitud.  
**Precondiciones:** Backend de pruebas activo; directorio temporal vacío; repositorio nuevo.  
**Estado:** No ejecutado.  
**Requerimiento asociado:** RF-1: Carga y validación de datos.  
**Datos de prueba:** Solicitud JSON con `rows` como arreglo, pero sin el campo `filename`.  
**Evidencia:** `backend/tests/integration/rf1.integration.test.ts`, prueba `RF1-INT-02`; la ejecución verificará el código HTTP, el arreglo de metadatos y el contenido del directorio temporal.  
**Tipo y nivel de prueba:** Dinámica, nivel de integración backend (API ↔ controlador ↔ repositorio ↔ almacenamiento), camino negativo.  
**Pasos o nombre de la prueba automatizada:** Ejecutar `npm run test:integration -- --reporter=verbose tests/integration/rf1.integration.test.ts`; prueba automatizada `RF1-INT-02 rechaza una solicitud incompleta sin guardar archivos ni metadatos`.  
**Responsable:** Daniel Sequeira Requenes.

## RF-6 - Gestión de usuarios y perfiles de acceso

### RF6-INT-01

**ID:** RF6-INT-01  
**Prioridad:** Alta  
**Resultado esperado:** El login devuelve HTTP 200, actualiza `lastLogin` en el documento del usuario e inserta una sesión activa en MongoDB. El logout devuelve HTTP 200 y cambia `isActive` a `false` en esa sesión. Un `GET /auth/profile` posterior, usando el mismo identificador de sesión, devuelve HTTP 401.  
**Nombre:** Persiste la sesión de autenticación y la invalida al cerrar sesión.  
**Característica 25010 que evidencia:** Seguridad.  
**Resultado obtenido:** Pendiente de ejecución; requiere conexión a la base exclusiva `qa_integration_test`.  
**Objetivo:** Comprobar la colaboración entre los endpoints de autenticación, la fachada de control de acceso, el servicio de autenticación, los modelos Mongoose y la persistencia de MongoDB.  
**Precondiciones:** MongoDB de pruebas activo; variable `MONGODB_TEST_URI` configurada con la base `qa_integration_test`; usuario Gerencia sintético creado antes de montar el controlador.  
**Estado:** No ejecutado.  
**Requerimiento asociado:** RF-6: Gestión de usuarios y perfiles de acceso; control de autenticación y ciclo de vida de sesiones.  
**Datos de prueba:** Usuario `gerencia@qa.local`, contraseña sintética `Gerencia-QA-123!`; sesión generada por el endpoint de login.  
**Evidencia:** `backend/tests/integration/rf6.integration.test.ts`, prueba `RF6-INT-01`; al ejecutar, conservar la salida de Vitest y las verificaciones de `User.lastLogin` y `Session.isActive` antes y después del logout.  
**Tipo y nivel de prueba:** Dinámica, nivel de integración backend (API ↔ fachada ↔ servicio ↔ modelos ↔ base de datos); camino feliz y verificación del efecto lateral de persistencia.  
**Pasos o nombre de la prueba automatizada:** Configurar `MONGODB_TEST_URI` y ejecutar `npm run test:integration -- --reporter=verbose tests/integration/rf6.integration.test.ts`; prueba `RF6-INT-01 crea una sesión persistente al iniciar sesión y la invalida al cerrar sesión`.  
**Responsable:** Daniel Sequeira Requenes.

### RF6-INT-02

**ID:** RF6-INT-02  
**Prioridad:** Alta  
**Resultado esperado:** Gerencia inicia sesión y puede crear un usuario; el endpoint devuelve HTTP 201 y el usuario se almacena en MongoDB con la contraseña en forma de hash. Ejecutivo inicia sesión e intenta crear otro usuario; el endpoint devuelve HTTP 403 y el documento no se crea.  
**Nombre:** Aplica los permisos de gestión de usuarios antes de persistir una cuenta.  
**Característica 25010 que evidencia:** Seguridad.  
**Resultado obtenido:** Pendiente de ejecución; requiere conexión a la base exclusiva `qa_integration_test`.  
**Objetivo:** Comprobar que el permiso consultado desde MongoDB se aplique en el flujo completo de creación de usuarios y que una solicitud no autorizada no produzca inserciones.  
**Precondiciones:** MongoDB de pruebas activo; `MONGODB_TEST_URI` apunta a `qa_integration_test`; cuentas sintéticas Gerencia y Ejecutivo; permisos RBAC insertados en la base de pruebas.  
**Estado:** No ejecutado.  
**Requerimiento asociado:** RF-6: Gestión de usuarios y perfiles de acceso; autorización según el rol.  
**Datos de prueba:** Gerencia `gerencia@qa.local`; Ejecutivo `ejecutivo@qa.local`; permiso `users/manage` para Gerencia y únicamente `users/read` para Ejecutivo; cuentas por crear `nuevo.ejecutivo@qa.local` y `usuario.no.autorizado@qa.local`.  
**Evidencia:** `backend/tests/integration/rf6.integration.test.ts`, prueba `RF6-INT-02`; al ejecutar, conservar la salida de Vitest, el documento insertado, la comprobación bcrypt del hash y la consulta que confirma que la cuenta denegada no existe.  
**Tipo y nivel de prueba:** Dinámica, nivel de integración backend (API ↔ middleware de sesión ↔ fachada RBAC ↔ servicio ↔ modelos ↔ MongoDB); camino autorizado y negativo.  
**Pasos o nombre de la prueba automatizada:** Configurar `MONGODB_TEST_URI` y ejecutar `npm run test:integration -- --reporter=verbose tests/integration/rf6.integration.test.ts`; prueba `RF6-INT-02 permite a Gerencia crear un usuario persistido y bloquea la misma operación a Ejecutivo`.  
**Responsable:** Daniel Sequeira Requenes.

## Observación técnica pendiente de confirmar

En el código inspeccionado, `initializePermissions()` existe en `backend/src/models/scripts/initializePermissions.ts`, pero no se encontró una invocación desde `server.ts` ni desde el constructor de `AuthController`. Los tests RF-6 preparan los permisos dentro de la base aislada para probar la colaboración RBAC en el flujo de peticiones. La carga de permisos durante el arranque real debe verificarse por separado y, si no existe otro mecanismo de despliegue, registrarse como defecto.
