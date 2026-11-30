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

const ConversionByAge = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  // Filtrar y ordenar grupos de edad
  const ageGroups = Object.entries(data)
    .filter(([ageGroup]) => ageGroup !== 'unknown')
    .sort(([a], [b]) => {
      const order = ['0-24', '25-34', '35-44', '45-54', '55-64', '65+']
      return order.indexOf(a) - order.indexOf(b)
    })

  const chartData = {
    labels: ageGroups.map(([ageGroup]) => ageGroup),
    datasets: [
      {
        label: 'Tasa de Conversión',
        data: ageGroups.map(([, data]) => (data.rate || 0) * 100), // Multiplicar por 100 para porcentaje
        backgroundColor: '#4361ee',
        borderColor: '#3a0ca3',
        borderWidth: 1,
      }
    ],
  }

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const ageGroup = ageGroups[context.dataIndex]
            const groupData = ageGroup[1]
            return [
              `Tasa: ${context.parsed.x.toFixed(2)}%`,
              `Convertidos: ${groupData.yes} de ${groupData.total}`
            ]
          }
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Tasa de Conversión (%)'
        },
        ticks: {
          callback: function(value) {
            return value + '%'
          }
        }
      },
      y: {
        title: {
          display: true,
          text: 'Grupo de Edad'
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

export default ConversionByAge