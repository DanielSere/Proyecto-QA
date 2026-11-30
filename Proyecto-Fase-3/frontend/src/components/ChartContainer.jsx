const ChartContainer = ({ title, children, className = '' }) => {
  return (
    <div className={`content-section chart-container ${className}`}>
      <h2>{title}</h2>
      <div className="chart-content">
        {children}
      </div>
    </div>
  )
}

export default ChartContainer