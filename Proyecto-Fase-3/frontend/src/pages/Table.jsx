import { useState, useEffect, useMemo, useCallback } from 'react';
import { useData } from '../contexts/DataContext';
import {
  MaterialReactTable,
  useMaterialReactTable,
  createMRTColumnHelper,
} from 'material-react-table';
import { Box, Button, IconButton, Tooltip } from '@mui/material';
import {
  FileDownload as FileDownloadIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { mkConfig, generateCsv, download } from 'export-to-csv';
import * as XLSX from 'xlsx';
import DatasetSelector from '../components/DatasetSelector';

const Table = ({ filterConditions }) => {
  const {
    currentDataset,
    getRows,
    loading,
    error
  } = useData();

  const [datasetRows, setDatasetRows] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Cargar datos cuando cambie el dataset o los filtros
  useEffect(() => {
    if (currentDataset) {
      loadData();
    }
  }, [currentDataset, filterConditions]);

  const loadData = async () => {
    if (!currentDataset) return;
    
    setIsLoading(true);
    try {
      const response = await getRows(currentDataset.id, {
        filters: filterConditions || []
      });
      if (response && response.rows) {
        setDatasetRows(response.rows);
      }
    } catch (error) {
      console.error('Error loading rows:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Configuración para CSV
  const csvConfig = mkConfig({
    fieldSeparator: ',',
    decimalSeparator: '.',
    useKeysAsHeaders: true,
    filename: currentDataset ? `${currentDataset.name}_export` : 'data_export'
  });

  // Función para formatear encabezados
  const formatHeader = (key) => {
    const headers = {
      'age': 'Edad',
      'job': 'Trabajo',
      'marital': 'Estado Civil',
      'education': 'Educación',
      'default': 'Default',
      'housing': 'Hipoteca',
      'loan': 'Préstamo',
      'contact': 'Contacto',
      'month': 'Mes',
      'day_of_week': 'Día Semana',
      'duration': 'Duración',
      'campaign': 'Campaña',
      'pdays': 'Días Desde Contacto',
      'previous': 'Contactos Previos',
      'poutcome': 'Resultado Previo',
      'emp_var_rate': 'Tasa Variación Empleo',
      'cons_price_idx': 'Índice Precio Consumo',
      'cons_conf_idx': 'Índice Confianza Consumo',
      'euribor3m': 'Euribor 3M',
      'nr_employed': 'Número Empleados',
      'y': 'Resultado'
    };
    return headers[key] || key;
  };

  // Función para formatear valores de celda
  const formatCellValue = (value) => {
    if (value === null || value === undefined) return '-';
    if (typeof value === 'number') {
      return value % 1 === 0 ? value.toString() : value.toFixed(2);
    }
    return value.toString();
  };


  // Función para determinar el tamaño de columna
  const getColumnSize = (key) => {
    const sizes = {
      'age': 80,
      'job': 120,
      'marital': 100,
      'education': 140,
      'default': 80,
      'housing': 80,
      'loan': 80,
      'contact': 100,
      'month': 80,
      'day_of_week': 100,
      'duration': 100,
      'campaign': 100,
      'pdays': 120,
      'previous': 120,
      'poutcome': 120,
      'emp_var_rate': 150,
      'cons_price_idx': 160,
      'cons_conf_idx': 160,
      'euribor3m': 120,
      'nr_employed': 140,
      'y': 80,
    };
    return sizes[key] || 150;
  };

  // Generar columnas dinámicamente
  const columns = useMemo(() => {
    if (datasetRows.length === 0) return [];

    const columnHelper = createMRTColumnHelper();
    const sampleRow = datasetRows[0];
    
    return Object.keys(sampleRow).map(key => 
      columnHelper.accessor(key, {
        header: formatHeader(key),
        size: getColumnSize(key),
        Cell: ({ cell }) => formatCellValue(cell.getValue()),
        filterVariant: 'multi-select',
        filterFn: 'equals',
      })
    );
  }, [datasetRows]);


  // Handlers para exportación
  const handleExportAllCSV = () => {
    const csv = generateCsv(csvConfig)(datasetRows);
    download(csvConfig)(csv);
  };

  const handleExportAllExcel = () => {
    const ws = XLSX.utils.json_to_sheet(datasetRows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, currentDataset?.name || 'Datos');
    XLSX.writeFile(wb, `${currentDataset?.name || 'data'}_all_data.xlsx`);
  };

  const handleExportFilteredCSV = (rows) => {
    const rowData = rows.map((row) => row.original);
    const csv = generateCsv(csvConfig)(rowData);
    download(csvConfig)(csv);
  };

  const handleExportFilteredExcel = (rows) => {
    const rowData = rows.map((row) => row.original);
    const ws = XLSX.utils.json_to_sheet(rowData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, currentDataset?.name || 'Datos');
    XLSX.writeFile(wb, `${currentDataset?.name || 'data'}_filtered.xlsx`);
  };

  const handleExportPageCSV = (rows) => {
    const rowData = rows.map((row) => row.original);
    const csv = generateCsv(csvConfig)(rowData);
    download(csvConfig)(csv);
  };

  const handleExportPageExcel = (rows) => {
    const rowData = rows.map((row) => row.original);
    const ws = XLSX.utils.json_to_sheet(rowData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, currentDataset?.name || 'Datos');
    XLSX.writeFile(wb, `${currentDataset?.name || 'data'}_page.xlsx`);
  };

  const handleExportSelectedCSV = (rows) => {
    const rowData = rows.map((row) => row.original);
    const csv = generateCsv(csvConfig)(rowData);
    download(csvConfig)(csv);
  };

  const handleExportSelectedExcel = (rows) => {
    const rowData = rows.map((row) => row.original);
    const ws = XLSX.utils.json_to_sheet(rowData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, currentDataset?.name || 'Datos');
    XLSX.writeFile(wb, `${currentDataset?.name || 'data'}_selected.xlsx`);
  };

  // Configuración de la tabla
  const table = useMaterialReactTable({
    columns,
    data: datasetRows,
    enableRowSelection: true,
    enableColumnFilters: true,
    enableGlobalFilter: true,
    enablePagination: true,
    enableSorting: true,
    enableColumnOrdering: true,
    enableDensityToggle: true,
    enableFullScreenToggle: true,
    enableHiding: true,
    paginationDisplayMode: 'pages',
    positionToolbarAlertBanner: 'bottom',
    muiTableContainerProps: {
      sx: {
        maxHeight: 'calc(100vh - 300px)',
      },
    },
    muiTablePaperProps: {
      sx: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      },
    },
    state: {
      isLoading: isLoading || loading,
    },
    renderTopToolbarCustomActions: ({ table }) => (
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Botón de actualizar */}
        <Tooltip title="Actualizar datos">
          <IconButton onClick={loadData}>
            <RefreshIcon />
          </IconButton>
        </Tooltip>

        {/* Grupo: Exportar todos los datos */}
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          <Button
            onClick={handleExportAllCSV}
            startIcon={<FileDownloadIcon />}
            variant="contained"
            size="small"
          >
            CSV Todos
          </Button>
          <Button
            onClick={handleExportAllExcel}
            startIcon={<FileDownloadIcon />}
            variant="contained"
            size="small"
          >
            Excel Todos
          </Button>
        </Box>

        {/* Grupo: Exportar datos filtrados (pre-paginación) */}
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          <Button
            disabled={table.getPrePaginationRowModel().rows.length === 0}
            onClick={() => handleExportFilteredCSV(table.getPrePaginationRowModel().rows)}
            startIcon={<FileDownloadIcon />}
            variant="outlined"
            size="small"
          >
            CSV Filtrados
          </Button>
          <Button
            disabled={table.getPrePaginationRowModel().rows.length === 0}
            onClick={() => handleExportFilteredExcel(table.getPrePaginationRowModel().rows)}
            startIcon={<FileDownloadIcon />}
            variant="outlined"
            size="small"
          >
            Excel Filtrados
          </Button>
        </Box>

        {/* Grupo: Exportar página actual */}
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          <Button
            disabled={table.getRowModel().rows.length === 0}
            onClick={() => handleExportPageCSV(table.getRowModel().rows)}
            startIcon={<FileDownloadIcon />}
            variant="outlined"
            size="small"
          >
            CSV Página
          </Button>
          <Button
            disabled={table.getRowModel().rows.length === 0}
            onClick={() => handleExportPageExcel(table.getRowModel().rows)}
            startIcon={<FileDownloadIcon />}
            variant="outlined"
            size="small"
          >
            Excel Página
          </Button>
        </Box>

        {/* Grupo: Exportar filas seleccionadas */}
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          <Button
            disabled={!table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()}
            onClick={() => handleExportSelectedCSV(table.getSelectedRowModel().rows)}
            startIcon={<FileDownloadIcon />}
            variant="outlined"
            size="small"
          >
            CSV Seleccionados
          </Button>
          <Button
            disabled={!table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()}
            onClick={() => handleExportSelectedExcel(table.getSelectedRowModel().rows)}
            startIcon={<FileDownloadIcon />}
            variant="outlined"
            size="small"
          >
            Excel Seleccionados
          </Button>
        </Box>
      </Box>
    ),
  });

  if (!currentDataset) {
    return <DatasetSelector />;
  }

  return (
    <div style={{ 
      padding: '20px', 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: '#f5f7fb'
    }}>
      {/* Header */}
      <div style={{ 
        marginBottom: '20px', 
        padding: '20px', 
        backgroundColor: 'white', 
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: '600', color: '#1a202c' }}>
              {currentDataset.name} - Tabla de Datos
            </h1>
            <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
              Total de registros: <strong>{datasetRows.length.toLocaleString()}</strong>
              {filterConditions && filterConditions.length > 0 && 
                ` | Filtros activos: ${filterConditions.length}`
              }
            </p>
          </div>
        </div>
      </div>

      {/* Mensaje de error */}
      {error && (
        <div style={{
          backgroundColor: '#fee2e2',
          border: '1px solid #fecaca',
          color: '#dc2626',
          padding: '12px 16px',
          borderRadius: '6px',
          marginBottom: '16px'
        }}>
          {error}
        </div>
      )}

      {/* Tabla */}
      <div style={{ 
        flex: 1, 
        minHeight: 0,
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        <MaterialReactTable table={table} />
      </div>
    </div>
  );
};

export default Table;