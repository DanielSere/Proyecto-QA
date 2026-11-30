// pages/Simulation.jsx
import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useApi } from '../hooks/useApi'
import SimulationForm from '../components/simulation/SimulationForm'
import SimulationResults from '../components/simulation/SimulationResults'
import SimulationComparison from '../components/simulation/SimulationComparison'
import SimulationWhatIf from '../components/simulation/SimulationWhatIf'
import ConfigurationPanel from '../components/simulation/ConfigurationPanel'
import './Simulation.css'

const Simulation = () => {
  const { user } = useAuth()
  const api = useApi()
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [datasets, setDatasets] = useState([])
  const [selectedDataset, setSelectedDataset] = useState(null)
  const [modelInfo, setModelInfo] = useState(null)
  const [predictionResult, setPredictionResult] = useState(null)
  const [simulationResult, setSimulationResult] = useState(null)
  const [configuration, setConfiguration] = useState(null)
  const [whatIfScenario, setWhatIfScenario] = useState(null)
  
  useEffect(() => {
    loadDatasets()
    loadModelInfo()
    loadConfiguration()
  }, [])
  
  const loadDatasets = async () => {
    try {
      const response = await api.get('/dashboard')
      setDatasets(response)
      if (response.length > 0) {
        setSelectedDataset(response[0].id)
      }
    } catch (err) {
      console.error('Error cargando datasets:', err)
    }
  }
  
  const loadModelInfo = async () => {
    try {
      const response = await api.get('/prediction/model-info')
      if (response.success) {
        setModelInfo(response.data)
      }
    } catch (err) {
      console.error('Error cargando información del modelo:', err)
    }
  }
  
  const loadConfiguration = async () => {
    try {
      const response = await api.get('/prediction/parameters')
      if (response.success) {
        setConfiguration(response.data)
      }
    } catch (err) {
      console.error('Error cargando configuración:', err)
    }
  }
  
  const handleEvaluate = async (clientData) => {
    setLoading(true)
    setError(null)
    setPredictionResult(null)
    setSimulationResult(null)
    
    try {
      const response = await api.post('/prediction/evaluate', clientData)
      if (response.success) {
        console.log("prediccion: ", response.data)
        setPredictionResult(response.data)
      } else {
        setError(response.error)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  // const handleSimulate = async (baseData, modifications) => {
  //   setLoading(true)
  //   setError(null)
    
  //   try {
  //     console.log("data base: ", baseData, "\nmodificaciones: ", modifications)
  //     const response = await api.post('/prediction/simulate', {
  //       baseData,
  //       modifications
  //     })
  //     if (response.success) {
  //       setSimulationResult(response.data)
  //     } else {
  //       setError(response.error)
  //     }
  //   } catch (err) {
  //     setError(err.message)
  //   } finally {
  //     setLoading(false)
  //   }
  // }



  const handleSimulate = async (baseData, modifications) => {
    setLoading(true)
    setError(null)
    
    try {
      console.log("data base: ", baseData, "\nmodificaciones: ", modifications)
      
      // Transformar baseData (inputSummary) a la estructura esperada por el backend
      const transformedBaseData = transformToEnhancedPredictionInput(baseData)
      
      const response = await api.post('/prediction/simulate', {
        baseData: transformedBaseData,
        modifications
      })
      
      if (response.success) {
        setSimulationResult(response.data)
      } else {
        setError(response.error)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Función auxiliar para transformar inputSummary a EnhancedPredictionInput
  const transformToEnhancedPredictionInput = (inputSummary) => {
    if (!inputSummary) return null
    
    const { datosDemograficos, datosFinancieros, datosContacto, datosEconomicos } = inputSummary
    
    // Transformar estructura de inputSummary a EnhancedPredictionInput
    return {
      age: datosDemograficos?.edad || 30,
      job: datosDemograficos?.ocupacion || 'admin.',
      marital: datosDemograficos?.estadoCivil || 'married',
      education: datosDemograficos?.educacion || 'university.degree',
      
      default: datosFinancieros?.default === 'Sí' ? 'yes' : 
              datosFinancieros?.default === 'No' ? 'no' : 'unknown',
      housing: datosFinancieros?.prestamoHipotecario === 'Sí' ? 'yes' : 
              datosFinancieros?.prestamoHipotecario === 'No' ? 'no' : 'unknown',
      loan: datosFinancieros?.prestamoPersonal === 'Sí' ? 'yes' : 
            datosFinancieros?.prestamoPersonal === 'No' ? 'no' : 'unknown',
      
      contact: datosContacto?.canal === 'Celular' ? 'cellular' : 'telephone',
      month: datosContacto?.mes || 'may',
      day_of_week: datosContacto?.diaSemana || 'mon',
      duration: parseFloat(datosContacto?.duracion?.replace(' minutos', '')) * 60 || 300,
      campaign: datosContacto?.contactosCampana || 1,
      
      // Estos valores necesitarían ser proporcionados o estimados
      pdays: null,
      previous: datosContacto?.contactosPrevios || 0,
      poutcome: datosContacto?.resultadoAnterior || 'nonexistent',
      
      emp_var_rate: 1.1, // Valor por defecto
      cons_price_idx: 93.994, // Valor por defecto
      cons_conf_idx: datosEconomicos?.indiceConfianza || -36.4,
      euribor3m: parseFloat(datosEconomicos?.euribor3m?.replace('%', '')) || 4.857,
      nr_employed: parseFloat(datosEconomicos?.tasaEmpleo) || 5191.0
    }
  }
  
  const handleTrainModel = async () => {
    if (!selectedDataset) {
      setError('Selecciona un dataset para entrenar')
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await api.post('/prediction/train', {
        datasetId: selectedDataset
      })
      
      if (response.success) {
        alert(`Modelo entrenado exitosamente. Accuracy: ${response.data.accuracy}`)
        loadModelInfo()
      } else {
        setError(response.error)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  const handleUpdateConfiguration = async (newConfig) => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await api.put('/prediction/parameters', newConfig)
      if (response.success) {
        setConfiguration(newConfig)
        alert('Configuración actualizada correctamente')
      } else {
        setError(response.error)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  const isManagement = user?.role === 'gerencia'
  
  return (
    <div className="simulation-page">
      <div className="simulation-header">
        <h1>Módulo de Predicción - Simulación</h1>
        <p className="subtitle">
          Estima la probabilidad de aceptación de productos bancarios para clientes potenciales
        </p>
      </div>
      
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}
      
      <div className="simulation-content">
        <div className="left-panel">
          <div className="card">
            <div className="card-header">
              <h3>Datos del Prospecto</h3>
            </div>
            <div className="card-body">
              <SimulationForm 
                onSubmit={handleEvaluate}
                loading={loading}
              />
            </div>
          </div>
          
          {isManagement && configuration && (
            <div className="card mt-4">
              <div className="card-header">
                <h3>Configuración del Modelo</h3>
              </div>
              <div className="card-body">
                <ConfigurationPanel 
                  configuration={configuration}
                  onUpdate={handleUpdateConfiguration}
                  loading={loading}
                />
              </div>
            </div>
          )}
          
          <div className="card mt-4">
            <div className="card-header">
              <h3>Información del Modelo</h3>
            </div>
            <div className="card-body">
              {modelInfo ? (
                <div className="model-info">
                  <p><strong>ID del Modelo:</strong> {modelInfo.currentModelId || 'No cargado'}</p>
                  <p><strong>Estado:</strong> {modelInfo.status}</p>
                  {modelInfo.modelInfo && (
                    <>
                      <p><strong>Accuracy:</strong> {modelInfo.modelInfo.accuracy ? `${(modelInfo.modelInfo.accuracy * 100).toFixed(2)}%` : 'N/A'}</p>
                      <p><strong>Características:</strong> {modelInfo.modelInfo.featureCount || 'N/A'}</p>
                    </>
                  )}
                  
                  {isManagement && (
                    <div className="mt-3">
                      <div className="form-group">
                        <label>Dataset para entrenamiento</label>
                        <select 
                          className="form-control"
                          value={selectedDataset || ''}
                          onChange={(e) => setSelectedDataset(e.target.value)}
                        >
                          <option value="">Seleccionar dataset</option>
                          {datasets.map(ds => (
                            <option key={ds.id} value={ds.id}>
                              {ds.filename} ({ds.rowsCount} filas)
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <button 
                        className="btn btn-primary btn-block mt-2"
                        onClick={handleTrainModel}
                        disabled={!selectedDataset || loading}
                      >
                        {loading ? 'Entrenando...' : 'Entrenar Nuevo Modelo'}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <p>Cargando información del modelo...</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="right-panel">
          {predictionResult && (
            <>
              <div className="card">
                <div className="card-header">
                  <h3>Resultados de la Predicción</h3>
                </div>
                <div className="card-body">
                  <SimulationResults result={predictionResult} />
                </div>
              </div>
              
              <div className="card mt-4">
                <div className="card-header">
                  <h3>Comparación con Cliente Promedio</h3>
                </div>
                <div className="card-body">
                  <SimulationComparison 
                    comparison={predictionResult.averageComparison}
                    segmentation={predictionResult.clientSegmentation}
                  />
                </div>
              </div>
              
              <div className="card mt-4">
                <div className="card-header">
                  <h3>Simulación: ¿Qué pasaría si...?</h3>
                </div>
                <div className="card-body">
                  <SimulationWhatIf 
                    baseData={predictionResult.inputSummary}
                    onSimulate={handleSimulate}
                    loading={loading}
                    simulationTemplate={predictionResult.simulationTemplate}
                  />
                </div>
              </div>
              
              {simulationResult && (
                <div className="card mt-4">
                  <div className="card-header">
                    <h3>Resultados de la Simulación</h3>
                  </div>
                  <div className="card-body">
                    <div className="simulation-comparison">
                      <h4>Comparación de Escenarios</h4>
                      <div className="comparison-grid">
                        <div className="scenario">
                          <h5>Escenario Original</h5>
                          <p><strong>Probabilidad:</strong> {(simulationResult.original.probability * 100).toFixed(2)}%</p>
                          <p><strong>Recomendación:</strong> {simulationResult.original.commercialRecommendation}</p>
                        </div>
                        <div className="scenario">
                          <h5>Escenario Simulado</h5>
                          <p><strong>Probabilidad:</strong> {(simulationResult.simulated.probability * 100).toFixed(2)}%</p>
                          <p><strong>Recomendación:</strong> {simulationResult.simulated.commercialRecommendation}</p>
                        </div>
                      </div>
                      
                      <div className="change-summary">
                        <h5>Cambios</h5>
                        <p>
                          <strong>Cambio en probabilidad:</strong> 
                          <span className={simulationResult.comparison.probabilityChange >= 0 ? 'positive' : 'negative'}>
                            {simulationResult.comparison.probabilityChange >= 0 ? '+' : ''}
                            {(simulationResult.comparison.probabilityChange * 100).toFixed(2)}%
                          </span>
                        </p>
                        <p>
                          <strong>Cambio porcentual:</strong> 
                          <span className={simulationResult.comparison.probabilityChangePercent >= 0 ? 'positive' : 'negative'}>
                            {simulationResult.comparison.probabilityChangePercent >= 0 ? '+' : ''}
                            {simulationResult.comparison.probabilityChangePercent}%
                          </span>
                        </p>
                        
                        <h6 className="mt-3">Variables modificadas:</h6>
                        <ul>
                          {simulationResult.comparison.changes.map((change, index) => (
                            <li key={index}>
                              <strong>{change.variable}:</strong> {JSON.stringify(change.valorOriginal)} → {JSON.stringify(change.valorSimulado)}
                              <br />
                              <small>{change.impacto}</small>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          
          {!predictionResult && (
            <div className="card">
              <div className="card-body text-center">
                <h4>No hay resultados para mostrar</h4>
                <p className="text-muted">
                  Ingresa los datos de un prospecto y haz clic en "Evaluar" para ver la predicción.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Simulation