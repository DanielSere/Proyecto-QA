const ChartCard = ({ title, description, children, fullWidth = false }) => {
  return (
    <div className={`chart-card ${fullWidth ? 'full-width' : ''}`}>
      <div className="chart-header">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      <div className="chart-content">
        {children}
      </div>
    </div>
  )
}

export default ChartCard