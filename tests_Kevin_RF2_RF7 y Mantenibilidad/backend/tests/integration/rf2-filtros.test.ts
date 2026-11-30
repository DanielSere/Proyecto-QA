import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import { buildApp, loadBankCsv } from "./helpers";
import DashboardController from "../../src/controllers/DashboardController";
import { StorageService } from "../../src/services/storageService";
import { DatasetRepository } from "../../src/services/datasetRepository";
import express from "express";

// Valores esperados calculados de forma independiente con pandas sobre bank-additional.csv (4.119 filas)
let app: any;
let dir: string;
let id: string;

const query = (filters: any[], extra: any = {}) =>
  request(app).post(`/dashboard/${id}/query`).send({ filters, page: 1, pageSize: 50, ...extra });

beforeAll(async () => {
  const b = buildApp();
  app = b.app;
  dir = b.dir;
  const res = await request(app).post("/dashboard").send({ filename: "bank-additional.csv", rows: loadBankCsv(), ownerId: "qa" });
  id = res.body.dataset.id;
});

describe("RF-2 · Filtros interactivos (integración API + sistema de archivos)", () => {
  it("RF2-IT-01: sin filtros devuelve las 4.119 filas", async () => {
    const r = await query([]);
    expect(r.status).toBe(200);
    expect(r.body.total).toBe(4119);
  });

  it("RF2-IT-02: eq job=admin. devuelve 1.012 filas", async () => {
    expect((await query([{ type: "eq", column: "job", value: "admin." }])).body.total).toBe(1012);
  });

  it("RF2-IT-03: admin. OR technician devuelve 1.703 filas", async () => {
    const r = await query([
      { type: "eq", column: "job", value: "admin." },
      { type: "eq", column: "job", value: "technician" },
    ]);
    expect(r.body.total).toBe(1703);
  });

  it("RF2-IT-04: not job=student devuelve 4.037 filas", async () => {
    expect((await query([{ type: "not", column: "job", value: "student" }])).body.total).toBe(4037);
  });

  it("RF2-IT-05: age entre 30 y 40 (inclusivo) devuelve 1.791 filas", async () => {
    expect((await query([{ type: "between", column: "age", from: "30", to: "40" }])).body.total).toBe(1791);
  });

  it("RF2-IT-06: combinación education + age + housing devuelve 321 filas y conversión 15,26 %", async () => {
    const r = await query([
      { type: "eq", column: "education", value: "university.degree" },
      { type: "between", column: "age", from: "25", to: "35" },
      { type: "eq", column: "housing", value: "yes" },
    ]);
    expect(r.body.total).toBe(321);
    expect(r.body.kpis.conv_global.rate * 100).toBeCloseTo(15.26, 1);
  });

  it("RF2-IT-07: eq y not sobre la misma columna devuelven solo admin. (1.012)", async () => {
    const r = await query([
      { type: "eq", column: "job", value: "admin." },
      { type: "not", column: "job", value: "student" },
    ]);
    expect(r.body.total).toBe(1012);
  });

  it("RF2-IT-08: combinación sin coincidencias devuelve 0 filas y KPIs con la misma estructura", async () => {
    const r = await query([
      { type: "eq", column: "job", value: "student" },
      { type: "between", column: "age", from: "60", to: "98" },
    ]);
    expect(r.status).toBe(200);
    expect(r.body.total).toBe(0);
    expect(r.body.rows).toEqual([]);
    expect(r.body.kpis.conv_global).toEqual({ rate: 0, yes: 0, total: 0 });
  });

  it("RF2-IT-09: el valor unknown se puede filtrar (39 filas)", async () => {
    expect((await query([{ type: "eq", column: "job", value: "unknown" }])).body.total).toBe(39);
  });

  it("RF2-IT-10a: columna inexistente se rechaza con 400", async () => {
    const r = await query([{ type: "eq", column: "no_existe", value: "x" }]);
    expect(r.status).toBe(400);
  });

  it("RF2-IT-10b: filters que no es un arreglo se rechaza con 400", async () => {
    const r = await query("abc" as any);
    expect(r.status).toBe(400);
  });

  it("RF2-IT-10c: page = 0 se rechaza con 400", async () => {
    expect((await query([], { page: 0 })).status).toBe(400);
  });

  it("RF2-IT-10d: pageSize negativo se rechaza con 400", async () => {
    expect((await query([], { pageSize: -5 })).status).toBe(400);
  });

  it("RF2-IT-11: los 10 rangos numéricos por defecto de la barra lateral no excluyen filas", async () => {
    const defaults = [
      ["age", 17, 98], ["duration", 0, 4918], ["campaign", 1, 56], ["pdays", 0, 999], ["previous", 0, 7],
      ["emp_var_rate", -3.4, 1.4], ["cons_price_idx", 92.201, 94.767], ["cons_conf_idx", -50.8, -26.9],
      ["euribor3m", 0.634, 5.045], ["nr_employed", 4963.6, 5228.1],
    ].map(([column, a, b]) => ({ type: "between", column, from: String(a), to: String(b) }));
    expect((await query(defaults)).body.total).toBe(4119);
  });

  it("RF2-IT-12: el mismo filtro da el mismo conteo en /query y en /rows", async () => {
    const filters = [
      { type: "eq", column: "education", value: "university.degree" },
      { type: "between", column: "age", from: "25", to: "35" },
      { type: "eq", column: "housing", value: "yes" },
    ];
    const q = await query(filters);
    const r = await request(app).post(`/dashboard/${id}/rows`).send({ filters });
    expect(r.body.count).toBe(q.body.total);
    expect(r.body.count).toBe(321);
  });

  it("RF2-IT-13: la paginación devuelve la última página incompleta y no altera el total", async () => {
    const r = await query([{ type: "eq", column: "job", value: "admin." }], { page: 11, pageSize: 100 });
    expect(r.body.total).toBe(1012);
    expect(r.body.rows.length).toBe(12);
  });

  it("RF2-IT-14: tras reiniciar el servidor el dataset sigue disponible con sus KPIs", async () => {
    const storage2 = new StorageService(dir);
    const repo2 = new DatasetRepository(storage2);
    const app2 = express();
    app2.use(express.json({ limit: "100mb" }));
    app2.use("/dashboard", new DashboardController(repo2, storage2).router);
    const lista = await request(app2).get("/dashboard");
    expect(JSON.stringify(lista.body)).toContain(id);
    const r = await request(app2).post(`/dashboard/${id}/query`).send({ filters: [] });
    expect(r.body.kpis.conv_global).toBeDefined();
  });
});
