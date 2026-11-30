from pathlib import Path

from playwright.sync_api import expect


CSV_HEADER = (
    "age;job;marital;education;default;housing;loan;contact;month;day_of_week;"
    "duration;campaign;pdays;previous;poutcome;emp.var.rate;cons.price.idx;"
    "cons.conf.idx;euribor3m;nr.employed;y"
)

VALID_ROWS = [
    "35;admin.;married;university.degree;no;yes;no;cellular;may;mon;120;1;999;0;nonexistent;-1.8;92.893;-46.2;1.313;5099.1;yes",
    "45;technician;single;professional.course;no;no;no;telephone;jun;fri;60;2;5;1;success;-1.7;92.963;-40.0;1.4;5099.1;no",
]

AGE_16_ROW = (
    "16;admin.;married;university.degree;no;yes;no;cellular;may;mon;120;1;"
    "999;0;nonexistent;-1.8;92.893;-46.2;1.313;5099.1;yes"
)


def login_as(page, base_url, email, password):
    page.goto(base_url)
    page.get_by_label("Correo electrónico").fill(email)
    page.get_by_label("Contraseña").fill(password)
    page.get_by_role("button", name="Iniciar Sesión").click()
    page.wait_for_url(f"{base_url}/", timeout=15000)
    expect(page.locator(".user-menu-button")).to_contain_text(email)


def upload_csv_and_open_preview(page, filename, csv_text):
    page.get_by_role("button", name="Subir CSV").click()
    page.locator('input[type="file"]').set_input_files({
        "name": filename,
        "mimeType": "text/csv",
        "buffer": csv_text.encode("utf-8"),
    })
    expect(page.get_by_text("Reporte de Calidad", exact=True)).to_be_visible()


def csv_text(rows):
    return CSV_HEADER + "\n" + "\n".join(rows) + "\n"
