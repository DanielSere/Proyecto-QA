import fs from "fs";
import os from "os";
import path from "path";
import express from "express";
import { StorageService } from "../../src/services/storageService";
import { DatasetRepository } from "../../src/services/datasetRepository";
import DashboardController from "../../src/controllers/DashboardController";
import HistoryController from "../../src/controllers/HistoryController";
import { FilterHistoryDAO } from "../../src/dao/FilterHistoryDAO";

/** Lee bank-additional.csv (separador ';', valores entre comillas) y devuelve objetos con los encabezados originales. */
export function loadBankCsv(file = "bank-additional.csv") {
  const text = fs.readFileSync(path.join(__dirname, "..", "fixtures", file), "utf-8");
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  const clean = (v: string) => v.replace(/^"|"$/g, "").trim();
  const headers = lines[0].split(";").map(clean);
  return lines.slice(1).map((l) => {
    const cells = l.split(";").map(clean);
    const o: Record<string, string> = {};
    headers.forEach((h, i) => (o[h] = cells[i]));
    return o;
  });
}

export function buildApp() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rf2-rf7-"));
  const storage = new StorageService(dir);
  const repo = new DatasetRepository(storage);
  const app = express();
  app.use(express.json({ limit: "100mb" }));
  app.use("/dashboard", new DashboardController(repo, storage).router);
  app.use("/history", new HistoryController(new FilterHistoryDAO()).router);
  return { app, dir };
}
