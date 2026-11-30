// components/simulation/ConfigurationPanel.jsx
import React, { useState } from 'react'

const ConfigurationPanel = ({ configuration, onUpdate, loading }) => {
  const [localConfig, setLocalConfig] = useState({
    predictionThreshold: configuration.predictionThreshold,
    recommendationRanges: [...configuration.recommendationRanges]
  })

  const handleThresholdChange = (e) => {
    const value = parseFloat(e.target.value)
    setLocalConfig({
      ...localConfig,
      predictionThreshold: value
    })
  }

  const handleRangeChange = (index, field, value) => {
    const newRanges = [...localConfig.recommendationRanges]
    
    if (field === 'min' || field === 'max') {
      newRanges[index][field] = parseFloat(value)
    } else {
      newRanges[index][field] = value
    }
    
    // Ordenar por mínimo
    newRanges.sort((a, b) => a.min - b.min)
    
    setLocalConfig({
      ...localConfig,
      recommendationRanges: newRanges
    })
  }

  const handleAddRange = () => {
    const newRanges = [...localConfig.recommendationRanges]
    const lastMax = newRanges[newRanges.length - 1]?.max || 0
    
    newRanges.push({
      min: Math.min(lastMax, 0.9),
      max: Math.min(lastMax + 0.2, 1.0),
      action: 'Nueva acción',
      color: 'gray'
    })
    
    setLocalConfig({
      ...localConfig,
      recommendationRanges: newRanges
    })
  }

  const handleRemoveRange = (index) => {
    if (localConfig.recommendationRanges.length <= 1) return
    
    const newRanges = localConfig.recommendationRanges.filter((_, i) => i !== index)
    setLocalConfig({
      ...localConfig,
      recommendationRanges: newRanges
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validar que los rangos sean válidos
    const validRanges = localConfig.recommendationRanges.every((range, i, arr) => {
      if (range.min >= range.max) return false
      if (i > 0 && range.min !== arr[i-1].max) return false
      return true
    })
    
    if (!validRanges) {
      alert('Los rangos no son válidos. Asegúrate de que no se solapen y que el mínimo sea menor al máximo.')
      return
    }
    
    onUpdate(localConfig)
  }

  const colorOptions = [
    { value: 'red', label: 'Rojo' },
    { value: 'yellow', label: 'Amarillo' },
    { value: 'green', label: 'Verde' },
    { value: 'blue', label: 'Azul' },
    { value: 'gray', label: 'Gris' },
    { value: 'orange', label: 'Naranja' }
  ]

  return (
    <form onSubmit={handleSubmit}>
      <div className="configuration-section">
        <h5>Umbral de Predicción</h5>
        <div className="form-group">
          <label>
            Valor umbral: <strong>{localConfig.predictionThreshold.toFixed(2)}</strong>
            <small className="ml-2 text-muted">(≥ {localConfig.predictionThreshold.toFixed(2)} = ACEPTACIÓN)</small>
          </label>
          <input
            type="range"
            className="form-control-range"
            min="0"
            max="1"
            step="0.01"
            value={localConfig.predictionThreshold}
            onChange={handleThresholdChange}
          />
          <div className="d-flex justify-content-between mt-1">
            <small>0.0</small>
            <small>0.5</small>
            <small>1.0</small>
          </div>
        </div>
      </div>
      
      <div className="configuration-section mt-4">
        <h5>Rangos de Recomendación</h5>
        
        <div className="ranges-list">
          {localConfig.recommendationRanges.map((range, index) => (
            <div key={index} className="range-item card mb-3">
              <div className="card-body">
                <div className="row">
                  <div className="col-md-3">
                    <div className="form-group">
                      <label>Mínimo</label>
                      <input
                        type="number"
                        className="form-control"
                        min="0"
                        max="0.99"
                        step="0.01"
                        value={range.min}
                        onChange={(e) => handleRangeChange(index, 'min', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-3">
                    <div className="form-group">
                      <label>Máximo</label>
                      <input
                        type="number"
                        className="form-control"
                        min="0.01"
                        max="1"
                        step="0.01"
                        value={range.max}
                        onChange={(e) => handleRangeChange(index, 'max', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-3">
                    <div className="form-group">
                      <label>Color</label>
                      <select
                        className="form-control"
                        value={range.color}
                        onChange={(e) => handleRangeChange(index, 'color', e.target.value)}
                      >
                        {colorOptions.map(color => (
                          <option key={color.value} value={color.value}>
                            {color.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="col-md-3">
                    <div className="form-group">
                      <label>Acción Recomendada</label>
                      <input
                        type="text"
                        className="form-control"
                        value={range.action}
                        onChange={(e) => handleRangeChange(index, 'action', e.target.value)}
                        placeholder="Ej: Contacto inmediato"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="range-preview mt-3">
                  <div className="preview-bar-container">
                    <div 
                      className="preview-bar"
                      style={{
                        backgroundColor: range.color,
                        width: `${(range.max - range.min) * 100}%`,
                        marginLeft: `${range.min * 100}%`
                      }}
                    >
                      <span className="preview-label">{range.action}</span>
                    </div>
                  </div>
                  <div className="preview-scale d-flex justify-content-between mt-1">
                    <small>{range.min.toFixed(2)}</small>
                    <small>{((range.max + range.min) / 2).toFixed(2)}</small>
                    <small>{range.max.toFixed(2)}</small>
                  </div>
                </div>
                
                {localConfig.recommendationRanges.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-danger mt-2"
                    onClick={() => handleRemoveRange(index)}
                  >
                    Eliminar Rango
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={handleAddRange}
        >
          + Agregar Nuevo Rango
        </button>
      </div>
      
      <div className="configuration-actions mt-4">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Guardando...' : 'Guardar Configuración'}
        </button>
        
        <button
          type="button"
          className="btn btn-outline-secondary ml-2"
          onClick={() => setLocalConfig({
            predictionThreshold: configuration.predictionThreshold,
            recommendationRanges: [...configuration.recommendationRanges]
          })}
        >
          Restablecer
        </button>
      </div>
    </form>
  )
}

export default ConfigurationPanel