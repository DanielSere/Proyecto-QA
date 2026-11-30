import express, { Request, Response, Router } from "express";
import { v4 as uuidv4 } from "uuid";

import { StorageService } from "../services/storageService";
import { DatasetRepository } from "../services/datasetRepository";

import { KPIManager } from "../models/kpi";
import { ConversionRateKPI } from "../models/kpi/kpi-conversion-rate";
import { ConversionByCategoryKPI } from "../models/kpi/kpi-conversion-category";
import { AvgDurationKPI } from "../models/kpi/kpi-avg-duration";
import { SuccessPerContactKPI } from "../models/kpi/kpi-success-contact";
import { ChannelSuccessRateKPI } from "../models/kpi/kpi-channel-success-rate";
import { ContactsByCategoryKPI } from "../models/kpi/kpi-contacts";
import { ConversionByAgeSegmentKPI } from "../models/kpi/kpi-age";
import { PoutcomeImpactKPI } from "../models/kpi/kpi-poutcome";
import { CampaignEfficiencyKPI } from "../models/kpi/kpi-efficiency";
import { ConversionRelativeToAttemptsKPI } from "../models/kpi/kpi-conversion-attempts";

import { FilterManager } from "../models/filters";

import { BankRowSchema, normalizeRow } from "../models/bankRow";
import { BankRow } from "../models/bankRow";

import { FilterHistoryDAO } from "../dao/FilterHistoryDAO";

/**
 * Controller class
 */
export default class DashboardController {
  public router: Router;
  private repo: DatasetRepository;
  private storage: StorageService;
  private kpiManagers: Map<string, KPIManager> = new Map();
  private filterHistoryDAO: FilterHistoryDAO;

  constructor(repo: DatasetRepository, storage: StorageService) {
    this.repo = repo;
    this.storage = storage;
    this.filterHistoryDAO = new FilterHistoryDAO();
    this.router = express.Router();
    this.registerRoutes();
  }

  private registerRoutes() {
    this.router.post("/", this.createDataset.bind(this));
    this.router.get("/", this.listDatasets.bind(this));
    this.router.get("/:id/kpis", this.getKpis.bind(this));
    this.router.post("/:id/query", this.queryDataset.bind(this));
    this.router.post("/:id/kpis", this.overrideKpis.bind(this));
    this.router.get("/:id/aggs", this.getAggregates.bind(this));
    this.router.post("/:id/rows", this.getRows.bind(this));


  }

//#############################################################################
//#############################################################################
//############################# Dashboard #####################################
//#############################################################################
//#############################################################################

  // POST /datasets
  private async createDataset(req: Request, res: Response) {
    try {
      const { filename, rows, ownerId } = req.body;
      if (!filename || !Array.isArray(rows)) return res.status(400).json({ error: "filename and rows[] required" });

      // Normalize & validate rows
      const validRows: BankRow[] = [];
      const invalidRows: { row: any; errors: any }[] = [];

      for (const raw of rows) {
        const normalized = normalizeRow(raw);
        const parsed = BankRowSchema.safeParse(normalized);
        if (parsed.success) validRows.push(parsed.data as BankRow);
        else invalidRows.push({ row: raw, errors: parsed.error.format() });
      }

      const ds = await this.repo.createDataset(filename, validRows, ownerId);

      // Save error report if any invalid rows
      if (invalidRows.length > 0) {
        await this.repo.saveErrorReport(ds.id, invalidRows);
      }

      // Precompute aggregates
      const aggs = this.computeAggregates(validRows);
      await this.repo.saveAggregates(ds.id, aggs);

      // Create KPI manager with dataset-specific KPIs
      const km = new KPIManager();
      km.add(new ConversionRateKPI("conv_global"));
      km.add(new ConversionByCategoryKPI("conv_by_job", "Conversion by job", "job"));
      km.add(new ConversionByCategoryKPI("conv_by_month", "Conversion by month", "month"));
      km.add(new ConversionByCategoryKPI("conv_by_age", "Conversion by age", "age"));
      km.add(new AvgDurationKPI("avg_duration"));
      km.add(new SuccessPerContactKPI("success_per_contact"));
      km.add(new ChannelSuccessRateKPI("success_by_channel", "Success rate: cellular vs telephone"));
      km.add(new ContactsByCategoryKPI("contacts_by_month", "Contacts by Month", "month"));
      km.add(new ContactsByCategoryKPI("contacts_by_job_top10", "Contacts by Job", "job"));
      km.add(new ConversionByAgeSegmentKPI("conv_by_age", "Conversion by Age Segment"));
      km.add(new PoutcomeImpactKPI("poutcome_impact", "Poutcome vs Acceptance", ["nonexistent","failure","success"]));
      km.add(new CampaignEfficiencyKPI());
      km.add(new ConversionRelativeToAttemptsKPI("conv_rel_attempts_default", "Conversion vs Attempts (bins)"));

      this.kpiManagers.set(ds.id, km);

      return res.status(201).json({ dataset: ds, invalidRows: invalidRows.length });
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ error: err.message || "error" });
    }
  }

  private computeAggregates(rows: BankRow[]) {
    // conversion by job
    const byJob: Record<string, { yes: number; total: number; rate?: number }> = {};
    const byAge: Record<string, { yes: number; total: number; rate?: number }> = {};
    const byMonth: Record<string, { yes: number; total: number; rate?: number }> = {};
    let totalYes = 0;
    let total = 0;
    let durationYes = 0, durationNo = 0, countYes = 0, countNo = 0;
    let totalCampaigns = 0, totalSuccesses = 0;
    const byPoutcome: Record<string, { yes: number; total: number; rate?: number }> = {};

    for (const r of rows) {
      total++;
      if (r.y === "yes") totalYes++;
      // job
      const jobKey = String(r.job ?? "unknown");
      byJob[jobKey] ??= { yes: 0, total: 0 };
      byJob[jobKey].total++;
      if (r.y === "yes") byJob[jobKey].yes++;

      // age
      const ageKey = String(r.age ?? "unknown");
      byAge[ageKey] ??= { yes: 0, total: 0 };
      byAge[ageKey].total++;
      if (r.y === "yes") byAge[ageKey].yes++;

      // month
      const m = String(r.month ?? "unknown");
      byMonth[m] ??= { yes: 0, total: 0 };
      byMonth[m].total++;
      if (r.y === "yes") byMonth[m].yes++;

      // duration by y
      if (typeof r.duration === "number") {
        if (r.y === "yes") { durationYes += r.duration; countYes++; }
        else { durationNo += r.duration; countNo++; }
      }

      // poutcome
      const p = String(r.poutcome ?? "nonexistent");
      byPoutcome[p] ??= { yes: 0, total: 0 };
      byPoutcome[p].total++;
      if (r.y === "yes") byPoutcome[p].yes++;

      // campaigns / success
      totalCampaigns += Number(r.campaign || 0);
      if (r.y === "yes") totalSuccesses++;
    }

    // finalize rates
    for (const k of Object.keys(byJob)) byJob[k].rate = byJob[k].total === 0 ? 0 : byJob[k].yes / byJob[k].total;
    for (const k of Object.keys(byAge)) byAge[k].rate = byAge[k].total === 0 ? 0 : byAge[k].yes / byAge[k].total;
    for (const k of Object.keys(byMonth)) byMonth[k].rate = byMonth[k].total === 0 ? 0 : byMonth[k].yes / byMonth[k].total;
    for (const k of Object.keys(byPoutcome)) byPoutcome[k].rate = byPoutcome[k].total === 0 ? 0 : byPoutcome[k].yes / byPoutcome[k].total;

    const aggs = {
      total,
      totalYes,
      conversionRate: total === 0 ? 0 : totalYes / total,
      conversion_by_job: byJob,
      conversion_by_age: byAge,
      conversion_by_month: byMonth,
      conversion_by_poutcome: byPoutcome,
      avg_duration_yes: countYes === 0 ? 0 : durationYes / countYes,
      avg_duration_no: countNo === 0 ? 0 : durationNo / countNo,
      success_per_contact: totalCampaigns === 0 ? 0 : totalSuccesses / totalCampaigns
    };
    return aggs;
  }

  // GET /datasets
  private async listDatasets(req: Request, res: Response) {
    try {
      const all = await this.repo.listAllMetadata();
      res.json(all);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // GET /datasets/:id/kpis
  private async getKpis(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const rows = await this.repo.readRows(id);
      const km = this.kpiManagers.get(id);
      if (!km) return res.status(404).json({ error: "No KPIs configured" });
      const result = km.computeAll(rows);
      res.json({ kpis: result });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // GET /datasets/:id/aggs
  private async getAggregates(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const aggsFile = `${id}_aggs.json`;
      // attempt to read via storage
      try {
        const data = await this.storage.readJson<any>(aggsFile);
        return res.json({ aggs: data });
      } catch {
        // fallback: compute on the fly
        const rows = await this.repo.readRows(id);
        const aggs = this.computeAggregates(rows);
        return res.json({ aggs });
      }
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }

  // POST /datasets/:id/kpis
  private async overrideKpis(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const { kpis } = req.body;
      if (!Array.isArray(kpis)) return res.status(400).json({ error: "kpis[] required" });

      const km = new KPIManager();
      for (const k of kpis) {
        // Simple factory for allowed KPI types; extend as needed
        if (k.type === "conv_global") km.add(new ConversionRateKPI(k.id || uuidv4(), k.name));
        else if (k.type === "conv_by_category") km.add(new ConversionByCategoryKPI(k.id || uuidv4(), k.name, k.column));
        else if (k.type === "avg_duration") km.add(new AvgDurationKPI(k.id || uuidv4(), k.name));
        else if (k.type === "success_per_contact") km.add(new SuccessPerContactKPI(k.id || uuidv4(), k.name));
      }
      this.kpiManagers.set(id, km);
      res.json({ ok: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }
 
// POST /datasets/:id/query - ACTUALIZADO para guardar historial
  private async queryDataset(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const { filters = [], page = 1, pageSize = 50, userId = "anonymous", saveToHistory = true } = req.body;
      const rows = await this.repo.readRows(id);

      const fm = new FilterManager();
      for (const f of filters) fm.add(f);
      const filtered = fm.apply(rows);

      const km = this.kpiManagers.get(id);
      const kpiResult = km ? km.computeAll(filtered) : {};

      const start = (page - 1) * pageSize;
      const pageRows = filtered.slice(start, start + pageSize);

      // Guardar en el historial si se solicita
      if (userId !== "anonymous") {
        await this.filterHistoryDAO.saveQueryHistory({
          userId,
          filters,
          resultCount: filtered.length,
          name: `Query ${new Date().toLocaleString()}`
        });
      }

      res.json({
        total: filtered.length,
        page,
        pageSize,
        rows: pageRows,
        kpis: kpiResult
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  }


// POST /datasets/:id/rows - Obtener (y filtrar) las filas del dataset
private async getRows(req: Request, res: Response) {
  try {
    const id = req.params.id;
    // Leer filtros desde el body (por consistencia con queryDataset).
    // Si prefieres recibirlos por query params, se puede adaptar.
    const { filters = [] } = req.body;

    console.log(`Fetching rows for dataset: ${id} (filters: ${JSON.stringify(filters)})`);

    const rows = await this.repo.readRows(id);
    console.log(`Found ${rows.length} rows for dataset: ${id}`);

    // Si no hay filtros o es un array vacío, devolvemos todo
    if (!filters || !Array.isArray(filters) || filters.length === 0) {
      return res.json({
        success: true,
        rows,
        count: rows.length,
        datasetId: id,
        appliedFilters: []
      });
    }

    // Aplicar filtros con FilterManager
    try {
      const fm = new FilterManager();
      for (const f of filters) fm.add(f);
      const filtered = fm.apply(rows);

      console.log(`After filtering: ${filtered.length} rows remain for dataset: ${id}`);

      res.json({
        success: true,
        rows: filtered,
        count: filtered.length,
        datasetId: id,
        appliedFilters: filters
      });
    } catch (filterErr: any) {
      console.error(`Error applying filters for dataset ${id}:`, filterErr);
      return res.status(400).json({
        success: false,
        error: 'Invalid filters provided',
        details: filterErr?.message ?? String(filterErr)
      });
    }

  } catch (err: any) {
    console.error(`Error fetching rows for dataset ${req.params.id}:`, err);
    res.status(500).json({
      error: err.message,
      success: false
    });
  }
}
}
