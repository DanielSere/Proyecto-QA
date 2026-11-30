import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const ctx = vi.hoisted(() => ({
  saveFilter: vi.fn(async () => ({})),
  deleteSavedFilter: vi.fn(async () => ({})),
  getSavedFilters: vi.fn(async () => []),
  savedFilters: [{ id: "f1", name: "Jóvenes", description: "menores de 30", filters: [{ type: "lt", column: "age", value: 30 }] }],
}));
vi.mock("../../src/contexts/DataContext", () => ({ useData: () => ctx }));
vi.mock("../../src/contexts/AuthContext", () => ({ useAuth: () => ({ user: { id: "u-123", role: "gerencia" } }) }));

import SaveFilterModal from "../../src/components/SaveFilterModal";

const current = [{ type: "eq", column: "job", value: "admin." }];
const open = (props = {}) => {
  const onClose = vi.fn();
  const onApplyFilters = vi.fn();
  render(<SaveFilterModal isOpen onClose={onClose} onApplyFilters={onApplyFilters} currentFilters={current} {...props} />);
  return { onClose, onApplyFilters };
};

beforeEach(() => {
  vi.clearAllMocks();
  window.alert = vi.fn();
  window.confirm = vi.fn(() => true);
});

describe("RF-7 · Modal de filtros guardados (unitarias de componente)", () => {
  it("RF7-FE-01: con isOpen en falso no se muestra el modal", () => {
    render(<SaveFilterModal isOpen={false} onClose={() => {}} onApplyFilters={() => {}} currentFilters={[]} />);
    expect(screen.queryByText("Guardar y Usar Filtros")).toBeNull();
  });

  it("RF7-FE-02: al abrirse solicita la lista de filtros guardados", async () => {
    open();
    await waitFor(() => expect(ctx.getSavedFilters).toHaveBeenCalled());
  });

  it("RF7-FE-03: el botón Guardar Filtro está deshabilitado mientras el nombre esté vacío", () => {
    open();
    expect(screen.getByRole("button", { name: "Guardar Filtro" })).toBeDisabled();
  });

  it("RF7-FE-04: guardar con nombre envía nombre, descripción y los filtros actuales", async () => {
    open();
    fireEvent.change(screen.getByPlaceholderText(/Clientes exitosos/), { target: { value: "Admin" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar Filtro" }));
    await waitFor(() => expect(ctx.saveFilter).toHaveBeenCalled());
    expect(ctx.saveFilter.mock.calls[0][0]).toMatchObject({ name: "Admin", filters: current });
  });

  it("RF7-FE-05: el filtro se guarda con el identificador de la persona autenticada", async () => {
    open();
    fireEvent.change(screen.getByPlaceholderText(/Clientes exitosos/), { target: { value: "Admin" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar Filtro" }));
    await waitFor(() => expect(ctx.saveFilter).toHaveBeenCalled());
    expect(ctx.saveFilter.mock.calls[0][0].userId).toBe("u-123");
  });

  it("RF7-FE-06: Usar aplica los filtros guardados y cierra el modal", async () => {
    const { onApplyFilters, onClose } = open();
    fireEvent.click(await screen.findByRole("button", { name: "Usar" }));
    expect(onApplyFilters).toHaveBeenCalledWith([{ type: "lt", column: "age", value: 30 }]);
    expect(onClose).toHaveBeenCalled();
  });

  it("RF7-FE-07: Eliminar pide confirmación y borra el filtro seleccionado", async () => {
    open();
    fireEvent.click(await screen.findByRole("button", { name: "Eliminar" }));
    expect(window.confirm).toHaveBeenCalled();
    await waitFor(() => expect(ctx.deleteSavedFilter).toHaveBeenCalledWith("f1"));
  });

  it("RF7-FE-08: si el usuario cancela la confirmación no se elimina nada", async () => {
    window.confirm = vi.fn(() => false);
    open();
    fireEvent.click(await screen.findByRole("button", { name: "Eliminar" }));
    expect(ctx.deleteSavedFilter).not.toHaveBeenCalled();
  });

  it("RF7-FE-09: un error al guardar se informa a la persona usuaria", async () => {
    ctx.saveFilter.mockRejectedValueOnce(new Error("sin conexión"));
    open();
    fireEvent.change(screen.getByPlaceholderText(/Clientes exitosos/), { target: { value: "Admin" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar Filtro" }));
    await waitFor(() => expect(window.alert).toHaveBeenCalled());
    expect(window.alert.mock.calls[0][0]).toContain("sin conexión");
  });
});
