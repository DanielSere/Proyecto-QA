import fs from "fs/promises";
import path from "path";

export class StorageService {
  basePath: string;
  constructor(basePath = "data") {
    this.basePath = basePath;
  }

  async saveJson(filename: string, obj: unknown) {
    const filePath = path.join(this.basePath, filename);
    const json = JSON.stringify(obj, null, 2);
    await fs.writeFile(filePath, json, "utf8");
    return filePath;
  }

  async readJson<T = any>(filename: string): Promise<T> {
    const filePath = path.join(this.basePath, filename);
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content) as T;
  }

  async exists(filename: string) {
    try {
      const filePath = path.join(this.basePath, filename);
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
}
