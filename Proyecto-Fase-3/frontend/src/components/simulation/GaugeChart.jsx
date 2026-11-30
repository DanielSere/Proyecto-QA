// components/simulation/GaugeChart.jsx
import React from 'react'

const GaugeChart = ({ value }) => {
  const percentage = Math.min(Math.max(value * 100, 0), 100)
  const rotation = (percentage / 100) * 180
  
  // Colores del arco
  const getArcColor = () => {
    if (percentage < 30) return '#dc3545' // Rojo
    if (percentage < 70) return '#ffc107' // Amarillo
    return '#28a745' // Verde
  }

  return (
    <div className="gauge-chart">
      <div className="gauge-container">
        <svg width="200" height="120" viewBox="0 0 200 120">
          {/* Fondo del arco */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#e9ecef"
            strokeWidth="20"
          />
          
          {/* Arco de valor */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={getArcColor()}
            strokeWidth="20"
            strokeDasharray={`${rotation * 1.396} 439.8`}
            strokeLinecap="round"
            transform="rotate(180, 100, 100)"
            style={{ transformOrigin: '100px 100px' }}
          />
          
          {/* Aguja */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="40"
            stroke="#495057"
            strokeWidth="3"
            transform={`rotate(${rotation - 90}, 100, 100)`}
          />
          
          {/* Centro del gauge */}
          <circle cx="100" cy="100" r="8" fill="#495057" />
        </svg>
        
        <div className="gauge-value-display">
          <span className="percentage">{percentage.toFixed(1)}%</span>
        </div>
      </div>
      
      <div className="gauge-labels">
        <span className="label-min">0%</span>
        <span className="label-mid">50%</span>
        <span className="label-max">100%</span>
      </div>
      
      <div className="gauge-thresholds">
        <div className="threshold low">
          <div className="threshold-marker"></div>
          <span className="threshold-label">Baja</span>
        </div>
        <div className="threshold medium">
          <div className="threshold-marker"></div>
          <span className="threshold-label">Media</span>
        </div>
        <div className="threshold high">
          <div className="threshold-marker"></div>
          <span className="threshold-label">Alta</span>
        </div>
      </div>
    </div>
  )
}

export default GaugeChart