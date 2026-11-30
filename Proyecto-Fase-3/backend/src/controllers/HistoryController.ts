import express, { Request, Response, Router } from "express";
import { FilterHistoryDAO } from "../dao/FilterHistoryDAO";

export default class HistoryController {
  public router: Router;
  private filterHistoryDAO: FilterHistoryDAO;

  constructor(filterHistoryDAO: FilterHistoryDAO) {
    this.filterHistoryDAO = filterHistoryDAO;
    this.router = express.Router();
    this.registerRoutes();
  }

  private registerRoutes() {
    this.router.get("/query-history/:userId", this.getQueryHistory.bind(this));
    this.router.delete("/query-history", this.clearQueryHistory.bind(this));
    this.router.get("/saved-filters/:userId", this.getSavedFilters.bind(this));
    this.router.post("/saved-filters", this.saveFilter.bind(this));
    this.router.get("/saved-filters/:filterId", this.getSavedFilter.bind(this));
    this.router.put("/saved-filters/:filterId", this.updateSavedFilter.bind(this));
    this.router.delete("/saved-filters/:filterId", this.deleteSavedFilter.bind(this));
  }

  // GET /query-history
  private async getQueryHistory(req: Request, res: Response) {
    try {
      const userId = req.params.userId as string || "anonymous";
      const limit = parseInt(req.body.limit as string) || 50;

      const history = await this.filterHistoryDAO.getQueryHistory(userId, limit);
      res.json({ history });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // DELETE /query-history
  private async clearQueryHistory(req: Request, res: Response) {
    try {
      const userId = req.query.userId as string || "anonymous";

      await this.filterHistoryDAO.clearQueryHistory(userId);
      res.json({ message: "Query history cleared" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // GET /saved-filters
  private async getSavedFilters(req: Request, res: Response) {
    try {
      const userId = req.params.userId as string || "anonymous";

      const filters = await this.filterHistoryDAO.getSavedFilters(userId);
      res.json({ filters });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // POST /saved-filters
  private async saveFilter(req: Request, res: Response) {
    try {
      const { name, filters, description, userId = "anonymous" } = req.body;

      if (!name || !Array.isArray(filters)) {
        return res.status(400).json({ error: "name and filters[] required" });
      }

      const savedFilter = await this.filterHistoryDAO.saveFilter({
        userId,
        name,
        filters,
        description,
      });

      res.status(201).json({ savedFilter });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // GET /saved-filters/:filterId
  private async getSavedFilter(req: Request, res: Response) {
    try {
      const { filterId } = req.params;
      const userId = req.body.userId as string || "anonymous";

      const filter = await this.filterHistoryDAO.getSavedFilterById(userId, filterId);
      if (!filter) {
        return res.status(404).json({ error: "Filter not found" });
      }

      res.json({ filter });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // PUT /saved-filters/:filterId
  private async updateSavedFilter(req: Request, res: Response) {
    try {
      const { filterId } = req.params;
      const userId = req.body.userId as string || "anonymous";
      const updates = req.body;

      const updatedFilter = await this.filterHistoryDAO.updateSavedFilter(userId, filterId, updates);
      if (!updatedFilter) {
        return res.status(404).json({ error: "Filter not found" });
      }

      res.json({ filter: updatedFilter });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // DELETE /saved-filters/:filterId
  private async deleteSavedFilter(req: Request, res: Response) {
    try {
      const { filterId } = req.params;
      const userId = req.body.userId as string || "anonymous";

      const deleted = await this.filterHistoryDAO.deleteSavedFilter(userId, filterId);
      if (!deleted) {
        return res.status(404).json({ error: "Filter not found" });
      }

      res.json({ message: "Filter deleted successfully" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
}