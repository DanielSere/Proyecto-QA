# Casos de pruebas dinámicas de sistema - RF-1 y RF-6

**Nivel:** Sistema (pruebas automatizadas de punta a punta por la interfaz real).  
**Herramienta:** Python + Playwright + pytest.  
**Responsable:** Daniel Sequeira Requenes.  
**Resultado de ejecución:** Los ocho casos están preparados y pendientes de ejecución en el entorno local.

La suite recorre la aplicación completa desde la interfaz React, pasando por la API Express y los mecanismos de persistencia. No sustituye las pruebas de integración.

## RF-1 - Carga y validación de datos

### RF1-SYS-01 - Carga de CSV válido y consulta del dashboard

| Campo | Detalle |
|---|---|
| ID | RF1-SYS-01 |
| Prioridad | Alta (propuesta de QA) |
| Resultado esperado | La interfaz muestra 2 filas totales, 2 válidas y 0 descartadas. El backend persiste el dataset con 2 filas. Al seleccionarlo, el dashboard muestra una tasa de conversión de 50.00% y una duración promedio de 90 s. |
| Nombre | Carga de CSV válido y consulta del dashboard |
| Característica 25010 que evidencia | Adecuación funcional |
| Resultado obtenido | No ejecutado a la fecha. |
| Objetivo | Comprobar el flujo completo de carga, validación, persistencia, selección del dataset y consulta de KPI. |
| Precondiciones | Backend y frontend levantados; base qa_system_test disponible; usuario sintético autenticable; dataset no requerido previamente. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-1: Carga y validación de datos. |
| Datos de prueba | CSV sintético con dos registros válidos: edades 35 y 45; resultados yes y no; campañas 1 y 2; delimitador punto y coma. |
| Evidencia | Captura del reporte de calidad, confirmación de carga, tarjeta del dataset y KPI del dashboard; salida de pytest. |
| Tipo y nivel de prueba | Dinámica funcional; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf1_sys_01_upload_csv_and_view_dashboard_end_to_end. Iniciar sesión, seleccionar CSV, verificar reporte, confirmar carga, seleccionar dataset y verificar KPI. |
| Responsable | Daniel Sequeira Requenes |

### RF1-SYS-02 - Rechazo de archivo que no es CSV

| Campo | Detalle |
|---|---|
| ID | RF1-SYS-02 |
| Prioridad | Media (propuesta de QA) |
| Resultado esperado | La interfaz muestra el mensaje «Por favor selecciona un archivo CSV válido» y no presenta el reporte de calidad ni permite confirmar la carga. |
| Nombre | Rechazo de archivo que no es CSV |
| Característica 25010 que evidencia | Adecuación funcional |
| Resultado obtenido | No ejecutado a la fecha. |
| Objetivo | Comprobar que el flujo de carga bloquee archivos con extensión y tipo incompatibles. |
| Precondiciones | Backend y frontend disponibles; sesión iniciada; modal de carga abierto. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-1: Carga y validación de datos. |
| Datos de prueba | Archivo sintético archivo_no_valido.txt, tipo MIME text/plain. |
| Evidencia | Captura del mensaje de validación y salida de pytest. |
| Tipo y nivel de prueba | Dinámica funcional; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf1_sys_02_reject_non_csv_file_from_upload_interface. Abrir carga, seleccionar TXT y comprobar el diálogo de error. |
| Responsable | Daniel Sequeira Requenes |

### RF1-SYS-03 - Rechazo de edad inferior al mínimo del SRS

| Campo | Detalle |
|---|---|
| ID | RF1-SYS-03 |
| Prioridad | Alta (propuesta de QA) |
| Resultado esperado | La aplicación rechaza la fila con edad 16: invalidRows=1 y dataset.rowsCount=0. Si el backend acepta la fila, el caso debe fallar y asociarse con DEF-RF1-001. |
| Nombre | Rechazo de edad inferior al mínimo del SRS |
| Característica 25010 que evidencia | Adecuación funcional |
| Resultado obtenido | No ejecutado a nivel de sistema. En integración, RF1-INT-03 ya falló con invalidRows=0; se espera confirmar el mismo defecto desde la interfaz completa. |
| Objetivo | Verificar de punta a punta que la aplicación aplique el límite mínimo de edad establecido en el diccionario del SRS. |
| Precondiciones | Backend y frontend disponibles; sesión iniciada; los demás campos del registro son válidos. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-1: validación de estructura, tipos y registros inconsistentes; SRS, Anexo A, edad entre 17 y 98. |
| Datos de prueba | CSV sintético con un registro cuya edad es 16. |
| Evidencia | Respuesta de la solicitud POST /dashboard, captura de la pantalla de resultado y salida de pytest. |
| Tipo y nivel de prueba | Dinámica funcional; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf1_sys_03_reject_age_below_srs_minimum_end_to_end. Cargar CSV, confirmar y verificar el número de filas rechazadas y persistidas. |
| Responsable | Daniel Sequeira Requenes |

## RF-6 - Gestión de usuarios y perfiles de acceso

### RF6-SYS-01 - Inicio de sesión exitoso con credenciales válidas

| Campo | Detalle |
|---|---|
| ID | RF6-SYS-01 |
| Prioridad | Alta (propuesta de QA) |
| Resultado esperado | La API responde HTTP 200 con success=true y los datos de la cuenta Gerencia. La aplicación redirige al dashboard y muestra el correo de la persona autenticada en el menú de usuario. |
| Nombre | Inicio de sesión exitoso con credenciales válidas |
| Característica 25010 que evidencia | Seguridad |
| Resultado obtenido | No ejecutado a la fecha. |
| Objetivo | Comprobar desde la interfaz real que una cuenta activa con credenciales válidas puede autenticarse y acceder al área protegida de la aplicación. |
| Precondiciones | Backend y frontend levantados; MongoDB de pruebas qa_system_test preparada; cuenta sintética de Gerencia activa; navegador sin sesión previa. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-6: Gestión de usuarios y perfiles de acceso; SAD, proceso de autenticación y gestión de sesiones. |
| Datos de prueba | Correo QA_MANAGER_EMAIL y contraseña sintética QA_MANAGER_PASSWORD, suministrados mediante variables de entorno. |
| Evidencia | Captura de pantalla del dashboard con la cuenta autenticada, respuesta HTTP 200 del endpoint POST /auth/login y salida de pytest. |
| Tipo y nivel de prueba | Dinámica funcional y de seguridad; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf6_sys_01_manager_login_success_from_login_page. Abrir /login, introducir credenciales válidas, enviar el formulario y comprobar la respuesta, la redirección y el usuario autenticado. |
| Responsable | Daniel Sequeira Requenes |

### RF6-SYS-02 - Rechazo de inicio de sesión con contraseña incorrecta

| Campo | Detalle |
|---|---|
| ID | RF6-SYS-02 |
| Prioridad | Alta (propuesta de QA) |
| Resultado esperado | La API responde HTTP 401. La interfaz permanece en /login y muestra «Email o contraseña incorrectos». No aparece el menú de usuario ni se crea una sesión autenticada. |
| Nombre | Rechazo de inicio de sesión con contraseña incorrecta |
| Característica 25010 que evidencia | Seguridad |
| Resultado obtenido | No ejecutado a la fecha. |
| Objetivo | Comprobar que la aplicación rechace credenciales incorrectas y no conceda acceso ni cree una sesión para una persona no autenticada. |
| Precondiciones | Backend y frontend levantados; cuenta sintética de Gerencia existente en qa_system_test; navegador sin sesión previa. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-6: Gestión de usuarios y perfiles de acceso; SAD, validación de credenciales. |
| Datos de prueba | Correo sintético QA_MANAGER_EMAIL y contraseña deliberadamente incorrecta «ClaveIncorrecta-QA-2026!». |
| Evidencia | Captura de la pantalla de login con el mensaje de error, respuesta HTTP 401 del endpoint POST /auth/login y salida de pytest. |
| Tipo y nivel de prueba | Dinámica funcional y de seguridad; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf6_sys_02_invalid_password_is_rejected_from_login_page. Abrir /login, introducir el correo válido y una contraseña incorrecta, enviar el formulario y comprobar el rechazo y la ausencia de sesión. |
| Responsable | Daniel Sequeira Requenes |

### RF6-SYS-03 - Gerencia crea un usuario desde la interfaz

| Campo | Detalle |
|---|---|
| ID | RF6-SYS-03 |
| Prioridad | Alta (propuesta de QA) |
| Resultado esperado | Gerencia accede a Gestión de Usuarios, crea una cuenta Ejecutivo y la aplicación muestra el mensaje de éxito y el nuevo correo en la tabla. |
| Nombre | Gerencia crea un usuario desde la interfaz |
| Característica 25010 que evidencia | Seguridad |
| Resultado obtenido | No ejecutado a la fecha. |
| Objetivo | Verificar el flujo completo de autenticación, autorización por rol, creación de cuenta, persistencia y actualización de la lista de usuarios. |
| Precondiciones | Base de pruebas con cuenta sintética Gerencia y permisos users:manage; backend y frontend disponibles. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-6: Gestión de usuarios y perfiles de acceso. |
| Datos de prueba | Correo único bajo example.test, contraseña sintética generada durante la prueba y rol ejecutivo. |
| Evidencia | Captura de la gestión de usuarios, confirmación de creación, nuevo registro en tabla y salida de pytest. |
| Tipo y nivel de prueba | Dinámica funcional y de control de acceso; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf6_sys_03_gerencia_creates_user_from_real_interface. Iniciar sesión como Gerencia, abrir Usuarios, completar formulario y comprobar el registro. |
| Responsable | Daniel Sequeira Requenes |

### RF6-SYS-04 - Restricción de acceso a Gestión de Usuarios para Ejecutivo

| Campo | Detalle |
|---|---|
| ID | RF6-SYS-04 |
| Prioridad | Alta (propuesta de QA) |
| Resultado esperado | El enlace Usuarios no aparece para Ejecutivo. Si intenta abrir /usuarios directamente, la aplicación lo redirige al inicio y no muestra Gestión de Usuarios. |
| Nombre | Restricción de acceso a Gestión de Usuarios para Ejecutivo |
| Característica 25010 que evidencia | Seguridad |
| Resultado obtenido | No ejecutado a la fecha. |
| Objetivo | Verificar desde la interfaz que los perfiles no autorizados no puedan acceder a la administración de usuarios. |
| Precondiciones | Cuenta sintética Ejecutivo activa; sesión cerrada antes de iniciar el caso. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-6: Gestión de usuarios y perfiles de acceso. |
| Datos de prueba | Cuenta de rol ejecutivo; ruta directa /usuarios. |
| Evidencia | Captura de navegación, URL final y salida de pytest. |
| Tipo y nivel de prueba | Dinámica de seguridad; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf6_sys_04_executive_cannot_open_user_management_page. Iniciar sesión como Ejecutivo, intentar acceder a la ruta y verificar la redirección. |
| Responsable | Daniel Sequeira Requenes |

### RF6-SYS-05 - Cierre de sesión y protección de rutas

| Campo | Detalle |
|---|---|
| ID | RF6-SYS-05 |
| Prioridad | Alta (propuesta de QA) |
| Resultado esperado | Al cerrar sesión, la aplicación vuelve al login. Al intentar abrir una ruta protegida, vuelve a solicitar autenticación. |
| Nombre | Cierre de sesión y protección de rutas |
| Característica 25010 que evidencia | Seguridad |
| Resultado obtenido | No ejecutado a la fecha. |
| Objetivo | Comprobar que el flujo de cierre de sesión finalice la sesión de usuario desde la interfaz y que las rutas protegidas no permanezcan disponibles. |
| Precondiciones | Cuenta sintética activa; sesión iniciada; backend y frontend disponibles. |
| Estado | No ejecutado |
| Requerimiento asociado | RF-6: Gestión de usuarios y perfiles de acceso. |
| Datos de prueba | Sesión válida de cuenta Gerencia. |
| Evidencia | Captura de la pantalla de login posterior al cierre de sesión, intento de acceso a ruta protegida y salida de pytest. |
| Tipo y nivel de prueba | Dinámica de seguridad; nivel de sistema, punta a punta desde la interfaz real. |
| Pasos o nombre de la prueba automatizada | test_rf6_sys_05_logout_returns_to_login_and_protects_routes. Abrir menú de usuario, cerrar sesión e intentar entrar nuevamente a una ruta protegida. |
| Responsable | Daniel Sequeira Requenes |

## Consideraciones del entorno y defectos conocidos

- Usar exclusivamente la base MongoDB `qa_system_test` y datos sintéticos. No ejecutar contra la base de desarrollo ni contra servicios de terceros.
- El script de preparación precarga permisos sintéticos para probar los flujos autorizados. Esta condición es una precondición y no equivale a probar la inicialización automática de permisos en una instalación limpia.
- `RF1-SYS-03` busca reproducir desde la interfaz completa el defecto `DEF-RF1-001` detectado en integración: el SRS establece edad mínima de 17 años, pero el esquema actual permite edades desde 0. No modificar el resultado esperado para hacer pasar el caso.
- `RF6-SYS-01` comprueba el inicio de sesión con credenciales válidas. `RF6-SYS-02` comprueba el rechazo de una contraseña incorrecta, el mensaje visible y la ausencia de una sesión autenticada.
- Las capturas de pantalla se generan cuando una prueba falla y se guardan en `artifacts/system/`, salvo que se configure otra ruta mediante `E2E_ARTIFACTS_DIR`.
