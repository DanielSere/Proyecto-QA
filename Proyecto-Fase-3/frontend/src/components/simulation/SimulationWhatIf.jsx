// components/simulation/SimulationWhatIf.jsx
import React, { useState } from 'react'

const SimulationWhatIf = ({ baseData, onSimulate, loading, simulationTemplate }) => {
  const [modifications, setModifications] = useState({})
  const [activeVariable, setActiveVariable] = useState(null)

  if (!simulationTemplate) {
    return (
      <div className="whatif-unavailable">
        <p>No hay datos disponibles para simulación</p>
      </div>
    )
  }

  const handleModification = (variable, value) => {
    const newModifications = { ...modifications, [variable]: value }
    setModifications(newModifications)
  }

  const handleSimulate = () => {
    if (Object.keys(modifications).length === 0) {
      alert('Por favor, modifica al menos una variable para simular')
      return
    }
    onSimulate(baseData, modifications)
  }

  const resetModifications = () => {
    setModifications({})
    setActiveVariable(null)
  }

  const getVariableDisplay = (variable, value) => {
    if (variable.opciones) {
      const option = variable.opciones.find(opt => opt.valor === value)
      return option ? option.label : value
    }
    return value
  }

  const allVariables = [
    ...simulationTemplate.variablesModificables,
    ...simulationTemplate.variablesNumericas
  ]

  return (
    <div className="whatif-simulation">
      <div className="whatif-instructions">
        <p className="instruction-text">
          <strong>Instrucciones:</strong> Selecciona una variable y modifica su valor para ver cómo cambia 
          la probabilidad de aceptación. Puedes modificar múltiples variables simultáneamente.
        </p>
      </div>
      
      <div className="whatif-variables">
        <div className="variables-grid">
          {allVariables.map((variable, index) => {
            const isModified = modifications.hasOwnProperty(variable.nombre)
            const currentValue = isModified ? modifications[variable.nombre] : variable.valorActual
            
            return (
              <div 
                key={index} 
                className={`variable-card ${isModified ? 'modified' : ''} ${activeVariable === variable.nombre ? 'active' : ''}`}
                onClick={() => setActiveVariable(variable.nombre)}
              >
                <div className="variable-header">
                  <div className="variable-title">
                    <h6>{variable.label}</h6>
                    <span className="variable-impact-tag">{variable.impactoEsperado}</span>
                  </div>
                  <div className="variable-current-value">
                    <small>Actual: {getVariableDisplay(variable, variable.valorActual)}</small>
                  </div>
                </div>
                
                {activeVariable === variable.nombre && (
                  <div className="variable-controls">
                    {variable.opciones ? (
                      <select
                        className="form-control"
                        value={currentValue}
                        onChange={(e) => handleModification(variable.nombre, e.target.value)}
                      >
                        {variable.opciones.map((option, optIndex) => (
                          <option key={optIndex} value={option.valor}>
                            {option.label} {option.impactoEsperado ? `(${option.impactoEsperado})` : ''}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="numeric-control">
                        <input
                          type="range"
                          min={variable.min}
                          max={variable.max}
                          step={variable.step}
                          value={currentValue}
                          onChange={(e) => handleModification(variable.nombre, parseFloat(e.target.value))}
                          className="form-control-range"
                        />
                        <div className="range-input">
                          <input
                            type="number"
                            min={variable.min}
                            max={variable.max}
                            step={variable.step}
                            value={currentValue}
                            onChange={(e) => handleModification(variable.nombre, parseFloat(e.target.value))}
                            className="form-control"
                          />
                        </div>
                      </div>
                    )}
                    
                    <div className="variable-description">
                      <small>{variable.descripcion}</small>
                    </div>
                  </div>
                )}
                
                {isModified && activeVariable !== variable.nombre && (
                  <div className="variable-modified-indicator">
                    <small className="text-success">
                      <strong>Modificado:</strong> {getVariableDisplay(variable, currentValue)}
                    </small>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
      
      <div className="whatif-modifications">
        <h5>Modificaciones Aplicadas</h5>
        {Object.keys(modifications).length === 0 ? (
          <p className="text-muted">No hay modificaciones aplicadas</p>
        ) : (
          <div className="modifications-list">
            {Object.entries(modifications).map(([variableName, value]) => {
              const variableInfo = allVariables.find(v => v.nombre === variableName)
              if (!variableInfo) return null
              
              return (
                <div key={variableName} className="modification-item">
                  <div className="modification-variable">{variableInfo.label}</div>
                  <div className="modification-change">
                    <span className="original-value">
                      {getVariableDisplay(variableInfo, variableInfo.valorActual)}
                    </span>
                    <span className="arrow">→</span>
                    <span className="new-value">
                      {getVariableDisplay(variableInfo, value)}
                    </span>
                  </div>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => {
                      const newMods = { ...modifications }
                      delete newMods[variableName]
                      setModifications(newMods)
                    }}
                  >
                    ×
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
      
      <div className="whatif-actions">
        <button
          className="btn btn-primary"
          onClick={handleSimulate}
          disabled={loading || Object.keys(modifications).length === 0}
        >
          {loading ? 'Simulando...' : 'Simular Cambios'}
        </button>
        
        <button
          className="btn btn-outline-secondary"
          onClick={resetModifications}
          disabled={Object.keys(modifications).length === 0}
        >
          Restablecer Todas
        </button>
      </div>
    </div>
  )
}

export default SimulationWhatIf