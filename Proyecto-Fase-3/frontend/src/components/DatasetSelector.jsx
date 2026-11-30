import { useEffect, useState } from 'react'
import { useData } from '../contexts/DataContext'

const DatasetSelector = () => {
  const { datasets, currentDataset, setCurrentDataset, listDatasets, createDataset, loading } = useData()
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [uploadStep, setUploadStep] = useState('select')
  const [csvFile, setCsvFile] = useState(null)
  const [csvData, setCsvData] = useState(null)
  const [qualityReport, setQualityReport] = useState(null)
  const [uploadResult, setUploadResult] = useState(null)
  const [uploadLoading, setUploadLoading] = useState(false)

  useEffect(() => {
    listDatasets()
  }, [])

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file && (file.type === 'text/csv' || file.name.endsWith('.csv'))) {
      setCsvFile(file)
      parseCSV(file)
    } else {
      alert('Por favor selecciona un archivo CSV válido')
    }
  }

  const parseCSV = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const csvText = e.target.result
      processCSVData(csvText, file.name)
    }
    reader.readAsText(file, 'UTF-8')
  }

  const processCSVData = (csvText, filename) => {
    try {
      const lines = csvText.split('\n').filter(line => line.trim() !== '')
      if (lines.length < 2) {
        alert('El archivo CSV está vacío o no tiene datos')
        return
      }

      // Parsear headers - manejar punto y coma como delimitador
      const headers = parseCSVLine(lines[0])
      
      const rows = []
      const qualityReport = {
        totalRows: lines.length - 1,
        validRows: 0,
        invalidRows: 0,
        unknownValues: 0,
        columnStats: {}
      }

      // Inicializar estadísticas por columna
      headers.forEach(header => {
        qualityReport.columnStats[header] = {
          total: 0,
          unknown: 0,
          valid: 0,
          min: null,
          max: null,
          sampleValues: new Set()
        }
      })

      // Campos numéricos
      const integerFields = ['age', 'duration', 'campaign', 'pdays', 'previous']
      const floatFields = ['emp.var.rate', 'cons.price.idx', 'cons.conf.idx', 'euribor3m', 'nr.employed']

      for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i])
        
        // Si la cantidad de valores no coincide con headers, saltar esta fila
        if (values.length !== headers.length) {
          qualityReport.invalidRows++
          continue
        }

        const row = {}
        let hasUnknown = false

        headers.forEach((header, index) => {
          let value = values[index] || ''

          // Limpiar el valor de comillas y espacios
          value = value.toString().replace(/^"|"$/g, '').trim()

          // Convertir tipos de datos según la columna
          if (integerFields.includes(header)) {
            value = value ? parseInt(value) : 0
            if (isNaN(value)) value = 0
          } else if (floatFields.includes(header)) {
            value = value ? parseFloat(value) : 0.0
            if (isNaN(value)) value = 0.0
          }

          row[header] = value

          // Actualizar estadísticas
          const columnStat = qualityReport.columnStats[header]
          columnStat.total++

          if (value === 'unknown' || value === '' || value === null || value === undefined) {
            columnStat.unknown++
            qualityReport.unknownValues++
            hasUnknown = true
          } else {
            columnStat.valid++

            // Para columnas numéricas, calcular min/max
            if (typeof value === 'number') {
              if (columnStat.min === null || value < columnStat.min) columnStat.min = value
              if (columnStat.max === null || value > columnStat.max) columnStat.max = value
            }

            // Mantener algunos valores de muestra
            if (columnStat.sampleValues.size < 5) {
              columnStat.sampleValues.add(value)
            }
          }
        })

        // Solo incluir filas sin valores "unknown"
        if (!hasUnknown) {
          rows.push(row)
          qualityReport.validRows++
        } else {
          qualityReport.invalidRows++
        }
      }

      // Convertir Sets a Arrays para el reporte
      Object.keys(qualityReport.columnStats).forEach(header => {
        qualityReport.columnStats[header].sampleValues = Array.from(qualityReport.columnStats[header].sampleValues)
      })

      setCsvData({
        filename,
        rows
      })
      setQualityReport(qualityReport)
      setUploadStep('preview')
    } catch (error) {
      console.error('Error processing CSV:', error)
      alert('Error al procesar el archivo CSV: ' + error.message)
    }
  }

  // Función para parsear líneas CSV con punto y coma como delimitador
  const parseCSVLine = (line) => {
    const result = []
    let current = ''
    let inQuotes = false
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      
      if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === ';' && !inQuotes) {
        result.push(current)
        current = ''
      } else {
        current += char
      }
    }
    
    // Añadir el último campo
    result.push(current)
    
    return result.map(field => field.trim())
  }

  const handleUpload = async () => {
    if (!csvData) return

    setUploadLoading(true)
    setUploadStep('processing')

    try {
      const payload = {
        filename: csvData.filename,
        ownerId: 'user-42',
        rows: csvData.rows
      }

      console.log('Enviando datos al backend:', {
        filename: payload.filename,
        rowsCount: payload.rows.length,
        firstRow: payload.rows[0]
      })
console.log(csvData)
      const result = await createDataset(payload)
      setUploadResult(result)
      setUploadStep('result')
      
      // Actualizar la lista de datasets
      await listDatasets()
    } catch (error) {
      console.error('Error uploading dataset:', error)
      alert('Error al subir el dataset: ' + error.message)
      setUploadStep('preview')
    } finally {
      setUploadLoading(false)
    }
  }

  const resetUpload = () => {
    setCsvFile(null)
    setCsvData(null)
    setQualityReport(null)
    setUploadResult(null)
    setUploadStep('select')
  }

  const formatNumber = (num) => {
    if (num === null || num === undefined) return '-'
    return typeof num === 'number' ? num.toLocaleString() : num
  }



  return (
    <div className="dataset-selector">
      <div className="selector-header">
        <h2>Gestión de Datasets</h2>
        <div className="header-actions">

          <button 
            className="btn btn-primary"
            onClick={() => setShowUploadForm(true)}
          >
            📁 Subir CSV
          </button>
        </div>
      </div>

      {/* Modal de subida de CSV */}
      {showUploadForm && (
        <div className="modal-overlay">
          <div className="modal-content csv-upload-modal">
            <div className="modal-header">
              <h3>Subir Dataset desde CSV</h3>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowUploadForm(false)
                  resetUpload()
                }}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              {uploadStep === 'select' && (
                <div className="upload-step">
                  <div className="upload-area">
                    <div className="upload-icon">📁</div>
                    <p>Selecciona un archivo CSV</p>
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleFileSelect}
                      className="file-input"
                    />
                    <div className="upload-hint">
                      <p><strong>Formato esperado:</strong> Delimitador punto y coma (;)</p>
                      <p><strong>Encabezados:</strong> Primera línea debe contener los nombres de columnas</p>
                      <p><strong>Limpieza automática:</strong> Filas con valores "unknown" serán descartadas</p>
                      <p><strong>Columnas esperadas:</strong> age, job, marital, education, default, housing, loan, contact, month, day_of_week, duration, campaign, pdays, previous, poutcome, emp.var.rate, cons.price.idx, cons.conf.idx, euribor3m, nr.employed, y</p>
                    </div>
                  </div>
                </div>
              )}

              {uploadStep === 'preview' && csvData && qualityReport && (
                <div className="upload-step">
                  <div className="preview-header">
                    <p><strong>Archivo:</strong> {csvData.filename}</p>
                  </div>

                  <div className="quality-report">
                    <h5>Reporte de Calidad</h5>
                    <div className="quality-stats">
                      <div className="stat-card">
                        <span className="stat-value">{qualityReport.totalRows}</span>
                        <span className="stat-label">Total Filas</span>
                      </div>
                      <div className="stat-card valid">
                        <span className="stat-value">{qualityReport.validRows}</span>
                        <span className="stat-label">Válidas</span>
                      </div>
                      <div className="stat-card invalid">
                        <span className="stat-value">{qualityReport.invalidRows}</span>
                        <span className="stat-label">Descartadas</span>
                      </div>
                      <div className="stat-card">
                        <span className="stat-value">{qualityReport.unknownValues}</span>
                        <span className="stat-label">Valores Unknown</span>
                      </div>
                    </div>

                    <div className="column-stats">
                      <h6>Estadísticas por Columna</h6>
                      {Object.entries(qualityReport.columnStats).map(([column, stats]) => (
                        <div key={column} className="column-stat">
                          <div className="column-header">
                            <strong>{column}</strong>
                            <span>{stats.valid} válidos / {stats.unknown} unknown</span>
                          </div>
                          {stats.min !== null && stats.max !== null && (
                            <div className="column-range">
                              Rango: {formatNumber(stats.min)} - {formatNumber(stats.max)}
                            </div>
                          )}
                          {stats.sampleValues.length > 0 && (
                            <div className="column-samples">
                              Muestra: {stats.sampleValues.slice(0, 3).map(v => 
                                typeof v === 'string' ? `"${v}"` : v
                              ).join(', ')}
                              {stats.sampleValues.length > 3 && '...'}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {uploadStep === 'processing' && (
                <div className="upload-step processing">
                  <div className="loading-spinner large"></div>
                  <p>Procesando y subiendo dataset...</p>
                  <p>Convirtiendo {csvData?.rows.length} filas a formato JSON</p>
                </div>
              )}

              {uploadStep === 'result' && uploadResult && (
                <div className="upload-step result">
                  <div className="result-icon">✅</div>
                  <h4>Dataset Subido Exitosamente</h4>
                  
                  <div className="result-details">
                    <div className="result-item">
                      <strong>ID del Dataset:</strong>
                      <code className="dataset-id">{uploadResult.dataset.id}</code>
                    </div>
                    <div className="result-item">
                      <strong>Archivo:</strong>
                      <span>{uploadResult.dataset.filename}</span>
                    </div>
                    <div className="result-item">
                      <strong>Filas procesadas:</strong>
                      <span>{uploadResult.dataset.rowsCount}</span>
                    </div>
                    <div className="result-item">
                      <strong>Estado:</strong>
                      <span className={`status ${uploadResult.dataset.status}`}>
                        {uploadResult.dataset.status}
                      </span>
                    </div>
                  </div>

                  <div className="success-message">
                    <p>El dataset ha sido convertido y guardado con ID: <strong>{uploadResult.dataset.id}</strong></p>
                    <p>Ahora puedes seleccionarlo de la lista para comenzar a analizar los datos.</p>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-actions">
              {uploadStep === 'preview' && (
                <>
                  <button 
                    className="btn btn-primary"
                    onClick={handleUpload}
                    disabled={uploadLoading}
                  >
                    {uploadLoading ? 'Subiendo...' : 'Confirmar Subida'}
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={resetUpload}
                    disabled={uploadLoading}
                  >
                    Cancelar
                  </button>
                </>
              )}

              {uploadStep === 'result' && (
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    setShowUploadForm(false)
                    resetUpload()
                  }}
                >
                  Cerrar
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lista de datasets existentes */}
      <div className="datasets-section">
        <h3>Datasets Disponibles</h3>
        {datasets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <p>No hay datasets disponibles</p>
            <p>Sube un archivo CSV para comenzar</p>
          </div>
        ) : (
          <div className="datasets-grid">
            {datasets.map(dataset => (
              <div
                key={dataset.id}
                className={`dataset-card ${currentDataset?.id === dataset.id ? 'active' : ''}`}
                onClick={() => setCurrentDataset(dataset)}
              >
                <div className="dataset-icon">📋</div>
                <div className="dataset-info">
                  <h4>{dataset.filename}</h4>
                  <p className="dataset-id">ID: {dataset.id}</p>
                  <div className="dataset-meta">
                    <span>📅 {new Date(dataset.createdAt).toLocaleDateString()}</span>
                    <span>📊 {dataset.rowsCount} filas</span>
                  </div>
                  <div className="dataset-status">
                    <span className={`status ${dataset.status}`}>{dataset.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {loading && <div className="loading">Cargando datasets...</div>}
    </div>
  )
}

export default DatasetSelector