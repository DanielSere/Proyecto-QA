import express, { Request, Response, Router } from "express";
import { BankMarketingPredictionService } from "../services/PredictionService";
import { LogisticRegressionStrategy } from "../models/prediction/LogisticRegressionStrategy";
import { ProbabilityDecorator } from "../models/prediction/ProbabilityDecorator";
import { AccessControlFacade } from "../services/AccessControlFacade";
import { ModelTrainingService } from "../services/ModelTrainingService";
import { EnhancedPredictionInput } from "../services/PredictionService";
import { PredictionStrategy } from "../models/prediction/PredictionStrategy";
import { PredictionTemplate } from "../services/PredictionService";

export default class PredictionController {
  public router: Router;
  // private predictionService: BankMarketingPredictionService | null = null;
  private predictionService: PredictionTemplate | null = null;
  private accessControl: AccessControlFacade;
  private trainingService: ModelTrainingService;
  private currentModelId: string | null = null;

  constructor() {
    this.accessControl = new AccessControlFacade();
    this.trainingService = new ModelTrainingService();
    
    this.router = express.Router();
    this.registerRoutes();
  }

  private async initializePredictionService(modelId?: string) {
    try {
      const strategy : PredictionStrategy = new LogisticRegressionStrategy(modelId || this.currentModelId);
      const decorator = new ProbabilityDecorator();
      this.predictionService = new BankMarketingPredictionService(strategy, decorator, modelId || this.currentModelId);
      
      if (modelId) {
        this.currentModelId = modelId;
        (strategy as any).setModelId(modelId);
      }
    } catch (error) {
      console.error('Error inicializando servicio de predicción:', error);
      throw error;
    }
  }

  private registerRoutes() {
    // Rutas de evaluación y predicción
    this.router.post("/evaluate", this.verifySession.bind(this), this.evaluate.bind(this));
    this.router.post("/simulate", this.verifySession.bind(this), this.simulate.bind(this));
    
    // Rutas de gestión de modelo
    this.router.post("/train", this.verifySession.bind(this), this.trainModel.bind(this));
    this.router.post("/load-model", this.verifySession.bind(this), this.loadModel.bind(this));
    this.router.get("/model-info", this.verifySession.bind(this), this.getModelInfo.bind(this));
    this.router.get("/models", this.verifySession.bind(this), this.listModels.bind(this));
    
    // Rutas de configuración (solo gerencia)
    this.router.get("/parameters", this.verifySession.bind(this), this.getParameters.bind(this));
    this.router.put("/parameters", this.verifySession.bind(this), this.updateParameters.bind(this));
    this.router.get("/segments", this.verifySession.bind(this), this.getClientSegments.bind(this));
    
    // Ruta de salud del módulo
    this.router.get("/health", this.healthCheck.bind(this));
  }

  private async evaluate(req: Request, res: Response) {
    try {
      const clientData = req.body as EnhancedPredictionInput;
      const sessionId = this.extractSessionId(req);


      // Verificar permisos
      if (!(await this.accessControl.canAccessPredictionModule(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para usar el módulo de predicción" 
        });
      }

      // Inicializar servicio si no está inicializado
      if (!this.predictionService) {
        await this.initializePredictionService();
      }

      if (!this.predictionService) {
        return res.status(500).json({ 
          success: false,
          error: "Servicio de predicción no inicializado" 
        });
      }

      // Evaluar cliente
      const result = await this.predictionService.evaluate(clientData);
      
      res.json({
        success: true,
        data: result,
        timestamp: new Date().toISOString(),
        modelId: this.currentModelId
      });
    } catch (err: any) {
      console.error('Error en evaluación:', err);
      res.status(500).json({ 
        success: false,
        error: err.message,
        details: process.env.NODE_ENV === 'development' ? err.stack : undefined
      });
    }
  }

  private async simulate(req: Request, res: Response) {
    try {
      const { baseData, modifications } = req.body;
      const sessionId = this.extractSessionId(req);

      
      if (!(await this.accessControl.canAccessPredictionModule(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para usar simulaciones" 
        });
      }

      if (!this.predictionService) {
        await this.initializePredictionService();
      }

      if (!this.predictionService) {
        return res.status(500).json({ 
          success: false,
          error: "Servicio de predicción no inicializado" 
        });
      }

      const simulationResult = await (this.predictionService as any).simulateScenario(baseData, modifications);

      res.json({
        success: true,
        data: simulationResult,
        timestamp: new Date().toISOString()
      });
    } catch (err: any) {
      res.status(500).json({ 
        success: false,
        error: err.message 
      });
    }
  }

  private async trainModel(req: Request, res: Response) {
    try {
      const sessionId = this.extractSessionId(req);

      // Solo gerencia puede entrenar modelos
      if (!(await this.accessControl.canConfigureParameters(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para entrenar modelos" 
        });
      }

      const { datasetId } = req.body;
      if (!datasetId) {
        return res.status(400).json({ 
          success: false,
          error: "Se requiere datasetId" 
        });
      }

      // Entrenar modelo
      const trainedModel = await this.trainingService.trainModel(datasetId);
      
      // Cargar modelo recién entrenado
      await this.initializePredictionService(trainedModel.id);

      res.json({
        success: true,
        message: "Modelo entrenado exitosamente",
        data: {
          modelId: trainedModel.id,
          accuracy: trainedModel.accuracy,
          featureCount: Object.keys(trainedModel.coefficients).length,
          trainedAt: trainedModel.trainedAt,
          datasetId: trainedModel.datasetId
        }
      });
    } catch (err: any) {
      console.error('Error entrenando modelo:', err);
      res.status(500).json({ 
        success: false,
        error: err.message,
        details: process.env.NODE_ENV === 'development' ? err.stack : undefined
      });
    }
  }

  private async loadModel(req: Request, res: Response) {
    try {
      const sessionId = this.extractSessionId(req);

      if (!(await this.accessControl.canConfigureParameters(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para cargar modelos" 
        });
      }

      const { modelId } = req.body;
      if (!modelId) {
        return res.status(400).json({ 
          success: false,
          error: "Se requiere modelId" 
        });
      }

      // Cargar modelo
      const model = await this.trainingService.loadModel(modelId);
      
      // Inicializar servicio con el nuevo modelo
      await this.initializePredictionService(modelId);

      res.json({
        success: true,
        message: "Modelo cargado exitosamente",
        data: {
          modelId: model.id,
          accuracy: model.accuracy,
          trainedAt: model.trainedAt,
          datasetId: model.datasetId
        }
      });
    } catch (err: any) {
      res.status(500).json({ 
        success: false,
        error: err.message 
      });
    }
  }

  private async getModelInfo(req: Request, res: Response) {
    try {
      const sessionId = this.extractSessionId(req);

      if (!(await this.accessControl.canAccessPredictionModule(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para ver información del modelo" 
        });
      }

      if (!this.predictionService) {
        await this.initializePredictionService();
      }

      const strategy = (this.predictionService as any).strategy;
      const modelInfo = strategy ? strategy.getModelInfo() : null;

      res.json({
        success: true,
        data: {
          currentModelId: this.currentModelId,
          modelInfo,
          status: modelInfo ? "Cargado" : "No cargado",
          timestamp: new Date().toISOString()
        }
      });
    } catch (err: any) {
      res.status(500).json({ 
        success: false,
        error: err.message 
      });
    }
  }

  private async listModels(req: Request, res: Response) {
    try {
      const sessionId = this.extractSessionId(req);

      if (!(await this.accessControl.canConfigureParameters(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para listar modelos" 
        });
      }

      const models = await this.trainingService.listTrainedModels();

      res.json({
        success: true,
        data: {
          models,
          count: models.length,
          currentModelId: this.currentModelId
        }
      });
    } catch (err: any) {
      res.status(500).json({ 
        success: false,
        error: err.message 
      });
    }
  }

  private async getParameters(req: Request, res: Response) {
    try {
      const sessionId = this.extractSessionId(req);

      if (!(await this.accessControl.canConfigureParameters(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para configurar parámetros" 
        });
      }

      // Inicializar decorator para obtener configuración actual
      const decorator = new ProbabilityDecorator();
      
      res.json({
        success: true,
        data: decorator.getCurrentConfiguration(),
        timestamp: new Date().toISOString()
      });
    } catch (err: any) {
      res.status(500).json({ 
        success: false,
        error: err.message 
      });
    }
  }

  private async updateParameters(req: Request, res: Response) {
    try {
      const sessionId = this.extractSessionId(req);

      if (!(await this.accessControl.canConfigureParameters(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para configurar parámetros" 
        });
      }

      const { predictionThreshold, recommendationRanges } = req.body;
      
      // Validar datos
      if (predictionThreshold !== undefined && (predictionThreshold < 0 || predictionThreshold > 1)) {
        return res.status(400).json({ 
          success: false,
          error: "El umbral de predicción debe estar entre 0 y 1" 
        });
      }

      if (recommendationRanges) {
        const validRanges = recommendationRanges.every((range: any) => 
          range.min >= 0 && range.max <= 1 && range.min < range.max
        );
        
        if (!validRanges) {
          return res.status(400).json({ 
            success: false,
            error: "Los rangos de recomendación no son válidos" 
          });
        }
      }

      // Aquí se guardaría en base de datos
      console.log("Parámetros actualizados por gerencia:", { 
        predictionThreshold, 
        recommendationRanges,
        updatedBy: sessionId,
        timestamp: new Date().toISOString()
      });
      
      res.json({ 
        success: true, 
        message: "Parámetros actualizados correctamente",
        data: { predictionThreshold, recommendationRanges }
      });
    } catch (err: any) {
      res.status(500).json({ 
        success: false,
        error: err.message 
      });
    }
  }

  private async getClientSegments(req: Request, res: Response) {
    try {
      const sessionId = this.extractSessionId(req);

      if (!(await this.accessControl.canAccessPredictionModule(sessionId))) {
        return res.status(403).json({ 
          success: false,
          error: "No tiene permisos para acceder a segmentación" 
        });
      }

      // Tipos de segmentación disponibles
      const segments = {
        demographic: [
          { id: 'age', name: 'Por Edad', description: 'Segmentación por grupos de edad' },
          { id: 'education', name: 'Por Educación', description: 'Nivel educativo del cliente' },
          { id: 'occupation', name: 'Por Ocupación', description: 'Tipo de empleo o actividad' }
        ],
        financial: [
          { id: 'risk', name: 'Por Riesgo', description: 'Perfil de riesgo crediticio' },
          { id: 'loans', name: 'Por Préstamos', description: 'Existencia de préstamos' }
        ],
        behavioral: [
          { id: 'contact', name: 'Por Canal', description: 'Método de contacto preferido' },
          { id: 'duration', name: 'Por Duración', description: 'Tiempo de contacto' },
          { id: 'response', name: 'Por Respuesta', description: 'Historial de respuestas' }
        ]
      };

      res.json({
        success: true,
        data: segments,
        timestamp: new Date().toISOString()
      });
    } catch (err: any) {
      res.status(500).json({ 
        success: false,
        error: err.message 
      });
    }
  }

  private async healthCheck(req: Request, res: Response) {
    try {
      const health = {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        module: 'prediction',
        components: {
          predictionService: !!this.predictionService,
          currentModelId: this.currentModelId,
          accessControl: true,
          trainingService: true
        },
        stats: {
          memoryUsage: process.memoryUsage(),
          uptime: process.uptime()
        }
      };

      res.json(health);
    } catch (err: any) {
      res.status(500).json({ 
        status: 'unhealthy',
        error: err.message 
      });
    }
  }

  private extractSessionId(req: Request): string | undefined {
    // Extraer sessionId de múltiples fuentes
    return (
      req.headers["x-session-id"] as string ||
      (req.headers["authorization"]?.toString().replace("Bearer ", "")) ||
      req.cookies?.sessionId ||
      req.params?.sessionId ||
      req.body?.sessionId ||
      req.query?.sessionId as string
    );
  }

  private async verifySession(req: Request, res: Response, next: Function) {
    try {
      const sessionId = this.extractSessionId(req);

      if (!sessionId) {
        return res.status(401).json({ 
          success: false,
          error: "Sesión requerida" 
        });
      }

      const session = await this.accessControl.getSessionUser(sessionId);
      if (!session) {
        res.clearCookie('sessionId');
        return res.status(401).json({ 
          success: false,
          error: "Sesión inválida o expirada" 
        });
      }

      // Adjuntar información de sesión al request
      (req as any).session = session;
      (req as any).userRole = session.role;
      
      next();
    } catch (err: any) {
      console.error('Error verificando sesión:', err);
      res.status(500).json({ 
        success: false,
        error: "Error interno del servidor" 
      });
    }
  }
}