import { PredictionStrategy, PredictionInput, PredictionResult } from './PredictionStrategy';
import { ModelTrainingService } from '../../services/ModelTrainingService';

export class LogisticRegressionStrategy extends PredictionStrategy {
  private model: any = null;
  private modelId: string | null = null;
  private trainingService: ModelTrainingService;
  private categoricalMappings: Record<string, Record<string, number>> = {};

  constructor(modelId?: string) {
    super();
    this.trainingService = new ModelTrainingService();
    if (modelId) {
      this.loadModel(modelId);
    } else {
      // Modelo por defecto para desarrollo
      this.initializeDefaultModel();
    }
  }

  private async loadModel(modelId: string) {
    try {
      this.model = await this.trainingService.loadModel(modelId);
      this.modelId = modelId;
      this.categoricalMappings = this.model.metadata.categoricalMappings || {};
      
      // Reescalar coeficientes para evitar desbordamiento en la sigmoide
      this.rescaleCoefficients();
      
      console.log(`Modelo cargado: ${modelId}, accuracy: ${this.model.accuracy}`);
    } catch (error) {
      console.error(`Error cargando modelo ${modelId}:`, error);
      this.initializeDefaultModel();
    }
  }

  private rescaleCoefficients() {
    if (!this.model?.coefficients) return;
    
    // Factor de escalado para reducir la magnitud de los coeficientes
    const scaleFactor = 1000;
    
    // Reescalar todos los coeficientes
    Object.keys(this.model.coefficients).forEach(key => {
      this.model.coefficients[key] = this.model.coefficients[key] / scaleFactor;
    });
    
    // También reescalar el intercepto
    if (this.model.intercept) {
      this.model.intercept = this.model.intercept / scaleFactor;
    }
    
    console.log('Coeficientes reescalados para evitar overflow en sigmoide');
  }

  private initializeDefaultModel() {
    console.log('Usando modelo por defecto para desarrollo');
    this.model = {
      coefficients: {
        age: 0.0231,
        duration: 0.0012,
        campaign: -0.312,
        previous: 0.105,
        emp_var_rate: -0.215,
        cons_price_idx: 0.0015,
        cons_conf_idx: 0.0032,
        euribor3m: -0.523,
        nr_employed: -0.0018,
        'contact_cellular': 0.815,
        'contact_telephone': -0.312,
        'education_university.degree': 0.502,
        'loan_no': 0.423,
        'housing_no': 0.312,
        'default_no': 0.456
      },
      intercept: -2.512,
      accuracy: 0.852,
      metadata: {
        segmentAverages: {
          age: 39.8,
          duration: 258.3,
          campaign: 2.6,
          acceptanceRate: 0.2134,
          categoricalDistributions: {
            job: { 'admin.': 0.23, 'blue-collar': 0.32, 'management': 0.15 },
            education: { 'university.degree': 0.28, 'high.school': 0.31 },
            contact: { 'cellular': 0.68, 'telephone': 0.32 }
          }
        }
      }
    };
  }

  async predict(input: PredictionInput): Promise<PredictionResult> {
    if (!this.model) {
      throw new Error('Modelo no cargado. Por favor, entrene el modelo primero.');
    }

    // Codificar entrada
    const encodedFeatures = this.encodeInput(input);
    
    // Calcular score lineal
    let score = this.model.intercept || 0;
    
    Object.entries(encodedFeatures).forEach(([key, value]) => {
      if (this.model.coefficients[key] !== undefined) {
        score += this.model.coefficients[key] * value;
      }
    });

    // LIMITAR el score para evitar overflow en la sigmoide
    // Esto es crucial cuando los coeficientes son grandes
    score = Math.max(-10, Math.min(10, score));
    
    // Aplicar función sigmoide
    const probability = 1 / (1 + Math.exp(-score));
    
    // Suavizar para evitar 0% o 100% exactos
    const smoothedProbability = Math.max(0.01, Math.min(0.99, probability));
    
    const prediction = smoothedProbability >= 0.5;

    console.log('Predicción - Score:', score.toFixed(4), 
                'Probabilidad cruda:', probability.toFixed(4),
                'Probabilidad suavizada:', smoothedProbability.toFixed(4));

    return { 
      probability: parseFloat(smoothedProbability.toFixed(4)), 
      prediction, 
      rawScore: parseFloat(score.toFixed(4))
    };
  }

  async getFeatureWeights(input: PredictionInput): Promise<Record<string, number>> {
    if (!this.model) {
      throw new Error('Modelo no cargado.');
    }

    const encodedFeatures = this.encodeInput(input);
    const weights: Record<string, number> = {};
    
    Object.entries(encodedFeatures).forEach(([key, value]) => {
      if (this.model.coefficients[key] !== undefined && typeof value === 'number') {
        // Peso = coeficiente * valor (ya reescalados)
        weights[key] = parseFloat((this.model.coefficients[key] * value).toFixed(6));
      }
    });

    return weights;
  }

  async getDatasetAverages() {
    return this.model?.metadata?.segmentAverages || null;
  }

  private encodeInput(input: PredictionInput): Record<string, number> {
    const encoded: Record<string, number> = {};
    
    // Variables numéricas - NORMALIZACIÓN MEJORADA
    // Usar normalización más agresiva para compensar coeficientes grandes
    
    // Edad: centrar en 40 y dividir entre 15
    encoded.age = (input.age - 40) / 15;
    
    // Duración: segundos → horas, y dividir entre 2
    encoded.duration = (input.duration / 3600) / 2;
    
    // Campaña: normalizar entre 0 y 1
    encoded.campaign = Math.min(input.campaign, 10) / 10;
    
    // Previous: normalizar entre 0 y 1
    encoded.previous = Math.min(input.previous, 5) / 5;
    
    // Variables económicas: DIVIDIR ENTRE 100 o más
    encoded.emp_var_rate = input.emp_var_rate / 100;
    encoded.cons_price_idx = (input.cons_price_idx - 93.5) / 1;
    encoded.cons_conf_idx = (input.cons_conf_idx + 40) / 20;
    encoded.euribor3m = input.euribor3m / 100;  // ¡Importante! Euribor tiene coeficiente enorme
    encoded.nr_employed = (input.nr_employed - 5000) / 500;
    
    // Variables categóricas (one-hot usando mapeos del modelo)
    const categoricalFeatures = ['job', 'marital', 'education', 'default', 
                                 'housing', 'loan', 'contact', 'poutcome'];
    
    categoricalFeatures.forEach(feature => {
      const value = input[feature as keyof PredictionInput] as string;
      
      // Si tenemos mapeos del modelo entrenado, usarlos
      if (this.categoricalMappings[feature]) {
        Object.keys(this.categoricalMappings[feature]).forEach(catValue => {
          const featureName = `${feature}_${catValue}`;
          encoded[featureName] = catValue === value ? 1 : 0;
        });
      } else {
        // Mapeo simple para desarrollo
        encoded[`${feature}_${value}`] = 1;
      }
    });
    
    // Debug: mostrar algunas variables codificadas
    console.log('Variables codificadas (muestra):', {
      age: encoded.age,
      duration: encoded.duration,
      euribor3m: encoded.euribor3m,
      contact: input.contact,
      'contact_cellular': encoded[`contact_${input.contact}`] || 0
    });
    
    return encoded;
  }

  getModelInfo() {
    return {
      modelId: this.modelId,
      accuracy: this.model?.accuracy || null,
      featureCount: Object.keys(this.model?.coefficients || {}).length,
      intercept: this.model?.intercept,
      trainedAt: this.model?.trainedAt || 'Desarrollo'
    };
  }

  setModelId(modelId: string) {
    this.modelId = modelId;
  }
  
  // Método para debug: mostrar algunos coeficientes clave
  getKeyCoefficients() {
    if (!this.model?.coefficients) return null;
    
    const importantKeys = [
      'euribor3m', 'emp_var_rate', 'contact_cellular', 'contact_telephone',
      'education_university.degree', 'poutcome_success', 'poutcome_nonexistent'
    ];
    
    const result: Record<string, number> = {};
    importantKeys.forEach(key => {
      if (this.model.coefficients[key] !== undefined) {
        result[key] = this.model.coefficients[key];
      }
    });
    
    return result;
  }
}