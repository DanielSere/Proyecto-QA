import { FilterCondition } from "../models/filters";
import QueryHistory, { IQueryHistory } from "../models/QueryHistory";
import SavedFilter, { ISavedFilter } from "../models/SavedFilter";

export interface QueryHistory {
  id: string;
  userId: string;
  filters: FilterCondition[];
  timestamp: Date;
  name?: string;
  resultCount: number;
}

export interface SavedFilter {
  id: string;
  userId: string;
  name: string;
  filters: FilterCondition[];
  description?: string;
  createdAt: Date;
  updatedAt: Date;
  isShared?: boolean;
}

export class FilterHistoryDAO {
  
  // Historial de consultas
  async saveQueryHistory(history: Omit<QueryHistory, 'id' | 'timestamp'>): Promise<QueryHistory> {
    const queryHistory = new QueryHistory({
      userId: history.userId,
      filters: history.filters,
      name: history.name,
      resultCount: history.resultCount,
      timestamp: new Date()
    });

    const saved = await queryHistory.save();
    
    return {
      id: saved._id.toString(),
      userId: saved.userId,
      filters: saved.filters,
      timestamp: saved.timestamp,
      name: saved.name,
      resultCount: saved.resultCount
    };
  }

  async getQueryHistory(userId: string, limit: number = 50): Promise<QueryHistory[]> {
    const history = await QueryHistory
      .find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .exec();

    return history.map(item => ({
      id: item._id.toString(),
      userId: item.userId,
      filters: item.filters,
      timestamp: item.timestamp,
      name: item.name,
      resultCount: item.resultCount
    }));
  }

  async clearQueryHistory(userId: string): Promise<void> {
    await QueryHistory.deleteMany({ userId }).exec();
  }

  // Filtros guardados
  async saveFilter(filter: Omit<SavedFilter, 'id' | 'createdAt' | 'updatedAt'>): Promise<SavedFilter> {
    const savedFilter = new SavedFilter({
      userId: filter.userId,
      name: filter.name,
      filters: filter.filters,
      description: filter.description,
      isShared: filter.isShared || false,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    const saved = await savedFilter.save();
    
    return {
      id: saved._id.toString(),
      userId: saved.userId,
      name: saved.name,
      filters: saved.filters,
      description: saved.description,
      isShared: saved.isShared,
      createdAt: saved.createdAt,
      updatedAt: saved.updatedAt
    };
  }

  async getSavedFilters(userId: string): Promise<SavedFilter[]> {
    const filters = await SavedFilter
      .find({ 
        $or: [
          { userId },
          { isShared: true }
        ]
      })
      .sort({ updatedAt: -1 })
      .exec();

    return filters.map(item => ({
      id: item._id.toString(),
      userId: item.userId,
      name: item.name,
      filters: item.filters,
      description: item.description,
      isShared: item.isShared,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt
    }));
  }

  async getSavedFilterById(userId: string, filterId: string): Promise<SavedFilter | null> {
    const filter = await SavedFilter.findOne({
      _id: filterId,
      $or: [
        { userId },
        { isShared: true }
      ]
    }).exec();

    if (!filter) return null;

    return {
      id: filter._id.toString(),
      userId: filter.userId,
      name: filter.name,
      filters: filter.filters,
      description: filter.description,
      isShared: filter.isShared,
      createdAt: filter.createdAt,
      updatedAt: filter.updatedAt
    };
  }

  async updateSavedFilter(
    userId: string, 
    filterId: string, 
    updates: Partial<Omit<SavedFilter, 'id' | 'datasetId' | 'userId' | 'createdAt'>>
  ): Promise<SavedFilter | null> {
    const updateData = {
      ...updates,
      updatedAt: new Date()
    };

    const filter = await SavedFilter.findOneAndUpdate(
      { 
        _id: filterId, 
        userId // Solo el dueño puede actualizar
      },
      updateData,
      { new: true }
    ).exec();

    if (!filter) return null;

    return {
      id: filter._id.toString(),
      userId: filter.userId,
      name: filter.name,
      filters: filter.filters,
      description: filter.description,
      isShared: filter.isShared,
      createdAt: filter.createdAt,
      updatedAt: filter.updatedAt
    };
  }

  async deleteSavedFilter(userId: string, filterId: string): Promise<boolean> {
    const result = await SavedFilter.deleteOne({
      _id: filterId,
      userId // Solo el dueño puede eliminar
    }).exec();

    return result.deletedCount > 0;
  }

  // Filtros compartidos
  async getSharedFilters(datasetId: string): Promise<SavedFilter[]> {
    const filters = await SavedFilter
      .find({ datasetId, isShared: true })
      .sort({ updatedAt: -1 })
      .exec();

    return filters.map(item => ({
      id: item._id.toString(),
      userId: item.userId,
      name: item.name,
      filters: item.filters,
      description: item.description,
      isShared: item.isShared,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt
    }));
  }

  async saveSharedFilter(filter: Omit<SavedFilter, 'id' | 'createdAt' | 'updatedAt'>): Promise<SavedFilter> {
    return this.saveFilter({
      ...filter,
      isShared: true
    });
  }
}