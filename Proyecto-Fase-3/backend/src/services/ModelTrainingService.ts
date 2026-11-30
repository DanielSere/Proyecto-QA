// services/ModelTrainingService.ts
import { DatasetRepository } from '../services/datasetRepository';
import { StorageService } from '../services/storageService';
import { BankRow } from '../models/bankRow';
import { Dataset } from '../models/dataset';

export interface TrainedModel {
  id: string;
  datasetId: string;
  coefficients: Record<string, number>;
  intercept: number;
  featureNames: string[];
  accuracy: number;
  trainedAt: string;
  metadata: {
    featureImportance: Record<string, number>;
    segmentAverages: Record<string, any>;
    categoricalMappings: Record<string, Record<string, number>>;
  };
}

export class ModelTrainingService {
  private datasetRepo: DatasetRepository;
  private storage: StorageService;

  constructor() {
    this.storage = new StorageService();
    this.datasetRepo = new DatasetRepository(this.storage);
  }

  async trainModel(datasetId: string): Promise<TrainedModel> {
    console.log(`Entrenando modelo con dataset: ${datasetId}`);
    

    // Intentar leer directamente el archivo del dataset
    const fileName = `${datasetId}.json`;
    console.log(`Buscando archivo: ${fileName}`);
    
    // Verificar si existe el archivo
    const exists = await this.storage.exists(fileName);
    if (!exists) {
    throw new Error(`Archivo de dataset ${fileName} no encontrado en ${this.storage.basePath}`);
    }
    
    // Leer las filas
    const validRows = await this.storage.readJson<BankRow[]>(fileName);
    console.log(`Filas cargadas: ${validRows.length}`);


    
    // 3. Preparar datos para regresión logística
    const { features, labels, featureNames, categoricalMappings } = this.prepareTrainingData(validRows);
    
    // 4. Entrenar modelo
    const { coefficients, intercept, accuracy } = this.trainLogisticRegression(
      features, 
      labels, 
      featureNames
    );
    
    // 5. Calcular estadísticas del dataset
    const segmentAverages = this.calculateDatasetAverages(validRows);
    const featureImportance = this.calculateFeatureImportance(features, labels, featureNames);
    
    // 6. Crear modelo entrenado
    const modelId = `model_${datasetId}_${Date.now()}`;
    const trainedModel: TrainedModel = {
      id: modelId,
      datasetId,
      coefficients,
      intercept,
      featureNames,
      accuracy,
      trainedAt: new Date().toISOString(),
      metadata: {
        featureImportance,
        segmentAverages,
        categoricalMappings
      }
    };
    
    // 7. Guardar modelo usando StorageService
    await this.storage.saveJson(`${modelId}.json`, trainedModel);
    console.log(`Modelo guardado: ${modelId} con accuracy: ${accuracy.toFixed(3)}`);
    
    return trainedModel;
  }

  private prepareTrainingData(rows: BankRow[]) {
    const features: number[][] = [];
    const labels: number[] = [];
    
    // Definir características a usar
    const numericFeatures = ['age', 'duration', 'campaign', 'previous', 
                            'emp_var_rate', 'cons_price_idx', 'cons_conf_idx', 
                            'euribor3m', 'nr_employed'];
    
    // Crear mapeos de variables categóricas
    const categoricalMappings = this.createCategoricalMappings(rows);
    const featureNames: string[] = [];
    
    // Agregar nombres de características numéricas
    featureNames.push(...numericFeatures);
    
    // Agregar nombres de características categóricas (one-hot)
    Object.keys(categoricalMappings).forEach(catFeature => {
      Object.keys(categoricalMappings[catFeature]).forEach(value => {
        featureNames.push(`${catFeature}_${value}`);
      });
    });
    
    // Preparar cada fila
    rows.forEach(row => {
      const featureVector: number[] = [];
      
      // Características numéricas (normalizadas)
      numericFeatures.forEach(feature => {
        const value = row[feature as keyof BankRow] as number;
        // Normalización básica
        switch(feature) {
          case 'age':
            featureVector.push(value / 100);
            break;
          case 'duration':
            featureVector.push(value / 3600); // segundos a horas
            break;
          case 'campaign':
            featureVector.push(value / 50); // normalizar
            break;
          default:
            featureVector.push(value);
        }
      });
      
      // Codificar variables categóricas (one-hot)
      this.encodeCategorical(row, featureVector, categoricalMappings);
      
      features.push(featureVector);
      labels.push(row.y === 'yes' ? 1 : 0);
    });
    
    return { features, labels, featureNames, categoricalMappings };
  }

  private createCategoricalMappings(rows: BankRow[]) {
    const mappings: Record<string, Record<string, number>> = {
      job: {}, marital: {}, education: {}, default: {},
      housing: {}, loan: {}, contact: {}, poutcome: {}
    };
    
    // Definir valores esperados para cada categoría
    const expectedValues: Record<string, string[]> = {
      job: ['admin.', 'blue-collar', 'entrepreneur', 'housemaid', 'management', 
            'retired', 'self-employed', 'services', 'student', 'technician', 'unemployed'],
      marital: ['divorced', 'married', 'single'],
      education: ['basic.4y', 'basic.6y', 'basic.9y', 'high.school', 
                  'illiterate', 'professional.course', 'university.degree'],
      default: ['no', 'yes', 'unknown'],
      housing: ['no', 'yes', 'unknown'],
      loan: ['no', 'yes', 'unknown'],
      contact: ['cellular', 'telephone'],
      poutcome: ['failure', 'nonexistent', 'success']
    };
    
    // Crear mapeos para todos los valores esperados
    Object.keys(mappings).forEach(category => {
      expectedValues[category].forEach((value, index) => {
        mappings[category][value] = index;
      });
    });
    
    return mappings;
  }

  private encodeCategorical(row: BankRow, featureVector: number[], mappings: any) {
    Object.keys(mappings).forEach(catFeature => {
      const value = row[catFeature as keyof BankRow] as string;
      const mapping = mappings[catFeature];
      
      // One-hot encoding
      Object.keys(mapping).forEach(catValue => {
        featureVector.push(catValue === value ? 1 : 0);
      });
    });
  }

  private trainLogisticRegression(features: number[][], labels: number[], featureNames: string[]) {
    // Implementación simplificada de regresión logística
    const learningRate = 0.01;
    const epochs = 500;
    const n = features.length;
    const m = features[0].length;
    
    // Inicializar coeficientes
    let coefficients = Array(m).fill(0);
    let intercept = 0;
    
    // Gradiente descendente
    for (let epoch = 0; epoch < epochs; epoch++) {
      let totalError = 0;
      
      for (let i = 0; i < n; i++) {
        // Calcular predicción
        let z = intercept;
        for (let j = 0; j < m; j++) {
          z += coefficients[j] * features[i][j];
        }
        
        const prediction = 1 / (1 + Math.exp(-z));
        const error = prediction - labels[i];
        totalError += error * error;
        
        // Actualizar coeficientes (gradiente descendente)
        intercept -= learningRate * error;
        for (let j = 0; j < m; j++) {
          coefficients[j] -= learningRate * error * features[i][j];
        }
      }
      
      if (epoch % 100 === 0) {
        console.log(`Epoch ${epoch}, Error: ${(totalError/n).toFixed(4)}`);
      }
    }
    
    // Calcular accuracy
    let correct = 0;
    for (let i = 0; i < n; i++) {
      let z = intercept;
      for (let j = 0; j < m; j++) {
        z += coefficients[j] * features[i][j];
      }
      const prediction = 1 / (1 + Math.exp(-z)) >= 0.5 ? 1 : 0;
      if (prediction === labels[i]) correct++;
    }
    
    const accuracy = correct / n;
    
    // Convertir coeficientes a objeto con nombres
    const coeffObj: Record<string, number> = {};
    for (let i = 0; i < featureNames.length; i++) {
      coeffObj[featureNames[i]] = parseFloat(coefficients[i].toFixed(6));
    }
    
    return { 
      coefficients: coeffObj, 
      intercept: parseFloat(intercept.toFixed(6)), 
      accuracy: parseFloat(accuracy.toFixed(4)) 
    };
  }

  private calculateDatasetAverages(rows: BankRow[]) {
    const numericFeatures = ['age', 'duration', 'campaign', 'previous', 
                            'emp_var_rate', 'cons_price_idx', 'cons_conf_idx', 
                            'euribor3m', 'nr_employed'];
    
    const sums: Record<string, number> = {};
    const counts: Record<string, number> = {};
    
    rows.forEach(row => {
      numericFeatures.forEach(feature => {
        const value = row[feature as keyof BankRow] as number;
        if (value !== null && value !== undefined) {
          sums[feature] = (sums[feature] || 0) + value;
          counts[feature] = (counts[feature] || 0) + 1;
        }
      });
    });
    
    const averages: Record<string, number> = {};
    numericFeatures.forEach(feature => {
      if (counts[feature] > 0) {
        averages[feature] = parseFloat((sums[feature] / counts[feature]).toFixed(2));
      }
    });
    
    // Calcular tasas de aceptación
    const acceptanceCount = rows.filter(r => r.y === 'yes').length;
    const acceptanceRate = parseFloat((acceptanceCount / rows.length).toFixed(4));
    
    // Calcular distribuciones categóricas
    const categoricalDistributions: Record<string, Record<string, number>> = {};
    const categoricalFeatures = ['job', 'marital', 'education', 'contact'];
    
    categoricalFeatures.forEach(feature => {
      const distribution: Record<string, number> = {};
      rows.forEach(row => {
        const value = row[feature as keyof BankRow] as string;
        distribution[value] = (distribution[value] || 0) + 1;
      });
      
      // Convertir a porcentajes
      Object.keys(distribution).forEach(key => {
        distribution[key] = parseFloat((distribution[key] / rows.length).toFixed(4));
      });
      
      categoricalDistributions[feature] = distribution;
    });
    
    return { 
      ...averages, 
      acceptanceRate,
      categoricalDistributions,
      totalRows: rows.length,
      acceptedRows: acceptanceCount
    };
  }

  private calculateFeatureImportance(features: number[][], labels: number[], featureNames: string[]) {
    // Calcular importancia basada en coeficientes absolutos
    const importance: Record<string, number> = {};
    
    // Calcular varianza de cada característica
    featureNames.forEach((featureName, idx) => {
      const featureValues = features.map(row => row[idx]);
      const mean = featureValues.reduce((a, b) => a + b, 0) / featureValues.length;
      const variance = featureValues.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / featureValues.length;
      
      // Importancia inicial basada en varianza
      importance[featureName] = Math.sqrt(variance);
    });
    
    // Normalizar importancia
    const total = Object.values(importance).reduce((a, b) => a + b, 0);
    if (total > 0) {
      Object.keys(importance).forEach(key => {
        importance[key] = parseFloat((importance[key] / total).toFixed(4));
      });
    }
    
    return importance;
  }

  async loadModel(modelId: string): Promise<TrainedModel> {
    try {
      const model = await this.storage.readJson<TrainedModel>(`${modelId}.json`);
      if (!model) {
        throw new Error(`Modelo ${modelId} no encontrado`);
      }
      return model;
    } catch (error) {
      console.error(`Error cargando modelo ${modelId}:`, error);
      throw error;
    }
  }

  async listTrainedModels(): Promise<string[]> {
    // Listar archivos de modelos en el directorio data
    try {
      const fs = await import('fs/promises');
      const path = await import('path');
      
      const files = await fs.readdir(this.storage.basePath);
      const modelFiles = files.filter(file => file.startsWith('model_') && file.endsWith('.json'));
      
      return modelFiles.map(file => file.replace('.json', ''));
    } catch (error) {
      console.error('Error listando modelos:', error);
      return [];
    }
  }
}