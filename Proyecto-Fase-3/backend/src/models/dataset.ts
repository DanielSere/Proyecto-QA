export type DatasetStatus = "uploaded" | "processed" | "failed";

export interface Dataset {
  id: string;
  ownerId: string;
  filename: string;
  storagePath: string;
  createdAt: string;
  rowsCount: number;
  status: DatasetStatus;
}
