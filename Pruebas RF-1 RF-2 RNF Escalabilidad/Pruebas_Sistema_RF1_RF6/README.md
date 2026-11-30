# Pruebas dinámicas de sistema - RF-1 y RF-6

Esta suite automatiza pruebas de sistema **punta a punta**, usando la interfaz React real, el backend Express real y MongoDB de pruebas. Los casos están documentados en `CASOS_DE_PRUEBA_SISTEMA_RF1_RF6.md` y en el documento Word incluido.

## Requisitos

- Proyecto `Proyecto-Fase-3` con dependencias del backend y frontend instaladas.

- MongoDB local.

- Python 3.10 o superior.

- Playwright para Python y Chromium.

- Cuentas sintéticas para Gerencia y Ejecutivo.

## 1. Preparar una base exclusiva de pruebas

No use la base de datos normal del proyecto. En una terminal, defina la URI de la base exclusiva:

```
export MONGODB_URI='mongodb://127.0.0.1:27017/qa_system_test'
```

Defina los correos y contraseñas sintéticos. No coloque contraseñas reales en archivos del repositorio ni en el informe:

```
export QA_MANAGER_EMAIL='qa.gerencia@example.test'
export QA_MANAGER_PASSWORD='nuevaGerencia123'
export QA_EXECUTIVE_EMAIL='qa.ejecutivo@example.test'
export QA_EXECUTIVE_PASSWORD='ejecutivo123'
```

El script `backend/scripts/seedSystemTest.ts` comprueba que la base se llame exactamente `qa_system_test`. Crea/actualiza las dos cuentas, sus hashes y permisos mínimos. Solo elimina sesiones y permisos de esos roles dentro de esa base aislada.

Copie el script a `Proyecto-Fase-3/backend/scripts/seedSystemTest.ts` y, desde `backend/`, ejecútelo:

```
node -r ts-node/register/transpile-only scripts/seedSystemTest.ts
```

La variable `MONGODB_URI` debe seguir exportada al iniciar backend. El backend carga `.env`, pero las variables ya exportadas en la terminal tienen prioridad.

## 2. Levantar la aplicación

Terminal 1 - backend:

```
cd Proyecto-Fase-3/backend
export MONGODB_URI='mongodb://127.0.0.1:27017/qa_system_test'
npm run dev
```

Terminal 2 - frontend:

```
cd Proyecto-Fase-3/frontend
npm run dev -- --host localhost
```

La configuración actual de CORS del backend permite `http://localhost:5173`, por eso se recomienda usar ese host en el navegador y no cambiarlo por `127.0.0.1`.

## 3. Instalar Playwright

Desde la carpeta donde extrajo este paquete:

```
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m playwright install chromium
```

## 4. Ejecutar las pruebas

En la misma terminal donde están exportadas las variables de credenciales:

```
export E2E_FRONTEND_URL='http://localhost:5173'
export PW_HEADLESS=1
python -m pytest -v --tb=short
```

Para ver el navegador mientras se ejecutan:

```
export PW_HEADLESS=0
python -m pytest -v --tb=short
```

Las capturas de pantalla de las pruebas que fallen se guardan por defecto en `artifacts/system/`. Puede cambiarse la carpeta con `E2E_ARTIFACTS_DIR`.

## 5. Escenarios incluidos

La suite contiene ocho escenarios:

- RF1-SYS-01: carga de CSV válido y consulta de KPI en el dashboard.

- RF1-SYS-02: rechazo de un archivo TXT.

- RF1-SYS-03: rechazo de edad 16. **Se espera que detecte DEF-RF1-001 mientras siga abierto.**

- RF6-SYS-01: login exitoso con credenciales válidas de Gerencia.

- RF6-SYS-02: rechazo de login con contraseña incorrecta; verifica HTTP 401, el mensaje visible y ausencia de sesión.

- RF6-SYS-03: Gerencia crea un usuario desde la interfaz.

- RF6-SYS-04: Ejecutivo no puede abrir Gestión de Usuarios.

- RF6-SYS-05: cierre de sesión y protección de rutas.

Una prueba fallida no debe cambiarse para que acepte el comportamiento defectuoso. Registre el resultado real y vincúlelo al defecto correspondiente.

## Alcance y seguridad

El PDF de QA especifica que las pruebas de sistema deben probar la aplicación completa por su interfaz real. Por eso, estos casos usan Playwright y no llamadas directas a controladores. Se utilizan exclusivamente datos y cuentas sintéticas y deben ejecutarse solo contra el sistema local y la base `qa_system_test`.

El script de preparación precarga permisos de prueba para Gerencia y Ejecutivo. Esto permite evaluar los flujos autenticados, pero no demuestra que la aplicación inicialice automáticamente esos permisos en una instalación limpia; esa limitación se mantiene documentada.

Este paquete contiene pruebas **preparadas, no ejecutadas**. Los resultados y la evidencia se completarán después de correr `pytest` en el entorno local.

