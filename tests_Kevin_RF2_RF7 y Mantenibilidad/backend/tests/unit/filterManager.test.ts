import { describe, it, expect } from "vitest";
import { FilterManager, FilterCondition } from "../../src/models/filters";

// Fixture sintético de 8 filas (datos de prueba, sin datos personales)
const rows = [
  { id: 1, age: 29, job: "admin." },
  { id: 2, age: 30, job: "admin." },
  { id: 3, age: 30, job: "technician" },
  { id: 4, age: 35, job: "student" },
  { id: 5, age: 40, job: "admin." },
  { id: 6, age: 41, job: "technician" },
  { id: 7, age: 50, job: "unknown" },
  { id: 8, age: 60, job: "retired" },
];

const ids = (r: any[]) => r.map((x) => x.id);

function run(conditions: FilterCondition[], data: any[] = rows) {
  const fm = new FilterManager();
  conditions.forEach((c) => fm.add(c));
  return fm.apply(data);
}

describe("RF-2 · FilterManager (unitarias)", () => {
  it("RF2-UT-01: sin condiciones devuelve todas las filas", () => {
    expect(ids(run([]))).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("RF2-UT-02: filtro categórico eq sobre una columna", () => {
    expect(ids(run([{ type: "eq", column: "job", value: "admin." }]))).toEqual([1, 2, 5]);
  });

  it("RF2-UT-03: multiselección en una misma columna se combina con OR", () => {
    const r = run([
      { type: "eq", column: "job", value: "admin." },
      { type: "eq", column: "job", value: "technician" },
    ]);
    expect(ids(r)).toEqual([1, 2, 3, 5, 6]);
  });

  it("RF2-UT-04: filtro de exclusión not", () => {
    expect(ids(run([{ type: "not", column: "job", value: "student" }]))).toEqual([1, 2, 3, 5, 6, 7, 8]);
  });

  it("RF2-UT-05: rango between es inclusivo en ambos extremos", () => {
    const r = run([{ type: "between", column: "age", from: "30", to: "40" }]);
    expect(ids(r)).toEqual([2, 3, 4, 5]);
  });

  it("RF2-UT-06: gt y lt son estrictos", () => {
    expect(ids(run([{ type: "gt", column: "age", value: 40 }]))).toEqual([6, 7, 8]);
    expect(ids(run([{ type: "lt", column: "age", value: 30 }]))).toEqual([1]);
  });

  it("RF2-UT-07: condiciones de columnas distintas se combinan con AND", () => {
    const r = run([
      { type: "eq", column: "job", value: "admin." },
      { type: "between", column: "age", from: "30", to: "40" },
    ]);
    expect(ids(r)).toEqual([2, 5]);
  });

  it("RF2-UT-08: eq y not en la misma columna aplican ambas condiciones", () => {
    const r = run([
      { type: "eq", column: "job", value: "admin." },
      { type: "not", column: "job", value: "student" },
    ]);
    expect(ids(r)).toEqual([1, 2, 5]);
  });

  it("RF2-UT-09: eq y rango en la misma columna aplican ambas condiciones", () => {
    const r = run([
      { type: "eq", column: "age", value: 30 },
      { type: "gt", column: "age", value: 35 },
    ]);
    expect(ids(r)).toEqual([]);
  });

  it("RF2-UT-10: una columna inexistente no lanza error ni devuelve todas las filas", () => {
    expect(ids(run([{ type: "eq", column: "no_existe", value: "x" }]))).toEqual([]);
    expect(ids(run([{ type: "gt", column: "no_existe", value: 1 }]))).toEqual([]);
  });

  it("RF2-UT-11: el valor unknown puede filtrarse", () => {
    expect(ids(run([{ type: "eq", column: "job", value: "unknown" }]))).toEqual([7]);
  });

  it("RF2-UT-12: eq compara por valor aunque el tipo sea número o texto", () => {
    expect(ids(run([{ type: "eq", column: "age", value: "30" }]))).toEqual([2, 3]);
  });

  it("RF2-UT-13: clear elimina las condiciones acumuladas", () => {
    const fm = new FilterManager();
    fm.add({ type: "eq", column: "job", value: "admin." });
    fm.clear();
    expect(ids(fm.apply(rows))).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("RF2-UT-14: apply no modifica el arreglo de entrada", () => {
    const copia = JSON.parse(JSON.stringify(rows));
    run([{ type: "eq", column: "job", value: "admin." }]);
    expect(rows).toEqual(copia);
  });
});
