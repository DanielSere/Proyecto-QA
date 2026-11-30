// components/simulation/SimulationResults.jsx
import React from 'react'
import GaugeChart from './GaugeChart'
import TrafficLight from './TrafficLight'

const SimulationResults = ({ result }) => {
  const {
    probability,
    prediction,
    qualitativeInterpretation,
    commercialRecommendation,
    influentialFactors,
    confidenceLevel,
    visualization
  } = result

  return (
    <div className="simulation-results">
      <div className="results-header">
        <div className="probability-card">
          <div className="probability-main">
            <h4>Probabilidad de Aceptación</h4>
            <div className="probability-value">
              <span className="percentage">{(probability * 100).toFixed(2)}%</span>
              <div className="prediction-badge">
                <span className={`prediction ${prediction ? 'positive' : 'negative'}`}>
                  {prediction ? 'Se predice ACEPTACIÓN' : 'Se predice RECHAZO'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="interpretation-section">
            <div className="interpretation-item">
              <span className="label">Interpretación:</span>
              <span className={`badge interpretation ${qualitativeInterpretation.toLowerCase()}`}>
                {qualitativeInterpretation}
              </span>
            </div>
            <div className="interpretation-item">
              <span className="label">Confianza:</span>
              <span className={`badge confidence ${confidenceLevel.toLowerCase()}`}>
                {confidenceLevel}
              </span>
            </div>
          </div>
        </div>
        
        <div className="visualization-section">
          <div className="gauge-wrapper">
            <GaugeChart value={visualization.gaugeValue} />
          </div>
          <div className="trafficlight-wrapper">
            <TrafficLight color={visualization.trafficLight} />
          </div>
        </div>
      </div>
      
      <div className="recommendation-section">
        <h5>Recomendación Comercial</h5>
        <div className="recommendation-content">
          <div className="recommendation-text">
            {commercialRecommendation}
          </div>
        </div>
      </div>
      
      <div className="factors-section">
        <h5>Factores que Influyeron en la Decisión</h5>
        <div className="factors-list">
          {influentialFactors.map((factor, index) => (
            <div key={index} className="factor-item">
              <div className="factor-header">
                <div className="factor-name">{factor.factor}</div>
                <div className={`factor-impact ${factor.impacto}`}>
                  <span className="impact-icon">
                    {factor.impacto === 'positivo' ? '↑' : '↓'}
                  </span>
                  <span className="impact-label">
                    {factor.impacto === 'positivo' ? 'Positivo' : 'Negativo'}
                  </span>
                </div>
              </div>
              
              <div className="factor-explanation">
                <p>{factor.explicacion}</p>
                {factor.recomendacion && (
                  <div className="factor-recommendation">
                    <small><strong>Sugerencia:</strong> {factor.recomendacion}</small>
                  </div>
                )}
              </div>
              
              <div className="factor-magnitude">
                <div className="magnitude-label">
                  Influencia: <strong>{factor.magnitud === 3 ? 'Alta' : factor.magnitud === 2 ? 'Media' : 'Baja'}</strong>
                </div>
                <div className="magnitude-bar">
                  <div 
                    className={`magnitude-fill level-${factor.magnitud}`}
                    style={{ width: `${(factor.magnitud / 3) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SimulationResults