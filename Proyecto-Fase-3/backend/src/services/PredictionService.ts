import { PredictionStrategy, PredictionInput, PredictionResult } from '../models/prediction/PredictionStrategy';
import { ProbabilityDecorator, DecoratedResult } from '../models/prediction/ProbabilityDecorator';
import { DatasetRepository } from '../services/datasetRepository';
import { StorageService } from '../services/storageService';
import { BankRow } from '../models/bankRow';

// Extender PredictionInput para incluir todos los campos de BankRow
export interface EnhancedPredictionInput extends PredictionInput {
  pdays: number | null;
  month: string;
  day_of_week: string;
  emp_var_rate: number;
  cons_price_idx: number;
  cons_conf_idx: number;
  euribor3m: number;
  nr_employed: number;
  poutcome: string;
}

export abstract class PredictionTemplate {
  protected strategy: PredictionStrategy;
  protected decorator: ProbabilityDecorator;
  protected datasetRepo: DatasetRepository;

  constructor(strategy: PredictionStrategy, decorator: ProbabilityDecorator) {
    this.strategy = strategy;
    this.decorator = decorator;
    this.datasetRepo = new DatasetRepository(new StorageService());
  }

  async evaluate(input: EnhancedPredictionInput): Promise<any> {
    try {
      // 1. Validar entrada
      this.validateInput(input);
      
      // 2. Preprocesar datos
      const processedInput = this.preprocessInput(input);
      
      // 3. Calcular probabilidad
      const prediction = await this.strategy.predict(processedInput);
      
      // 4. Obtener pesos de características
      const featureWeights = await this.strategy.getFeatureWeights(processedInput);
      
      // 5. Calcular segmentación del cliente
      const clientSegmentation = this.calculateClientSegmentation(input);
      
      // 6. Comparar con promedio del dataset
      const averageComparison = await this.compareWithDatasetAverage(input, prediction.probability);
      
      // 7. Decorar resultado
      const decoratedResult = this.decorator.decorate(prediction, featureWeights);
      
      // 8. Agregar segmentación y comparación
      const finalResult = {
        ...decoratedResult,
        clientSegmentation,
        averageComparison
      };
      
      // 9. Post-procesar resultado
      return this.postprocessResult(finalResult, input);
    } catch (error) {
      console.error('Error en evaluación:', error);
      throw error;
    }
  }

  protected abstract validateInput(input: EnhancedPredictionInput): void;
  protected abstract preprocessInput(input: EnhancedPredictionInput): EnhancedPredictionInput;
  protected abstract postprocessResult(result: any, originalInput: EnhancedPredictionInput): any;

  protected calculateClientSegmentation(input: EnhancedPredictionInput) {
    // Segmentación por edad
    let ageSegment: string;
    if (input.age < 25) ageSegment = 'Joven (18-24)';
    else if (input.age < 35) ageSegment = 'Adulto joven (25-34)';
    else if (input.age < 50) ageSegment = 'Adulto (35-49)';
    else if (input.age < 65) ageSegment = 'Adulto mayor (50-64)';
    else ageSegment = 'Senior (65+)';

    // Segmentación ocupacional
    let occupationSegment: string;
    const professionalJobs = ['admin.', 'management', 'technician', 'professional'];
    const operationalJobs = ['blue-collar', 'services', 'housemaid'];
    const independentJobs = ['self-employed', 'entrepreneur'];
    
    if (professionalJobs.includes(input.job)) {
      occupationSegment = 'Profesional';
    } else if (operationalJobs.includes(input.job)) {
      occupationSegment = 'Operativo';
    } else if (independentJobs.includes(input.job)) {
      occupationSegment = 'Autónomo/Emprendedor';
    } else if (input.job === 'retired') {
      occupationSegment = 'Jubilado';
    } else if (input.job === 'student') {
      occupationSegment = 'Estudiante';
    } else if (input.job === 'unemployed') {
      occupationSegment = 'Desempleado';
    } else {
      occupationSegment = 'Otros';
    }

    // Segmentación por riesgo financiero
    let riskSegment: string;
    const hasDefault = input.default === 'yes';
    const hasHousingLoan = input.housing === 'yes';
    const hasPersonalLoan = input.loan === 'yes';
    
    if (hasDefault) {
      riskSegment = 'Alto riesgo (default crediticio)';
    } else if (hasHousingLoan && hasPersonalLoan) {
      riskSegment = 'Riesgo moderado-alto (múltiples préstamos)';
    } else if (hasHousingLoan) {
      riskSegment = 'Riesgo moderado (préstamo hipotecario)';
    } else if (hasPersonalLoan) {
      riskSegment = 'Riesgo bajo (préstamo personal)';
    } else {
      riskSegment = 'Sin riesgo (sin préstamos)';
    }

    // Segmentación por nivel educativo
    let educationSegment: string;
    const higherEducation = ['university.degree', 'professional.course'];
    const secondaryEducation = ['high.school'];
    const basicEducation = ['basic.4y', 'basic.6y', 'basic.9y'];
    
    if (higherEducation.includes(input.education)) {
      educationSegment = 'Educación superior';
    } else if (secondaryEducation.includes(input.education)) {
      educationSegment = 'Educación secundaria';
    } else if (basicEducation.includes(input.education)) {
      educationSegment = 'Educación básica';
    } else {
      educationSegment = 'Otros';
    }

    // Segmentación por tipo de contacto
    const contactSegment = input.contact === 'cellular' ? 'Contacto móvil' : 'Contacto fijo';

    return {
      ageSegment,
      occupationSegment,
      riskSegment,
      educationSegment,
      contactSegment,
      segments: [
        { category: 'Edad', value: ageSegment },
        { category: 'Ocupación', value: occupationSegment },
        { category: 'Nivel Educativo', value: educationSegment },
        { category: 'Riesgo Financiero', value: riskSegment },
        { category: 'Canal de Contacto', value: contactSegment }
      ]
    };
  }

  protected async compareWithDatasetAverage(clientData: EnhancedPredictionInput, clientProbability: number) {
    try {
      // Obtener promedios del modelo entrenado
      const datasetAverages = await (this.strategy as any).getDatasetAverages();
      
      if (!datasetAverages) {
        return {
          available: false,
          message: 'No hay datos de promedio disponibles'
        };
      }

      const comparisons = [];
      
      // Comparar edad
      if (datasetAverages.age) {
        const ageDiff = clientData.age - datasetAverages.age;
        comparisons.push({
          variable: 'Edad',
          cliente: clientData.age,
          promedio: datasetAverages.age,
          diferencia: parseFloat(ageDiff.toFixed(1)),
          interpretacion: ageDiff > 0 ? 'Mayor que el promedio' : 'Menor que el promedio',
          unidad: 'años'
        });
      }

      // Comparar duración del contacto
      if (datasetAverages.duration) {
        const durationDiff = clientData.duration - datasetAverages.duration;
        comparisons.push({
          variable: 'Duración de contacto',
          cliente: `${Math.round(clientData.duration / 60)} min`,
          promedio: `${Math.round(datasetAverages.duration / 60)} min`,
          diferencia: parseFloat((durationDiff / 60).toFixed(1)),
          interpretacion: durationDiff > 0 ? 'Contacto más prolongado' : 'Contacto más breve',
          unidad: 'minutos'
        });
      }

      // Comparar probabilidad
      if (datasetAverages.acceptanceRate) {
        const probDiff = clientProbability - datasetAverages.acceptanceRate;
        const probDiffPercent = (probDiff / datasetAverages.acceptanceRate) * 100;
        
        comparisons.push({
          variable: 'Probabilidad de aceptación',
          cliente: `${(clientProbability * 100).toFixed(1)}%`,
          promedio: `${(datasetAverages.acceptanceRate * 100).toFixed(1)}%`,
          diferencia: `${(probDiff * 100).toFixed(1)}%`,
          interpretacion: this.getProbabilityInterpretation(probDiffPercent),
          unidad: 'porcentaje'
        });
      }

      // Comparar distribuciones categóricas
      if (datasetAverages.categoricalDistributions) {
        const catDists = datasetAverages.categoricalDistributions;
        
        // Ocupación
        if (catDists.job && catDists.job[clientData.job]) {
          const jobRate = catDists.job[clientData.job];
          comparisons.push({
            variable: 'Frecuencia de ocupación',
            cliente: clientData.job,
            promedio: `${(jobRate * 100).toFixed(1)}% del dataset`,
            diferencia: 'N/A',
            interpretacion: jobRate > 0.1 ? 'Ocupación común' : 'Ocupación poco frecuente',
            unidad: 'frecuencia'
          });
        }
      }

      return {
        available: true,
        comparisons,
        summary: this.generateComparisonSummary(comparisons, clientProbability),
        datasetStats: {
          totalRows: datasetAverages.totalRows || 'Desconocido',
          acceptedRows: datasetAverages.acceptedRows || 'Desconocido',
          acceptanceRate: datasetAverages.acceptanceRate || 0
        }
      };
    } catch (error) {
      console.error('Error en comparación con promedio:', error);
      return {
        available: false,
        message: 'Error al calcular comparaciones',
        error: error.message
      };
    }
  }

  private getProbabilityInterpretation(diffPercent: number): string {
    if (diffPercent > 50) return 'Probabilidad significativamente superior';
    if (diffPercent > 20) return 'Probabilidad superior';
    if (diffPercent > -20) return 'Probabilidad similar';
    if (diffPercent > -50) return 'Probabilidad inferior';
    return 'Probabilidad significativamente inferior';
  }

  private generateComparisonSummary(comparisons: any[], clientProbability: number) {
    const probComparison = comparisons.find(c => c.variable.includes('Probabilidad'));
    if (!probComparison) return 'Comparación no disponible';
    
    const diff = parseFloat(probComparison.diferencia.replace('%', ''));
    
    if (diff > 20) return 'Cliente con probabilidad significativamente superior al promedio del dataset';
    if (diff > 10) return 'Cliente con probabilidad superior al promedio del dataset';
    if (diff > -10) return 'Cliente con probabilidad similar al promedio del dataset';
    if (diff > -20) return 'Cliente con probabilidad inferior al promedio del dataset';
    return 'Cliente con probabilidad significativamente inferior al promedio del dataset';
  }
}

export class BankMarketingPredictionService extends PredictionTemplate {
  private currentModelId: string | null = null;

  constructor(strategy: PredictionStrategy, decorator: ProbabilityDecorator, modelId?: string) {
    super(strategy, decorator);
    if (modelId) {
      this.currentModelId = modelId;
    }
  }

  protected validateInput(input: EnhancedPredictionInput): void {
    const errors: string[] = [];
    
    // Validaciones básicas
    if (!input.age || input.age < 18 || input.age > 100) {
      errors.push('Edad debe estar entre 18 y 100 años');
    }
    
    if (!input.job || input.job.trim() === '') {
      errors.push('Ocupación es requerida');
    }
    
    if (!input.education || input.education.trim() === '') {
      errors.push('Nivel educativo es requerido');
    }
    
    if (input.duration < 0 || input.duration > 3600) {
      errors.push('Duración debe estar entre 0 y 3600 segundos');
    }
    
    if (input.campaign < 0) {
      errors.push('Número de contactos en campaña no puede ser negativo');
    }
    
    // Validar valores categóricos
    const validJobs = ['admin.', 'blue-collar', 'entrepreneur', 'housemaid', 
                      'management', 'retired', 'self-employed', 'services', 
                      'student', 'technician', 'unemployed', 'unknown'];
    
    if (!validJobs.includes(input.job)) {
      errors.push(`Ocupación '${input.job}' no es válida`);
    }
    
    if (errors.length > 0) {
      throw new Error(`Validación fallida: ${errors.join(', ')}`);
    }
  }

  protected preprocessInput(input: EnhancedPredictionInput): EnhancedPredictionInput {
    // Normalizar y transformar datos para el modelo
    return {
      ...input,
      // Asegurar tipos correctos
      age: Number(input.age),
      duration: Number(input.duration),
      campaign: Number(input.campaign),
      previous: Number(input.previous || 0),
      pdays: input.pdays === 999 ? null : Number(input.pdays || 0),
      // Normalizar texto
      job: input.job.toLowerCase().trim(),
      education: input.education.toLowerCase().trim(),
      month: input.month.toLowerCase().substring(0, 3),
      day_of_week: input.day_of_week.toLowerCase().substring(0, 3)
    };
  }

  protected postprocessResult(result: any, originalInput: EnhancedPredictionInput): any {
    // Agregar información contextual adicional
    const evaluationId = `eval_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const enrichedResult = {
      ...result,
      evaluationId,
      timestamp: new Date().toISOString(),
      modelInfo: (this.strategy as any).getModelInfo?.(),
      inputSummary: this.createInputSummary(originalInput),
      simulationTemplate: this.createSimulationTemplate(originalInput),
      metadata: {
        modelId: this.currentModelId,
        evaluationTime: new Date().toISOString(),
        inputHash: this.hashInput(originalInput)
      }
    };

    return enrichedResult;
  }

  private createInputSummary(input: EnhancedPredictionInput) {
    return {
      datosDemograficos: {
        edad: input.age,
        ocupacion: input.job,
        educacion: input.education,
        estadoCivil: input.marital,
        situacionLaboral: this.getEmploymentStatus(input.job)
      },
      datosFinancieros: {
        default: input.default === 'yes' ? 'Sí' : 'No',
        prestamoHipotecario: input.housing === 'yes' ? 'Sí' : 'No',
        prestamoPersonal: input.loan === 'yes' ? 'Sí' : 'No'
      },
      datosContacto: {
        canal: input.contact === 'cellular' ? 'Celular' : 'Teléfono fijo',
        duracion: `${Math.round(input.duration / 60)} minutos`,
        mes: input.month,
        diaSemana: input.day_of_week,
        contactosCampana: input.campaign,
        contactosPrevios: input.previous,
        resultadoAnterior: input.poutcome
      },
      datosEconomicos: {
        euribor3m: `${input.euribor3m}%`,
        tasaEmpleo: `${input.nr_employed}`,
        indiceConfianza: input.cons_conf_idx
      }
    };
  }

  private getEmploymentStatus(job: string): string {
    const employedJobs = ['admin.', 'blue-collar', 'management', 'services', 
                         'technician', 'self-employed', 'entrepreneur'];
    const unemployedJobs = ['unemployed', 'student', 'retired'];
    
    if (employedJobs.includes(job)) return 'Empleado';
    if (unemployedJobs.includes(job)) return 'No empleado';
    return 'Desconocido';
  }

  private createSimulationTemplate(input: EnhancedPredictionInput) {
    return {
      variablesModificables: [
        { 
          nombre: 'contact', 
          label: 'Canal de Contacto', 
          valorActual: input.contact,
          descripcion: 'Cambiar entre contacto celular y telefónico',
          opciones: [
            { valor: 'cellular', label: 'Celular', impactoEsperado: 'Alto' },
            { valor: 'telephone', label: 'Teléfono fijo', impactoEsperado: 'Bajo' }
          ]
        },
        { 
          nombre: 'education', 
          label: 'Nivel Educativo', 
          valorActual: input.education,
          descripcion: 'Ajustar nivel educativo del cliente',
          opciones: [
            { valor: 'basic.4y', label: 'Básico 4 años', impactoEsperado: 'Bajo' },
            { valor: 'high.school', label: 'Secundaria', impactoEsperado: 'Medio' },
            { valor: 'professional.course', label: 'Curso profesional', impactoEsperado: 'Medio-Alto' },
            { valor: 'university.degree', label: 'Grado universitario', impactoEsperado: 'Alto' }
          ]
        },
        { 
          nombre: 'loan', 
          label: 'Préstamo Personal', 
          valorActual: input.loan,
          descripcion: 'Cambiar estado de préstamo personal',
          opciones: [
            { valor: 'no', label: 'No tiene préstamo', impactoEsperado: 'Positivo' },
            { valor: 'yes', label: 'Tiene préstamo', impactoEsperado: 'Negativo' }
          ]
        },
        { 
          nombre: 'housing', 
          label: 'Préstamo Hipotecario', 
          valorActual: input.housing,
          descripcion: 'Cambiar estado de préstamo hipotecario',
          opciones: [
            { valor: 'no', label: 'No tiene hipoteca', impactoEsperado: 'Positivo' },
            { valor: 'yes', label: 'Tiene hipoteca', impactoEsperado: 'Neutral' }
          ]
        }
      ],
      variablesNumericas: [
        { 
          nombre: 'age', 
          label: 'Edad', 
          valorActual: input.age,
          descripcion: 'Ajustar edad del cliente',
          min: 18, 
          max: 100, 
          step: 1,
          impactoEsperado: 'Variable'
        },
        { 
          nombre: 'duration', 
          label: 'Duración (segundos)', 
          valorActual: input.duration,
          descripcion: 'Cambiar duración del contacto',
          min: 0, 
          max: 3600, 
          step: 60,
          impactoEsperado: 'Directo'
        },
        { 
          nombre: 'campaign', 
          label: 'Contactos en campaña', 
          valorActual: input.campaign,
          descripcion: 'Número de contactos en esta campaña',
          min: 1, 
          max: 50, 
          step: 1,
          impactoEsperado: 'Negativo (saturación)'
        }
      ]
    };
  }

  private hashInput(input: EnhancedPredictionInput): string {
    // Crear un hash simple del input para tracking
    const str = JSON.stringify(input);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(16);
  }

  async simulateScenario(baseInput: EnhancedPredictionInput, modifications: Record<string, any>) {
    const baseResult = await this.evaluate(baseInput);
    
    // Aplicar modificaciones
    const modifiedInput = { ...baseInput, ...modifications };
    const modifiedResult = await this.evaluate(modifiedInput);
    
    // Calcular cambios
    const probabilityChange = modifiedResult.probability - baseResult.probability;
    const probabilityChangePercent = (probabilityChange / baseResult.probability) * 100;
    
    return {
      original: baseResult,
      simulated: modifiedResult,
      comparison: {
        probabilityChange: parseFloat(probabilityChange.toFixed(4)),
        probabilityChangePercent: parseFloat(probabilityChangePercent.toFixed(1)),
        recommendationChanged: modifiedResult.commercialRecommendation !== baseResult.commercialRecommendation,
        interpretationChanged: modifiedResult.qualitativeInterpretation !== baseResult.qualitativeInterpretation,
        confidenceChanged: modifiedResult.confidenceLevel !== baseResult.confidenceLevel,
        changes: Object.keys(modifications).map(key => ({
          variable: key,
          valorOriginal: baseInput[key as keyof EnhancedPredictionInput],
          valorSimulado: modifications[key],
          impacto: this.calculateVariableImpact(key, baseInput, modifications, probabilityChange)
        })),
        summary: this.getSimulationSummary(probabilityChange, probabilityChangePercent)
      }
    };
  }

  private calculateVariableImpact(variable: string, baseInput: EnhancedPredictionInput, 
                                  modifications: any, probabilityChange: number): string {
    const impacts: Record<string, string> = {
      'contact': `Alto impacto: Cambio de ${baseInput.contact} a ${modifications.contact}`,
      'education': 'Impacto moderado-alto: La educación influye en la capacidad financiera',
      'loan': 'Impacto moderado: Los préstamos personales afectan el perfil de riesgo',
      'housing': 'Impacto moderado: La hipoteca indica estabilidad pero también compromisos',
      'age': 'Impacto bajo-moderado: La edad afecta el ciclo de vida financiero',
      'duration': 'Impacto variable: Mayor duración puede indicar mayor interés',
      'campaign': 'Impacto negativo: Múltiples contactos pueden indicar saturación'
    };
    
    return impacts[variable] || `Impacto en ${variable}: ${probabilityChange.toFixed(3)}`;
  }

  private getSimulationSummary(probabilityChange: number, percentChange: number): string {
    if (percentChange > 50) {
      return 'Cambio dramático en probabilidad';
    } else if (percentChange > 20) {
      return 'Cambio significativo en probabilidad';
    } else if (percentChange > 5) {
      return 'Cambio moderado en probabilidad';
    } else if (percentChange > -5) {
      return 'Cambio mínimo en probabilidad';
    } else if (percentChange > -20) {
      return 'Reducción moderada en probabilidad';
    } else {
      return 'Reducción significativa en probabilidad';
    }
  }
}