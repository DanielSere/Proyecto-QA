import { useState, useEffect, useRef } from 'react'
import { useData } from '../contexts/DataContext'
import DatasetSelector from '../components/DatasetSelector'
import ExportPanel from '../components/ExportPanel'
import KpiCard from '../components/KpiCard'
import ChartCard from '../components/ChartCard'
import '../style/QueryHistory.css'

// Importar componentes de gráficos
import ConversionByChannel from '../components/charts/ConversionByChannel'
import ConversionByAge from '../components/charts/ConversionByAge'
import ConversionByJob from '../components/charts/ConversionByJob'
import ConversionByMonth from '../components/charts/ConversionByMonth'
import PoutcomeImpact from '../components/charts/PoutcomeImpact'
import CampaignEfficiency from '../components/charts/CampaignEfficiency'
import ContactsByMonthChart from '../components/charts/ContactsByMonthChart'
import ContactsByJobChart from '../components/charts/ContactsByJobChart'

const Dashboard = ({ filterConditions, appRef }) => {
  const {
    currentDataset,
    kpis,
    currentFilters,
    setCurrentFilters,
    getKpis,
    queryDataset,
    queryHistory,
    getQueryHistory,
    loading,
    error
  } = useData()

  const [dashboardData, setDashboardData] = useState(null)
  const dashboardRef = useRef(null)

  // Cargar KPIs cuando cambie el dataset
  useEffect(() => {
    if (currentDataset) {
      loadKpis()
    }
  }, [currentDataset])

// Cargar historial de consultas cuando el componente se monta
  useEffect(() => {
    loadQueryHistory()
  }, [])

  // Cargar historial cuando cambien los filtros
  useEffect(() => {
    if (filterConditions && filterConditions.length > 0) {
      loadQueryHistory()
    }
  }, [filterConditions])

  // Aplicar filtros cuando cambien
  useEffect(() => {
    if (filterConditions && filterConditions.length > 0 && currentDataset) {
      applyFilters()
    } else {
      setDashboardData(kpis[currentDataset?.id])
    }
    setCurrentFilters(filterConditions)
  }, [filterConditions, currentDataset])


const loadQueryHistory = async () => {
    try {
      await getQueryHistory()
      console.log('Query History loaded:', queryHistory)
    } catch (error) {
      console.error('Error loading query history:', error)
    }
  }

  const loadKpis = async () => {
    try {
      await getKpis(currentDataset.id)
    } catch (error) {
      console.error('Error loading KPIs:', error)
    }
  }

  const applyFilters = async () => {
    console.log(filterConditions)
    try {
      const result = await queryDataset(currentDataset.id, {
        userId: 'user-42',
        filters: filterConditions
      })
      setDashboardData(result)
    } catch (error) {
      console.error('Error applying filters:', error)
    }
  }

  if (!currentDataset) {
    return <DatasetSelector />
  }

  if (loading && !dashboardData) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Cargando datos del dashboard...</p>
      </div>
    )
  }

  const displayData = dashboardData || kpis[currentDataset.id] || {}
  const kpisData = displayData.kpis || {}

  // Formateadores
  const formatPercent = (rate) => typeof rate === 'number' ? `${(rate * 100).toFixed(2)}%` : '0%'
  const formatNumber = (num) => typeof num === 'number' ? num.toLocaleString() : '0'

  return (
    <div className="dashboard" ref={dashboardRef}>
      <div className="dashboard-header">
        <div className="header-left">
          <h1>{currentDataset.name}</h1>
          <p>{currentDataset.description || 'Dashboard de análisis de marketing'}</p>
        </div>
        <div className="header-right">
          <ExportPanel dashboardRef={appRef} />
        </div>
      </div>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {/* KPIs Principales */}
      <div className="kpi-grid">
        <KpiCard
          title="Tasa de Conversión (CR)"
          value={formatPercent(kpisData.conv_global?.rate || 0)}
          subtitle={`${formatNumber(kpisData.conv_global?.yes || 0)} de ${formatNumber(kpisData.conv_global?.total || 0)} clientes`}
          icon="📈"
          color="#4361ee"
        />
        <KpiCard
          title="Número Total de Contactos"
          value={formatNumber(kpisData.success_per_contact?.totalContacts || 0)}
          subtitle={`${formatNumber(kpisData.success_per_contact?.successes || 0)} exitosos`}
          icon="📞"
          color="#3a0ca3"
        />
        <KpiCard
          title="Duración Promedio de Llamada"
          value={`${Math.round(kpisData.avg_duration || 0)}s`}
          icon="⏱️"
          color="#7209b7"
        />
        <KpiCard
          title="Eficiencia por Contacto"
          value={formatPercent(kpisData.success_per_contact?.rate || 0)}
          icon="✅"
          color="#f72585"
        />
      </div>

      {/* Gráficos */}
      <div className="charts-grid">
        {/* Tasa de éxito por canal */}
        <ChartCard 
          title="Tasa de Éxito por Canal" 
          description="Comparación entre contactos cellular vs telephone"
        >
          <ConversionByChannel data={kpisData.success_by_channel} />
        </ChartCard>

        {/* Conversión por segmento de edad */}
        <ChartCard 
          title="Conversión por Segmento de Edad" 
          description="Distribución por rangos de edad"
        >
          <ConversionByAge data={kpisData.conv_by_age} />
        </ChartCard>

        {/* Impacto del historial previo */}
        <ChartCard 
          title="Impacto del Historial Previo (Poutcome)" 
          description="Resultados basados en campañas anteriores"
        >
          <PoutcomeImpact data={kpisData.poutcome_impact} />
        </ChartCard>


        {/* Conversión por segmento de trabajo */}
        <ChartCard 
          title="Conversión por Trabajo" 
          description="Distribución por trabajo"
        >
          <ConversionByJob data={kpisData.conv_by_job} />
        </ChartCard>

        {/* Conversión por segmento de trabajo */}
        <ChartCard 
          title="Conversión por Mes" 
          description="Distribución por mes"
        >
          <ConversionByMonth data={kpisData.conv_by_month} />
        </ChartCard>  

        {/* Conversión por segmento de trabajo */}
        <ChartCard 
          title="Contactos por Mes" 
          description=""
        >
          <ContactsByMonthChart data={kpisData.contacts_by_month} />
        </ChartCard>  
             
        {/* Conversión por segmento de trabajo */}
        <ChartCard 
          title="Contactos por Trabajo" 
          description=""
        >
          <ContactsByJobChart data={kpisData.contacts_by_job_top10} />
        </ChartCard>  


        {/* Índice de eficiencia por campaña */}
        <ChartCard 
          title="Índice de Eficiencia por Campaña" 
          description="Relación entre número de contactos y tasa de conversión"
          fullWidth
        >
          <CampaignEfficiency data={kpisData.eff_by_campaign} />
        </ChartCard>
      </div>

      {/* Resumen de Filtros */}

<div className="content-section">
        <h2>Historial de Consultas</h2>
        <div className="query-history">
          {queryHistory && queryHistory.history && queryHistory.history.length > 0 ? (
            <div className="history-list">
              {queryHistory.history.map((query) => (
                <div key={query.id} className="history-item">
                  <div className="query-header">
                    <span className="query-name">{query.name}</span>
                    <span className="query-date">
                      {new Date(query.timestamp).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    <span className="query-results">{query.resultCount} resultados</span>
                  </div>
                  <div className="query-filters">
                    {query.filters.slice(0, 6).map((filter, index) => (
                      <div key={index} className="filter-condition">
                        <span className="filter-column">{filter.column}:</span>
                        <span className="filter-type">{filter.type}</span>
                        <span className="filter-value">
                          {filter.type === 'between' 
                            ? `${filter.from} - ${filter.to}`
                            : filter.value
                          }
                        </span>
                      </div>
                    ))}
                    {query.filters.length > 5 && (
                      <div className="filter-condition">
                        <span className="filter-more">
                          +{query.filters.length - 5} condiciones más
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No hay historial de consultas.</p>
          )}
        </div>
      </div>


    </div>
  )
}

export default Dashboard