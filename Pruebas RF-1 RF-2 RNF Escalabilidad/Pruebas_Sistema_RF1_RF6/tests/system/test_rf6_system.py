




import secrets
import uuid

from playwright.sync_api import expect

from helpers import login_as


def test_rf6_sys_01_manager_login_success_from_login_page(
    page, base_url, manager_credentials
):
    """
    RF6-SYS-01:
    Una cuenta Gerencia con credenciales correctas
    puede iniciar sesión desde la pantalla de login.
    """
    email, password = manager_credentials

    page.goto(f"{base_url}/login")

    page.get_by_label(
        "Correo electrónico"
    ).fill(email)

    page.get_by_label(
        "Contraseña"
    ).fill(password)

    with page.expect_response(
        lambda response:
            response.request.method == "POST"
            and response.url.rstrip("/").endswith("/auth/login")
    ) as response_info:

        page.get_by_role(
            "button", name="Iniciar Sesión"
        ).click()

    response = response_info.value

    assert response.status == 200, (
        f"El login respondió HTTP {response.status}"
    )

    body = response.json()

    assert body.get("success") is True

    assert (
        body.get("user", {}).get("email", "").lower()
        == email.lower()
    )

    assert body.get("user", {}).get("role") == "gerencia"

    # Comprobar redirección al dashboard.
    page.wait_for_url(
        f"{base_url}/",
        timeout=15000,
    )

    expect(
        page.locator(".user-menu-button")
    ).to_contain_text(email)

    expect(
        page.get_by_role(
            "heading", name="Gestión de Datasets"
        )
    ).to_be_visible()


def test_rf6_sys_02_invalid_password_is_rejected_from_login_page(
    page, base_url, manager_credentials
):
    """
    RF6-SYS-02:
    La interfaz debe rechazar una contraseña incorrecta
    y evitar que se cree una sesión autenticada.
    """
    email, _ = manager_credentials

    page.goto(f"{base_url}/login")

    page.get_by_label(
        "Correo electrónico"
    ).fill(email)

    page.get_by_label(
        "Contraseña"
    ).fill("ClaveIncorrecta-QA-2026!")

    with page.expect_response(
        lambda response:
            response.request.method == "POST"
            and response.url.rstrip("/").endswith("/auth/login")
    ) as response_info:

        page.get_by_role(
            "button", name="Iniciar Sesión"
        ).click()

    response = response_info.value

    assert response.status == 401, (
        f"Se esperaba HTTP 401; se recibió HTTP {response.status}"
    )

    expect(
        page.locator(".login-error-message")
    ).to_have_text("Email o contraseña incorrectos")

    expect(page).to_have_url(
        f"{base_url}/login"
    )

    expect(
        page.locator(".user-menu-button")
    ).to_have_count(0)

    expect(
        page.get_by_role(
            "button", name="Iniciar Sesión"
        )
    ).to_be_visible()


def test_rf6_sys_03_gerencia_creates_user_from_real_interface(
    page, base_url, manager_credentials
):
    """
    RF6-SYS-03:
    Gerencia inicia sesión, crea un usuario Ejecutivo
    y comprueba que aparezca en la lista.
    """
    email, password = manager_credentials

    login_as(
        page,
        base_url,
        email,
        password,
    )

    page.locator(
        'a.nav-link[href="/usuarios"]'
    ).click()

    expect(
        page.get_by_role(
            "heading", name="Gestión de Usuarios"
        )
    ).to_be_visible()

    new_email = (
        f"qa-system-{uuid.uuid4().hex[:10]}@example.test"
    )

    new_password = secrets.token_urlsafe(18)

    form = page.locator(
        ".user-management-container"
    )

    form.locator(
        'input[type="email"]'
    ).fill(new_email)

    form.locator(
        'input[type="password"]'
    ).fill(new_password)

    form.locator(
        "select.form-select"
    ).select_option("ejecutivo")

    form.get_by_role(
        "button", name="Crear Usuario"
    ).click()

    expect(
        page.get_by_text(
            "Usuario creado exitosamente",
            exact=True,
        )
    ).to_be_visible()

    expect(
        page.locator(".users-table").get_by_text(
            new_email,
            exact=True,
        )
    ).to_be_visible()


def test_rf6_sys_04_executive_cannot_open_user_management_page(
    page, base_url, executive_credentials
):
    """
    RF6-SYS-04:
    Ejecutivo no puede acceder a Gestión de Usuarios.

    La navegación se realiza dentro de la SPA para conservar
    el estado autenticado y comprobar específicamente
    la restricción de ProtectedRoute.
    """
    email, password = executive_credentials

    login_as(
        page,
        base_url,
        email,
        password,
    )

    # Comprobar que Ejecutivo no tiene el enlace de usuarios.
    expect(
        page.locator(
            'a.nav-link[href="/usuarios"]'
        )
    ).to_have_count(0)

    # Intentar acceder a /usuarios sin recargar la aplicación.
    # Esto conserva el AuthContext y permite evaluar el rol.
    page.evaluate("""
        () => {
            window.history.pushState({}, "", "/usuarios");
            window.dispatchEvent(new PopStateEvent("popstate"));
        }
    """)

    # ProtectedRoute debe redirigir al usuario al dashboard.
    page.wait_for_url(
        f"{base_url}/",
        timeout=10000,
    )

    # Confirmar que no se mostró Gestión de Usuarios.
    expect(
        page.get_by_role(
            "heading", name="Gestión de Usuarios"
        )
    ).to_have_count(0)

    expect(
        page.get_by_role(
            "heading", name="Gestión de Datasets"
        )
    ).to_be_visible()


def test_rf6_sys_05_logout_returns_to_login_and_protects_routes(
    page, base_url, manager_credentials
):
    """
    RF6-SYS-05:
    Cerrar sesión desde el menú devuelve al login
    e impide acceder nuevamente a una ruta protegida.
    """
    email, password = manager_credentials

    login_as(
        page,
        base_url,
        email,
        password,
    )

    # Abrir menú de usuario y cerrar sesión.
    page.locator(
        ".user-menu-button"
    ).click()

    page.locator(
        ".logout-btn"
    ).click()

    page.wait_for_url(
        f"{base_url}/login",
        timeout=15000,
    )

    expect(
        page.get_by_role(
            "button", name="Iniciar Sesión"
        )
    ).to_be_visible()

    # Intentar regresar al dashboard después del logout.
    page.goto(base_url)

    page.wait_for_url(
        f"{base_url}/login",
        timeout=10000,
    )

    expect(
        page.get_by_label("Correo electrónico")
    ).to_be_visible()

