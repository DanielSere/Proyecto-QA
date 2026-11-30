import React, { createContext, useContext, useState, useCallback } from 'react'
import { useApi } from '../hooks/useApi'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const [currentDataset, setCurrentDataset] = useState(null)
  const [datasets, setDatasets] = useState([])
  const [kpis, setKpis] = useState({})
  const [datasetRows, setRows] = useState({})
  const [queryHistory, setQueryHistory] = useState([])
  const [savedFilters, setSavedFilters] = useState([])
  const [currentFilters, setCurrentFilters] = useState([])
  
  const api = useApi()

  // Dashboard endpoints
  const createDataset = useCallback(async (datasetData) => {
    try {
      const response = await api.post('/dashboard', datasetData)
      return response
    } catch (error) {
      console.error('Error creating dataset:', error)
      throw error
    }
  }, [api])

  const listDatasets = useCallback(async () => {
    try {
      const response = await api.get('/dashboard')
      setDatasets(response)
      return response
    } catch (error) {
      console.error('Error listing datasets:', error)
      throw error
    }
  }, [api])

  const getKpis = useCallback(async (datasetId) => {
    try {
      const response = await api.get(`/dashboard/${datasetId}/kpis`)
      setKpis(prev => ({ ...prev, [datasetId]: response , a:response}))
      return response
    } catch (error) {
      console.error('Error getting KPIs:', error)
      throw error
    }
  }, [api])


  const getRows = useCallback(async (datasetId, query) => {
    try {
      const response = await api.post(`/dashboard/${datasetId}/rows`, query)
      setRows(prev => ({ ...prev, response}))
      return response
    } catch (error) {
      console.error('Error getting KPIs:', error)
      throw error
    }
  }, [api])

  const queryDataset = useCallback(async (datasetId, query) => {
    try {
      const response = await api.post(`/dashboard/${datasetId}/query`, query)
      return response
    } catch (error) {
      console.error('Error querying dataset:', error)
      throw error
    }
  }, [api])

  const overrideKpis = useCallback(async (datasetId, kpisData) => {
    try {
      const response = await api.post(`/dashboard/${datasetId}/kpis`, kpisData)
      return response
    } catch (error) {
      console.error('Error overriding KPIs:', error)
      throw error
    }
  }, [api])

  const getAggregates = useCallback(async (datasetId) => {
    try {
      const response = await api.get(`/dashboard/${datasetId}/aggs`)
      return response
    } catch (error) {
      console.error('Error getting aggregates:', error)
      throw error
    }
  }, [api])

  // History endpoints
  const getQueryHistory = useCallback(async () => {
    try {
      const response = await api.get('/history/query-history/user-42')
      setQueryHistory(response)
      return response
    } catch (error) {
      console.error('Error getting query history:', error)
      throw error
    }
  }, [api])

  const clearQueryHistory = useCallback(async () => {
    try {
      await api.delete('/history/query-history')
      setQueryHistory([])
    } catch (error) {
      console.error('Error clearing query history:', error)
      throw error
    }
  }, [api])

const getSavedFilters = useCallback(async () => {
  try {
  //   const response = await api.get('/history/saved-filters', {"userId":'user-42'})
  //   setSavedFilters(response)
  const response = await api.get('/history/saved-filters/user-42');
  setSavedFilters(response.filters);
        console.log(response)
        return response
      } catch (error) {
        console.error('Error getting saved filters:', error)
        throw error
      }
}, [api])




const saveFilter = useCallback(async (filterData) => {
  try {
    const response = await api.post('/history/saved-filters', filterData)

    // extrae el payload real (depende del backend)
    const newFilter = response?.data ?? response

    setSavedFilters(prev => {
      // garantiza que prev sea array
      if (Array.isArray(prev)) return [...prev, newFilter]
      return [newFilter]
    })

    return response
  } catch (error) {
    console.error('Error saving filter:', error)
    throw error
  }
}, [api])

  const getSavedFilter = useCallback(async (filterId) => {
    try {
      const response = await api.get(`/history/saved-filters/${filterId}`)
      return response
    } catch (error) {
      console.error('Error getting saved filter:', error)
      throw error
    }
  }, [api])

  const updateSavedFilter = useCallback(async (filterId, filterData) => {
    try {
      const response = await api.put(`/history/saved-filters/${filterId}`, filterData)
      setSavedFilters(prev => prev.map(f => f.id === filterId ? response : f))
      return response
    } catch (error) {
      console.error('Error updating saved filter:', error)
      throw error
    }
  }, [api])

  const deleteSavedFilter = useCallback(async (filterId) => {
    try {
      await api.delete(`/history/saved-filters/${filterId}`)
      setSavedFilters(prev => prev.filter(f => f.id !== filterId))
    } catch (error) {
      console.error('Error deleting saved filter:', error)
      throw error
    }
  }, [api])

  // Export endpoints
  const exportToPDF = useCallback(async (datasetId, formData) => {
    try {
      const response = await api.post(`/exports/${datasetId}/pdf`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      return response
    } catch (error) {
      console.error('Error exporting to PDF:', error)
      throw error
    }
  }, [api])

  const exportToExcel = useCallback(async (datasetId, exportData) => {
    console.log(exportData)
    try {
      const response = await api.post(`/exports/${datasetId}/excel`, exportData)
      return response
    } catch (error) {
      console.error('Error exporting to Excel:', error)
      throw error
    }
  }, [api])

  const exportToCSV = useCallback(async (datasetId, exportData) => {
    try {
      const response = await api.post(`/exports/${datasetId}/csv`, exportData)
      return response
    } catch (error) {
      console.error('Error exporting to CSV:', error)
      throw error
    }
  }, [api])



  const value = {
    // State
    currentDataset,
    datasets,
    kpis,
    datasetRows,
    queryHistory,
    savedFilters,
    currentFilters,
    
    // Setters
    setCurrentDataset,
    setCurrentFilters,
    setRows,
    
    // Dashboard methods
    createDataset,
    listDatasets,
    getKpis,
    queryDataset,
    overrideKpis,
    getAggregates,
    getRows,
    
    // History methods
    getQueryHistory,
    clearQueryHistory,
    getSavedFilters,
    saveFilter,
    getSavedFilter,
    updateSavedFilter,
    deleteSavedFilter,
    
    // Export methods
    exportToPDF,
    exportToExcel,
    exportToCSV,
    
    // API state
    loading: api.loading,
    error: api.error
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}