import { useState, useCallback, useEffect } from 'react'

const RangeSlider = ({ 
  min, 
  max, 
  value = { min, max }, 
  onChange,
  step = 1,
  label,
  unit = ''
}) => {
  const [minValue, setMinValue] = useState(value.min)
  const [maxValue, setMaxValue] = useState(value.max)

  useEffect(() => {
    setMinValue(value.min)
    setMaxValue(value.max)
  }, [value.min, value.max])

  const handleMinChange = useCallback((e) => {
    const value = Math.min(Number(e.target.value), maxValue - 1)
    setMinValue(value)
    onChange({ min: value, max: maxValue })
  }, [maxValue, onChange])

  const handleMaxChange = useCallback((e) => {
    const value = Math.max(Number(e.target.value), minValue + 1)
    setMaxValue(value)
    onChange({ min: minValue, max: value })
  }, [minValue, onChange])

  const minPos = ((minValue - min) / (max - min)) * 100
  const maxPos = ((maxValue - min) / (max - min)) * 100

  return (
    <div className="range-slider compact">
      <div className="slider-header">
        <span className="slider-label">{label}</span>
        <span className="slider-values">
          {minValue}{unit} - {maxValue}{unit}
        </span>
      </div>
      
      <div className="slider-container compact">
        <div className="slider-track">
          <div 
            className="slider-range"
            style={{
              left: `${minPos}%`,
              width: `${maxPos - minPos}%`
            }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={minValue}
          step={step}
          onChange={handleMinChange}
          className="slider-thumb slider-thumb-min"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={maxValue}
          step={step}
          onChange={handleMaxChange}
          className="slider-thumb slider-thumb-max"
        />
      </div>
    </div>
  )
}

export default RangeSlider