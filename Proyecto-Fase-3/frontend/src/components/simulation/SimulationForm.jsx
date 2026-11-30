// components/simulation/SimulationForm.jsx
import React, { useState } from 'react'

const SimulationForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    age: 30,
    job: 'admin.',
    marital: 'married',
    education: 'university.degree',
    default: 'no',
    housing: 'yes',
    loan: 'no',
    contact: 'cellular',
    month: 'may',
    day_of_week: 'mon',
    duration: 300,
    campaign: 1,
    pdays: null,
    previous: 0,
    poutcome: 'nonexistent',
    emp_var_rate: 1.1,
    cons_price_idx: 93.994,
    cons_conf_idx: -36.4,
    euribor3m: 4.857,
    nr_employed: 5191.0
  })

  const handleChange = (e) => {
    const { name, value, type } = e.target
    
    let parsedValue = value
    
    if (type === 'number') {
      parsedValue = value === '' ? null : parseFloat(value)
    } else if (name === 'pdays' && (value === '' || value === '999')) {
      parsedValue = null
    }
    
    setFormData({
      ...formData,
      [name]: parsedValue
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const jobOptions = ['admin.', 'blue-collar', 'entrepreneur', 'housemaid', 'management', 
                     'retired', 'self-employed', 'services', 'student', 'technician', 'unemployed']
  
  const maritalOptions = ['divorced', 'married', 'single']
  
  const educationOptions = ['basic.4y', 'basic.6y', 'basic.9y', 'high.school', 
                           'illiterate', 'professional.course', 'university.degree']
  
  const contactOptions = ['cellular', 'telephone']
  
  const monthOptions = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
  
  const dayOptions = ['mon', 'tue', 'wed', 'thu', 'fri']
  
  const poutcomeOptions = ['failure', 'nonexistent', 'success']

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-section">
        <h5>Datos Demográficos</h5>
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label>Edad *</label>
              <input
                type="number"
                name="age"
                className="form-control"
                value={formData.age}
                onChange={handleChange}
                min="18"
                max="100"
                required
              />
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="form-group">
              <label>Ocupación *</label>
              <select
                name="job"
                className="form-control"
                value={formData.job}
                onChange={handleChange}
                required
              >
                {jobOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label>Estado Civil *</label>
              <select
                name="marital"
                className="form-control"
                value={formData.marital}
                onChange={handleChange}
                required
              >
                {maritalOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="form-group">
              <label>Educación *</label>
              <select
                name="education"
                className="form-control"
                value={formData.education}
                onChange={handleChange}
                required
              >
                {educationOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
      
      <div className="form-section mt-4">
        <h5>Datos Financieros</h5>
        <div className="row">
          <div className="col-md-4">
            <div className="form-group">
              <label>Default Crediticio</label>
              <select
                name="default"
                className="form-control"
                value={formData.default}
                onChange={handleChange}
              >
                <option value="no">No</option>
                <option value="yes">Sí</option>
                <option value="unknown">Desconocido</option>
              </select>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Préstamo Hipotecario</label>
              <select
                name="housing"
                className="form-control"
                value={formData.housing}
                onChange={handleChange}
              >
                <option value="no">No</option>
                <option value="yes">Sí</option>
                <option value="unknown">Desconocido</option>
              </select>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Préstamo Personal</label>
              <select
                name="loan"
                className="form-control"
                value={formData.loan}
                onChange={handleChange}
              >
                <option value="no">No</option>
                <option value="yes">Sí</option>
                <option value="unknown">Desconocido</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      <div className="form-section mt-4">
        <h5>Datos de Contacto</h5>
        <div className="row">
          <div className="col-md-4">
            <div className="form-group">
              <label>Canal de Contacto *</label>
              <select
                name="contact"
                className="form-control"
                value={formData.contact}
                onChange={handleChange}
                required
              >
                {contactOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Mes *</label>
              <select
                name="month"
                className="form-control"
                value={formData.month}
                onChange={handleChange}
                required
              >
                {monthOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Día de la Semana *</label>
              <select
                name="day_of_week"
                className="form-control"
                value={formData.day_of_week}
                onChange={handleChange}
                required
              >
                {dayOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-md-4">
            <div className="form-group">
              <label>Duración (segundos) *</label>
              <input
                type="number"
                name="duration"
                className="form-control"
                value={formData.duration}
                onChange={handleChange}
                min="0"
                max="3600"
                required
              />
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Contactos en Campaña *</label>
              <input
                type="number"
                name="campaign"
                className="form-control"
                value={formData.campaign}
                onChange={handleChange}
                min="1"
                max="50"
                required
              />
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Días desde último contacto</label>
              <input
                type="number"
                name="pdays"
                className="form-control"
                value={formData.pdays === null ? '' : formData.pdays}
                onChange={handleChange}
                min="0"
                max="999"
                placeholder="Vacío = no contactado"
              />
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-md-4">
            <div className="form-group">
              <label>Contactos Previos</label>
              <input
                type="number"
                name="previous"
                className="form-control"
                value={formData.previous}
                onChange={handleChange}
                min="0"
                max="50"
              />
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Resultado Campaña Anterior</label>
              <select
                name="poutcome"
                className="form-control"
                value={formData.poutcome}
                onChange={handleChange}
              >
                {poutcomeOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Euribor 3 meses *</label>
              <input
                type="number"
                step="0.001"
                name="euribor3m"
                className="form-control"
                value={formData.euribor3m}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="form-section mt-4">
        <h5>Indicadores Económicos</h5>
        <div className="row">
          <div className="col-md-4">
            <div className="form-group">
              <label>Tasa de Empleo *</label>
              <input
                type="number"
                step="0.1"
                name="nr_employed"
                className="form-control"
                value={formData.nr_employed}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Índice de Precios *</label>
              <input
                type="number"
                step="0.001"
                name="cons_price_idx"
                className="form-control"
                value={formData.cons_price_idx}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="form-group">
              <label>Índice de Confianza *</label>
              <input
                type="number"
                step="0.1"
                name="cons_conf_idx"
                className="form-control"
                value={formData.cons_conf_idx}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label>Tasa de Variación Empleo *</label>
              <input
                type="number"
                step="0.1"
                name="emp_var_rate"
                className="form-control"
                value={formData.emp_var_rate}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>
      </div>
      
      <button
        type="submit"
        className="btn btn-primary btn-block mt-4"
        disabled={loading}
      >
        {loading ? 'Evaluando...' : 'Evaluar Prospecto'}
      </button>
    </form>
  )
}

export default SimulationForm