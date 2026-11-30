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

const ContactsCharts = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  // Gráfico 1: Contactos por Mes
  const monthOrder = ['mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
  const monthsData = monthOrder.map(month => ({
    month,
    contacts: data.contacts_by_month[month] || 0
  }))

  const monthChartData = {
    labels: monthsData.map(item => item.month.toUpperCase()),
    datasets: [
      {
        label: 'Número de Contactos',
        data: monthsData.map(item => item.contacts),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      }
    ],
  }

  const monthOptions = {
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
          text: 'Meses'
        }
      },
    },
  }

  // Gráfico 2: Contactos por Trabajo (Top 10)
  const jobsData = Object.entries(data.contacts_by_job_top10)
    .sort(([, a], [, b]) => b - a) // Ordenar de mayor a menor

  const jobChartData = {
    labels: jobsData.map(([job]) => {
      // Acortar etiquetas largas para mejor visualización
      if (job === 'admin.') return 'ADMIN'
      if (job === 'blue-collar') return 'BLUE-COLLAR'
      return job.toUpperCase()
    }),
    datasets: [
      {
        label: 'Número de Contactos',
        data: jobsData.map(([, contacts]) => contacts),
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      }
    ],
  }

  const jobOptions = {
    indexAxis: 'y', // Barras horizontales para mejor lectura de etiquetas
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Contactos por Tipo de Trabajo (Top 10)',
        font: {
          size: 16
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Contactos: ${context.parsed.x.toLocaleString()}`
          }
        }
      }
    },
    scales: {
      x: {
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
      y: {
        title: {
          display: true,
          text: 'Tipo de Trabajo'
        },
        ticks: {
          font: {
            size: 11
          }
        }
      },
    },
  }

  return (
    <div className="contacts-charts-container">
      <div className="chart-row">
        <div className="chart-wrapper" style={{ marginBottom: '2rem' }}>
          <div className="chart-container" style={{ height: '400px' }}>
            <Bar data={monthChartData} options={monthOptions} />
          </div>
        </div>
        
        <div className="chart-wrapper">
          <div className="chart-container" style={{ height: '500px' }}>
            <Bar data={jobChartData} options={jobOptions} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactsCharts