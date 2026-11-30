"""Verificaciones de seguridad dinámicas para RF-1/RF-6.

Ejecutar exclusivamente contra el backend propio y una base MongoDB de QA.
"""

import os
import uuid
from urllib.parse import urlparse

import pytest
import requests

BASE_URL = os.getenv("QA_API_URL", "http://127.0.0.1:3000").rstrip("/")
MANAGER_EMAIL = os.getenv("QA_MANAGER_EMAIL")
MANAGER_PASSWORD = os.getenv("QA_MANAGER_PASSWORD")
EXECUTIVE_EMAIL = os.getenv("QA_EXECUTIVE_EMAIL")
EXECUTIVE_PASSWORD = os.getenv("QA_EXECUTIVE_PASSWORD")
TIMEOUT = float(os.getenv("QA_HTTP_TIMEOUT", "10"))


def _assert_local_target():
    host = urlparse(BASE_URL).hostname
    allowed = {"localhost", "127.0.0.1", "::1"}
    if host not in allowed:
        raise RuntimeError(
            f"Por seguridad, estas pruebas solo admiten localhost/loopback. URL recibida: {BASE_URL}"
        )


def _credentials_or_skip(email, password, role):
    if not email or not password:
        pytest.skip(f"Configure las credenciales sintéticas QA del perfil {role}.")


def _login(email, password):
    _assert_local_target()
    response = requests.post(
        f"{BASE_URL}/auth/login",
        json={"email": email, "password": password},
        timeout=TIMEOUT,
    )
    assert response.status_code == 200, (
        f"No se pudo iniciar sesión con cuenta sintética. HTTP {response.status_code}: {response.text[:300]}"
    )
    body = response.json()
    assert body.get("success") is True
    assert body.get("sessionId"), "La respuesta no contiene sessionId; revisar el contrato de login."
    return body, response


@pytest.fixture(scope="module")
def manager_login():
    _credentials_or_skip(MANAGER_EMAIL, MANAGER_PASSWORD, "Gerencia")
    return _login(MANAGER_EMAIL, MANAGER_PASSWORD)


@pytest.fixture(scope="module")
def executive_login():
    _credentials_or_skip(EXECUTIVE_EMAIL, EXECUTIVE_PASSWORD, "Ejecutivo")
    return _login(EXECUTIVE_EMAIL, EXECUTIVE_PASSWORD)


def test_sec_01_profile_rejects_request_without_session():
    """Un usuario sin sesión no debe consultar su perfil."""
    _assert_local_target()
    response = requests.get(f"{BASE_URL}/auth/profile", timeout=TIMEOUT)
    assert response.status_code == 401, (
        f"Se esperaba 401 sin sesión; se obtuvo {response.status_code}."
    )


def test_sec_02_executive_cannot_list_users(executive_login):
    """Ejecutivo no debe consultar la lista de cuentas."""
    body, _ = executive_login
    response = requests.get(
        f"{BASE_URL}/auth/users",
        headers={"X-Session-Id": body["sessionId"]},
        timeout=TIMEOUT,
    )
    assert response.status_code == 403, (
        f"Se esperaba 403 para Ejecutivo; se obtuvo {response.status_code}: {response.text[:300]}"
    )


def test_sec_03_executive_cannot_create_users(executive_login):
    """Ejecutivo no debe crear cuentas aunque invoque directamente la API."""
    body, _ = executive_login
    response = requests.post(
        f"{BASE_URL}/auth/users",
        headers={"X-Session-Id": body["sessionId"]},
        json={
            "email": f"blocked-{uuid.uuid4().hex[:10]}@example.test",
            "password": "Synthetic-QA-Password-2026!",
            "role": "ejecutivo",
        },
        timeout=TIMEOUT,
    )
    assert response.status_code == 403, (
        f"Se esperaba 403 para creación por Ejecutivo; se obtuvo {response.status_code}: {response.text[:300]}"
    )


def test_sec_04_logout_invalidates_previous_session():
    """Una sesión debe dejar de ser válida después del logout."""
    _credentials_or_skip(MANAGER_EMAIL, MANAGER_PASSWORD, "Gerencia")
    body, _ = _login(MANAGER_EMAIL, MANAGER_PASSWORD)
    session_id = body["sessionId"]

    logout = requests.post(
        f"{BASE_URL}/auth/logout",
        json={"sessionId": session_id},
        timeout=TIMEOUT,
    )
    assert logout.status_code == 200, (
        f"Logout debía responder 200; se obtuvo {logout.status_code}."
    )

    profile = requests.get(
        f"{BASE_URL}/auth/profile",
        headers={"X-Session-Id": session_id},
        timeout=TIMEOUT,
    )
    assert profile.status_code == 401, (
        f"La sesión siguió siendo válida después del logout: HTTP {profile.status_code}."
    )


def test_sec_05_nosql_operator_injection_does_not_authenticate():
    """Un objeto con operador MongoDB no debe permitir eludir el login."""
    _assert_local_target()
    response = requests.post(
        f"{BASE_URL}/auth/login",
        json={"email": {"$ne": None}, "password": "not-a-real-password"},
        timeout=TIMEOUT,
    )
    assert response.status_code in (400, 401, 422), (
        "La entrada con operador NoSQL debe rechazarse como inválida/no autenticada; "
        f"se obtuvo HTTP {response.status_code}: {response.text[:300]}"
    )
    try:
        body = response.json()
    except ValueError:
        body = {}
    assert not body.get("success", False)
    assert not body.get("sessionId")


def test_sec_06_user_listing_does_not_expose_passwords(manager_login):
    """El endpoint de usuarios no debe devolver campos de contraseña."""
    body, _ = manager_login
    response = requests.get(
        f"{BASE_URL}/auth/users",
        headers={"X-Session-Id": body["sessionId"]},
        timeout=TIMEOUT,
    )
    assert response.status_code == 200, (
        f"Gerencia debía poder consultar usuarios; HTTP {response.status_code}."
    )
    users = response.json().get("users", [])
    assert isinstance(users, list)
    assert all("password" not in user for user in users), (
        "El endpoint expuso un campo password en al menos un objeto de usuario."
    )


def test_sec_07_session_cookie_is_http_only_and_session_id_is_not_in_json():
    """Verifica atributos de cookie y evita exponer el identificador en el JSON."""
    _credentials_or_skip(MANAGER_EMAIL, MANAGER_PASSWORD, "Gerencia")
    body, response = _login(MANAGER_EMAIL, MANAGER_PASSWORD)
    set_cookie = response.headers.get("Set-Cookie", "")

    assert "sessionId=" in set_cookie, "No se recibió la cookie de sesión."
    assert "httponly" in set_cookie.lower(), "La cookie de sesión no incluye HttpOnly."
    assert "samesite=strict" in set_cookie.lower(), "La cookie no incluye SameSite=Strict."
    assert "sessionId" not in body, (
        "El login también expone sessionId en el JSON. Revisar si es necesario devolverlo "
        "además de la cookie HttpOnly."
    )


def test_sec_08_dashboard_dataset_listing_requires_authentication():
    """La API de datos no debe revelar metadatos a una persona no autenticada."""
    _assert_local_target()
    response = requests.get(f"{BASE_URL}/dashboard", timeout=TIMEOUT)
    assert response.status_code in (401, 403), (
        "La lista de datasets respondió sin sesión. Revisar el control de acceso del router /dashboard; "
        f"HTTP recibido: {response.status_code}."
    )
