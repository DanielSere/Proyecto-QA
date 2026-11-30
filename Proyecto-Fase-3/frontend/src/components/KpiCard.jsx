const KpiCard = ({ title, value, change, icon, color = '#4361ee' }) => {
  const isPositive = change >= 0

  return (
    <div className="kpi-card" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="kpi-content">
        <div className="kpi-text">
          <h3 className="kpi-title">{title}</h3>
          <p className="kpi-value">{value}</p>
          {/* <div className={`kpi-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '↗' : '↘'} {Math.abs(change)}%
          </div> */}
        </div>
        <div className="kpi-icon" style={{ backgroundColor: color }}>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default KpiCard