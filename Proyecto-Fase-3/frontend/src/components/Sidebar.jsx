import { useState, useCallback } from 'react';
import { useData } from '../contexts/DataContext';
import RangeSlider from './RangeSlider';
import MultiSelect from './MultiSelect';
import SaveFilterModal from './SaveFilterModal';
import '../style/Sidebar.css';

const Sidebar = ({ isOpen, onFiltersChange, sidebarOpen, setSidebarOpen}) => {
  const { savedFilters } = useData();
  const [numericFilters, setNumericFilters] = useState({
    age: { min: 17, max: 98 },
    duration: { min: 0, max: 4918 },
    campaign: { min: 1, max: 56 },
    pdays: { min: 0, max: 999 },
    previous: { min: 0, max: 7 },
    emp_var_rate: { min: -3.4, max: 1.4 },
    cons_price_idx: { min: 92.201, max: 94.767 },
    cons_conf_idx: { min: -50.8, max: -26.9 },
    euribor3m: { min: 0.634, max: 5.045 },
    nr_employed: { min: 4963.6, max: 5228.1 },
  });

  const [categoricalFilters, setCategoricalFilters] = useState({
    job: {},
    marital: {},
    education: {},
    default: {},
    housing: {},
    loan: {},
    contact: {},
    month: {},
    day_of_week: {},
    poutcome: {},
  });

  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  const categoricalOptions = {
    job: ['admin.', 'blue-collar', 'entrepreneur', 'housemaid', 'management', 'retired', 'self-employed', 'services', 'student', 'technician', 'unemployed'],
    marital: ['divorced', 'married', 'single'],
    education: ['basic.4y', 'basic.6y', 'basic.9y', 'high.school', 'illiterate', 'professional.course', 'university.degree'],
    default: ['yes', 'no'],
    housing: ['yes', 'no'],
    loan: ['yes', 'no'],
    contact: ['cellular', 'telephone'],
    month: ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
    day_of_week: ['mon', 'tue', 'wed', 'thu', 'fri'],
    poutcome: ['failure', 'nonexistent', 'success'],
  };

  const handleNumericFilterChange = useCallback((filterName, value) => {
    setNumericFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
  }, []);

  const handleCategoricalFilterChange = useCallback((filterName, value) => {
    setCategoricalFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
  }, []);

  const generateConditions = useCallback(() => {
    const conditions = [];

    // Procesar filtros numéricos
    Object.entries(numericFilters).forEach(([key, range]) => {
      if (range.min !== undefined || range.max !== undefined) {
        if (range.min !== undefined && range.max !== undefined) {
          conditions.push({
            type: 'between',
            column: key,
            from: range.min.toString(),
            to: range.max.toString(),
          });
        } else if (range.min !== undefined) {
          conditions.push({
            type: 'gt',
            column: key,
            value: parseFloat(range.min),
          });
        } else if (range.max !== undefined) {
          conditions.push({
            type: 'lt',
            column: key,
            value: parseFloat(range.max),
          });
        }
      }
    });

    // Procesar filtros categóricos
    Object.entries(categoricalFilters).forEach(([category, options]) => {
      Object.entries(options).forEach(([option, state]) => {
        if (state === 1) {
          conditions.push({
            type: 'eq',
            column: category,
            value: option,
          });
        } else if (state === -1) {
          conditions.push({
            type: 'not',
            column: category,
            value: option,
          });
        }
      });
    });

    return conditions;
  }, [numericFilters, categoricalFilters]);

  const applyFilters = useCallback(() => {
    const conditions = generateConditions();
    onFiltersChange(conditions);
  }, [generateConditions, onFiltersChange]);

  const clearFilters = useCallback(() => {
    setNumericFilters({
      age: { min: 17, max: 98 },
      duration: { min: 0, max: 4918 },
      campaign: { min: 1, max: 56 },
      pdays: { min: 0, max: 999 },
      previous: { min: 0, max: 7 },
      emp_var_rate: { min: -3.4, max: 1.4 },
      cons_price_idx: { min: 92.201, max: 94.767 },
      cons_conf_idx: { min: -50.8, max: -26.9 },
      euribor3m: { min: 0.634, max: 5.045 },
      nr_employed: { min: 4963.6, max: 5228.1 },
    });

    setCategoricalFilters({
      job: {},
      marital: {},
      education: {},
      default: {},
      housing: {},
      loan: {},
      contact: {},
      month: {},
      day_of_week: {},
      poutcome: {},
    });

    onFiltersChange([]);
  }, [onFiltersChange]);

  const handleApplySavedFilters = useCallback((filters) => {
    const newNumericFilters = {
      age: { min: 17, max: 98 },
      duration: { min: 0, max: 4918 },
      campaign: { min: 1, max: 56 },
      pdays: { min: 0, max: 999 },
      previous: { min: 0, max: 7 },
      emp_var_rate: { min: -3.4, max: 1.4 },
      cons_price_idx: { min: 92.201, max: 94.767 },
      cons_conf_idx: { min: -50.8, max: -26.9 },
      euribor3m: { min: 0.634, max: 5.045 },
      nr_employed: { min: 4963.6, max: 5228.1 },
    };

    const newCategoricalFilters = {
      job: {},
      marital: {},
      education: {},
      default: {},
      housing: {},
      loan: {},
      contact: {},
      month: {},
      day_of_week: {},
      poutcome: {},
    };

    filters.forEach((f) => {
      if (f.type === 'between' && newNumericFilters[f.column]) {
        newNumericFilters[f.column] = { 
          min: parseFloat(f.from), 
          max: parseFloat(f.to) 
        };
      } else if (f.type === 'gt' && newNumericFilters[f.column]) {
        newNumericFilters[f.column].min = f.value;
      } else if (f.type === 'lt' && newNumericFilters[f.column]) {
        newNumericFilters[f.column].max = f.value;
      } else if (f.type === 'eq' && newCategoricalFilters[f.column]) {
        newCategoricalFilters[f.column][f.value] = 1;
      } else if (f.type === 'not' && newCategoricalFilters[f.column]) {
        newCategoricalFilters[f.column][f.value] = -1;
      }
    });

    setNumericFilters(newNumericFilters);
    setCategoricalFilters(newCategoricalFilters);
    onFiltersChange(filters);
  }, [onFiltersChange]);

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>Filtros</h2>

          {/* <button 
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
          >
            X
          </button> */}

        </div>

        <div className="filter-actions">
          <button className="btn btn-primary" onClick={applyFilters}>
            Aplicar Filtros
          </button>
          <button className="btn btn-secondary" onClick={clearFilters}>
            Limpiar Todo
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => setIsSaveModalOpen(true)}
          >
            Guardar y Usar
          </button>
        </div>

        <div className="filters-container">
          <div className="filter-group">
            <div className="filter-section">
              <RangeSlider
                min={17}
                max={98}
                value={numericFilters.age}
                onChange={(value) => handleNumericFilterChange('age', value)}
                label="Edad"
                step={1}
              />
            </div>

            <div className="filter-section">
              <RangeSlider
                min={0}
                max={4918}
                value={numericFilters.duration}
                onChange={(value) => handleNumericFilterChange('duration', value)}
                label="Duración"
                step={10}
              />
            </div>

            <div className="filter-section">
              <RangeSlider
                min={1}
                max={56}
                value={numericFilters.campaign}
                onChange={(value) => handleNumericFilterChange('campaign', value)}
                label="Contactos"
                step={1}
              />
            </div>

            <div className="filter-section">
              <RangeSlider
                min={0}
                max={999}
                value={numericFilters.pdays}
                onChange={(value) => handleNumericFilterChange('pdays', value)}
                label="Días desde contacto"
                step={1}
              />
            </div>

            {Object.entries(categoricalOptions).map(([key, options]) => (
              <div key={key} className="filter-section">
                <MultiSelect
                  options={options}
                  value={categoricalFilters[key]}
                  onChange={(value) => handleCategoricalFilterChange(key, value)}
                  label={key.replace(/_/g, ' ')}
                />
              </div>
            ))}
          </div>
        </div>
      </aside>

      <SaveFilterModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onApplyFilters={handleApplySavedFilters}
        currentFilters={generateConditions()}
      />
    </>
  );
};

export default Sidebar;