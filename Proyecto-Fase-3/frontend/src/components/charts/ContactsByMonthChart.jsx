import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const ContactsByMonthChart = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  // Ordenar meses cronológicamente
  const monthOrder = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
  const months = Object.entries(data)
    .filter(([month]) => monthOrder.includes(month))
    .sort(([a], [b]) => monthOrder.indexOf(a) - monthOrder.indexOf(b))

  const chartData = {
    labels: months.map(([month]) => month.toUpperCase()),
    datasets: [
      {
        label: 'Número de Contactos',
        data: months.map(([, contacts]) => contacts),
        backgroundColor: '#f72585',
        borderColor: '#b5179e',
        borderWidth: 1,
      }
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Contactos por Mes',
        font: {
          size: 16
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Contactos: ${context.parsed.y.toLocaleString()}`
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Número de Contactos'
        },
        ticks: {
          callback: function(value) {
            return value.toLocaleString()
          }
        }
      },
      x: {
        title: {
          display: true,
          text: 'Mes'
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

export default ContactsByMonthChart