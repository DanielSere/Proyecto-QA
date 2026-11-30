// components/simulation/SimulationComparison.jsx
import React from 'react'

const SimulationComparison = ({ comparison, segmentation }) => {
  if (!comparison.available) {
    return (
      <div className="comparison-unavailable">
        <p>{comparison.message || 'No hay datos de comparación disponibles'}</p>
      </div>
    )
  }

  return (
    <div className="simulation-comparison">
      <div className="segmentation-section">
        <h5>Segmentación del Cliente</h5>
        <div className="segmentation-cards">
          {segmentation.segments.map((segment, index) => (
            <div key={index} className="segment-card">
              <div className="segment-label">{segment.category}</div>
              <div className="segment-value">{segment.value}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="comparison-section">
        <h5>Comparación con el Promedio del Dataset</h5>
        
        <div className="comparison-summary">
          <div className="summary-card">
            <h6>Resumen</h6>
            <p>{comparison.summary}</p>
          </div>
        </div>
        
        <div className="comparison-table">
          <table className="table">
            <thead>
              <tr>
                <th>Variable</th>
                <th>Cliente</th>
                <th>Promedio Dataset</th>
                <th>Diferencia</th>
                <th>Interpretación</th>
              </tr>
            </thead>
            <tbody>
              {comparison.comparisons.map((comp, index) => (
                <tr key={index}>
                  <td>{comp.variable}</td>
                  <td>{comp.cliente}</td>
                  <td>{comp.promedio}</td>
                  <td className={
                    typeof comp.diferencia === 'number' 
                      ? comp.diferencia > 0 ? 'text-success' : comp.diferencia < 0 ? 'text-danger' : ''
                      : ''
                  }>
                    {comp.diferencia > 0 ? '+' : ''}{comp.diferencia} {comp.unidad}
                  </td>
                  <td>{comp.interpretacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {comparison.datasetStats && (
          <div className="dataset-stats">
            <h6>Estadísticas del Dataset</h6>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-label">Total de Registros</div>
                <div className="stat-value">{comparison.datasetStats.totalRows}</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Aceptaciones</div>
                <div className="stat-value">{comparison.datasetStats.acceptedRows}</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Tasa de Aceptación</div>
                <div className="stat-value">
                  {(comparison.datasetStats.acceptanceRate * 100).toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SimulationComparison