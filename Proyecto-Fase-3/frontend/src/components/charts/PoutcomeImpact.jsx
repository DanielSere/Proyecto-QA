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

const PoutcomeImpact = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  const poutcomeEntries = Object.entries(data)

  const chartData = {
    labels: poutcomeEntries.map(([poutcome]) => poutcome),
    datasets: [
      {
        label: 'Tasa de Conversión',
        data: poutcomeEntries.map(([, data]) => data.rate || 0),
        backgroundColor: '#7209b7',
        borderColor: '#560bad',
        borderWidth: 1,
        yAxisID: 'y',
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
            const poutcome = poutcomeEntries[context.dataIndex]
            const poutcomeData = poutcome[1]
            return [
              `Tasa: ${(context.parsed.y * 100).toFixed(2)}%`,
              `Convertidos: ${poutcomeData.yes} de ${poutcomeData.total}`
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

export default PoutcomeImpact