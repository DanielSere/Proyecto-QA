import { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import '../style/SaveFilterModal.css';

const SaveFilterModal = ({ isOpen, onClose, onApplyFilters, currentFilters }) => {
  const { savedFilters, saveFilter, deleteSavedFilter, getSavedFilters } = useData();
  const [filterName, setFilterName] = useState('');
  const [filterDescription, setFilterDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingFilters, setIsLoadingFilters] = useState(false);

  // Cargar filtros guardados cuando el modal se abre
  useEffect(() => {
    if (isOpen) {
      loadSavedFilters();
      setFilterName('');
      setFilterDescription('');
    }
  }, [isOpen]);

  const loadSavedFilters = async () => {
    if (!getSavedFilters) return;
    console.log(savedFilters)
    
    setIsLoadingFilters(true);
    try {
      await getSavedFilters();
    } catch (error) {
      console.error('Error loading saved filters:', error);
    } finally {
      setIsLoadingFilters(false);
    }
  };

  const handleSaveFilter = async () => {
    if (!filterName.trim()) {
      alert('Por favor, ingrese un nombre para el filtro');
      return;
    }

    setIsLoading(true);
    try {
      const filterData = {
        userId: 'user-42',
        name: filterName,
        description: filterDescription,
        filters: currentFilters,
      };
      
      await saveFilter(filterData);
      setFilterName('');
      setFilterDescription('');
      
      // Recargar la lista de filtros después de guardar
      if (getSavedFilters) {
        await getSavedFilters();
      }
      
      alert('✅ Filtro guardado exitosamente');
    } catch (error) {
      console.error('Error saving filter:', error);
      alert(`❌ Error al guardar el filtro: ${error.message || 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseFilter = (savedFilter) => {
    onApplyFilters(savedFilter.filters);
    onClose();
  };

  const handleDeleteFilter = async (filterId) => {
    if (!confirm('¿Está seguro de que desea eliminar este filtro?')) {
      return;
    }

    try {
      await deleteSavedFilter(filterId);
      // Recargar la lista después de eliminar
      if (getSavedFilters) {
        await getSavedFilters();
      }
    } catch (error) {
      console.error('Error deleting filter:', error);
      alert(`❌ Error al eliminar el filtro: ${error.message || 'Unknown error'}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="save-filter-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Guardar y Usar Filtros</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="save-filter-form">
            <div className="form-group">
              <label>Nombre del Filtro:</label>
              <input
                type="text"
                value={filterName}
                onChange={(e) => setFilterName(e.target.value)}
                placeholder="Ej. Clientes exitosos"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label>Descripción:</label>
              <textarea
                value={filterDescription}
                onChange={(e) => setFilterDescription(e.target.value)}
                placeholder="Ej. Filtro para analizar conversiones exitosas"
                disabled={isLoading}
                rows="3"
              />
            </div>

            <div className="form-actions">
              <button 
                className="btn btn-primary" 
                onClick={handleSaveFilter}
                disabled={isLoading || !filterName.trim()}
              >
                {isLoading ? 'Guardando...' : 'Guardar Filtro'}
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={onClose}
                disabled={isLoading}
              >
                Cancelar
              </button>
            </div>
          </div>

          <div className="saved-filters-section">
            <div className="section-header">
              <h4>Filtros Guardados</h4>
              <button 
                className="btn btn-secondary refresh-btn"
                onClick={loadSavedFilters}
                disabled={isLoadingFilters}
              >
                {isLoadingFilters ? '⟳' : '↻'}
              </button>
            </div>
            
            {isLoadingFilters ? (
              <div className="loading-state">
                <div className="loading-spinner small"></div>
                Cargando filtros...
              </div>
            ) : savedFilters && savedFilters.length > 0 ? (
              <div className="saved-filters-list">
                {savedFilters.map((filter, idx) => (
                  <div key={filter.id || filter._id || idx} className="saved-filter-item">
                    <div className="filter-info">
                      <strong>{filter.name}</strong>
                      {filter.description && <p>{filter.description}</p>}
                    </div>

                    <div className="filter-actions">
                      <button
                        className="btn btn-primary"
                        onClick={() => handleUseFilter(filter)}
                        disabled={isLoading}
                      >
                        Usar
                      </button>
                      </div>
                      <div className='filter-actions'>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleDeleteFilter(filter.id)}
                        disabled={isLoading}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No hay filtros guardados</p>
                <small>Guarda tus filtros actuales para usarlos más tarde</small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SaveFilterModal;