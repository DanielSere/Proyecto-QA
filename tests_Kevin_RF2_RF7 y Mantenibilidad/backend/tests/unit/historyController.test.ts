import { describe, it, expect, vi, beforeEach } from "vitest";
import express from "express";
import request from "supertest";
import HistoryController from "../../src/controllers/HistoryController";

// DAO simulado: aísla el controlador de MongoDB
const dao = {
  saveQueryHistory: vi.fn(),
  getQueryHistory: vi.fn(),
  clearQueryHistory: vi.fn(),
  saveFilter: vi.fn(),
  getSavedFilters: vi.fn(),
  getSavedFilterById: vi.fn(),
  updateSavedFilter: vi.fn(),
  deleteSavedFilter: vi.fn(),
};

function app() {
  const a = express();
  a.use(express.json());
  a.use("/history", new HistoryController(dao as any).router);
  return a;
}

beforeEach(() => {
  Object.values(dao).forEach((f) => f.mockReset());
});

describe("RF-7 · HistoryController (unitarias con DAO simulado)", () => {
  it("RF7-UT-01: POST saved-filters válido responde 201 y entrega nombre, filtros y descripción al DAO", async () => {
    dao.saveFilter.mockResolvedValue({ id: "f1", name: "Jóvenes" });
    const r = await request(app()).post("/history/saved-filters").send({ userId: "A", name: "Jóvenes", filters: [{ type: "lt", column: "age", value: 30 }], description: "d" });
    expect(r.status).toBe(201);
    expect(dao.saveFilter).toHaveBeenCalledWith({ userId: "A", name: "Jóvenes", filters: [{ type: "lt", column: "age", value: 30 }], description: "d" });
  });

  it("RF7-UT-02: POST sin name responde 400 y no llama al DAO", async () => {
    const r = await request(app()).post("/history/saved-filters").send({ userId: "A", filters: [] });
    expect(r.status).toBe(400);
    expect(dao.saveFilter).not.toHaveBeenCalled();
  });

  it("RF7-UT-03: POST con filters que no es arreglo responde 400", async () => {
    const r = await request(app()).post("/history/saved-filters").send({ userId: "A", name: "x", filters: "abc" });
    expect(r.status).toBe(400);
    expect(dao.saveFilter).not.toHaveBeenCalled();
  });

  it("RF7-UT-04: POST con nombre de 101 caracteres responde 400 (límite de 100)", async () => {
    const r = await request(app()).post("/history/saved-filters").send({ userId: "A", name: "x".repeat(101), filters: [] });
    expect(r.status).toBe(400);
  });

  it("RF7-UT-05: GET query-history usa el usuario de la ruta y un límite de 50 por defecto", async () => {
    dao.getQueryHistory.mockResolvedValue([]);
    const r = await request(app()).get("/history/query-history/A");
    expect(r.status).toBe(200);
    expect(dao.getQueryHistory).toHaveBeenCalledWith("A", 50);
  });

  it("RF7-UT-06: GET query-history respeta el límite enviado en la URL (?limit=5)", async () => {
    dao.getQueryHistory.mockResolvedValue([]);
    await request(app()).get("/history/query-history/A?limit=5");
    expect(dao.getQueryHistory).toHaveBeenCalledWith("A", 5);
  });

  it("RF7-UT-07: DELETE query-history borra solo el historial del usuario indicado", async () => {
    dao.clearQueryHistory.mockResolvedValue(undefined);
    const r = await request(app()).delete("/history/query-history?userId=A");
    expect(r.status).toBe(200);
    expect(dao.clearQueryHistory).toHaveBeenCalledWith("A");
  });

  it("RF7-UT-08: GET saved-filters/:filterId devuelve el filtro solicitado", async () => {
    dao.getSavedFilters.mockResolvedValue([]);
    dao.getSavedFilterById.mockResolvedValue({ id: "f1", name: "Jóvenes", filters: [] });
    const r = await request(app()).get("/history/saved-filters/f1");
    expect(r.status).toBe(200);
    expect(r.body.filter).toMatchObject({ id: "f1", name: "Jóvenes" });
  });

  it("RF7-UT-09: PUT sobre un filtro inexistente o ajeno responde 404", async () => {
    dao.updateSavedFilter.mockResolvedValue(null);
    const r = await request(app()).put("/history/saved-filters/f1").send({ userId: "B", name: "nuevo" });
    expect(r.status).toBe(404);
  });

  it("RF7-UT-10: PUT no entrega al DAO campos inmutables como createdAt", async () => {
    dao.updateSavedFilter.mockResolvedValue({ id: "f1" });
    await request(app()).put("/history/saved-filters/f1").send({ userId: "A", name: "nuevo", createdAt: "2000-01-01" });
    const updates = dao.updateSavedFilter.mock.calls[0][2];
    expect(updates).not.toHaveProperty("createdAt");
  });

  it("RF7-UT-11: DELETE de un filtro propio responde 200 y de uno inexistente 404", async () => {
    dao.deleteSavedFilter.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    const ok = await request(app()).delete("/history/saved-filters/f1").send({ userId: "A" });
    const no = await request(app()).delete("/history/saved-filters/f2").send({ userId: "A" });
    expect(ok.status).toBe(200);
    expect(no.status).toBe(404);
  });

  it("RF7-UT-12: un fallo del DAO se traduce en 500 con el mensaje de error", async () => {
    dao.getQueryHistory.mockRejectedValue(new Error("db caída"));
    const r = await request(app()).get("/history/query-history/A");
    expect(r.status).toBe(500);
    expect(r.body.error).toBe("db caída");
  });
});
