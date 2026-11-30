import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import html2canvas from 'html2canvas';
import  '../style/ExportPanel.css';

const ExportPanel = ({ dashboardRef, chartRefs = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exporting, setExporting] = useState(false);
  const { currentDataset, kpis, filters, exportToPDF, exportToExcel, exportToCSV } = useData();

  const captureDashboardScreenshot = async () => {
    if (!dashboardRef?.current) {
      throw new Error('Dashboard reference is not available');
    }

    try {

        // Ocultar el menú de exportación
      const exportPanel = dashboardRef.current.querySelector('.export-panel');
      const originalDisplay = exportPanel ? exportPanel.style.display : '';
      if (exportPanel) {
        exportPanel.style.display = 'none';
      }

      //   // Ocultar el botones filter actions
      // const filterActions = dashboardRef.current.querySelector('.content-section');
      // const originalFilterActions = filterActions ? filterActions.style.display : '';
      // if (filterActions) {
      //   exportPanel.style.display = 'none';
      // }

    const canvas = await html2canvas(dashboardRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        scrollY: -window.scrollY,
        windowWidth: dashboardRef.current.scrollWidth,
        windowHeight: dashboardRef.current.scrollHeight + 300,
      });

    // Restaurar el menú de exportación y eliminar el div de filtros
      if (exportPanel) {
        exportPanel.style.display = originalDisplay || 'block';
      }

    // // Restaurar el botones filter actions
    //   if (filterActions) {
    //     filterActions.style.display = originalFilterActions || 'block';
    //   }

    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to create blob from canvas'));
        }, 'image/png', 0.9);
      });

    
    } catch (error) {
      throw new Error(`Failed to capture dashboard: ${error.message}`);
    }
  };

  const captureChartImages = () => {
    return chartRefs
      .filter((ref) => ref?.current)
      .map((ref, index) => {
        try {
          const chart = ref.current;
          const dataURL = chart.toBase64Image('image/png', 0.9);
          return { blob: dataURLtoBlob(dataURL), name: `chart-${index + 1}.png` };
        } catch (error) {
          console.error(`Failed to capture chart ${index + 1}:`, error);
          return null;
        }
      })
      .filter((item) => item !== null);
  };

  const dataURLtoBlob = (dataURL) => {
    try {
      const [header, data] = dataURL.split(',');
      const byteString = atob(data);
      const mimeString = header.split(':')[1].split(';')[0];
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      return new Blob([ab], { type: mimeString });
    } catch (error) {
      throw new Error(`Failed to convert dataURL to blob: ${error.message}`);
    }
  };

  const base64ToBlob = (base64, mimeType) => {
    try {
      const byteString = atob(base64);
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      return new Blob([ab], { type: mimeType });
    } catch (error) {
      throw new Error(`Failed to convert base64 to blob: ${error.message}`);
    }
  };

  const handleExport = async () => {
    if (!currentDataset || !kpis) {
      alert('❌ No dataset or KPIs available');
      return;
    }

    setExporting(true);
    try {
      let result;
      const exportData = {
        kpis : kpis.a.kpis, // Enviar KPIs completos
        filters: filters || [], // Enviar filtros para Excel/CSV
      };

      if (exportFormat === 'pdf') {
        const formData = new FormData();
        formData.append('kpis', JSON.stringify(kpis));


        const images = chartRefs.length > 0 ? captureChartImages() : [{ blob: await captureDashboardScreenshot(), name: 'dashboard.png' }];
        if (images.length === 0) {
        throw new Error('No valid images captured');
        }
        images.forEach(({ blob, name }) => {
        formData.append('images', blob, name);
        });


        result = await exportToPDF(currentDataset.id, formData);
      } else if (exportFormat === 'xlsx') {
        result = await exportToExcel(currentDataset.id, exportData);
      } else if (exportFormat === 'csv') {
        result = await exportToCSV(currentDataset.id, exportData);
      } else {
        throw new Error('Invalid export format');
      }

      //   Verificar respuesta del backend
      if (!result.success) {
        throw new Error(result.message || 'Export failed');
      }
      

      // Convertir base64 a Blob
      const blob = base64ToBlob(result.data, result.mimeType);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', result.data.filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setIsOpen(false);
    } catch (error) {
      console.error('Error en exportación:', error);
    } finally {
      setExporting(false);
    }
  };

  if (!currentDataset) return null;

  return (
    <div className="export-panel">
      <button
        className="btn btn-secondary"
        onClick={() => setIsOpen(true)}
        disabled={exporting}
      >
        📊 Exportar
      </button>

      {isOpen && (
        <div className="export-modal">
          <div className="modal-content">
            <h3>Exportar Dataset</h3>

            <div className="export-options">
              <label className="format-option">
                <input
                  type="radio"
                  value="pdf"
                  checked={exportFormat === 'pdf'}
                  onChange={(e) => setExportFormat(e.target.value)}
                  disabled={exporting}
                />
                <div className="format-content">
                  <span className="format-icon">📄</span>
                  <span className="format-name">PDF</span>
                  <span className="format-desc">Reporte completo con gráficos</span>
                </div>
              </label>

              <label className="format-option">
                <input
                  type="radio"
                  value="xlsx"
                  checked={exportFormat === 'xlsx'}
                  onChange={(e) => setExportFormat(e.target.value)}
                  disabled={exporting}
                />
                <div className="format-content">
                  <span className="format-icon">📊</span>
                  <span className="format-name">Excel</span>
                  <span className="format-desc">Datos tabulares para análisis</span>
                </div>
              </label>

            </div>


            <div className="modal-actions">
              <button
                className="btn btn-primary"
                onClick={handleExport}
                disabled={exporting}
              >
                {exporting ? (
                  <>
                    <div className="loading-spinner small"></div>
                    Exportando...
                  </>
                ) : (
                  'Exportar'
                )}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setIsOpen(false)}
                disabled={exporting}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportPanel;
