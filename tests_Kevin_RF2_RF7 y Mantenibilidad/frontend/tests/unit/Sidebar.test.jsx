import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";

vi.mock("../../src/contexts/DataContext", () => ({
  useData: () => ({ savedFilters: [], getSavedFilters: vi.fn(), saveFilter: vi.fn(), deleteSavedFilter: vi.fn() }),
}));
vi.mock("../../src/contexts/AuthContext", () => ({ useAuth: () => ({ user: { id: "u-123", role: "gerencia" } }) }));

import Sidebar from "../../src/components/Sidebar";

const setup = () => {
  const onFiltersChange = vi.fn();
  render(<Sidebar isOpen onFiltersChange={onFiltersChange} sidebarOpen setSidebarOpen={() => {}} />);
  return onFiltersChange;
};
const section = (label) => screen.getByRole("heading", { name: label }).closest(".multi-select");
const slider = (label) => screen.getByText(label).closest(".range-slider").querySelectorAll('input[type="range"]');
const aplicar = () => fireEvent.click(screen.getByRole("button", { name: /Aplicar Filtros/ }));

beforeEach(() => vi.clearAllMocks());

describe("RF-2 · Barra lateral de filtros (unitarias de componente)", () => {
  it("RF2-FE-01: aplicar sin modificar nada no envía condiciones de filtro", () => {
    const cb = setup();
    aplicar();
    expect(cb).toHaveBeenCalledWith([]);
  });

  it("RF2-FE-02: un clic en una opción categórica genera una condición eq", () => {
    const cb = setup();
    fireEvent.click(within(section("job")).getByRole("button", { name: /admin\./ }));
    aplicar();
    expect(cb.mock.calls[0][0]).toContainEqual({ type: "eq", column: "job", value: "admin." });
  });

  it("RF2-FE-03: un segundo clic cambia la opción a exclusión (not)", () => {
    const cb = setup();
    const btn = within(section("job")).getByRole("button", { name: /admin\./ });
    fireEvent.click(btn);
    fireEvent.click(btn);
    aplicar();
    expect(cb.mock.calls[0][0]).toContainEqual({ type: "not", column: "job", value: "admin." });
  });

  it("RF2-FE-04: un tercer clic deja la opción sin filtro", () => {
    const cb = setup();
    const btn = within(section("job")).getByRole("button", { name: /admin\./ });
    [1, 2, 3].forEach(() => fireEvent.click(btn));
    aplicar();
    expect(cb.mock.calls[0][0].filter((c) => c.column === "job")).toEqual([]);
  });

  it("RF2-FE-05: un rango modificado genera una condición between con sus extremos", () => {
    const cb = setup();
    const [min, max] = slider("Edad");
    fireEvent.change(max, { target: { value: "40" } });
    fireEvent.change(min, { target: { value: "30" } });
    aplicar();
    expect(cb.mock.calls[0][0]).toContainEqual({ type: "between", column: "age", from: "30", to: "40" });
  });

  it("RF2-FE-06: el valor unknown está disponible en las listas categóricas del diccionario", () => {
    setup();
    for (const campo of ["job", "marital", "education", "default", "housing", "loan"]) {
      expect(within(section(campo)).queryByRole("button", { name: /unknown/ }), `unknown en ${campo}`).not.toBeNull();
    }
  });

  it("RF2-FE-07: los filtros se aplican al cambiar un control, sin pulsar el botón (tiempo real)", () => {
    const cb = setup();
    fireEvent.click(within(section("job")).getByRole("button", { name: /admin\./ }));
    expect(cb).toHaveBeenCalled();
  });

  it("RF2-FE-08: Limpiar Todo envía una lista vacía de condiciones", () => {
    const cb = setup();
    fireEvent.click(within(section("job")).getByRole("button", { name: /admin\./ }));
    fireEvent.click(screen.getByRole("button", { name: /Limpiar Todo/ }));
    expect(cb).toHaveBeenLastCalledWith([]);
  });

  it("RF2-FE-09: el control de rango permite seleccionar un único valor (edad 30 a 30)", () => {
    const cb = setup();
    const [min, max] = slider("Edad");
    fireEvent.change(max, { target: { value: "30" } });
    fireEvent.change(min, { target: { value: "30" } });
    aplicar();
    expect(cb.mock.calls[0][0]).toContainEqual({ type: "between", column: "age", from: "30", to: "30" });
  });
});
