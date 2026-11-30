import { StorageService } from "./storageService";
import { Dataset } from "../models/dataset";
import { v4 as uuidv4 } from "uuid";

export class DatasetRepository {
  storage: StorageService;
  private metadata: Map<string, Dataset> = new Map();

  constructor(storage: StorageService) {
    this.storage = storage;
  }

  async createDataset(filename: string, rows: any[], ownerId?: string) {
    const id = uuidv4();
    const fileNameOnDisk = `${id}.json`;
    await this.storage.saveJson(fileNameOnDisk, rows);

    const ds: Dataset = {
      id,
      ownerId: ownerId || "unknown",
      filename,
      storagePath: fileNameOnDisk,
      createdAt: new Date().toISOString(),
      rowsCount: rows.length,
      status: "uploaded"
    };

    this.metadata.set(id, ds);
    return ds;
  }

  async saveAggregates(id: string, aggs: any) {
    const aggFile = `${id}_aggs.json`;
    await this.storage.saveJson(aggFile, aggs);
  }

  async saveErrorReport(id: string, errors: any[]) {
    const errFile = `${id}_errors.json`;
    await this.storage.saveJson(errFile, errors);
  }

  async getDataset(id: string) {
    console.log("datasetId getDataset: ", id)
    const meta = this.metadata.get(id);
    console.log("meta: ", meta)
    if (!meta) throw new Error("Dataset not found");
    return meta;
  }

  async readRows(id: string) {
    console.log("datesetId en repo: ", id)
    const meta = await this.getDataset(id);
    const rows = await this.storage.readJson<any[]>(meta.storagePath);
    return rows;
  }

  async listAllMetadata() {
    return Array.from(this.metadata.values());
  }
}
