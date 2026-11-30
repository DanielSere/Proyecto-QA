import React from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const ConversionByChannel = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  const chartData = {
    labels: Object.keys(data).map(key => key.charAt(0).toUpperCase() + key.slice(1)),
    datasets: [
      {
        label: 'Tasa de Conversión',
        data: Object.values(data).map(item => item.rate || 0),
        backgroundColor: ['#4361ee', '#7209b7'],
        borderColor: ['#4361ee', '#7209b7'],
        borderWidth: 1,
      }
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const channelData = Object.values(data)[context.dataIndex]
            return [
              `Tasa: ${(context.parsed.y * 100).toFixed(2)}%`,
              `Convertidos: ${channelData.yes} de ${channelData.total}`
            ]
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return `${(value * 100).toFixed(0)}%`
          }
        }
      },
    },
  }

  return (
    <div className="chart-container">
      <Bar data={chartData} options={options} />
    </div>
  )
}

export default ConversionByChannel