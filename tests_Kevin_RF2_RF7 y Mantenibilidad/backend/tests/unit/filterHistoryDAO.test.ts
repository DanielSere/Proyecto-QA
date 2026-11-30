import { describe, it, expect, vi, beforeEach } from "vitest";

// Modelos Mongoose simulados: el DAO se prueba sin base de datos
const h = vi.hoisted(() => {
  const chain = (result: any) => {
    const c: any = {};
    c.sort = vi.fn(() => c);
    c.limit = vi.fn(() => c);
    c.exec = vi.fn(async () => result);
    return c;
  };
  const make = () => {
    const M: any = vi.fn(function (this: any, data: any) {
      Object.assign(this, data);
      this._id = { toString: () => "id-1" };
      this.save = vi.fn(async () => this);
    });
    M.find = vi.fn();
    M.findOne = vi.fn();
    M.findOneAndUpdate = vi.fn();
    M.deleteMany = vi.fn();
    M.deleteOne = vi.fn();
    return M;
  };
  return { chain, QH: make(), SF: make() };
});

vi.mock("../../src/models/QueryHistory", () => ({ default: h.QH }));
vi.mock("../../src/models/SavedFilter", () => ({ default: h.SF }));

import { FilterHistoryDAO } from "../../src/dao/FilterHistoryDAO";

const dao = new FilterHistoryDAO();
const doc = (o: any = {}) => ({ _id: { toString: () => "id-9" }, userId: "A", name: "n", filters: [], isShared: false, createdAt: new Date(0), updatedAt: new Date(0), resultCount: 3, timestamp: new Date(0), ...o });

beforeEach(() => {
  vi.clearAllMocks();
});

describe("RF-7 · FilterHistoryDAO (unitarias con modelos simulados)", () => {
  it("RF7-DAO-01: saveQueryHistory devuelve id en texto y conserva usuario, filtros y resultCount", async () => {
    const r = await dao.saveQueryHistory({ userId: "A", filters: [{ type: "eq", column: "job", value: "x" }], resultCount: 7, name: "q" } as any);
    expect(r.id).toBe("id-1");
    expect(r).toMatchObject({ userId: "A", resultCount: 7, name: "q" });
  });

  it("RF7-DAO-02: getQueryHistory consulta por usuario, ordena por timestamp descendente y aplica el límite", async () => {
    const c = h.chain([doc()]);
    h.QH.find.mockReturnValue(c);
    await dao.getQueryHistory("A", 5);
    expect(h.QH.find).toHaveBeenCalledWith({ userId: "A" });
    expect(c.sort).toHaveBeenCalledWith({ timestamp: -1 });
    expect(c.limit).toHaveBeenCalledWith(5);
  });

  it("RF7-DAO-03: clearQueryHistory borra solo los documentos del usuario", async () => {
    h.QH.deleteMany.mockReturnValue({ exec: vi.fn(async () => ({})) });
    await dao.clearQueryHistory("A");
    expect(h.QH.deleteMany).toHaveBeenCalledWith({ userId: "A" });
  });

  it("RF7-DAO-04: saveFilter marca isShared en false por defecto", async () => {
    const r = await dao.saveFilter({ userId: "A", name: "n", filters: [] } as any);
    expect(r.isShared).toBe(false);
    expect(r.id).toBe("id-1");
  });

  it("RF7-DAO-05: getSavedFilters devuelve los filtros del usuario y los compartidos, más recientes primero", async () => {
    const c = h.chain([doc()]);
    h.SF.find.mockReturnValue(c);
    await dao.getSavedFilters("A");
    expect(h.SF.find).toHaveBeenCalledWith({ $or: [{ userId: "A" }, { isShared: true }] });
    expect(c.sort).toHaveBeenCalledWith({ updatedAt: -1 });
  });

  it("RF7-DAO-06: updateSavedFilter exige que el filtro pertenezca al usuario y devuelve null si no existe", async () => {
    h.SF.findOneAndUpdate.mockReturnValue({ exec: vi.fn(async () => null) });
    const r = await dao.updateSavedFilter("A", "f1", { name: "x" });
    expect(h.SF.findOneAndUpdate.mock.calls[0][0]).toEqual({ _id: "f1", userId: "A" });
    expect(r).toBeNull();
  });

  it("RF7-DAO-07: deleteSavedFilter devuelve true solo si se eliminó un documento del dueño", async () => {
    h.SF.deleteOne.mockReturnValueOnce({ exec: vi.fn(async () => ({ deletedCount: 1 })) }).mockReturnValueOnce({ exec: vi.fn(async () => ({ deletedCount: 0 })) });
    expect(await dao.deleteSavedFilter("A", "f1")).toBe(true);
    expect(await dao.deleteSavedFilter("B", "f1")).toBe(false);
    expect(h.SF.deleteOne.mock.calls[0][0]).toEqual({ _id: "f1", userId: "A" });
  });

  it("RF7-DAO-08: getSharedFilters consulta solo por campos definidos en el esquema", async () => {
    const c = h.chain([]);
    h.SF.find.mockReturnValue(c);
    await dao.getSharedFilters("ds-1");
    expect(h.SF.find).toHaveBeenCalledWith({ isShared: true });
  });
});
