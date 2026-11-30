import React from 'react'
import Chart from 'react-apexcharts'

const CampaignEfficiency = ({ data }) => {
  if (!data || !data.series) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  // Filtrar datos para mostrar solo hasta 15 contactos para mejor visualización
  const filteredData = data.series.x
    .map((x, index) => ({
      x,
      efficiency: data.series.efficiency[index],
      conversionRate: data.series.conversionRate[index]
    }))
    .filter(item => item.x <= 15)

  const options = {
    chart: {
      type: 'scatter',
      zoom: {
        enabled: true,
        type: 'xy'
      },
      toolbar: {
        show: true
      }
    },
    xaxis: {
      title: {
        text: 'Número de Contactos'
      },
      tickAmount: 10,
      min: 0,
      max: 15
    },
    yaxis: {
      title: {
        text: 'Tasa de Conversión (%)'
      },
      labels: {
        formatter: function(val) {
          return val.toFixed(1) + '%'
        }
      },
      min: 0
    },
    colors: ['#4361ee'],
    markers: {
      size: 6,
      strokeColors: '#fff',
      strokeWidth: 2
    },
    tooltip: {
      custom: function({ seriesIndex, dataPointIndex, w }) {
        const point = filteredData[dataPointIndex]
        if (!point) return ''
        
        return `
          <div class="apexcharts-tooltip-custom">
            <div><strong>Contactos:</strong> ${point.x}</div>
            <div><strong>Eficiencia:</strong> ${(point.efficiency * 100).toFixed(2)}%</div>
            <div><strong>Tasa Conversión:</strong> ${(point.conversionRate * 100).toFixed(2)}%</div>
          </div>
        `
      }
    },
    dataLabels: {
      enabled: false
    }
  }

  const series = [{
    name: 'Campañas',
    data: filteredData.map(item => ({
      x: item.x,
      y: item.conversionRate * 100 // Convertir a porcentaje
    }))
  }]

  return (
    <div className="chart-container">
      <Chart
        options={options}
        series={series}
        type="scatter"
        height={400}
      />
    </div>
  )
}

export default CampaignEfficiency