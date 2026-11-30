// components/simulation/TrafficLight.jsx
import React from 'react'

const TrafficLight = ({ color }) => {
  const getActiveLight = () => {
    switch (color) {
      case 'red': return { red: true, yellow: false, green: false }
      case 'yellow': return { red: false, yellow: true, green: false }
      case 'green': return { red: false, yellow: false, green: true }
      default: return { red: false, yellow: false, green: false }
    }
  }

  const active = getActiveLight()
  
  const getLabel = () => {
    switch (color) {
      case 'red': return 'Baja Prioridad'
      case 'yellow': return 'Prioridad Media'
      case 'green': return 'Alta Prioridad'
      default: return 'No definido'
    }
  }

  return (
    <div className="traffic-light">
      <div className="traffic-light-container">
        <div className={`light red ${active.red ? 'active' : ''}`}></div>
        <div className={`light yellow ${active.yellow ? 'active' : ''}`}></div>
        <div className={`light green ${active.green ? 'active' : ''}`}></div>
      </div>
      <div className="traffic-light-label">{getLabel()}</div>
    </div>
  )
}

export default TrafficLight