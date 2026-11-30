import { describe, it, expect, beforeAll, afterAll } from "vitest";
import mongoose from "mongoose";
import request from "supertest";
import { buildApp, loadBankCsv } from "./helpers";
import { FilterHistoryDAO } from "../../src/dao/FilterHistoryDAO";
import SavedFilter from "../../src/models/SavedFilter";
import QueryHistory from "../../src/models/QueryHistory";

// Requiere MongoDB (o un servidor compatible) en MONGODB_TEST_URI. Por defecto: mongodb://127.0.0.1:27017
const URI = process.env.MONGODB_TEST_URI || "mongodb://127.0.0.1:27017";
let app: any;
let dsId: string;
const ageFilter = [{ type: "between", column: "age", from: "30", to: "40" }];

beforeAll(async () => {
  await mongoose.connect(`${URI}/rf7_${Date.now()}`, { serverSelectionTimeoutMS: 8000 });
  app = buildApp().app;
  const c = await request(app).post("/dashboard").send({ filename: "bank-additional.csv", rows: loadBankCsv(), ownerId: "qa" });
  dsId = c.body.dataset.id;
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

const save = (userId: string, name: string, extra: any = {}) =>
  request(app).post("/history/saved-filters").send({ userId, name, filters: ageFilter, ...extra });

describe("RF-7 · Histórico de consultas y filtros guardados (integración API + MongoDB)", () => {
  it("RF7-IT-01: guardar un filtro crea un documento del usuario con los mismos filtros", async () => {
    const r = await save("A", "Edad 30-40");
    expect(r.status).toBe(201);
    const doc = await SavedFilter.findById(r.body.savedFilter.id).lean();
    expect(doc?.userId).toBe("A");
    expect(doc?.filters).toEqual(ageFilter);
  });

  it("RF7-IT-02: datos inválidos devuelven 400 y no crean documentos", async () => {
    const antes = await SavedFilter.countDocuments();
    expect((await request(app).post("/history/saved-filters").send({ userId: "A", filters: [] })).status).toBe(400);
    expect((await request(app).post("/history/saved-filters").send({ userId: "A", name: "x", filters: "abc" })).status).toBe(400);
    expect(await SavedFilter.countDocuments()).toBe(antes);
  });

  it("RF7-IT-03: nombre de 100 caracteres se acepta y de 101 se rechaza", async () => {
    expect((await save("A", "n".repeat(100))).status).toBe(201);
    expect((await save("A", "n".repeat(101))).status).toBe(400);
  });

  it("RF7-IT-04: el listado incluye los filtros del usuario y los compartidos, y excluye los privados de otros", async () => {
    await save("B", "privado-B");
    await save("C", "compartido-C", { isShared: true });
    // isShared lo asigna el DAO a partir de filter.isShared; el controlador no lo reenvía: se fuerza en la base
    await SavedFilter.updateOne({ name: "compartido-C" }, { isShared: true });
    const r = await request(app).get("/history/saved-filters/A");
    const nombres = r.body.filters.map((f: any) => f.name);
    expect(nombres).toContain("Edad 30-40");
    expect(nombres).toContain("compartido-C");
    expect(nombres).not.toContain("privado-B");
  });

  it("RF7-IT-05: reutilizar un filtro guardado produce el mismo resultado que el original (1.791 filas)", async () => {
    const lista = await request(app).get("/history/saved-filters/A");
    const guardado = lista.body.filters.find((f: any) => f.name === "Edad 30-40");
    const q = await request(app).post(`/dashboard/${dsId}/query`).send({ filters: guardado.filters, page: 1, pageSize: 10 });
    expect(q.body.total).toBe(1791);
  });

  it("RF7-IT-06: una consulta con usuario registra una entrada con filtros y resultCount", async () => {
    await QueryHistory.deleteMany({ userId: "H1" });
    await request(app).post(`/dashboard/${dsId}/query`).send({ userId: "H1", filters: ageFilter, page: 1, pageSize: 10 });
    const docs = await QueryHistory.find({ userId: "H1" }).lean();
    expect(docs).toHaveLength(1);
    expect(docs[0].resultCount).toBe(1791);
    expect(docs[0].filters).toEqual(ageFilter);
  });

  it("RF7-IT-07: el historial devuelve las 50 consultas más recientes en orden descendente", async () => {
    await QueryHistory.deleteMany({ userId: "H2" });
    const dao = new FilterHistoryDAO();
    for (let i = 0; i < 55; i++) {
      await dao.saveQueryHistory({ userId: "H2", filters: [], resultCount: i, name: `q${i}` } as any);
      await new Promise((r) => setTimeout(r, 2));
    }
    const r = await request(app).get("/history/query-history/H2");
    expect(r.body.history).toHaveLength(50);
    expect(r.body.history[0].name).toBe("q54");
    expect(r.body.history[49].name).toBe("q5");
  });

  it("RF7-IT-08: el historial respeta el límite indicado en la URL", async () => {
    const r = await request(app).get("/history/query-history/H2?limit=5");
    expect(r.body.history).toHaveLength(5);
  });

  it("RF7-IT-09: borrar el historial de un usuario no afecta al de otro", async () => {
    const dao = new FilterHistoryDAO();
    await dao.saveQueryHistory({ userId: "D1", filters: [], resultCount: 1 } as any);
    await dao.saveQueryHistory({ userId: "D2", filters: [], resultCount: 1 } as any);
    const r = await request(app).delete("/history/query-history?userId=D1");
    expect(r.status).toBe(200);
    expect(await QueryHistory.countDocuments({ userId: "D1" })).toBe(0);
    expect(await QueryHistory.countDocuments({ userId: "D2" })).toBe(1);
  });

  it("RF7-IT-10: solo el dueño actualiza su filtro y createdAt no cambia", async () => {
    const creado = (await save("U1", "original")).body.savedFilter;
    const ajeno = await request(app).put(`/history/saved-filters/${creado.id}`).send({ userId: "U2", name: "hackeado" });
    expect(ajeno.status).toBe(404);
    const propio = await request(app).put(`/history/saved-filters/${creado.id}`).send({ userId: "U1", name: "renombrado", createdAt: "2000-01-01T00:00:00.000Z" });
    expect(propio.status).toBe(200);
    expect(propio.body.filter.name).toBe("renombrado");
    const doc = await SavedFilter.findById(creado.id).lean();
    expect(doc?.createdAt.toISOString()).not.toBe("2000-01-01T00:00:00.000Z");
  });

  it("RF7-IT-11: solo el dueño elimina su filtro", async () => {
    const creado = (await save("V1", "borrar")).body.savedFilter;
    expect((await request(app).delete(`/history/saved-filters/${creado.id}`).send({ userId: "V2" })).status).toBe(404);
    expect(await SavedFilter.findById(creado.id)).not.toBeNull();
    expect((await request(app).delete(`/history/saved-filters/${creado.id}`).send({ userId: "V1" })).status).toBe(200);
    expect(await SavedFilter.findById(creado.id)).toBeNull();
  });

  it("RF7-IT-12: GET saved-filters/:filterId devuelve el filtro solicitado", async () => {
    const creado = (await save("W1", "uno")).body.savedFilter;
    const r = await request(app).get(`/history/saved-filters/${creado.id}`).send({ userId: "W1" });
    expect(r.status).toBe(200);
    expect(r.body.filter?.name).toBe("uno");
  });

  it("RF7-IT-13: los filtros guardados persisten aunque se cree una instancia nueva del servidor", async () => {
    await save("P1", "persistente");
    const app2 = buildApp().app;
    const r = await request(app2).get("/history/saved-filters/P1");
    expect(r.body.filters.map((f: any) => f.name)).toContain("persistente");
  });

  it("RF7-IT-14: getSharedFilters devuelve los filtros compartidos", async () => {
    await SavedFilter.create({ userId: "S1", name: "compartido-S1", filters: [], isShared: true });
    const lista = await new FilterHistoryDAO().getSharedFilters("cualquier-dataset");
    expect(lista.map((f) => f.name)).toContain("compartido-S1");
  });
});
