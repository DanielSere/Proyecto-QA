export interface PredictionInput {
  age: number;
  job: string;
  marital: string;
  education: string;
  default: string;
  housing: string;
  loan: string;
  contact: string;
  month: string;
  day_of_week: string;
  duration: number;
  campaign: number;
  pdays: number | null;
  previous: number;
  poutcome: string;
  emp_var_rate: number;
  cons_price_idx: number;
  cons_conf_idx: number;
  euribor3m: number;
  nr_employed: number;
}

export interface PredictionResult {
  probability: number;
  prediction: boolean;
  rawScore?: number;
}

export abstract class PredictionStrategy {
  abstract predict(input: PredictionInput): Promise<PredictionResult>;
  abstract getFeatureWeights(input: PredictionInput): Promise<Record<string, number>>;
}