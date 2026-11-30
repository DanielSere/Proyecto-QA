# Pruebas dinámicas por tipo — RF-1 y RF-6

Este paquete organiza las pruebas dinámicas por **tipo**, conforme al PDF de QA: funcionales, rendimiento y carga, seguridad, y usabilidad/accesibilidad. Se refiere únicamente al sistema del equipo. Ejecutar todo contra `localhost` y una base MongoDB exclusiva de QA.

## 1. Pruebas funcionales

No se duplica la suite ya ejecutada. Los 44 casos dinámicos existentes de RF-1 y RF-6 (unitarias, integración y sistema) son evidencia funcional:

- RF-1: carga correcta, validaciones positivas/negativas, archivo no CSV, campos ausentes, valores fuera de rango y consulta de KPI.
- RF-6: modelo/roles, autenticación correcta e incorrecta, creación de usuarios, autorización por perfil y cierre de sesión.

Al actualizar la matriz de trazabilidad, clasificar estos casos también bajo el tipo **Funcional** sin cambiar sus IDs ni duplicar sus ejecuciones.

## 2. Rendimiento y carga (k6)

### Umbrales declarados antes de ejecutar

El SAD, sección 10, página 16, indica:

- Login: menos de 1 segundo.
- Carga inicial del dashboard: menos de 3 segundos.

Para hacer medible el comportamiento bajo concurrencia, el equipo propone aplicar esos valores al percentil 95 (P95):

- PERF-01 login: `p(95) < 1000 ms`.
- PERF-02 endpoint KPI que alimenta el dashboard: `p(95) < 3000 ms`.
- En ambos: tasa de solicitudes fallidas menor al 1%.

Nota: PERF-02 mide el endpoint `/dashboard/:id/kpis`, no el tiempo total de renderizado de React en el navegador. Se debe complementar con una medición de carga real en navegador para interpretar el requisito completo de dashboard.

### Preparación

1. Levantar MongoDB de pruebas y backend en `http://127.0.0.1:3000`.
2. Mantener una cuenta sintética de Gerencia en el ambiente de QA.
3. Iniciar el frontend y cargar un CSV pequeño sintético después de arrancar el backend.
4. Obtener el ID de ese dataset desde `GET http://127.0.0.1:3000/dashboard`.
5. Instalar k6 según la documentación de su distribución.

### Ejecutar PERF-01

```bash
export BASE_URL='http://127.0.0.1:3000'
export QA_MANAGER_EMAIL='qa.gerencia@example.test'
export QA_MANAGER_PASSWORD='CLAVE_SINTETICA'
k6 run performance/login_load.js
```

Cada iteración crea una sesión de prueba. Al terminar, limpiar las sesiones de QA desde el script seed de la base de pruebas o volver a preparar esa base.

### Ejecutar PERF-02

```bash
export BASE_URL='http://127.0.0.1:3000'
export QA_MANAGER_EMAIL='qa.gerencia@example.test'
export QA_MANAGER_PASSWORD='CLAVE_SINTETICA'
export DATASET_ID='ID_DEL_DATASET_SINTETICO'
k6 run performance/dashboard_kpis_load.js
```

Ambos escenarios usan una rampa moderada de 1, 5 y 10 usuarios virtuales, y luego reducen la carga. Es carga de prueba controlada, no una prueba de estrés destructiva.

## 3. Seguridad (pytest + requests)

### Instalar

```bash
python -m pip install -r security/requirements.txt
```

### Configurar credenciales sintéticas

```bash
export QA_API_URL='http://127.0.0.1:3000'
export QA_MANAGER_EMAIL='qa.gerencia@example.test'
export QA_MANAGER_PASSWORD='CLAVE_SINTETICA'
export QA_EXECUTIVE_EMAIL='qa.ejecutivo@example.test'
export QA_EXECUTIVE_PASSWORD='CLAVE_SINTETICA'
```

### Ejecutar

```bash
python -m pytest -v --tb=short security/test_security_rf1_rf6.py
```

La suite contiene ocho verificaciones automatizadas:

1. Perfil sin sesión.
2. Ejecutivo no puede listar usuarios.
3. Ejecutivo no puede crear usuarios.
4. Logout invalida la sesión.
5. Intento de inyección NoSQL en login.
6. La lista de usuarios no expone contraseñas.
7. Atributos de cookie y exposición del identificador de sesión en JSON.
8. Acceso anónimo al listado de datasets.

El código actual sugiere dos puntos que pueden resultar fallidos y deben verificarse: `login` incluye `sessionId` en el JSON; y las rutas de `DashboardController` no muestran middleware de autenticación. Los resultados se deben registrar tal como se ejecuten, sin cambiar las expectativas para forzar aprobados.

Además, hacer una comprobación manual de XSS con un nombre de archivo sintético que contenga texto como `<script>alert(1)</script>.csv`; verificar que se muestre como texto y que no se ejecute. No usar payloads destructivos ni sistemas externos.

## 4. Usabilidad y accesibilidad

La accesibilidad automatizada se revisa en tres pantallas: login, selección/carga de datasets (inicio del dashboard) y gestión de usuarios. Usa axe-core con etiquetas WCAG 2.2 AA.

### Instalar dependencias

```bash
cd accessibility
npm install --save-dev @playwright/test @axe-core/playwright
npx playwright install chromium
```

### Ejecutar auditoría

```bash
export E2E_FRONTEND_URL='http://localhost:5173'
export QA_MANAGER_EMAIL='qa.gerencia@example.test'
export QA_MANAGER_PASSWORD='CLAVE_SINTETICA'
npm run test:a11y
```

El informe HTML y los resultados JSON se guardan en `accessibility/reports/` y `accessibility/artifacts/`.

La prueba de usabilidad con tres personas se mantiene **pendiente de ejecución**. El protocolo, tareas y hoja de registro están en `accessibility/PROTOCOLO_USABILIDAD.md`. No se declara completada hasta realizar las sesiones reales.

## 5. Reglas de seguridad

- Solo ejecutar contra la aplicación propia en `localhost` y MongoDB de QA.
- No usar datos personales ni cuentas reales.
- No apuntar k6, pytest o Playwright a servidores de terceros o producción.
- No guardar contraseñas, cookies ni session IDs en reportes.
- Tratar los casos fallidos como hallazgos; no alterar los resultados esperados después de ver la ejecución.

## 6. Estado

Los scripts y casos de este paquete están preparados, pero **no ejecutados** en el entorno local del equipo. Los resultados se completan después de ejecutar cada comando y revisar la evidencia.
