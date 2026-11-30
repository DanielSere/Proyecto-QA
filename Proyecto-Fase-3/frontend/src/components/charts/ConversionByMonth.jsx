import React from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

const ConversionByMonth = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  // Ordenar meses cronológicamente
  const monthOrder = ['mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
  const months = Object.entries(data)
    .filter(([month]) => monthOrder.includes(month))
    .sort(([a], [b]) => monthOrder.indexOf(a) - monthOrder.indexOf(b))

  // Colores para cada mes
  const colors = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
    '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
  ]

  const chartData = {
    labels: months.map(([month]) => month.toUpperCase()),
    datasets: [
      {
        label: 'Tasa de Conversión (%)',
        data: months.map(([, data]) => (data.rate || 0) * 100),
        backgroundColor: colors,
        borderColor: colors.map(color => color.replace('0.2', '1')),
        borderWidth: 2,
        hoverBackgroundColor: colors.map(color => color.replace('0.2', '0.4')),
      }
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%', // Esto hace que sea un dona en lugar de una torta
    plugins: {
      legend: {
        position: 'right',
        labels: {
          boxWidth: 12,
          padding: 15,
          font: {
            size: 11
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const month = months[context.dataIndex]
            const monthData = month[1]
            return [
              `Tasa: ${context.parsed.toFixed(2)}%`,
              `Convertidos: ${monthData.yes} de ${monthData.total}`,
              `Efectividad: ${(monthData.rate * 100).toFixed(1)}%`
            ]
          }
        }
      },
      title: {
        display: true,
        text: 'Conversión por Mes',
        font: {
          size: 16
        }
      }
    },
    elements: {
      arc: {
        borderWidth: 1
      }
    }
  }

  // Estilo para el texto central (opcional)
  const plugins = [{
    id: 'centerText',
    afterDraw: (chart) => {
      const { ctx, chartArea } = chart
      
      if (!chartArea) return
      
      const centerX = (chartArea.left + chartArea.right) / 2
      const centerY = (chartArea.top + chartArea.bottom) / 2
      
      ctx.save()
      ctx.font = 'bold 16px Arial'
      ctx.fillStyle = '#333'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('Conversiones', centerX, centerY - 10)
      
      ctx.font = '14px Arial'
      ctx.fillStyle = '#666'
      ctx.fillText('por Mes', centerX, centerY + 10)
      ctx.restore()
    }
  }]

  return (
    <div className="chart-container" style={{ height: '400px', position: 'relative' }}>
      <Doughnut data={chartData} options={options} plugins={plugins} />
    </div>
  )
}

export default ConversionByMonth