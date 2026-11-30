





import os
import re
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright


@pytest.fixture(scope="session")
def base_url():
    return os.getenv(
        "E2E_FRONTEND_URL",
        "http://localhost:5173",
    ).rstrip("/")


@pytest.fixture(scope="session")
def browser():
    headless = (
        os.getenv("PW_HEADLESS", "1").lower()
        not in {"0", "false", "no"}
    )

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            headless=headless
        )

        yield browser

        browser.close()


@pytest.fixture
def page(browser, request):
    context = browser.new_context(
        viewport={
            "width": 1440,
            "height": 1000,
        }
    )

    current_page = context.new_page()

    current_page.set_default_timeout(12000)

    yield current_page

    # Consultar el resultado de la ejecución de la prueba.
    report = getattr(
        request.node,
        "rep_call",
        None,
    )

    try:
        # Guardar screenshot solamente cuando la prueba falla.
        if report is not None and report.failed:

            artifact_dir = Path(
                os.getenv(
                    "E2E_ARTIFACTS_DIR",
                    "artifacts/system",
                )
            )

            artifact_dir.mkdir(
                parents=True,
                exist_ok=True,
            )

            safe_name = re.sub(
                r"[^a-zA-Z0-9_.-]+",
                "_",
                request.node.name,
            )

            screenshot_path = (
                artifact_dir / f"{safe_name}.png"
            )

            try:
                current_page.screenshot(
                    path=str(screenshot_path),
                    full_page=True,
                    animations="disabled",
                    caret="hide",
                    timeout=30000,
                )

                print(
                    f"\nScreenshot guardado: {screenshot_path}"
                )

            except Exception as error:
                # Un fallo al guardar evidencia no debe
                # generar un segundo error de pytest.
                print(
                    "\nNo se pudo guardar el screenshot: "
                    f"{error}"
                )

    finally:
        # Cerrar el contexto incluso si falla la captura.
        context.close()


@pytest.fixture
def manager_credentials():
    email = os.getenv("QA_MANAGER_EMAIL")
    password = os.getenv("QA_MANAGER_PASSWORD")

    if not email or not password:
        pytest.skip(
            "Configure QA_MANAGER_EMAIL y "
            "QA_MANAGER_PASSWORD para usar "
            "la cuenta sintética de Gerencia."
        )

    return email, password


@pytest.fixture
def executive_credentials():
    email = os.getenv("QA_EXECUTIVE_EMAIL")
    password = os.getenv("QA_EXECUTIVE_PASSWORD")

    if not email or not password:
        pytest.skip(
            "Configure QA_EXECUTIVE_EMAIL y "
            "QA_EXECUTIVE_PASSWORD para usar "
            "la cuenta sintética de Ejecutivo."
        )

    return email, password


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    report = outcome.get_result()

    setattr(
        item,
        f"rep_{report.when}",
        report,
    )

