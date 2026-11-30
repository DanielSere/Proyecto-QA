import mongoose, { Schema, Document } from 'mongoose';

export interface ISavedFilter extends Document {
  userId: string;
  name: string;
  filters: any[]; // FilterCondition[]
  description?: string;
  isShared: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SavedFilterSchema: Schema = new Schema({
  userId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  filters: { type: Schema.Types.Mixed, required: true },
  description: { type: String },
  isShared: { type: Boolean, default: false, index: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Índices para búsquedas eficientes
SavedFilterSchema.index({ datasetId: 1, userId: 1 });
SavedFilterSchema.index({ datasetId: 1, isShared: 1 });

export default mongoose.model<ISavedFilter>('SavedFilter', SavedFilterSchema);