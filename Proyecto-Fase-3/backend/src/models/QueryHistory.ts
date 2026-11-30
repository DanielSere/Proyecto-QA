import mongoose, { Schema, Document } from 'mongoose';

export interface IQueryHistory extends Document {
  userId: string;
  filters: any[]; // FilterCondition[]
  timestamp: Date;
  name?: string;
  resultCount: number;
}

const QueryHistorySchema: Schema = new Schema({
  userId: { type: String, required: true, index: true },
  filters: { type: Schema.Types.Mixed, required: true },
  timestamp: { type: Date, default: Date.now, index: true },
  name: { type: String },
  resultCount: { type: Number, required: true }
});

// Índice compuesto para búsquedas eficientes
QueryHistorySchema.index({ datasetId: 1, userId: 1, timestamp: -1 });

export default mongoose.model<IQueryHistory>('QueryHistory', QueryHistorySchema);