
import uuid

from playwright.sync_api import expect

from helpers import (
    AGE_16_ROW,
    VALID_ROWS,
    csv_text,
    login_as,
    upload_csv_and_open_preview,
)


def test_rf1_sys_01_upload_csv_and_view_dashboard_end_to_end(
    page, base_url, manager_credentials
):
    """
    RF1-SYS-01:
    El usuario carga un CSV válido y consulta sus KPI
    desde la interfaz real de la aplicación.
    """
    email, password = manager_credentials
    login_as(page, base_url, email, password)

    # Nombre único para evitar conflictos con ejecuciones anteriores.
    filename = (
        f"qa_system_dataset_valido_{uuid.uuid4().hex[:8]}.csv"
    )

    upload_csv_and_open_preview(
        page,
        filename,
        csv_text(VALID_ROWS),
    )

    # Comprobar el reporte de calidad.
    stat_cards = page.locator(".quality-stats .stat-card")

    expect(
        stat_cards.nth(0).locator(".stat-value")
    ).to_have_text("2")

    expect(
        stat_cards.nth(1).locator(".stat-value")
    ).to_have_text("2")

    expect(
        stat_cards.nth(2).locator(".stat-value")
    ).to_have_text("0")

    # Confirmar la carga del dataset.
    page.get_by_role(
        "button", name="Confirmar Subida"
    ).click()

    expect(
        page.get_by_role(
            "heading", name="Dataset Subido Exitosamente"
        )
    ).to_be_visible()

    result_items = page.locator(
        ".result-details .result-item"
    )

    expect(
        result_items.nth(2)
    ).to_contain_text("2")

    # Cerrar el modal de confirmación antes de seleccionar el dataset.
    page.get_by_role(
        "button", name="Cerrar", exact=True
    ).click()

    # Buscar exclusivamente el dataset creado por esta ejecución.
    dataset_card = page.locator(
        ".dataset-card"
    ).filter(
        has_text=filename
    )

    expect(dataset_card).to_have_count(1)
    expect(dataset_card).to_be_visible()

    dataset_card.click()

    # Comprobar los KPI del dashboard.
    conversion_card = page.locator(
        ".kpi-card"
    ).filter(
        has_text="Tasa de Conversión (CR)"
    )

    expect(
        conversion_card.locator(".kpi-value")
    ).to_have_text("50.00%")

    duration_card = page.locator(
        ".kpi-card"
    ).filter(
        has_text="Duración Promedio de Llamada"
    )

    expect(
        duration_card.locator(".kpi-value")
    ).to_have_text("90s")


def test_rf1_sys_02_reject_non_csv_file_from_upload_interface(
    page, base_url, manager_credentials
):
    """
    RF1-SYS-02:
    La interfaz debe rechazar un archivo cuya extensión
    no sea CSV y mostrar el mensaje correspondiente.
    """
    email, password = manager_credentials
    login_as(page, base_url, email, password)

    page.get_by_role(
        "button", name="Subir CSV"
    ).click()

    dialog_messages = []

    def handle_dialog(dialog):
        dialog_messages.append(dialog.message)
        dialog.accept()

    page.once("dialog", handle_dialog)

    page.locator(
        'input[type="file"]'
    ).set_input_files({
        "name": "archivo_no_valido.txt",
        "mimeType": "text/plain",
        "buffer": b"esto no es un CSV",
    })

    assert dialog_messages == [
        "Por favor selecciona un archivo CSV válido"
    ]

    expect(
        page.get_by_text(
            "Selecciona un archivo CSV", exact=True
        )
    ).to_be_visible()

    expect(
        page.get_by_text(
            "Reporte de Calidad", exact=True
        )
    ).to_have_count(0)


def test_rf1_sys_03_reject_age_below_srs_minimum_end_to_end(
    page, base_url, manager_credentials
):
    """
    RF1-SYS-03:
    La aplicación debe rechazar una fila cuya edad
    sea inferior al mínimo de 17 años establecido en el SRS.

    Mientras DEF-RF1-001 siga abierto, esta prueba debe fallar.
    """
    email, password = manager_credentials
    login_as(page, base_url, email, password)

    filename = (
        f"qa_system_edad_fuera_rango_{uuid.uuid4().hex[:8]}.csv"
    )

    upload_csv_and_open_preview(
        page,
        filename,
        csv_text([AGE_16_ROW]),
    )

    # Confirmar la carga y capturar la respuesta HTTP.
    with page.expect_response(
        lambda response:
            response.request.method == "POST"
            and response.url.rstrip("/").endswith("/dashboard")
    ) as response_info:

        page.get_by_role(
            "button", name="Confirmar Subida"
        ).click()

    response = response_info.value

    assert response.status == 201, (
        f"La API devolvió HTTP {response.status}"
    )

    body = response.json()

    actual = {
        "invalidRows": body.get("invalidRows"),
        "rowsCount": body.get("dataset", {}).get("rowsCount"),
    }

    expected = {
        "invalidRows": 1,
        "rowsCount": 0,
    }

    assert actual == expected, (
        "DEF-RF1-001: la aplicación aceptó una fila con edad 16. "
        f"Esperado={expected}; obtenido={actual}"
    )

    expect(
        page.get_by_role(
            "heading", name="Dataset Subido Exitosamente"
        )
    ).to_be_visible()

    expect(
        page.locator(
            ".result-details .result-item"
        ).nth(2)
    ).to_contain_text("0")












