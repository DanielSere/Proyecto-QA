import { PredictionResult } from './PredictionStrategy';

export interface DecoratedResult extends PredictionResult {
  qualitativeInterpretation: 'Baja' | 'Media' | 'Alta';
  commercialRecommendation: string;
  influentialFactors: Array<{
    factor: string;
    impacto: 'positivo' | 'negativo';
    magnitud: number;
    explicacion: string;
    recomendacion?: string;
  }>;
  confidenceLevel: 'Baja' | 'Media' | 'Alta';
  visualization: {
    gaugeValue: number;
    trafficLight: 'red' | 'yellow' | 'green';
  };
}

export class ProbabilityDecorator {
  private predictionThreshold: number = 0.5;
  private recommendationRanges: { min: number; max: number; action: string; color: string }[] = [
    { min: 0, max: 0.3, action: 'No priorizar seguimiento', color: 'red' },
    { min: 0.3, max: 0.6, action: 'Segundo intento / seguimiento programado', color: 'yellow' },
    { min: 0.6, max: 1, action: 'Contacto inmediato / alta prioridad', color: 'green' }
  ];

  constructor(private customThreshold?: number, private customRanges?: typeof this.recommendationRanges) {
    if (customThreshold) this.predictionThreshold = customThreshold;
    if (customRanges) this.recommendationRanges = customRanges;
  }

  decorate(result: PredictionResult, featureWeights: Record<string, number>): DecoratedResult {
    const probability = result.probability;
    
    return {
      ...result,
      prediction: probability >= this.predictionThreshold,
      qualitativeInterpretation: this.getQualitativeInterpretation(probability),
      commercialRecommendation: this.getCommercialRecommendation(probability),
      influentialFactors: this.getInfluentialFactors(featureWeights),
      confidenceLevel: this.getConfidenceLevel(featureWeights),
      visualization: {
        gaugeValue: probability,
        trafficLight: this.getTrafficLight(probability)
      }
    };
  }

  // RF4: Interpretación Cualitativa
  private getQualitativeInterpretation(probability: number): 'Baja' | 'Media' | 'Alta' {
    if (probability < 0.4) return 'Baja';
    if (probability < 0.7) return 'Media';
    return 'Alta';
  }

  // RF6: Recomendación de Acción Comercial
  private getCommercialRecommendation(probability: number): string {
    const range = this.recommendationRanges.find(r => 
      probability >= r.min && probability <= r.max
    );
    
    let recommendation = range?.action || 'Sin recomendación';
    
    // Personalizar recomendación basada en probabilidad
    if (probability >= 0.8) {
      recommendation += ' - Cliente altamente convertible';
    } else if (probability >= 0.6) {
      recommendation += ' - Buen prospecto para contacto personalizado';
    } else if (probability >= 0.4) {
      recommendation += ' - Considerar contacto en horario optimo';
    } else {
      recommendation += ' - Evaluar costo-beneficio del contacto';
    }
    
    return recommendation;
  }

  // RF5: Justificación y Explicación del Resultado
  private getInfluentialFactors(weights: Record<string, number>) {
    const factors: Array<{
      factor: string;
      impacto: 'positivo' | 'negativo';
      magnitud: number;
      explicacion: string;
      recomendacion?: string;
    }> = [];
    
    // Ordenar por magnitud absoluta
    const sortedWeights = Object.entries(weights)
      .filter(([, weight]) => Math.abs(weight) > 0.01) // Filtrar pesos insignificantes
      .sort(([,a], [,b]) => Math.abs(b) - Math.abs(a))
      .slice(0, 5); // Top 5 factores

    sortedWeights.forEach(([feature, weight]) => {
      const absWeight = Math.abs(weight);
      let magnitud: number;
      
      if (absWeight > 0.3) magnitud = 3; // Alto
      else if (absWeight > 0.1) magnitud = 2; // Medio
      else magnitud = 1; // Bajo

      factors.push({
        factor: this.formatFeatureName(feature),
        impacto: weight > 0 ? 'positivo' : 'negativo',
        magnitud,
        explicacion: this.getFactorExplanation(feature, weight),
        recomendacion: this.getFactorRecommendation(feature, weight)
      });
    });

    return factors;
  }

  private formatFeatureName(feature: string): string {
    const mapping: Record<string, string> = {
      'age': 'Edad del cliente',
      'duration': 'Duración del contacto',
      'campaign': 'Número de contactos en campaña',
      'previous': 'Contactos previos exitosos',
      'euribor3m': 'Tasa Euribor 3 meses',
      'nr_employed': 'Tasa de empleo',
      'contact_cellular': 'Contacto por celular',
      'contact_telephone': 'Contacto por teléfono fijo',
      'education_professional.course': 'Educación profesional',
      'education_university.degree': 'Grado universitario',
      'loan_no': 'Sin préstamos personales',
      'loan_yes': 'Con préstamos personales',
      'housing_no': 'Sin préstamo hipotecario',
      'housing_yes': 'Con préstamo hipotecario',
      'default_no': 'Sin default crediticio',
      'default_yes': 'Con default crediticio'
    };
    
    return mapping[feature] || feature.replace('_', ' - ').replace('.', ' ');
  }

  private getFactorExplanation(feature: string, weight: number): string {
    const explanations: Record<string, { positivo: string, negativo: string }> = {
      'contact_cellular': {
        positivo: 'El contacto por celular históricamente tiene mayor tasa de conversión',
        negativo: 'El contacto por celular no fue efectivo en este caso'
      },
      'duration': {
        positivo: 'Mayor duración del contacto indica mayor interés del cliente',
        negativo: 'Contacto breve puede indicar desinterés o momento inoportuno'
      },
      'education_university.degree': {
        positivo: 'Nivel educativo alto correlaciona con mayor capacidad financiera',
        negativo: 'Nivel educativo alto puede indicar mayor selectividad'
      },
      'loan_no': {
        positivo: 'Sin préstamos personales indica menor carga financiera',
        negativo: 'Sin préstamos podría indicar bajo historial crediticio'
      },
      'euribor3m': {
        positivo: 'Tasas de interés bajas favorecen productos financieros',
        negativo: 'Tasas altas desincentivan nuevos compromisos financieros'
      },
      'age': {
        positivo: 'Perfil de edad dentro del rango objetivo',
        negativo: 'Fuera del rango de edad objetivo para el producto'
      }
    };

    const defaultExplanation = weight > 0 
      ? `Factor ${feature} contribuye positivamente a la aceptación`
      : `Factor ${feature} reduce la probabilidad de aceptación`;

    if (explanations[feature]) {
      return weight > 0 ? explanations[feature].positivo : explanations[feature].negativo;
    }
    
    return defaultExplanation;
  }

  private getFactorRecommendation(feature: string, weight: number): string {
    const recommendations: Record<string, string> = {
      'contact_cellular': 'Mantener contacto por canales móviles para este perfil',
      'duration': 'Capacitar equipos para mantener conversaciones más prolongadas',
      'education_university.degree': 'Enfatizar beneficios educativos y de crecimiento profesional',
      'loan_no': 'Ofrecer productos complementarios una vez establecida la relación',
      'euribor3m': 'Monitorear tasas de interés para ofertas oportunas',
      'campaign': 'Optimizar número de contactos para evitar saturación'
    };
    
    return recommendations[feature] || 'Considerar este factor en futuras estrategias';
  }

  private getConfidenceLevel(featureWeights: Record<string, number>): 'Baja' | 'Media' | 'Alta' {
    // Calcular nivel de confianza basado en la consistencia de los pesos
    const weights = Object.values(featureWeights);
    if (weights.length === 0) return 'Baja';
    
    const avgMagnitude = weights.reduce((sum, w) => sum + Math.abs(w), 0) / weights.length;
    
    if (avgMagnitude > 0.2) return 'Alta';
    if (avgMagnitude > 0.05) return 'Media';
    return 'Baja';
  }

  private getTrafficLight(probability: number): 'red' | 'yellow' | 'green' {
    if (probability < 0.4) return 'red';
    if (probability < 0.7) return 'yellow';
    return 'green';
  }

  // Métodos para configuración gerencial
  updatePredictionThreshold(threshold: number) {
    this.predictionThreshold = threshold;
  }

  updateRecommendationRanges(ranges: typeof this.recommendationRanges) {
    this.recommendationRanges = ranges;
  }

  getCurrentConfiguration() {
    return {
      predictionThreshold: this.predictionThreshold,
      recommendationRanges: this.recommendationRanges
    };
  }
}