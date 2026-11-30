import { useState } from 'react'

const MultiSelect = ({ 
  options, 
  value = {}, 
  onChange,
  label,
  compact = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const handleOptionClick = (option) => {
    const currentState = value[option] || 0
    let newState
    
    if (currentState === 0) {
      newState = 1
    } else if (currentState === 1) {
      newState = -1
    } else {
      newState = 0
    }
    
    onChange({
      ...value,
      [option]: newState
    })
  }

  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStateIcon = (state) => {
    switch (state) {
      case 1: return '✅'
      case -1: return '❌'
      default: return '⚪'
    }
  }

  const getStateClass = (state) => {
    switch (state) {
      case 1: return 'positive'
      case -1: return 'negative'
      default: return 'neutral'
    }
  }

  const clearAll = () => {
    const cleared = {}
    options.forEach(option => {
      cleared[option] = 0
    })
    onChange(cleared)
  }

  const selectedCount = Object.values(value).filter(v => v !== 0).length

  if (compact) {
    return (
      <div className="multi-select compact">
        <div 
          className="multi-select-header compact"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="label">{label}</span>
          <div className="header-right">
            {selectedCount > 0 && (
              <span className="selection-count">{selectedCount}</span>
            )}
            <span className="expand-icon">
              {isExpanded ? '▲' : '▼'}
            </span>
          </div>
        </div>

        {isExpanded && (
          <div className="options-container">
            
            <div className="options-grid compact">
              {filteredOptions.map(option => (
                <button
                  key={option}
                  className={`option-btn compact ${getStateClass(value[option] || 0)}`}
                  onClick={() => handleOptionClick(option)}
                >
                  <span className="state-icon compact">
                    {getStateIcon(value[option] || 0)}
                  </span>
                  <span className="option-label compact">
                    {option.replace('.', ' ')}
                  </span>
                </button>
              ))}
            </div>

          </div>
        )}
      </div>
    )
  }

  // Versión normal (mantener como respaldo)
  return (
    <div className="multi-select">
      {label && <h4>{label}</h4>}
      
      <div className="options-grid">
        {filteredOptions.map(option => (
          <button
            key={option}
            className={`option-btn ${getStateClass(value[option] || 0)}`}
            onClick={() => handleOptionClick(option)}
            title={`Estado: ${
              value[option] === 1 ? 'Incluir' : 
              value[option] === -1 ? 'Excluir' : 
              'Sin filtro'
            }`}
          >
            <span className="state-icon">
              {getStateIcon(value[option] || 0)}
            </span>
            <span className="option-label">{option}</span>
          </button>
        ))}
      </div>

    </div>
  )
}
  

export default MultiSelect