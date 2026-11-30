import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import { StorageService } from "./services/storageService";
import { DatasetRepository } from "./services/datasetRepository";
import { DatabaseService } from './services/database';
import { FilterHistoryDAO } from "./dao/FilterHistoryDAO";
import DashboardController from "./controllers/DashboardController";
import HistoryController from "./controllers/HistoryController";
import ExportController from "./controllers/ExportController";
// Nuevos controladores
import AuthController from "./controllers/AuthController";
import PredictionController from "./controllers/PredictionController";

const cors = require('cors');

export async function createServer() {
  if (!fs.existsSync("data")) fs.mkdirSync("data", { recursive: true });

  // Conectar a MongoDB
  await DatabaseService.connect();

  const app = express();
  app.use(bodyParser.json({ limit: "100mb" }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true // Importante para enviar cookies
  }));

  const storage = new StorageService("data");
  const repo = new DatasetRepository(storage);
  const filterHistoryDAO = new FilterHistoryDAO();

  // Controladores existentes
  const dashboardController = new DashboardController(repo, storage);
  const historyController = new HistoryController(filterHistoryDAO);
  const exportController = new ExportController();

  // Nuevos controladores
  const authController = new AuthController();
  const predictionController = new PredictionController();

  // Montar rutas
  app.use("/dashboard", dashboardController.router);
  app.use("/history", historyController.router);
  app.use("/exports", exportController.router);
  app.use("/auth", authController.router);
  app.use("/prediction", predictionController.router);

  return app;
}
